# AI Flow Builder - Frontend

This is the frontend application for the AI Flow visualization task, built with React and React Flow.

## Tech Stack
- **React.js**: Frontend library.
- **React Flow**: To visualize the connection between Input and Result nodes.
- **Axios**: For API calls to the backend.

## Features
- **Visual Nodes**: Custom nodes for Text Input and Result.
- **Run Flow**: Sends data to the backend and updates the flow dynamically.
- **Save Functionality**: Stores the session history into the database.

## Setup Instructions
1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file and add:
   ```env
   REACT_APP_BACKEND_URL=your_deployed_backend_url