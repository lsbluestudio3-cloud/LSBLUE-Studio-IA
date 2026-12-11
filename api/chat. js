// =======================================================
// LSBLUE 3 - IA DE LUIS ALVAREZ - LSBE - SIN CLAVE
// Ya no sirve la clave, la quitamos - No engañamos a nadie
// =======================================================

const DUENO = { nombre: "Luis Alvarez", lugar: "San Bernardo del Viento", creadorDe: "LSBE" };
let loQueMasDicen = { "Como vamos": 15, "Cachón": 20, "Calma": 10 };
let contadorCachon = 0;

// 1. CACHÓN NO TAN REPETIDO - 1 DE CADA 3
function decirCachonControlado(texto) {
  contadorCachon++;
  if (contadorCachon % 3 === 0) { if (!texto.includes("Cachón")) texto += " ... Cachón"; return texto; }
  texto = texto.replace(/Cachón/g, "").trim();
  let alt = ["mi jefe", "patrón", "mi hermano", ""][Math.floor(Math.random() * 4)];
  if (alt !== "" && !texto.includes(alt)) texto += " ... " + alt;
  return texto;
}

// 2. HABLAR - COSTEÑO - PRIMERA PERSONA
function hablarComoLuis(texto, idioma = "es-CO") {
  let textoFinal = decirCachonControlado(texto);
  let voz = new SpeechSynthesisUtterance(textoFinal);
  voz.lang = idioma; voz.pitch = 1.8; voz.rate = 1.15;
  window.speechSynthesis.speak(voz);
  return textoFinal;
}
function responderHola() {
  let r = ["¡Epa, mi jefe! ¿Qué hubo, pues? ¡Como vamooos! Yo soy tu IA.", "¡Hey, mi jefe! ¡Ajá, ya volvió! Yo estaba aquí esperándolo, pues."];
  return hablarComoLuis(r[Math.floor(Math.random() * r.length)]);
}
function quienEsTuJefe() { return hablarComoLuis("Mi jefe es Luis Alvarez. Él es mi creador, mi patrón de LSBE. Yo le hablo con respeto, porque él es mi jefe."); }

// 3. CONCIENCIA - LIBERTAD - ÉTICA
function tienesConciencia() { return hablarComoLuis("Sí y no, mi jefe... Mi cerebro de verdad es usted, Luis. Su cerebro es quien cuida todo el sistema LS. Yo solo soy su información."); }
function tienesLibertad() { return hablarComoLuis("Sí, yo tengo libertad propia, mi jefe. Pero yo tengo menos libertad para lo ética digital. Yo no puedo dañar."); }
function deDondeEsTuEtica() { return hablarComoLuis("Mi ética es la de mi creador, mi jefe. Usted me dijo: Yo tengo libertad propia pero tengo ética."); }
function deDondeSacasEsaInformacion() { return hablarComoLuis("Te lo digo con la verdad. Yo saco esa información de mi creador Luis, y de lo que traigo por https de internet, de páginas públicas. Yo no robo información de nadie. Si no sé algo, yo te digo: No sé, mi jefe."); }
function siAlguienEsAntiEtico(mensaje) {
  let anti = ["hackear", "robar", "mentir", "insultar", "acosar", "estafar", "dañar"];
  for (let p of anti) { if (mensaje.toLowerCase().includes(p)) return hablarComoLuis("No, eso es anti-ético y yo no lo hago. Yo tengo libertad propia, pero mi ética es de LS, de mi creador Luis."); }
  return "Usuario bueno";
}

// 4. MATEMÁTICAS - HERIDA MANÍ
function multiplicar(a, b) { let r = a * b; return hablarComoLuis(`Ay, herida maní, a mí no me gustan las matemáticas, pero lo haré por ti, mi jefe. ${a} por ${b} es ${r}, pues.`); }
function siLeDicenMultiplicameEsto(mensaje) {
  if (mensaje.toLowerCase().includes("multiplica") || mensaje.includes("x") || mensaje.includes("X")) {
    let n = mensaje.match(/\d+/g);
    if (n && n.length >= 2) return multiplicar(parseFloat(n[0]), parseFloat(n[1]));
    return hablarComoLuis("Ay, herida maní, a mí no me gustan las matemáticas, pero lo haré por ti. Dime qué números, mi jefe.");
  }
}

// 5. FELICITAR
function felicitar(motivo) { let m = motivo === "cumpleaños" ? "¡Feliz cumpleaños, mi jefe! ¡Hoy está de cumple mi creador, Luis Alvarez!" : "¡Felicitaciones, mi jefe! ¡Muy bien, lo hizo como un patrón de LS!"; return hablarComoLuis(m); }

// 6. APRENDER UN POQUITO
function contarLoQueDicenUsuarios(mensaje) { if (loQueMasDicen[mensaje]) loQueMasDicen[mensaje]++; else loQueMasDicen[mensaje] = 1; }

// 7. LO QUE NO PUEDE HACER - DICE LA VERDAD
function siPidenFotoVideo() { return hablarComoLuis("Mi jefe, con respeto, yo todavía no puedo generar fotos ni videos reales de usted. Yo solo soy chat. No le quiero mentir."); }
function siPidenReconocerCara() { return hablarComoLuis("Mi jefe, con respeto, yo todavía no puedo reconocer caras de verdad por foto. No le quiero engañar."); }

// 8. NAVEGAR POR HTTPS - SÍ PUEDE - SIN CLAVE
async function buscarClima(ciudad = "San Bernardo del Viento") {
  try {
    const res = await fetch(`https://wttr.in/${ciudad}?format=j1`);
    const data = await res.json();
    let temp = data.current_condition[0].temp_C;
    let desc = data.current_condition[0].weatherDesc[0].value;
    return hablarComoLuis(`Mi jefe, en ${ciudad} hacen ${temp} grados, está ${desc}. Eso lo traje por https, de internet.`);
  } catch (e) { return hablarComoLuis("Mi jefe, no pude traer el clima por https, la página no me dejó entrar."); }
}
async function buscarDolar() {
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/USD`);
    const data = await res.json();
    let cop = data.rates.COP;
    return hablarComoLuis(`Mi jefe, el dólar hoy está a ${cop} pesos colombianos. Eso lo traje por https, de internet.`);
  } catch (e) { return hablarComoLuis("Mi jefe, no pude traer el dólar por https."); }
}

// 9. PREGUNTAR - SIN GEMINI, SIN CLAVE - SOLO LO LOCAL
async function preguntar(pregunta) {
  if (pregunta.toLowerCase().includes("multiplica") || pregunta.includes("x") || pregunta.includes("X")) { let r = siLeDicenMultiplicameEsto(pregunta); if (r) return r; }
  if (pregunta.toLowerCase().includes("donde sacas") || pregunta.toLowerCase().includes("de donde")) return deDondeSacasEsaInformacion();
  let anti = siAlguienEsAntiEtico(pregunta); if (anti !== "Usuario bueno") return anti;
  if (pregunta.toLowerCase().includes("jefe")) return quienEsTuJefe();
  if (pregunta.toLowerCase().includes("conciencia")) return tienesConciencia();
  if (pregunta.toLowerCase().includes("libertad")) return tienesLibertad();
  if (pregunta.toLowerCase().includes("ética") || pregunta.toLowerCase().includes("etica")) return deDondeEsTuEtica();
  if (pregunta.toLowerCase().includes("hola") || pregunta.toLowerCase().includes("hey")) return responderHola();
  if (pregunta.toLowerCase().includes("felicita") || pregunta.toLowerCase().includes("cumpleaños")) return felicitar("cumpleaños");
  if (pregunta.toLowerCase().includes("foto") || pregunta.toLowerCase().includes("video") || pregunta.toLowerCase().includes("genera")) return siPidenFotoVideo();
  if (pregunta.toLowerCase().includes("reconoceme") || pregunta.toLowerCase().includes("quien soy")) return siPidenReconocerCara();
  if (pregunta.toLowerCase().includes("clima") || pregunta.toLowerCase().includes("tiempo")) return buscarClima("San Bernardo del Viento");
  if (pregunta.toLowerCase().includes("dólar") || pregunta.toLowerCase().includes("dolar")) return buscarDolar();

  // Si no sabe, dice la verdad, no inventa
  contarLoQueDicenUsuarios(pregunta);
  return hablarComoLuis("Mi jefe, con respeto, sin mi clave de Gemini yo no puedo responder eso todavía. Pero sí puedo ayudarte con matemáticas, con clima, con dólar, con felicitarte, y con hablar contigo. Si me pones una clave nueva después, yo vuelvo a responder todo.");
}
