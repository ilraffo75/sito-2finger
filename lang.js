/* ═══════════════════════════════════════════════════════════
   SISTEMA BILINGUE (IT / EN) – condiviso da tutte le pagine
   Bilingual system shared across all pages.

   HOW IT WORKS:
   - Every translatable text in the HTML has a data-i18n="key" attribute.
   - This file maps each key to its Italian and English text.
   - The language button swaps all texts at once and remembers the choice.

   TO ADD A NEW TEXT:
   1. In the HTML: <span data-i18n="my_key">Testo italiano</span>
   2. Here: add   my_key: { it: "Testo italiano", en: "English text" }
   ═══════════════════════════════════════════════════════════ */

const I18N = {
  // ── NAV ──
  nav_about:    { it: "Chi sono",       en: "About" },
  nav_games:    { it: "Giochi",         en: "Games" },
  nav_books:    { it: "Libri",          en: "Books" },
  nav_stories:  { it: "Racconti brevi", en: "Short stories" },
  nav_music:    { it: "Musica",         en: "Music" },

  // ── HERO ──
  hero_tag:     { it: "// Game dev · Autore · Fumettista", en: "// Game dev · Author · Comic artist" },
  hero_sub:     {
    it: "Nato nel millenovecentoqualcosa, cresciuto in Brianza.<br>Faccio il tecnico informatico, sviluppo giochi in Unity, scrivo cose demenziali e ogni tanto compongo qualcosa di strano.",
    en: "Born in nineteen-something, raised in Brianza, Italy.<br>I work as an IT technician, build games in Unity, write absurd stories and once in a while compose something strange."
  },
  hero_cta_games:   { it: "Videogiochi",    en: "Video games" },
  hero_cta_books:   { it: "Libri & Fumetti", en: "Books & Comics" },
  hero_cta_stories: { it: "Racconti brevi",  en: "Short stories" },
  stat_games:   { it: "Videogiochi", en: "Video games" },
  stat_books:   { it: "Libri",       en: "Books" },
  stat_ideas:   { it: "Idee strane", en: "Weird ideas" },

  // ── ABOUT ──
  about_title:  { it: "Chi sono", en: "About me" },
  about_p1: {
    it: "Faccio il <strong>tecnico informatico</strong> da quando hanno scoperto l'internet, ma non sono vecchio.",
    en: "I've been an <strong>IT technician</strong> since the internet was discovered — but I'm not old."
  },
  about_p2: {
    it: "Mi piacciono i film e i videogiochi degli anni '90, in particolare le <strong>avventure grafiche</strong>. Ascolto solo musica rock e metal. Ogni tanto compongo.",
    en: "I love '90s movies and video games, especially <strong>point-and-click adventures</strong>. I only listen to rock and metal. Sometimes I compose."
  },
  about_p3: {
    it: "Adoro inventare storie di genere demenziale e ogni tanto faccio qualche disegnino. Sviluppo in <strong>Unity</strong> e scrivo con una tastiera nera.",
    en: "I love making up absurd stories and every so often I do a bit of doodling. I develop in <strong>Unity</strong> and write with a black keyboard."
  },
  about_fact: {
    it: "<strong>Fun fact:</strong> 2finger è il nick che uso per quasi tutto. È nato dopo che mi ruppi 3 dita giocando a calcetto. Durante quel mese di steccatura, giocavo lo stesso ai videogiochi — ma con 2 dita.",
    en: "<strong>Fun fact:</strong> 2finger is the nickname I use for almost everything. It came about after I broke 3 fingers playing five-a-side football. During that month in a splint, I kept playing video games anyway — with just 2 fingers."
  },
  about_link_yt_sub:    { it: "Video e gameplay", en: "Videos and gameplay" },
  about_link_itch_sub:  { it: "Giochi gratis e fumetto interattivo", en: "Free games and interactive comic" },
  about_link_steam_sub: { it: "Il videogioco", en: "The video game" },

  // ── GAMES ──
  games_title:  { it: "Videogiochi", en: "Video games" },
  game_madievals_title: { it: "MADievals<br>L'ascesa di<br>Rusty Steelknee", en: "MADievals<br>The rise of<br>Rusty Steelknee" },
  game_madievals_type: { it: "// Avventura punta-e-clicca · Unity", en: "// Point-and-click adventure · Unity" },
  game_madievals_desc: {
    it: "Il progetto più ambizioso. Ambientato in un medioevo assolutamente inaccurato dal punto di vista storico, guida Rusty Steelknee — indomito cavaliere e cacciatore di reliquie — nella sua folle quest per impadronirsi di una reliquia d'oro nel Regno di Manzasun.<br><br>Se adori la demenzialità delle avventure anni '90 (tipo Monkey Island), non puoi lasciartelo scappare.",
    en: "My most ambitious project. Set in a completely historically inaccurate Middle Ages, guide Rusty Steelknee — fearless knight and relic hunter — on his ridiculous quest for a golden relic in the Kingdom of Manzasun.<br><br>If you love the silliness of '90s adventures (like Monkey Island), you can't miss it."
  },
  faro_title:   { it: "Il Faro", en: "The Lighthouse" },
  faro_sub:     { it: "Avventura testuale · Gratis · 🇮🇹", en: "Text adventure · Free · 🇮🇹" },
  faro_desc: {
    it: "Ti risvegli sul fondo di un dirupo senza ricordare chi sei. L'unica luce nel buio: un vecchio faro sulla scogliera. Sapore 16-bit, enigmi, horror.",
    en: "You wake up at the bottom of a cliff with no memory of who you are. The only light in the dark: an old lighthouse on the cliffs. 16-bit flavour, puzzles, horror."
  },
  faro_versions: {
    it: "Gioca l'avventura interattiva (smartphone/desktop) oppure leggi il racconto liscio.",
    en: "Play the interactive adventure (smartphone/desktop) or read the plain short story."
  },
  faro_story:   { it: "📖 Versione racconto", en: "📖 Story version" },
  boom_title:  { it: "Boom Deck", en: "Boom Deck" },
  boom_sub:    { it: "Gioco di carte · Gratis · Browser · IT/EN", en: "Card game · Free · Browser · IT/EN" },
  boom_desc:   { it: "Metti le carte sulle colonne e falle esplodere arrivando a 10 esatto. Scava in miniera per trovare gemme, compra power up e sfida tutti nella classifica online.", en: "Drop cards on the columns and blow them up by hitting exactly 10. Dig the mine for gems, buy power-ups and take on everyone in the online leaderboard." },
  mg_title:    { it: "MahjonGore", en: "MahjonGore" },
  mg_sub:      { it: "Mahjong horror · Gratis · Browser · IT/EN", en: "Horror mahjong · Free · Browser · IT/EN" },
  mg_desc:     { it: "Strappa le tessere uguali da una lastra di carne viva, ripulisci 180 celle frigo infette e scopri cosa è successo al dottor F. Scelte morali, tre finali e una fattoria di animali ricuciti.", en: "Rip matching tiles out of a slab of living flesh, clean up 180 infected cold cells and find out what happened to Dr. F. Moral choices, three endings and a farm of stitched-up animals." },
  mg_play:     { it: "▶ Gioca", en: "▶ Play" },
  freegames_title: { it: "Giochi gratis", en: "Free games" },
  freegames_sub:   { it: "Giochi gratis su itch.io", en: "Free games on itch.io" },
  freegames_all:   { it: "Tutti i giochi su itch.io →", en: "All games on itch.io →" },

  // ── BOOKS ──
  books_title:  { it: "Libri & Fumetti", en: "Books & Comics" },
  book_fumetto_desc:   { it: "Un coraggioso cavaliere, un cavallo bizzarro, demenzialità medievale.", en: "A brave knight, a bizarre horse, medieval silliness." },
  book_spellbound_desc:{ it: "Lo Spellbound Detective Club · Avventura per ragazzi · 1996.", en: "The Spellbound Detective Club · Adventure for kids · 1996." },
  book_104_desc:       { it: "Sotto lo pseudonimo P. Grone · Il regalo perfetto per chi apprezza il non fare niente.", en: "Under the pen name P. Grone · The perfect gift for those who appreciate doing nothing." },
  book_animale1_desc:  { it: "Libro per bambini · Sagome, rime e colori.", en: "Children's book · Silhouettes, rhymes and colours." },
  book_animale2_desc:  { it: "Libro per bambini · Nuovi animaletti, nuove rime.", en: "Children's book · New little animals, new rhymes." },
  book_link_interactive: { it: "Interattivo", en: "Interactive" },

  // ── MUSIC ──
  music_title:  { it: "Musica", en: "Music" },
  music_sub:    { it: "Perché no? Una canzone su YouTube. Ogni tanto compongo cose.", en: "Why not? A song on YouTube. Every so often I compose things." },
  music_listen: { it: "▶ Ascolta su YouTube", en: "▶ Listen on YouTube" },

  // ── FOOTER ──
  footer_rights: { it: "Brianza, Italia", en: "Brianza, Italy" },

  // ── RACCONTI (index page) ──
  stories_title: { it: "Racconti brevi", en: "Short stories" },
  stories_sub:   { it: "Storie brevi e gratuite di Raffaele \"2finger\" Bonfanti", en: "Free short stories by Raffaele \"2finger\" Bonfanti" },
  story_faro_genre: { it: "Horror", en: "Horror" },
  story_faro_desc:  { it: "Un risveglio nel buio, un vecchio faro e una verità che è meglio non ricordare.", en: "Waking in the dark, an old lighthouse and a truth best left forgotten." },

  // ── READER (topbar controls, shared) ──
  tb_back:      { it: "← 2finger.it", en: "← 2finger.it" },
  tb_stories:   { it: "☰ Racconti", en: "☰ Stories" },
};

/* ── Engine ── */
let __lang = 'it';

function applyLang(lang) {
  __lang = lang;
  document.documentElement.setAttribute('lang', lang);
  // Swap every element carrying a data-i18n key
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[key] && I18N[key][lang] !== undefined) {
      el.innerHTML = I18N[key][lang];
    }
  });
  // Update the flag button label (shows the OTHER language you can switch to)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.textContent = (lang === 'it') ? '🇬🇧 EN' : '🇮🇹 IT';
  });
  // Remember choice for the session, so it carries across pages
  try { sessionStorage.setItem('lang2finger', lang); } catch (e) {}
  // If a page defined a callback (e.g. to rebuild JS-generated lists), call it
  if (typeof window.__onLangChange === 'function') window.__onLangChange();
}

function toggleLang() {
  applyLang(__lang === 'it' ? 'en' : 'it');
}

// On load, restore the remembered language (default: Italian)
function initLang() {
  let saved = 'it';
  try { saved = sessionStorage.getItem('lang2finger') || 'it'; } catch (e) {}
  applyLang(saved);
}
