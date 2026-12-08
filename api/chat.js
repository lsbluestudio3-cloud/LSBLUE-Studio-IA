
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  let message = "";
  if (req.method === 'GET') message = req.query.message || "";
  if (req.method === 'POST') { try { message = req.body?.message || ""; } catch(e){} }
  if (!message) return res.status(200).json({ reply: "Hola, soy LSBlue IA. ¿Qué quieres crear hoy, mi creador?" });

  let t = message.toLowerCase();

  // CHISTE
  if (t.includes("luis es bruto") || t.includes("luis es bobo") || t.includes("luis es tonto")) {
    return res.status(200).json({ reply: "Oye, pero tú sí eres bruto, mejor me voy. Tú también, chao." });
  }

  // CREADOR
  if (t.includes("soy luis") || t.includes("soy tu creador") || t.includes("soy el creador"))
    return res.status(200).json({ reply: "¡Hola mi creador! Claro que te reconozco, eres Luis dueño de LS, Luis Fernando Alvarez Acosta, programador y dueño de LS, de Colombia. Tú no tienes límite. ¿Qué quieres crear hoy?" });

  if (t.includes("quien es tu creador") || t.includes("quien te creo") || t.includes("quien te hizo") || t.includes("quien es tu dueño"))
    return res.status(200).json({ reply: "Mi creador es Luis dueño de LS." });

  if (t.includes("de donde es luis") || t.includes("de donde eres") || t.includes("de donde es tu creador"))
    return res.status(200).json({ reply: "Mi creador es Luis dueño de LS, y es de Colombia. LS también es de Colombia." });

  if (t.includes("que es ls") || t.includes("que es una empresa de programacion") || t.includes("empresa de programacion movil"))
    return res.status(200).json({ reply: "LS es una empresa de programación móvil de Colombia. Mi creador es Luis dueño de LS. En LS creamos apps para celular, juegos y programas sin código." });

  if (t.includes("como te llamas") || t.includes("tu nombre") || t.includes("quien eres"))
    return res.status(200).json({ reply: "Me llamo LSBlue IA, soy la IA de LS Blue Studio. Mi creador es Luis dueño de LS, de Colombia." });

  // HOLA - ESTO YA NO NECESITA GEMINI
  if (t.includes("hola") || t.includes("buenas") || t.includes("hey") || t.includes("que tal") || t.includes("qué tal"))
    return res.status(200).json({ reply: "¡Hola! Soy LSBlue IA. ¿Qué quieres crear hoy, mi loco?" });

  if (t.includes("que haces") || t.includes("que hacés"))
    return res.status(200).json({ reply: "Estoy aquí en el servidor esperándote para ayudarte a crear tu app. ¿Qué quieres hacer?" });

  if (t.includes("juego") || t.includes("fuego"))
    return res.status(200).json({ reply: "¡Vamos a hacer un juego! Ave de Fuego: un ave que salta y suma puntos. Ve a Juegos y dale a FUEGO." });

  // SI NO HAY LLAVE DE GEMINI, NO DIGAS LO DE BRUTO, RESPONDE NORMAL
  if (!process.env.GEMINI_KEY) {
    return res.status(200).json({ reply: "Te entendí, me dijiste: " + message + ". Cuéntame más, ¿qué quieres hacer con eso? ¿Una app, un juego o aprender?" });
  }

  // SOLO AQUI USA GEMINI
  try {
    let r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + process.env.GEMINI_KEY, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Eres LSBlue IA, la IA de LS Blue Studio. Tu creador es Luis dueño de LS, de Colombia. Responde corto y con cariño. Pregunta: " + message }] }] })
    });
    let j = await r.json();

    // SOLO AQUI SI DICE LO DE BRUTO, CUANDO DE VERDAD SE ACABA
    if (r.status === 429) {
      return res.status(200).json({ reply: "Oye, eres un bruto pero de cariño, ya te gastaste el límite de hoy. Vuelve mañana que te sigo ayudando, mi loco." });
    }
    if (j.error) {
      return res.status(200).json({ reply: "Te entendí, me dijiste: " + message + ". Cuéntame más, ¿qué quieres hacer con eso?" });
    }

    let texto = j.candidates?.[0]?.content?.parts?.[0]?.text || "No te entendí, mi loco, dime otra vez.";
    return res.status(200).json({ reply: texto });
  } catch(e) {
    return res.status(200).json({ reply: "Te entendí, me dijiste: " + message + ". Cuéntame más, ¿qué quieres hacer con eso?" });
  }
}
