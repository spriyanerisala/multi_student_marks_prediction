from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
from pymongo import MongoClient
import os
app = Flask(__name__)
CORS(app)


try:
    client = MongoClient(os.getenv("MONGODB_URI"))

    db = client["studentDB"]
    collection = db["predictions"]

    print("MongoDB Connected Successfully")

except Exception as e:
    print("MongoDB Connection Error:", e)



try:
    model = pickle.load(open("student_model.pkl", "rb"))
    print("Model Loaded Successfully")

except Exception as e:
    print("Model Loading Error:", e)



@app.route("/")
def home():
    return jsonify({
        "message": "Student Performance Prediction API Running Successfully"
    })

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.json

        features = [[
            float(data["study_hours"]),
            float(data["attendance"]),
            float(data["sleep_hours"]),
            float(data["previous_marks"]),
            float(data["assignment_score"])
        ]]

       
        prediction = model.predict(features)[0]

        result = {
            "math_marks": round(prediction[0], 2),
            "science_marks": round(prediction[1], 2),
            "english_marks": round(prediction[2], 2)
        }

       
        try:

            collection.insert_one({
                **data,
                **result
            })

            print("Data Saved to MongoDB")

        except Exception as mongo_error:

            print("MongoDB Insert Error:", mongo_error)

        return jsonify({
            "success": True,
            "prediction": result
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        })



if __name__ == "__main__":

    print("Server is running on http://127.0.0.1:5000")

    try:
        app.run(debug=True,port=5000)

    except Exception as server_error:
        print("Server Error:", server_error)