# School Management API

This is a Node.js/Express API for managing schools and listing them based on proximity.

## Features

- **Add School**: Validates and stores school information (name, address, latitude, longitude).
- **List Schools**: Retrieves schools sorted by distance from a user-provided location.

## Setup Instructions

### Prerequisites

- Node.js installed.
- MySQL database.

### Local Installation

1. Clone the repository or download the files.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a MySQL database and run the `schema.sql` script:
   ```sql
   SOURCE schema.sql;
   ```
4. Create a `.env` file based on the provided template and add your database credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_db
   ```
5. Start the server:
   ```bash
   node index.js
   ```

## API Endpoints

### 1. Add School
- **Endpoint**: `/api/addSchool`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "name": "School Name",
    "address": "School Address",
    "latitude": 12.345,
    "longitude": 67.890
  }
  ```

### 2. List Schools
- **Endpoint**: `/api/listSchools`
- **Method**: `GET`
- **Query Parameters**:
  - `latitude`: User's latitude
  - `longitude`: User's longitude
- **Example**: `/api/listSchools?latitude=12.345&longitude=67.890`

## Deployment Instructions

To deploy this API:

### Option 1: Render
1. Connect your GitHub repository to [Render](https://render.com/).
2. Create a new **Web Service**.
3. Set the **Environment Variables** (PORT, DB_HOST, DB_USER, DB_PASSWORD, DB_NAME).
4. Use a managed MySQL service (like Aiven or PlanetScale) for the database.

### Option 2: Railway
1. Push your code to GitHub.
2. Link your repository to [Railway](https://railway.app/).
3. Add a MySQL service in Railway and link the environment variables.

## Postman Collection
The collection is included as `School_Management_API.postman_collection.json`. Import it into Postman to test the APIs.
