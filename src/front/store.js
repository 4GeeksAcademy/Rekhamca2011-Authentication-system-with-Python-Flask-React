export const initialStore = (initValues) => {
  return {
    API_BASE_URL: import.meta.env.VITE_BACKEND_URL,
    token: undefined,
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      },
    ],
    private_content: undefined,
    ...initValues,
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "authenticate":
      localStorage.setItem("token", action.payload);
      return {
        ...store,
        token: action.payload,
      };
    case "set_private_content":
      return {
        ...store,
        private_content: action.payload,
      };
    case "logout":
      localStorage.removeItem("token");
      return {
        ...store,
        token: null,
        private_content: undefined,
      };

    case "set_hello":
      return {
        ...store,
        message: action.payload,
      };

    case "add_task":
      const { id, color } = action.payload;

      return {
        ...store,
        todos: store.todos.map((todo) =>
          todo.id === id ? { ...todo, background: color } : todo
        ),
      };
    default:
      throw Error("Unknown action.");
  }
}
