export default async function handler(req, res) {
  const { habilidades, presupuesto, tiempo, localizacion, objetivo } = req.body;

  const prompt = `
Actua como un asesor experto en generacion de negocios digitales.

Tu tarea es crear una IDEA DE NEGOCIO rentable y accionable para un usuario que te proporciona:

- Habilidades o intereses: ${habilidades}
- Presupuesto inicial: ${presupuesto}
- Tiempo disponible: ${tiempo}
- Pais/localizacion: ${localizacion}
- Objetivo principal: ${objetivo}

Responde en el siguiente formato:

Idea principal:
[Descripcion breve]

Por que funciona:
[Explicacion del potencial]

Recursos necesarios:
[Herramientas o plataformas]

Primeros 3 pasos:
[Acciones concretas]

Consejo extra:
[Tip profesional]
`;

  const completion = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    })
  });

  const data = await completion.json();
  const idea = data.choices[0].message.content;
  res.status(200).json({ idea });
}