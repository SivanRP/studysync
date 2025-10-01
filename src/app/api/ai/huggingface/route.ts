import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    
    // Try Cohere API first
    const COHERE_API_KEY = process.env.COHERE_API_KEY;
    
    if (COHERE_API_KEY) {
      try {
        const cohereResponse = await fetch('https://api.cohere.ai/v1/chat', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${COHERE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `You are a helpful AI study assistant. Respond to this student question in a friendly, encouraging way: "${message}". Keep responses concise but helpful, and include emojis when appropriate.`,
            max_tokens: 200,
            temperature: 0.7,
          }),
        });

        if (cohereResponse.ok) {
          const cohereData = await cohereResponse.json();
          return NextResponse.json({ 
            response: cohereData.text || "I'm here to help with your studies! What would you like to know?"
          });
        }
      } catch (error) {
        console.log('Cohere API error:', error);
      }
    }

    // Fallback response if Cohere API fails
    return NextResponse.json({ 
      response: `I'm here to help you with your studies! Whether you need help with study techniques, time management, exam preparation, or staying motivated, I'm ready to assist. What would you like to work on today?`
    });

  } catch (error) {
    console.error('AI Error:', error);
    
    return NextResponse.json({ 
      response: `I'm here to help you with your studies! Whether you need help with study techniques, time management, exam preparation, or staying motivated, I'm ready to assist. What would you like to work on today?`
    });
  }
}
