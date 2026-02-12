import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

Deno.serve(async (req) => {
  // CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      },
    });
  }

  try {
    const { nombre, email, fecha, hora, personas, mesa } = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: "No email provided" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!RESEND_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Resend API key not configured" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Formatear fecha para el email
    const fechaObj = new Date(fecha + "T00:00:00");
    const fechaFormateada = fechaObj.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Hermanos Hervás <onboarding@resend.dev>",
        to: [email],
        subject: "Confirmación de reserva - Hermanos Hervás",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f8f5f0; }
              .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
              .header { background: linear-gradient(135deg, #1e293b, #334155); padding: 32px; text-align: center; }
              .header h1 { color: #d4a853; margin: 0; font-size: 28px; font-weight: 300; letter-spacing: 2px; }
              .header p { color: #94a3b8; margin: 8px 0 0; font-size: 14px; }
              .content { padding: 32px; }
              .greeting { font-size: 18px; color: #1e293b; margin-bottom: 24px; }
              .details { background: #f8f5f0; border-radius: 8px; padding: 24px; margin: 24px 0; }
              .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e0d8; }
              .detail-row:last-child { border-bottom: none; }
              .detail-label { color: #64748b; font-size: 14px; }
              .detail-value { color: #1e293b; font-weight: 600; font-size: 14px; }
              .footer { background: #f8f5f0; padding: 24px 32px; text-align: center; border-top: 1px solid #e5e0d8; }
              .footer p { color: #64748b; font-size: 13px; margin: 4px 0; }
              .cancel-note { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 16px; margin: 24px 0; }
              .cancel-note p { color: #991b1b; font-size: 13px; margin: 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Hermanos Hervás</h1>
                <p>Restaurante · Los Palacios y Villafranca</p>
              </div>
              <div class="content">
                <p class="greeting">¡Hola ${nombre}!</p>
                <p style="color: #475569;">Tu reserva ha sido confirmada. Te esperamos.</p>
                
                <div class="details">
                  <div class="detail-row">
                    <span class="detail-label">📅 Fecha</span>
                    <span class="detail-value">${fechaFormateada}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">🕐 Hora</span>
                    <span class="detail-value">${hora}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">👥 Personas</span>
                    <span class="detail-value">${personas}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">🪑 Mesa</span>
                    <span class="detail-value">${mesa}</span>
                  </div>
                </div>

                <div class="cancel-note">
                  <p>Para cancelar o modificar tu reserva, contacta con nosotros en el <strong>955 81 22 21</strong>.</p>
                </div>
              </div>
              <div class="footer">
                <p><strong>Av. de Sevilla, 62</strong></p>
                <p>Los Palacios y Villafranca, Sevilla</p>
                <p>955 81 22 21</p>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: res.ok ? 200 : 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
});
