// API route for sending SMS notifications
// This is a mock implementation - in production, integrate with Twilio, AWS SNS, etc.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { phone, name, date, timeSlot, service } = req.body;

  // Validate required fields
  if (!phone || !name || !date || !timeSlot || !service) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['phone', 'name', 'date', 'timeSlot', 'service']
    });
  }

  try {
    // Mock SMS sending - Replace with actual SMS service integration
    const message = `Hi ${name}! Your appointment at Touch & Glow Salon is confirmed for ${date} at ${timeSlot}. Service: ${service}. Thank you for choosing us!`;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In production, you would use a service like Twilio:
    /*
    const twilio = require('twilio');
    const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone
    });
    */

    console.log(`SMS would be sent to ${phone}: ${message}`);

    res.status(200).json({
      success: true,
      message: 'SMS sent successfully',
      smsContent: message
    });

  } catch (error) {
    console.error('SMS sending error:', error);
    res.status(500).json({
      error: 'Failed to send SMS',
      details: error.message
    });
  }
}