# StockMaster: Inventory and Sales Management with Time Series Forecasting for Fashion Retail (Frontend)

## Description
StockMaster is the frontend of a fashion retail inventory and sales management platform that uses time series forecasting. It provides an interactive dashboard for managing products, sales orders, inventory, and customers, as well as visualizing sales trends, identifying low inventory products, and forecasting future sales. The frontend is built using Vue.js with vue-admin-template and integrates ECharts for dynamic charting.

## Features
- **Product Management:** Add, edit, and maintain fashion products.
- **Sales Order Management:** Create, and update sales orders status.
- **Customer Management:** View and manage customer information.
- **Sales Trends Visualization:** Interactive charts for historical sales data.
- **Inventory Management:** Track current stock levels and record inventory transactions.
- **Data Analysis Dashboard:**
  - **Sales Trends:** Visualize historical sales data.
  - **Top-Selling Products:** Identify best-selling items.
  - **Forecasted Sales:** Predict future sales using time series models.
  - **Inventory Risk Alerts:** Detect potential stock shortages situations.
- **Responsive Dashboard:** Built on vue-admin-template for easy navigation and interaction.

## Tech Stack
- Frontend: Vue.js, vue-admin-template, ECharts
- Package Manager: Yarn
- Backend API: Spring Boot + MyBatis (separate repository)

## Installation & Run

### Prerequisites
- Node.js >= 14.x
- Yarn
- Running backend API for full functionality

### Run Frontend
```bash
cd frontend
yarn install
yarn dev
