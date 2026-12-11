# Car Price Predictor

ML model (trained on car_prediction_data.csv) + web form (HTML/CSS/JS) served by Flask.

## Run
    pip install -r requirements.txt
    python train_model.py     # optional: retrains model/car_model.pkl
    python app.py
Open http://127.0.0.1:5000

Prices are in lakhs of Indian rupees (1 lakh = 100,000).
