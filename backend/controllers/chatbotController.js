const axios = require('axios');

// Demo response function
const getDemoResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return `Hello! 👋 I'm MediVault AI Assistant.

I can help you with:
- 📅 Appointment booking and management
- 📊 Understanding your medical records  
- 💊 Medication information
- 🏥 Health guidance and wellness tips

What would you like to know?`;
  }
  
  if (lowerMessage.includes('appointment')) {
    return `I can help you with appointments!

**To book an appointment:**
1. Click "Book Appointment" in the menu
2. Select your preferred doctor
3. Choose a date and time
4. Provide a reason for visit
5. Submit your request

Your doctor will review and approve it. Is there anything else you'd like to know about appointments?`;
  }
  
  if (lowerMessage.includes('record') || lowerMessage.includes('health') || lowerMessage.includes('medical')) {
    return `Your medical records are securely stored in MediVault.

**Available features:**
- View complete medical history
- Track appointments and visits
- Monitor vital signs over time
- Access lab results
- Share records with authorized doctors

You can access everything from your Dashboard. Need help with anything specific?`;
  }
  
  if (lowerMessage.includes('doctor') || lowerMessage.includes('physician')) {
    return `You can connect with doctors through MediVault!

**Doctor features:**
- Grant access to your records
- Book appointments
- View past consultations
- Receive prescriptions digitally

Would you like to know more about managing doctor access?`;
  }
  
  return `I'm here to help you with MediVault! 

**I can assist with:**
- 📅 Booking and managing appointments
- 📊 Viewing your health records
- 💊 Understanding medications
- 🏥 General health information
- 🔐 Managing access permissions

What would you like to know more about?`;
};

// Chat with AI assistant using OpenRouter API
const chatWithAI = async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;
    const userId = req.user._id;
    const userRole = req.user.role;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const apiKey = process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY;
    
    // Check if API key is valid
    if (!apiKey || apiKey === 'your-api-key-here' || apiKey === 'your-gemini-api-key-here') {
      console.log('Using demo mode - API key not configured');
      const demoResponse = getDemoResponse(message);
      return res.json({
        message: demoResponse,
        timestamp: new Date().toISOString(),
        demoMode: true
      });
    }

    // Build conversation messages
    const messages = [
      {
        role: 'system',
        content: `You are MediVault AI, a helpful medical records assistant. You help ${userRole}s with questions about their medical records, appointments, and general health information. Be professional, empathetic, and provide accurate information. If asked about specific medical advice, remind users to consult with healthcare professionals.`
      }
    ];

    // Add conversation history
    if (conversationHistory.length > 0) {
      conversationHistory.slice(-5).forEach(msg => {
        messages.push({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        });
      });
    }

    // Add current message
    messages.push({
      role: 'user',
      content: message
    });

    // Call OpenRouter API
    console.log('Calling OpenRouter API with key:', apiKey ? `${apiKey.substring(0, 15)}...` : 'MISSING');
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-exp:free', // Free model
        messages: messages
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'MediVault'
        },
        timeout: 30000
      }
    );

    console.log('OpenRouter API response received');
    const aiResponse = response.data.choices[0].message.content;

    res.json({
      message: aiResponse,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('AI Chat error:', error.response?.data || error.message);
    
    // Fallback to demo mode on error
    const demoResponse = getDemoResponse(req.body.message || '');
    res.json({
      message: demoResponse,
      timestamp: new Date().toISOString(),
      demoMode: true
    });
  }
};

// Get health insights based on user's medical data
const getHealthInsights = async (req, res) => {
  try {
    const userId = req.user._id;
    const MedicalRecord = require('../models/MedicalRecord');
    
    // Get recent medical records
    const records = await MedicalRecord.find({ patientId: userId })
      .sort({ visitDate: -1 })
      .limit(5);

    if (records.length === 0) {
      return res.json({
        insights: 'No medical records available yet. Once you have medical records, I can provide personalized health insights based on your history.'
      });
    }

    const apiKey = process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY;
    
    // Demo mode insights
    if (!apiKey || apiKey === 'your-api-key-here' || apiKey === 'your-gemini-api-key-here') {
      const insights = `📊 **Health Summary** (Demo Mode)

Based on your ${records.length} recent medical record(s):

**Positive Observations:**
- You're actively managing your health by keeping records
- Regular medical check-ups help track your wellness
- Your vital signs are being monitored

**General Wellness Tips:**
- Continue your regular check-ups
- Maintain open communication with your healthcare providers
- Keep your medical records up-to-date
- Follow your doctor's advice for any prescribed treatments

**Next Steps:**
- Review your recent appointments
- Ensure all medications are current
- Schedule follow-up visits as recommended

*Note: This is general guidance. Always consult your healthcare provider for personalized medical advice.*

🔑 To unlock AI-powered personalized insights, add an OpenRouter API key.`;
      
      return res.json({
        insights,
        recordsAnalyzed: records.length,
        timestamp: new Date().toISOString(),
        demoMode: true
      });
    }

    // Build summary of medical data
    let medicalSummary = 'Recent medical history:\n';
    records.forEach((record, index) => {
      medicalSummary += `${index + 1}. ${record.diagnosis} (${record.visitType})\n`;
      if (record.vitalSigns) {
        medicalSummary += `   Vitals: BP: ${record.vitalSigns.bloodPressure}, HR: ${record.vitalSigns.heartRate}\n`;
      }
    });

    const prompt = `As a medical AI assistant, analyze this patient's medical history and provide helpful insights:

${medicalSummary}

Provide:
1. A brief overview of their health trends
2. Positive health observations
3. Gentle suggestions for wellness (remind them to consult their doctor)
4. Any patterns you notice

Keep it friendly, professional, and non-diagnostic.`;

    // Call OpenRouter API
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-exp:free',
        messages: [
          { role: 'user', content: prompt }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'MediVault'
        },
        timeout: 30000
      }
    );

    const insights = response.data.choices[0].message.content;

    res.json({
      insights,
      recordsAnalyzed: records.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Health insights error:', error.response?.data || error.message);
    
    // Fallback response
    res.json({
      insights: 'Unable to generate AI insights at this time. Your medical records are being tracked and you can view them in your dashboard. Please consult with your healthcare provider for personalized health advice.',
      recordsAnalyzed: 0,
      timestamp: new Date().toISOString(),
      demoMode: true
    });
  }
};

module.exports = {
  chatWithAI,
  getHealthInsights
};
