# OpenRouter API Setup Guide

## How to Get Your OpenRouter API Key (Easy!)

### Step 1: Sign Up
1. Go to: https://openrouter.ai/
2. Click "Sign In" or "Get Started"
3. Sign in with Google, GitHub, or email

### Step 2: Get API Key
1. Go to: https://openrouter.ai/keys
2. Click "Create Key"
3. Give it a name (e.g., "MediVault")
4. Copy the API key (starts with `sk-or-v1-...`)

### Step 3: Add to Your Project
1. Open `backend/.env` file
2. Replace `your-openrouter-api-key-here` with your actual key:
   ```
   OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
   ```
3. Save the file
4. Backend server will auto-restart

## Why OpenRouter?

✅ **Easier to get**: Simple sign-up process
✅ **Free models**: Access to free Gemini models
✅ **Multiple AI models**: Switch between different AIs
✅ **Better limits**: More generous rate limits
✅ **No complex setup**: Works immediately

## Free Models Available

The chatbot uses: `google/gemini-2.0-flash-exp:free`
- ✅ Completely free
- ✅ Fast responses
- ✅ Good for healthcare/medical questions
- ✅ No credit card required

## Pricing

- **Free tier**: Perfect for development and testing
- **Pay-as-you-go**: Only pay for what you use
- Check current pricing: https://openrouter.ai/docs#models

## Test the Chatbot

After adding your API key:

1. Start/restart backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Login to the application
4. Navigate to "AI Assistant"
5. Start chatting!

## Features

✅ Natural conversation
✅ Context-aware responses
✅ Health insights from medical records
✅ Role-based assistance (patient/doctor)
✅ Conversation history

## API Key Format

OpenRouter keys look like:
```
sk-or-v1-abc123def456...
```

NOT like:
- `AIza...` (That's Gemini direct)
- `AQ...` (That's Google Cloud OAuth)

## Troubleshooting

**Error: "Unauthorized"**
- Check your API key is correct
- Make sure no extra spaces in `.env`
- Verify key is active at https://openrouter.ai/keys

**Slow responses:**
- Normal for free tier
- Usually responds in 2-5 seconds

**Demo mode active:**
- API key not set correctly
- Check backend logs for errors
- Verify `.env` file has `OPENROUTER_API_KEY=sk-or-v1-...`

## Security

⚠️ **Never commit your API key to Git**
- Already excluded in `.gitignore`
- Keep `.env` file private
- Don't share API key publicly

## Support

- OpenRouter Docs: https://openrouter.ai/docs
- Model Playground: https://openrouter.ai/chat
- API Keys: https://openrouter.ai/keys
