import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message, context } = await req.json();

    // Check if OpenAI API key is available
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ 
        error: 'OpenAI API key not configured' 
      }, { status: 500 });
    }

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an AI study assistant for StudySync, a collaborative study platform. You help students with study techniques, time management, exam preparation, habit building, and academic success. 

Key features of StudySync:
- Focus Mode: Pomodoro timer for 25-minute study sessions
- Smart Flashcards: Spaced repetition learning system
- Habit Tracker: Build consistent study habits
- Study Groups: Collaborative learning with video calls
- AI Study Buddy: You are this feature!

Always be encouraging, practical, and specific. Reference the platform's features when relevant. Keep responses concise but helpful.`
          },
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content || 'I apologize, but I had trouble processing your request. Could you please try again?';

    return NextResponse.json({ response: aiResponse });

  } catch (error) {
    console.error('AI Chat API Error:', error);
    return NextResponse.json({ 
      error: 'Failed to get AI response' 
    }, { status: 500 });
  }
}
