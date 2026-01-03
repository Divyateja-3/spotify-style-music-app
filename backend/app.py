from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt
import datetime
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)

app.config["SECRET_KEY"] = "supersecretkey123"

# In-memory users DB (project-level)
users = {
    "user@gmail.com": generate_password_hash("password123")
}

# 🔐 REGISTER
@app.route("/api/register", methods=["POST"])
def register():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Missing fields"}), 400

    if email in users:
        return jsonify({"message": "User already exists"}), 409

    users[email] = generate_password_hash(password)
    return jsonify({"message": "User registered successfully"}), 201


# 🔐 LOGIN
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if email not in users:
        return jsonify({"message": "User not found"}), 401

    if not check_password_hash(users[email], password):
        return jsonify({"message": "Invalid password"}), 401

    token = jwt.encode(
        {
            "user": email,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)
        },
        app.config["SECRET_KEY"],
        algorithm="HS256"
    )

    return jsonify({"token": token})


# 🎧 AUDIO STREAM
@app.route("/api/stream/sample.mp3")
def stream_audio():
    return app.send_static_file("sample.mp3")


if __name__ == "__main__":
    app.run(debug=True)
