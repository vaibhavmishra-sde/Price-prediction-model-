import joblib, numpy as np, pandas as pd
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
bundle = joblib.load("model/car_model.pkl")
model, FEATURES, CURRENT_YEAR = bundle["model"], bundle["features"], bundle["year"]


@app.route("/")
def home():
    return render_template("home.html", current_year=CURRENT_YEAR, active_page="home")


@app.route("/calculator")
def calculator():
    return render_template("calculator.html", current_year=CURRENT_YEAR, active_page="calculator")


@app.route("/predict", methods=["POST"])
def predict():
    d = request.get_json(force=True, silent=True) or {}
    try:
        year = int(d["year"]); present = float(d["present_price"]); kms = float(d["kms_driven"])
        owner = int(d["owner"])
        fuel, seller, trans = d["fuel_type"], d["seller_type"], d["transmission"]
        assert 1990 <= year <= CURRENT_YEAR and present > 0 and kms >= 0 and owner >= 0
        assert fuel in ("Petrol", "Diesel", "CNG") and seller in ("Dealer", "Individual") \
            and trans in ("Manual", "Automatic")
    except (KeyError, ValueError, TypeError, AssertionError):
        return jsonify(error="Please check your inputs and try again."), 400
    row = pd.DataFrame([{
        "Car_Age": CURRENT_YEAR - year, "Log_Present": np.log1p(present), "Log_Kms": np.log1p(kms),
        "Fuel_Type": fuel, "Seller_Type": seller, "Transmission": trans, "Owner": owner}])[FEATURES]
    price = max(float(model.predict(row)[0]), 0.1)
    return jsonify(price_lakh=round(price, 2), price_inr=int(round(price * 100000, -3)))


if __name__ == "__main__":
    app.run(debug=False, port=5000)
