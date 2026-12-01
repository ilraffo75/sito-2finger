/* ═══════════════════════════════════════════════════════════
   SISTEMA VOTI A STELLE (1–5) – condiviso, basato su Firebase Firestore
   Shared star-rating system backed by Firebase Firestore.

   COME FUNZIONA / HOW IT WORKS:
   - Ogni racconto ha un documento in Firestore con: sum (somma voti) e count (n. votanti).
   - Ogni visitatore ha un ID anonimo casuale salvato sul suo dispositivo.
   - Il singolo voto del visitatore è salvato in una sotto-raccolta, così può cambiarlo
     senza aumentare il conteggio: si sottrae il vecchio voto e si aggiunge il nuovo.
   - Nessun login, nessuna mail: solo un codice casuale anonimo.

   Non serve modificare questo file per aggiungere un racconto.
   ═══════════════════════════════════════════════════════════ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, doc, getDoc, setDoc, runTransaction
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAEC2wjsx3bikel4Zery_CivMcV-G7SQxM",
  authDomain: "voti-2finger.firebaseapp.com",
  projectId: "voti-2finger",
  storageBucket: "voti-2finger.firebasestorage.app",
  messagingSenderId: "701759602106",
  appId: "1:701759602106:web:80d520cfe833b8fcceb183"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ── Identificativo anonimo del visitatore (salvato sul dispositivo) ── */
function getVoterId() {
  let id = null;
  try { id = localStorage.getItem('voter2finger'); } catch (e) {}
  if (!id) {
    id = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem('voter2finger', id); } catch (e) {}
  }
  return id;
}

/* ── Legge la media di un racconto: ritorna { avg, count } ── */
export async function getRating(storyId) {
  try {
    const snap = await getDoc(doc(db, 'ratings', storyId));
    if (snap.exists()) {
      const d = snap.data();
      const count = d.count || 0;
      const sum = d.sum || 0;
      return { avg: count ? sum / count : 0, count: count };
    }
  } catch (e) { console.warn('getRating', e); }
  return { avg: 0, count: 0 };
}

/* ── Legge il voto già dato dal visitatore per questo racconto (o null) ── */
export async function getMyVote(storyId) {
  try {
    const snap = await getDoc(doc(db, 'ratings', storyId, 'votes', getVoterId()));
    if (snap.exists()) return snap.data().value || null;
  } catch (e) { console.warn('getMyVote', e); }
  return null;
}

/* ── Registra o aggiorna il voto. Ritorna la nuova { avg, count } ── */
export async function castVote(storyId, value) {
  const voterId = getVoterId();
  const ratingRef = doc(db, 'ratings', storyId);
  const voteRef = doc(db, 'ratings', storyId, 'votes', voterId);

  await runTransaction(db, async (tx) => {
    const ratingSnap = await tx.get(ratingRef);
    const voteSnap = await tx.get(voteRef);

    let sum = 0, count = 0;
    if (ratingSnap.exists()) {
      sum = ratingSnap.data().sum || 0;
      count = ratingSnap.data().count || 0;
    }

    if (voteSnap.exists()) {
      // Voto già presente: sostituisco (tolgo il vecchio, aggiungo il nuovo)
      const old = voteSnap.data().value || 0;
      sum = sum - old + value;
      // count invariato: è sempre la stessa persona
    } else {
      // Primo voto di questo visitatore
      sum = sum + value;
      count = count + 1;
    }

    tx.set(ratingRef, { sum: sum, count: count }, { merge: true });
    tx.set(voteRef, { value: value }, { merge: true });
  });

  return await getRating(storyId);
}

/* ── Costruisce l'interfaccia a stelle dentro un contenitore dato ──
   containerEl: elemento dove iniettare le stelle
   storyId: id univoco del racconto (es. "il-faro")
*/
export async function initStarWidget(containerEl, storyId) {
  containerEl.innerHTML =
    '<div class="vote-eyebrow">Ti è piaciuto?</div>' +
    '<div class="vote-heading">Dai il tuo voto</div>' +
    '<div class="vote-stars" id="voteStars">' +
      [1,2,3,4,5].map(n => '<span class="vote-star" data-v="'+n+'">★</span>').join('') +
    '</div>' +
    '<div class="vote-msg" id="voteMsg">Caricamento…</div>';

  const stars = containerEl.querySelectorAll('.vote-star');
  const msg = containerEl.querySelector('#voteMsg');
  let myVote = null;
  let busy = false;

  function paint(n) { stars.forEach(s => s.classList.toggle('on', +s.dataset.v <= n)); }
  function clearHover() { paint(myVote || 0); }

  // Stato iniziale: leggo il mio eventuale voto
  myVote = await getMyVote(storyId);
  paint(myVote || 0);
  msg.innerHTML = myVote
    ? 'Hai votato <strong>' + myVote + ' stelle</strong> — puoi cambiare quando vuoi'
    : 'Passa il mouse e clicca una stella';

  stars.forEach(s => {
    s.addEventListener('mouseenter', () => { if (!busy) paint(+s.dataset.v); });
    s.addEventListener('mouseleave', clearHover);
    s.addEventListener('click', async () => {
      if (busy) return;
      const v = +s.dataset.v;
      busy = true;
      msg.textContent = 'Invio…';
      try {
        await castVote(storyId, v);
        myVote = v;
        paint(v);
        msg.innerHTML = 'Grazie! Hai votato <strong>' + v + ' stelle</strong> — puoi cambiare quando vuoi';
      } catch (e) {
        console.warn('castVote', e);
        msg.textContent = 'Ops, qualcosa è andato storto. Riprova più tardi.';
      }
      busy = false;
    });
  });
}
