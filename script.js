const questions = [
  {
    question: "Ton dimanche idéal ressemble plutôt à...",
    options: [
      { letter: "A", text: "Un carnet ouvert, une boisson chaude et le plaisir de décorer ton coin bureau", profile: "A" },
      { letter: "B", text: "Un espace épuré, calme et bien organisé, où chaque détail a sa place", profile: "B" },
      { letter: "C", text: "Une session créative pleine de couleurs, d'idées et de bonne humeur", profile: "C" },
      { letter: "D", text: "Préparer une petite attention, un cadeau ou un souvenir personnalisé", profile: "D" }
    ]
  },
  {
    question: "Quel objet personnalises-tu en premier ?",
    options: [
      { letter: "A", text: "Un carnet, un agenda, des cahiers ou des livres", profile: "A" },
      { letter: "B", text: "Un ordinateur portable, une coque de téléphone ou un objet sobre", profile: "B" },
      { letter: "C", text: "Une gourde, une trousse ou un coin de chambre plein de vie", profile: "C" },
      { letter: "D", text: "Un journal personnalisé, des tirages photo ou une mini-affiche cadeau", profile: "D" }
    ]
  },
  {
    question: "Quelle ambiance visuelle te fait craquer ?",
    options: [
      { letter: "A", text: "Douce, chaleureuse et esprit papeterie", profile: "A" },
      { letter: "B", text: "Clean, moderne et minimaliste", profile: "B" },
      { letter: "C", text: "Joyeuse, expressive et pleine de peps", profile: "C" },
      { letter: "D", text: "Émotionnelle, unique et pleine d'attention", profile: "D" }
    ]
  },
  {
    question: "Pour tes notes ou ton organisation, tu es plutôt...",
    options: [
      { letter: "A", text: "Team repères visuels, étiquettes et pages joliment mises en forme", profile: "A" },
      { letter: "B", text: "Team titres nets, lisible et sans surcharge", profile: "B" },
      { letter: "C", text: "Team petites touches fun qui donnent le sourire en ouvrant le cahier", profile: "C" },
      { letter: "D", text: "Team supports pensés pour garder des souvenirs ou marquer un moment", profile: "D" }
    ]
  },
  {
    question: "Si tu choisis un petit plus aujourd'hui, ce serait...",
    options: [
      { letter: "A", text: "Une planche de stickers papeterie et des étiquettes pour cahiers/livres", profile: "A" },
      { letter: "B", text: "Des stickers discrets et graphiques ou un visuel épuré", profile: "B" },
      { letter: "C", text: "Des planches de stickers colorés ou une mini-affiche pleine d'énergie", profile: "C" },
      { letter: "D", text: "Un carnet personnalisé, des tirages photo ou une création sur mesure", profile: "D" }
    ]
  }
];

const profiles = {
  A: {
    tag: "Profil A",
    title: "L'Esprit Douceur & Papeterie",
    vibe: "Tu aimes l'ambiance cosy des carnets, des bureaux chaleureux et des petits détails qui rendent le quotidien plus agréable.",
    rec: "Les planches de stickers thématiques (bureau, lecture, douceur) et les étiquettes pour cahiers et livres qui allient style et praticité.",
    ctaText: "Voir les stickers & étiquettes",
    ctaHref: "#boutique"
  },
  B: {
    tag: "Profil B",
    title: "La Touche Minimaliste & Soignée",
    vibe: "Tu préfères la clarté, l'équilibre et les créations sobres qui s'intègrent naturellement sans alourdir.",
    rec: "Les stickers épurés, les visuels graphiques et les tirages photo ou mini-affiches à l'esthétique nette.",
    ctaText: "Explorer les modèles épurés",
    ctaHref: "#boutique"
  },
  C: {
    tag: "Profil C",
    title: "La Team Couleur & Bonne Humeur",
    vibe: "Tu veux des créations vivantes, expressives et pleines d'énergie pour mettre du mouvement et du sourire autour de toi.",
    rec: "Les planches de stickers colorées, les mini-affiches dynamiques et les associations créatives pour égayer ton espace.",
    ctaText: "Découvrir les créations colorées",
    ctaHref: "#boutique"
  },
  D: {
    tag: "Profil D",
    title: "Le Créateur d'Attentions & Souvenirs",
    vibe: "Tu aimes offrir ou garder des créations qui ont du sens : anniversaire, événement, souvenir ou commande sur mesure.",
    rec: "Les carnets personnalisés, les tirages photo, les mini-affiches et les créations sur mesure adaptées à l'occasion.",
    ctaText: "Demander une création perso",
    ctaHref: "#sur-mesure"
  }
};

let currentIndex = 0;
const scores = { A: 0, B: 0, C: 0, D: 0 };

const questionArea = document.getElementById("questionArea");0
const questionStep = document.getElementById("questionStep");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const progressBar = document.getElementById("progressBar");
const resultBox = document.getElementById("resultBox");
const restartBtn = document.getElementById("restartBtn");

function renderQuestion() {
  const q = questions[currentIndex];
  questionStep.textContent = `Question ${currentIndex + 1} sur ${questions.length}`;
  questionText.textContent = q.question;
  progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;

  optionsList.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-letter">${opt.letter}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => selectAnswer(opt.profile));
    optionsList.appendChild(btn);
  });
}

function selectAnswer(profileKey) {
  scores[profileKey] += 1;
  currentIndex += 1;

  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function getWinningProfile() {
  const order = ["A", "B", "C", "D"];
  let best = order[0];
  for (const key of order) {
    if (scores[key] > scores[best]) {
      best = key;
    }
  }
  return profiles[best];
}

function showResult() {
  progressBar.style.width = "100%";
  questionArea.style.display = "none";

  const winner = getWinningProfile();
  document.getElementById("resultTag").textContent = winner.tag;
  document.getElementById("resultTitle").textContent = winner.title;
  document.getElementById("resultVibe").textContent = winner.vibe;
  document.getElementById("resultRec").textContent = winner.rec;

  const cta = document.getElementById("resultCta");
  cta.textContent = winner.ctaText;
  cta.href = winner.ctaHref;

  resultBox.classList.add("active");
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  scores.A = 0;
  scores.B = 0;
  scores.C = 0;
  scores.D = 0;
  resultBox.classList.remove("active");
  questionArea.style.display = "block";
  renderQuestion();
});

renderQuestion();
