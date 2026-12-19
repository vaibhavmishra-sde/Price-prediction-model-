"""Train the car selling-price model and save it to model/car_model.pkl"""
import json, joblib, numpy as np, pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_absolute_error
from sklearn.model_selection import train_test_split, cross_val_score, KFold
from sklearn.pipeline import Pipeline
from sklearn.compose import TransformedTargetRegressor
from sklearn.preprocessing import OneHotEncoder


CURRENT_YEAR = 2026
df = pd.read_csv("car_prediction_data.csv").drop_duplicates()
df["Car_Age"] = CURRENT_YEAR - df["Year"]
df["Log_Present"] = np.log1p(df["Present_Price"])
df["Log_Kms"] = np.log1p(df["Kms_Driven"])
FEATURES = ["Car_Age", "Log_Present", "Log_Kms", "Fuel_Type", "Seller_Type", "Transmission", "Owner"]
X, y = df[FEATURES], df["Selling_Price"]
cat = ["Fuel_Type", "Seller_Type", "Transmission"]
pre = ColumnTransformer([("cat", OneHotEncoder(handle_unknown="ignore"), cat)], remainder="passthrough")

models = {
    "LinearRegression": LinearRegression(),
    "RandomForest": RandomForestRegressor(n_estimators=300, random_state=42),
    "GradientBoosting": GradientBoostingRegressor(n_estimators=300, learning_rate=0.05, max_depth=3, random_state=42),
}
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=42)
best, best_cv = None, -9
for name, m in models.items():
    p = TransformedTargetRegressor(Pipeline([("pre", pre), ("m", m)]), func=np.log1p, inverse_func=np.expm1)
    cv = cross_val_score(p, X, y, cv=KFold(5, shuffle=True, random_state=42), scoring="r2").mean()
    p.fit(Xtr, ytr); pr = p.predict(Xte)
    print(f"{name:18s} CV R2={cv:.3f}  test R2={r2_score(yte, pr):.3f}  MAE={mean_absolute_error(yte, pr):.2f} lakh")
    if cv > best_cv: best, best_cv = name, cv
print("Best:", best)
final = TransformedTargetRegressor(Pipeline([("pre", pre), ("m", models[best])]), func=np.log1p, inverse_func=np.expm1).fit(X, y)
joblib.dump({"model": final, "features": FEATURES, "year": CURRENT_YEAR}, "model/car_model.pkl")
