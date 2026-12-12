<p align="center">
  A Machine Learning-powered web application that predicts the resale value of used cars based on vehicle specifications, ownership details, fuel type, transmission, and other important factors.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11-blue?logo=python" />
  <img src="https://img.shields.io/badge/Flask-Web%20Framework-black?logo=flask" />
  <img src="https://img.shields.io/badge/Machine%20Learning-Scikit--learn-orange?logo=scikitlearn" />
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-orange" />
  <img src="https://img.shields.io/badge/Status-Active-success" />
</p>
## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Project Objectives](#-project-objectives)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Workflow](#-project-workflow)
- [Machine Learning Architecture](#-machine-learning-architecture)
- [Dataset Information](#-dataset-information)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Installation and Setup](#-installation-and-setup)
- [Application Screens](#-application-screens)
- [Future Enhancements](#-future-enhancements)
- [Learning Outcomes](#-learning-outcomes)
- [Contributing](#-contributing)
- [License](#-license)

---

## 📖 Project Overview

Car Price Predictor is a machine learning-based web application designed to estimate the resale value of used cars.

The application takes important vehicle information as input and uses a trained regression model to generate an estimated resale price.

The system combines a Flask backend, a Scikit-learn machine learning pipeline, and an interactive web interface to provide users with an accessible car valuation experience.

The predicted price is displayed in Indian Rupees (INR), along with additional valuation insights and a projected resale depreciation chart.

## 🎯 Problem Statement

Determining the resale value of a used car can be challenging because vehicle prices depend on several factors, including:

- Manufacturing year and vehicle age.
- Original showroom price.
- Total kilometres driven.
- Fuel type.
- Seller category.
- Transmission type.
- Number of previous owners.

This project addresses the problem by applying machine learning regression techniques to estimate used-car resale prices using historical vehicle data.

## 🎯 Project Objectives

1. Develop a machine learning model for used-car price prediction.
2. Analyze the relationship between vehicle characteristics and resale prices.
3. Compare multiple regression algorithms.
4. Automate feature preprocessing using Scikit-learn pipelines.
5. Build a user-friendly web application using Flask.
6. Display predicted prices with additional valuation insights.
7. Understand the complete machine learning deployment workflow.

## ✨ Key Features

### 🚘 1. Car Price Prediction
- Predicts estimated used-car resale prices.
- Uses vehicle age, current price, kilometres driven, fuel type, seller type, transmission, and ownership details.
- Displays results in Indian Rupees and lakhs.

### 📊 2. Interactive Valuation Report
- Displays the predicted resale price.
- Provides an indicative valuation range.
- Calculates value retention percentage.
- Calculates depreciation percentage.

### 📉 3. Depreciation Visualization
- Displays a five-year projected resale value curve.
- Uses Chart.js for interactive visualization.
- Shows estimated resale value changes over time.

### ⚡ 4. Quick Vehicle Presets
- Provides predefined vehicle configurations.
- Allows users to quickly test different vehicle scenarios.
- Automatically submits the selected configuration for prediction.

### 🌐 5. Responsive Web Interface
- Flask-powered web application.
- Separate home and calculator pages.
- Interactive frontend built with HTML, CSS, and JavaScript.

---

## 🛠 Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Backend Framework | Flask |
| Machine Learning | Scikit-learn |
| Algorithms | Linear Regression, Random Forest, Gradient Boosting |
| Data Processing | Pandas, NumPy |
| Model Serialization | Joblib |
| Frontend | HTML5, CSS3, JavaScript |
| Data Visualization | Chart.js |
| Dataset | CSV |

## 🏗 System Architecture

The application follows a modular machine learning deployment architecture.

### High-Level Architecture

```mermaid
flowchart TD
    A[User] --> B[Web Interface]
    B --> C[HTML CSS JavaScript]
    C --> D[Flask Backend]

    D --> E[Input Validation]
    E --> F[Feature Engineering]

    F --> G[Trained ML Model]
    G --> H[Price Prediction]

    H --> I[Valuation Calculations]
    I --> J[JSON Response]

    J --> K[Frontend Result Display]
    K --> L[Price Report]
    K --> M[Depreciation Chart]
```
### Architecture Components

**1. Presentation Layer**
- HTML templates provide the user interface.
- CSS manages application styling and responsiveness.
- JavaScript handles user interactions and API communication.
- Chart.js visualizes projected depreciation.

**2. Application Layer**
- Flask manages HTTP requests and application routing.
- Validates user-provided vehicle information.
- Prepares the input data for machine learning inference.

**3. Machine Learning Layer**
- Loads the previously trained model using Joblib.
- Applies the same feature transformations used during training.
- Generates the predicted resale price.

**4. Response Layer**
- Returns prediction results through JSON.
- Calculates additional valuation metrics.
- Displays the results on the frontend.

---

## 🔄 Project Workflow

The project follows these major stages:

```mermaid
flowchart TD
    A[Collect Car Dataset] --> B[Data Preprocessing]
    B --> C[Feature Engineering]
    C --> D[Train Test Split]
    D --> E[Train Regression Models]
    E --> F[Cross Validation]
    F --> G[Model Comparison]
    G --> H[Select Best Model]
    H --> I[Save Model using Joblib]
    I --> J[Load Model in Flask]
    J --> K[User Input]
    K --> L[Prediction]
    L --> M[Display Results]
```

### Step 1: Data Preparation
- Load the CSV dataset using Pandas.
- Remove duplicate records.
- Prepare numerical and categorical features.

### Step 2: Feature Engineering

The following transformations are applied:

- `Car_Age`: Current year minus manufacturing year.
- `Log_Present`: Logarithmic transformation of present price.
- `Log_Kms`: Logarithmic transformation of kilometres driven.

### Step 3: Model Training
Three regression algorithms are evaluated:

- Linear Regression
- Random Forest Regressor
- Gradient Boosting Regressor

### Step 4: Model Evaluation
- 80% training data.
- 20% testing data.
- Five-fold cross-validation.
- R² score.
- Mean Absolute Error (MAE).

The model with the highest average cross-validation R² score is selected.

### Step 5: Model Deployment
The selected model is serialized using Joblib and loaded into the Flask application for real-time predictions.

---

## 🧠 Machine Learning Architecture

### Algorithms Implemented

| Algorithm | Purpose |
|---|---|
| Linear Regression | Establishes a baseline regression model |
| Random Forest Regressor | Captures nonlinear relationships using multiple decision trees |
| Gradient Boosting Regressor | Builds an ensemble model by sequentially improving prediction errors |

### Model Pipeline

The machine learning pipeline consists of:

1. ColumnTransformer
2. OneHotEncoder for categorical features
3. Numerical features passed through without additional scaling
4. Regression algorithm
5. TransformedTargetRegressor

The target variable is transformed using `log1p` and converted back using `expm1`.

### Model Selection

Models are compared using five-fold cross-validation with R² scoring.

The model with the highest cross-validation score is selected and retrained on the complete dataset before being saved.

**Evaluation Metrics:**

- R² Score: Measures the model's explanatory performance.
- Mean Absolute Error: Measures the average absolute prediction error.

Actual evaluation scores should be obtained by running `train_model.py`.

---

## 📂 Dataset Information

The project uses `car_prediction_data.csv`.

**Dataset Size:** 301 records  
**Total Columns:** 9

### Dataset Features

| Feature | Description |
|---|---|
| Car_Name | Name of the vehicle |
| Year | Manufacturing year |
| Selling_Price | Historical selling price |
| Present_Price | Current/original price feature |
| Kms_Driven | Total kilometres driven |
| Fuel_Type | Petrol, Diesel, or CNG |
| Seller_Type | Dealer or Individual |
| Transmission | Manual or Automatic |
| Owner | Number of previous owners |

### Target Variable

`Selling_Price`

The target variable represents the historical selling price used to train the regression model.

**Note:** Prices in the application are represented in lakhs of Indian Rupees.

---

## 📁 Project Structure

```text
car_price_app/
│
├── app.py
│
├── train_model.py
│
├── car_prediction_data.csv
│
├── requirements.txt
│
├── README.md
│
├── model/
│   └── car_model.pkl
│
├── static/
│   ├── images/
│   │   └── hero-car.jpg
│   │
│   ├── script.js
│   └── style.css
│
└── templates/
    ├── base.html
    ├── home.html
    ├── calculator.html
    └── index.html
```

### Important Files

| File | Responsibility |
|---|---|
| app.py | Flask application and prediction API |
| train_model.py | Data preprocessing, model training and evaluation |
| car_prediction_data.csv | Machine learning dataset |
| car_model.pkl | Serialized trained model |
| requirements.txt | Python dependencies |
| script.js | Frontend interactions and API requests |
| style.css | Application styling |
| templates/ | HTML page templates |

---

## 🔌 API Documentation

### Prediction Endpoint

**Endpoint:** `/predict`

**HTTP Method:** `POST`

**Content-Type:** `application/json`

### Request Body

```json
{
    "year": 2018,
    "present_price": 8.5,
    "kms_driven": 35000,
    "owner": 0,
    "fuel_type": "Petrol",
    "seller_type": "Dealer",
    "transmission": "Manual"
}
```

### Successful Response

```json
{
    "price_lakh": 5.25,
    "price_inr": 525000
}
```

*Example response values are illustrative, not verified model output.*

### Error Response

Invalid input returns HTTP status `400`.

```json
{
    "error": "Please check your inputs and try again."
}
```

### Available Routes

| Route | Method | Description |
|---|---|---|
| `/` | GET | Home page |
| `/calculator` | GET | Car price calculator |
| `/predict` | POST | Predict car resale price |

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Python 3.10 or later.
- pip package manager.
- Git.
- VS Code or another Python IDE.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Directory

```bash
cd car_price_app
```

Make sure you are inside the directory containing `app.py`.

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate Virtual Environment

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux/macOS:**

```bash
source .venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Train the Machine Learning Model (Optional)

```bash
python train_model.py
```

This trains the regression models, compares their cross-validation performance, and saves the selected model inside the `model/` directory.

If you skip this step, make sure the existing `model/car_model.pkl` file is available.

### 7. Run the Flask Application

```bash
python app.py
```

### 8. Open the Application

Visit:

```text
http://127.0.0.1:5000
```

The application is now ready to use.

---

## 🖥 Application Screens

Add your actual application screenshots here after capturing them.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| Home Page | Application landing page |
| Calculator Page | Vehicle information input form |
| Prediction Result | Predicted resale price and valuation |
| Depreciation Chart | Five-year projected resale curve |

Example Markdown:

```markdown
![Home Page](screenshots/home.png)

![Calculator](screenshots/calculator.png)

![Prediction Result](screenshots/result.png)
```

---

## 🚀 Future Enhancements

Potential improvements for future versions:

- Add advanced exploratory data analysis.
- Introduce additional regression algorithms.
- Improve hyperparameter tuning.
- Add model performance visualizations.
- Implement user authentication.
- Store previous predictions in a database.
- Add downloadable valuation reports in PDF format.
- Deploy the application on a cloud platform.
- Integrate real-time used-car market data.
- Add explainable AI features using SHAP.

---

## 📚 Learning Outcomes

Through this project, the following concepts are explored:

- Python programming.
- Data preprocessing and feature engineering.
- Machine learning regression algorithms.
- Model evaluation and cross-validation.
- Scikit-learn pipelines.
- Model serialization using Joblib.
- Flask backend development.
- REST-style API communication.
- Frontend and backend integration.
- Interactive data visualization.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---
---

<p align="center">
  Developed with ❤️ using Python, Machine Learning and Flask.
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>
