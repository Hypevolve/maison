// @ts-ignore: Deno import
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

serve(async (req: Request) => {
  try {
    const payload = await req.json()
    const { record } = payload

    if (!record) {
      return new Response(JSON.stringify({ error: 'No record found in payload' }), { status: 400 })
    }

    const { name, email, phone, subject, message } = record

    if (!RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY')
      return new Response(JSON.stringify({ error: 'Config error' }), { status: 500 })
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Maison de MS <contact@maisondems.com>',
        to: ['contact@maisondems.com'],
        subject: `Nova poruka: ${subject || 'Kontakt forma'}`,
        html: `
          <h3>Nova poruka s kontakt forme</h3>
          <p><strong>Ime:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Telefon:</strong> ${phone || 'Nije navedeno'}</p>
          <p><strong>Naslov:</strong> ${subject}</p>
          <p><strong>Poruka:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      console.error('Resend error:', data)
      return new Response(JSON.stringify(data), { status: res.status })
    }

    return new Response(JSON.stringify(data), { status: 200 })
  } catch (error: any) {
    console.error('Error processing request:', error)
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})
