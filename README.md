# Investment Calculator

## Project Overview

The **Investment Calculator** is a Single Page Application (SPA) designed to help users model and visualize the growth of their compound investments over time. By inputting key financial parameters, users can gain clear, actionable insights into their investment projections, making it a valuable tool for personal financial planning.

## Features

*   **Compound Growth Modeling:** Accurately calculates the annual growth of an investment based on initial capital, periodic contributions, expected rate of return, and investment duration.
*   **Detailed Annual Metrics:** Tracks and displays key financial metrics for each year, including interest earned, the value of the investment at the end of the year, and the total capital invested.
*   **Intuitive User Interface:** Designed with a responsive and clean user interface built with React, featuring clear form inputs and dynamic data visualization for an enhanced user experience.

## Technology Stack

The application is built using modern web technologies:

| **Frontend Framework** | React.js | Building the component-based user interface.
| **Build Tool** | Vite | Fast development server and optimized production build.
| **Language** | JavaScript (ESM) | Core application logic and calculation engine.
| **Styling** | CSS | Application styling and layout.

## Core Calculation Logic

The application uses a custom JavaScript function (`calculateInvestmentResults`) to perform the compound interest calculation. The logic iteratively calculates the interest earned and the new investment value for each year, ensuring that the interest for the subsequent year is calculated on the accumulated value (compound growth).

The key inputs are:
*   `initialInvestment`
*   `annualInvestment`
*   `expectedReturn` (as a percentage)
*   `duration` (in years)
