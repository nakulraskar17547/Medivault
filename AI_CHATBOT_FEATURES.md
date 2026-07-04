# AI Chatbot Features - MediVault

## Overview
The AI Chatbot has been successfully integrated into MediVault, replacing the QR code system with an intelligent health assistant powered by Google Gemini AI.





### Added:
- ✅ AI Chatbot page (`/ai-chatbot`)
- ✅ Google Gemini AI integration
- ✅ Intelligent health assistant
- ✅ AI-powered health insights
- ✅ Conversational interface

## Features

### 1. **AI Chat Assistant**
- Natural conversation interface
- Answers questions about medical records
- Provides appointment information
- Gives general health advice
- Context-aware responses based on user role (patient/doctor)

### 2. **Health Insights**
- Analyzes patient's medical history
- Provides personalized health trends
- Identifies patterns in medical records
- Offers wellness suggestions
- Non-diagnostic, supportive guidance

### 3. **User Experience**
- Beautiful, modern chat interface
- Real-time message updates
- Typing indicators
- Quick action suggestions
- Message history maintained during session
- Responsive design

### 4. **Security**
- Role-based access (requires authentication)
- API key stored securely in backend
- No medical data sent to frontend unnecessarily
- Complies with existing auth system

## How to Use

### For Patients:
1. Login to your account
2. Click "AI Assistant" in the navigation menu
3. Type your question or click a quick action
4. Get instant AI-powered responses
5. Click "Get Health Insights" for personalized analysis

### For Doctors:
1. Login to your account
2. Click "AI Assistant" in the navigation menu
3. Ask questions about medical procedures, patient care, etc.
4. Get AI-assisted information

## Setup Requirements

### Backend Dependencies:
```bash
cd backend
npm install @google/generative-ai
```

### Environment Variables:
Add to `backend/.env`:
```
GEMINI_API_KEY=your-gemini-api-key-here
```

### Get API Key:
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Create API Key
4. Copy and paste into `.env`

## API Endpoints

### POST `/api/chatbot/chat`
- **Auth Required**: Yes
- **Body**: `{ message: string, conversationHistory: array }`
- **Response**: `{ message: string, timestamp: string }`

### GET `/api/chatbot/insights`
- **Auth Required**: Yes
- **Response**: `{ insights: string, recordsAnalyzed: number, timestamp: string }`

## Technical Details

### Frontend:
- **Component**: `frontend/src/pages/AIChatbot.js`
- **Features**:
  - React hooks for state management
  - Auto-scroll to latest message
  - Keyboard shortcuts (Enter to send)
  - Loading states
  - Error handling

### Backend:
- **Controller**: `backend/controllers/chatbotController.js`
- **Routes**: `backend/routes/chatbot.js`
- **AI Model**: Google Gemini Pro
- **Context**: Role-based system prompts

## Best Practices

### For Users:
- Ask specific questions for better responses
- Use health insights feature for personalized analysis
- Remember: AI provides information, not medical diagnosis
- Always consult healthcare professionals for medical decisions

### For Developers:
- Never commit API keys to Git
- Monitor API usage and costs
- Implement rate limiting if needed
- Add error handling for API failures
- Consider caching responses for repeated questions

## Limitations

1. **Not a Medical Professional**: The AI provides information, not medical advice
2. **API Limits**: Free tier has usage limits
3. **Internet Required**: Needs connection to Google's servers
4. **English Language**: Best performance in English
5. **Context Window**: Limited conversation history

## Future Enhancements

Potential improvements:
- [ ] Voice input/output
- [ ] Multi-language support
- [ ] Appointment booking via chat
- [ ] Prescription explanations
- [ ] Medication reminders
- [ ] Chat history persistence
- [ ] Export chat transcripts
- [ ] Integration with medical knowledge bases

## Troubleshooting

**Problem**: "Failed to get AI response"
- **Solution**: Check API key in `.env`, verify internet connection

**Problem**: Chat not loading
- **Solution**: Ensure backend server is running, check browser console

**Problem**: Slow responses
- **Solution**: Check internet speed, Google API status

**Problem**: Generic responses
- **Solution**: Provide more context in questions, use health insights feature

## Cost Considerations

- **Free Tier**: 60 requests per minute
- **Pricing**: Check https://ai.google.dev/pricing
- **Monitoring**: Track usage in Google AI Studio

## Support

For issues:
1. Check `GEMINI_API_SETUP.md` for setup instructions
2. Verify `.env` configuration
3. Check backend server logs
4. Review browser console for frontend errors
