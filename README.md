# Hex to RGB Color Converter API

A RESTful API built with Node.js and Express that converts hexadecimal color codes into RGB format. This project demonstrates backend development practices including input validation, error handling, unit testing, and integration testing.

## 🚀 Features

* **Color Conversion:** Converts 6-digit Hex codes (e.g., `#FF5733` or `ff5733`) to RGB objects (`{ r: 255, g: 87, b: 51 }`).
* **Input Validation:** Ensures the input is a valid hexadecimal string using Regex.
* **Error Handling:** Returns appropriate HTTP 400 status codes and error messages for invalid inputs (e.g., missing parameters, invalid characters, wrong length).
* **Robust Testing:**
    * **Unit Tests:** Tests the calculation logic in isolation using **Mocha** and **Chai**.
    * **Integration Tests:** Tests the full API lifecycle and HTTP responses using **Supertest**.

## 📂 Project Structure

```text
.
├── src/
│   ├── server.js      # Express server and route handling
│   ├── hexRGB.js      # Core logic for color conversion
│   └── math.js        # Basic math utilities (optional)
├── test/
│   ├── server.test.js # Integration tests (API endpoints)
│   ├── hexRGB.test.js # Unit tests (Conversion logic)
│   └── math.test.js   # Unit tests (Math logic)
├── package.json       # Project dependencies and scripts
└── README.md          # Project documentation

🛠️ Getting Started
Prerequisites

    Node.js (v14 or higher) installed.

    npm (Node Package Manager).

Installation

    Clone the repository or download the source code.

    Install the dependencies:
    Bash

    npm install

🖥️ Usage
Starting the Server

To start the server in development mode:
Bash

node src/server.js

The server will start at http://localhost:3000.
API Endpoints
Convert Hex to RGB

    URL: /hex-to-rgb

    Method: GET

    Query Parameter: hex (The hexadecimal color code)

Example Request: http://localhost:3000/hex-to-rgb?hex=FF5733

Success Response (200 OK):
JSON

{
  "r": 255,
  "g": 87,
  "b": 51
}

Error Response (400 Bad Request): If the hex code is invalid or missing:
JSON

{
  "error": "Invalid hex color format"
}

🧪 Testing

This project uses Mocha as the test runner, Chai for assertions, and Supertest for HTTP integration testing.

To run all tests (Unit & Integration):
Bash

npm test

You should see an output indicating that all tests have passed:
Plaintext

  hexRGB.js
    hexToRgb()
      ✔ should convert hex color without # to RGB
      ✔ should handle mixed case hex values
      ...

  HexToRBG API
    GET /hex-to-rgb
      ✔ returns status 200 with a valid hex color
      ✔ returns correct RGB values
      ...

👤 Author
Jooel Junttila