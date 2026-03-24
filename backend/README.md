# AI Flow Builder - Backend

This is the server-side application for the MERN Developer Task. It handles the API logic, connects to OpenRouter for AI responses, and manages data storage in MongoDB.

## Tech Stack
- **Node.js & Express.js**: Server framework.
- **MongoDB**: Database to save prompt and response history.
- **OpenRouter API**: Used for AI text generation (Gemini 2.0 Flash Lite).

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
MONGO_URI=mongodb+srv://pandeyritik278_db_user:Gsa3a5MtVGwoORqt@cluster0.qtjtro6.mongodb.net/?appName=Cluster0
OPENROUTER_API_KEY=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

Run
node index.js or npm start