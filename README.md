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
