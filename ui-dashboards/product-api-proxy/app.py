from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import csv
import io

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

@app.route("/get-products", methods=["GET"])
def get_products():
    try:
        response = requests.get("http://interview.surya-digital.in/get-products")
        response.raise_for_status()  # Raise an exception for HTTP errors

        # Parse CSV data
        csv_data = io.StringIO(response.text)
        reader = csv.DictReader(csv_data)
        products = []
        for row in reader:
            # Convert price and unitsSold to numbers
            row["price"] = float(row["price"].replace(",", ""))
            row["unitsSold"] = int(row["unitsSold"])
            products.append(row)

        return jsonify(products)
    except requests.exceptions.RequestException as e:
        return jsonify({"error": str(e)}), 500
    except Exception as e:
        return jsonify({"error": "Internal server error: " + str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)



@app.route("/get-people-list", methods=["GET"])
def get_people_list():
    try:
        page = request.args.get("page", 1, type=int)
        response = requests.get(f"http://interview.surya-digital.in/get-people-list?page={page}")
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.RequestException as e:
        return jsonify({"error": str(e)}), 500
    except Exception as e:
        return jsonify({"error": "Internal server error: " + str(e)}), 500

