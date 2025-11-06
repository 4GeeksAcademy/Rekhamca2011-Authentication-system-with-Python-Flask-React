import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = () => {

    const navigate = useNavigate();
    const { store, dispatch } = useGlobalReducer();
    async function getPrivateContent() {
        if (!store.token) {
            navigate("/login");
            return;
        }
        const response = await fetch(
            `${store.API_BASE_URL}/api/privateContent`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${store.token}`
            }
        });
        if (response.status == 401) {
            dispatch({ type: "logout" });
            localStorage.removeItem("token");
            navigate("/login");
            return;
        }
        const body = await response.json();
        const content = body.content;
        dispatch({
            type: "set_private_content",
            payload: content
        })
    };
    useEffect(() => {
        if (!store.token) {
            dispatch({ type: "set_private_content", payload: undefined });
            navigate("/login");
        }
    }, [store.token, navigate, dispatch]);
    return (
        <div className="container">
            <div className="row">
                <button onClick={(event) => getPrivateContent()}>Private Data</button>
            </div>


            {store.private_content != undefined && (
                <div className="row">
                    <h2>Congratulations</h2>
                    <p>{store.private_content}</p>

                </div>
            )}
        </div>
    )
}