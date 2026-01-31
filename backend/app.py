from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv
import os
from datetime import datetime

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB connection
MONGO_URI = os.getenv("MONGO_URI")

if not MONGO_URI:
    raise Exception("MONGO_URI not found in .env file")

client = MongoClient(MONGO_URI)
db = client.taskdb
tasks_collection = db.tasks


# -------------------- ROUTES --------------------

# Health check (optional but good)
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Task Manager API is running"})


# Create a task
@app.route("/tasks", methods=["POST"])
def create_task():
    data = request.json

    task = {
        "title": data.get("title"),
        "description": data.get("description"),
        "status": data.get("status", "Pending"),
        "createdAt": datetime.utcnow()
    }

    result = tasks_collection.insert_one(task)

    return jsonify({
        "message": "Task created",
        "id": str(result.inserted_id)
    }), 201


# Get all tasks
@app.route("/tasks", methods=["GET"])
def get_tasks():
    tasks = []

    for task in tasks_collection.find():
        task["_id"] = str(task["_id"])
        task["createdAt"] = task["createdAt"].isoformat()
        tasks.append(task)

    return jsonify(tasks), 200


# Update a task
@app.route("/tasks/<task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.json

    tasks_collection.update_one(
        {"_id": ObjectId(task_id)},
        {"$set": {
            "title": data.get("title"),
            "description": data.get("description"),
            "status": data.get("status")
        }}
    )

    return jsonify({"message": "Task updated"}), 200


# Delete a task
@app.route("/tasks/<task_id>", methods=["DELETE"])
def delete_task(task_id):
    tasks_collection.delete_one({"_id": ObjectId(task_id)})

    return jsonify({"message": "Task deleted"}), 200


# -------------------- RUN SERVER --------------------
if __name__ == "__main__":
    app.run(debug=True)
