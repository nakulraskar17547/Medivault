# Gemini API Setup Guide

## How to Get Your Gemini API Key

1. **Go to Google AI Studio:**
   - Visit: https://makersuite.google.com/app/apikey
   - Or: https://aistudio.google.com/app/apikey

2. **Sign in with your Google Account**

3. **Create API Key:**
   - Click "Create API Key"
   - Select a Google Cloud project (or create a new one)
   - Copy the generated API key

4. **Add to Your Project:**
   - Open `backend/.env` file
   - Replace `your-gemini-api-key-here` with your actual API key:
   ```
   GEMINI_API_KEY=AIzaSy...your-actual-key
   ```

5. **Save the file and restart your backend server**

## Important Notes

⚠️ **Security:**
- Never commit your `.env` file to Git
- Keep your API key private
- The `.env` file is already in `.gitignore`

💰 **Pricing:**
- Gemini API has a free tier with generous limits
- Check current pricing at: https://ai.google.dev/pricing

🔒 **API Key Safety:**
- Store it only in the `.env` file
- Don't share it publicly
- Regenerate if compromised

## Testing the API

After adding your API key:

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Login to the application
4. Navigate to "AI Assistant" in the menu
5. Start chatting with the AI!

## Features

The AI Chatbot can:
- Answer questions about your medical records
- Provide health insights based on your data
- Help with appointment-related queries
- Give general health information
- Provide wellness tips

## Troubleshooting

**Error: "API key not valid"**
- Make sure you copied the entire key
- Check for extra spaces in the `.env` file
- Verify the key is active in Google AI Studio

**Error: "Failed to get AI response"**
- Check your internet connection
- Verify the API key is correct
- Check if you've exceeded the free tier limits

**Chat not responding:**
- Check browser console for errors
- Verify backend server is running
- Ensure you're logged in
