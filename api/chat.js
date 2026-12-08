export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  const msg = ((req.body || {}).message || '').toLowerCase();
  let reply = "Te escucho. Cuéntame qué app quieres crear y te ayudo paso a paso, sin código.";
  if (msg.includes('hola')) reply = "Hola, qué bueno verte en LS Blue Studio. ¿Qué app quieres crear hoy?";
  if (msg.includes('juego')) reply = "Vamos a hacer un juego. ¿De qué quieres el juego? ¿De Ave de Fuego, de carreras o de adivinar?";
  if (msg.includes('programar') || msg.includes('codigo') || msg.includes('código') || msg.includes('error')) reply = "Te ayudo con tu código. Mándame tu archivo y yo lo reviso, te digo dónde está el error y cómo arreglarlo paso a paso.";
  if (msg.includes('triste') || msg.includes('solo') || msg.includes('mal')) reply = "Te entiendo, no estás solo. Cuéntame qué pasó, te escucho sin juzgarte.";
  return res.status(200).json({ reply });
      }
