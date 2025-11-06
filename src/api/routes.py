"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required
from sqlalchemy import select

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

@api.route('/login', methods=['POST'])
def handle_login():
    body = request.json
    email = body.get("email", None)
    password = body.get("password", None)
    if email is None or password is None:
        return jsonify(dict(message="Missing credential...")), 400
    user = db.session.scalars(select(User).where(
        User.email == email)).one_or_none()
    if user is None:
        return jsonify(dict(message="No such user...")), 400
    if user.password != password:
        return jsonify(dict(message="Wrong credentials...")), 400
    user_token = create_access_token(identity=str(user.id))
    response_body = dict(
        token=user_token,
        user=user.serialize()
    )
    return jsonify(response_body), 201


@api.route('/privateContent', methods=['GET'])
@jwt_required()
def handle_private():
    content = "Showing private data..."
    response_body = dict(
        content=content
    )
    return jsonify(response_body), 200

@api.route('/signup', methods=['POST'])
def handle_signup():
    body = request.json
    email = body.get("email", None)
    password = body.get("password", None)

    if email is None or password is None:
        return jsonify({"message": "Missing credentials..."}), 400

    existing_user = db.session.scalars(select(User).where(User.email == email)).one_or_none()
    if existing_user:
        return jsonify({"message": "User already exists..."}), 400

    new_user = User(email=email, password=password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User created successfully..."}), 201
