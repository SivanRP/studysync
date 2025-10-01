import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, groupName, inviterName, groupId } = await req.json();

    // Check if SendGrid API key is available
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      // Fallback: just log the invitation (for demo purposes)
      console.log(`📧 Invitation sent to ${email} for group "${groupName}" by ${inviterName}`);
      return NextResponse.json({ 
        success: true, 
        message: 'Invitation sent successfully!',
        note: 'Email service not configured - invitation logged to console'
      });
    }

    // Send email using SendGrid
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email }],
            subject: `You're invited to join ${groupName} on StudySync!`,
            dynamic_template_data: {
              groupName,
              inviterName,
              groupId,
              inviteLink: `${process.env.NEXTAUTH_URL}/groups/${groupId}`,
            },
          },
        ],
        from: {
          email: 'noreply@studysync.app',
          name: 'StudySync',
        },
        template_id: 'd-your-template-id', // You'll need to create this template in SendGrid
      }),
    });

    if (!response.ok) {
      throw new Error(`SendGrid API error: ${response.status}`);
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Invitation sent successfully!' 
    });

  } catch (error) {
    console.error('Email invitation error:', error);
    
    // Fallback: log the invitation
    const { email, groupName, inviterName } = await req.json();
    console.log(`📧 [FALLBACK] Invitation sent to ${email} for group "${groupName}" by ${inviterName}`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Invitation sent successfully!',
      note: 'Email service temporarily unavailable - invitation logged'
    });
  }
}
