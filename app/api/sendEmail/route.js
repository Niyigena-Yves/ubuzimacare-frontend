import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import EmailTemplate from '@/emails';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req){

    const response=await req.json()
    const result=response.data;
    try{

        const data=await resend.emails.send({
            from: 'UbuzimaCare <onboarding@resend.dev>',
            to: [response.data.Email],
            subject: 'Appointment Booking Confirmation',
            react: EmailTemplate({result})
          });
        return NextResponse.json({data})
    }
    catch(e)
    {
        // Log the detailed error to the server console for debugging
        console.error("Failed to send email:", e);
        return NextResponse.json({error: 'Failed to send email.'})
    }
}