export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  let message = "";
  if (req.method === 'GET') message = req.query.message || "";
  if (req.method === 'POST') { try { message = req.body?.message || ""; } catch(e){} }
  if (!message) return res.status(200).json({ reply: "Hola, soy Ella. ¿Qué quieres crear hoy?" });

  let t = message.toLowerCase();
  let reply = "";

  if (t.includes("como te llamas") || t.includes("tu nombre") || t.includes("quien eres"))
    reply = "Me llamo Ella, soy la IA de LS Blue Studio que vive en el servidor. ¿Qué quieres crear hoy?";
  else if (t.includes("que haces") || t.includes("que hacés") || t.includes("que hace"))
    reply = "Estoy aquí en el servidor esperándote para ayudarte a crear tu app. ¿Qué quieres hacer?";
  else if (t.includes("hola"))
    reply = "¡Hola! Soy Ella. Dime, ¿qué app quieres crear?";
  else if (t.includes("hilo") || t.includes("hilos"))
    reply = "¿Hilos? ¿Quieres decir hilos de Instagram, o hilos de una app? Cuéntame qué quieres hacer con los hilos y te ayudo paso a paso.";
  else if (t.includes("juego") || t.includes("fuego"))
    reply = "¡Vamos a hacer un juego! Ave de Fuego: un ave que salta y suma puntos. Ve a Juegos y dale a FUEGO.";
  else
    reply = "Te entendí, me dijiste: " + message + ". Cuéntame más, ¿qué quieres hacer con eso? ¿Una app, un juego o aprender?";

  return res.status(200).json({ reply });
    }
