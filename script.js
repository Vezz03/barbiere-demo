/*
  JavaScript = il COMPORTAMENTO della pagina (cosa succede quando clicchi, ecc.).
*/

// Numero WhatsApp del negozio: prefisso 39 + numero, senza spazi né "+".
// È un numero FINTO: quando fai il sito per un cliente vero, metti il suo.
const NUMERO_WHATSAPP = "390000000000";

// --- 1. Menu a tendina su telefono ---
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  const aperto = nav.classList.toggle("aperto");
  toggle.setAttribute("aria-expanded", aperto);
});

// Quando clicchi un link del menu, il menu si richiude
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("aperto"));
});

// --- 2. Evidenzia il giorno di oggi negli orari ---
// getDay() restituisce 0 = domenica, 1 = lunedì, ... 6 = sabato
const oggi = new Date().getDay();
const rigaOggi = document.querySelector(`.hours li[data-day="${oggi}"]`);
if (rigaOggi) rigaOggi.classList.add("oggi");

// --- 3. Anno automatico nel footer ---
document.getElementById("year").textContent = new Date().getFullYear();

// --- 4. Prenotazione: costruisce il messaggio e apre WhatsApp ---
const form = document.getElementById("booking-form");
const messaggio = document.getElementById("booking-msg");

// Non si può prenotare nel passato: la data minima è oggi
// ("sv-SE" è un trucco: dà la data nel formato AAAA-MM-GG che serve al campo data)
form.giorno.min = new Date().toLocaleDateString("sv-SE");

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // blocca il ricaricamento della pagina

  const dati = new FormData(form);
  // "T00:00" fa leggere la data nel fuso orario italiano, non in quello di Londra
  const giorno = new Date(dati.get("giorno") + "T00:00");

  // Lunedì (1) e domenica (0) siamo chiusi
  if (giorno.getDay() === 0 || giorno.getDay() === 1) {
    messaggio.textContent = "Domenica e lunedì siamo chiusi, scegli un altro giorno 🙂";
    return;
  }

  const dataLeggibile = giorno.toLocaleDateString("it-IT", {
    weekday: "long", day: "numeric", month: "long",
  });

  const testo =
    `Ciao! Sono ${dati.get("nome")}. ` +
    `Vorrei prenotare: ${dati.get("servizio")}, ` +
    `${dataLeggibile} alle ${dati.get("ora")}. È disponibile?`;

  if (NUMERO_WHATSAPP === "390000000000") {
    // Modalità demo: mostriamo il messaggio invece di aprire WhatsApp
    messaggio.textContent = `Demo — messaggio che verrebbe inviato: "${testo}"`;
    return;
  }

  // encodeURIComponent trasforma spazi e accenti in un formato valido per i link
  window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(testo)}`, "_blank");
  messaggio.textContent = "Si sta aprendo WhatsApp…";
});
