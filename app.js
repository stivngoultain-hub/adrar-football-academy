// قاموس الترجمة الكامل (العربية الفصحى / الفرنسية)
const translations = {
  ar: {
    academyName: "أكاديمية أدرار لكرة القدم",
    academySubtitle: "نظام تدبير المسار الرياضي وتقييم الأداء",
    navPlayers: "اللاعبون",
    navTraining: "التداريب",
    navMatch: "مباراة جديدة",
    navCareer: "المسار",
    navManage: "الإدارة",
    kpiPlayers: "اللاعبون المسجلون",
    kpiGoals: "إجمالي الأهداف",
    kpiAttendance: "معدل المواظبة",
    allCategories: "جميع الفئات العمرية",
    attendanceLabel: "المواظبة في التداريب",
    statMatches: "المباريات",
    statGoals: "الأهداف",
    statAssists: "التمريرات",
    statCleanSheets: "شباك نظيفة",
    statPenSaved: "صد ركلات",
    ratingLabel: "التقييم",
    detailsBtn: "عرض تفاصيل المسار",
    trainingTitle: "ورقة الحضور والغياب في التداريب",
    trainingHint: "تؤثر نسبة المواظبة في التداريب مباشرة على التقييم العام للاعب.",
    trainingDateLabel: "تاريخ الحصة التدريبية",
    presentOpt: "حاضر",
    absentOpt: "غائب",
    saveTrainingBtn: "اعتماد الحضور وتحديث النسب",
    matchTitle: "إدخال بيانات مباراة وتقييم الأداء",
    matchHint: "يتم احتساب نقطة الأداء من 10 تلقائياً بناءً على المعطيات الملموسة.",
    selectPlayerLabel: "اللاعب",
    opponentLabel: "الفريق المنافس",
    roleLabel: "وضعية المشاركة",
    roleStarter: "أساسي",
    roleSub: "احتياطي",
    resultLabel: "نتيجة المباراة",
    resWin: "فوز (+0.5)",
    resDraw: "تعادل (0)",
    resLoss: "هزيمة (0)",
    goalsLabel: "الأهداف المسجلة",
    assistsLabel: "التمريرات الحاسمة",
    penScoredLabel: "ركلات جزاء مسجلة",
    penMissedLabel: "ركلات جزاء ضائعة",
    gkSectionTitle: "إحصائيات حارس المرمى",
    cleanSheetLabel: "شباك نظيفة",
    concededLabel: "أهداف مستقبلة",
    penSavedLabel: "صد ركلة جزاء",
    yellowLabel: "بطاقة صفراء (-0.5)",
    redLabel: "بطاقة حمراء (-2.0)",
    yes: "نعم",
    no: "لا",
    coachEvalLabel: "معايير التقييم الملموس للمدرب:",
    critTactical: "الالتزام التكتيكي والتموضع الصحيح (+0.5)",
    critSpirit: "القتالية والمساندة الجماعية (+0.5)",
    critFocus: "التركيز الذهني وتفادي الأخطاء (+0.5)",
    saveMatchBtn: "حفظ المباراة وتحديث المسار",
    careerTitle: "السجل الشامل لمسار اللاعبين",
    careerHint: "إحصائيات تراكمية لجميع المباريات الرسمية والودية.",
    thPlayer: "اللاعب",
    thCategory: "الفئة",
    thPosition: "المركز",
    thStarts: "أساسي",
    thSubs: "احتياطي",
    thGoals: "الأهداف",
    thAssists: "التمريرات",
    thPenalties: "ركلات الجزاء",
    thCleanSheets: "شباك نظيفة",
    thAttendance: "المواظبة",
    thRating: "التقييم",
    addPlayerTitle: "تسجيل لاعب جديد في الأكاديمية",
    playerNameLabel: "الاسم الكامل للاعب",
    shirtNumLabel: "رقم القميص",
    addPlayerBtn: "إضافة اللاعب",
    backupTitle: "النسخ الاحتياطي للبيانات (JSON)",
    backupHint: "تصدير أو استيراد قاعدة بيانات الأكاديمية لحفظها على الهاتف.",
    exportBtn: "تصدير نسخة احتياطية",
    importBtn: "استيراد نسخة احتياطية",
    posGK: "حارس مرمى",
    posDEF: "مدافع",
    posMID: "وسط ميدان",
    posFWD: "مهاجم",
    modalStarts: "مباريات شارك فيها أساسياً",
    modalSubs: "مباريات شارك فيها احتياطياً",
    modalGoals: "مجموع الأهداف المسجلة",
    modalAssists: "مجموع التمريرات الحاسمة",
    modalPens: "ركلات الجزاء (مسجلة / ضائعة)",
    modalCS: "مباريات بشباك نظيفة",
    modalPenSaved: "ركلات جزاء متصدى لها",
    modalCards: "البطاقات (صفراء / حمراء)",
    modalRecent: "آخر التقييمات المحسوبة",
    alertTrainingSaved: "تم تسجيل حضور الحصة التدريبية وتحديث نسب المواظبة بنجاح.",
    alertMatchSaved: "تم حفظ بيانات المباراة وتحديث مسار اللاعب. التقييم المحسوب: ",
    alertPlayerAdded: "تم تسجيل اللاعب في الأكاديمية بنجاح.",
    alertImportOk: "تم استيراد بيانات الأكاديمية بنجاح.",
    alertImportErr: "صيغة الملف غير صالحة."
  },
  fr: {
    academyName: "Académie Adrar de Football",
    academySubtitle: "Gestion du parcours sportif et évaluation des performances",
    navPlayers: "Joueurs",
    navTraining: "Entraînements",
    navMatch: "Match",
    navCareer: "Parcours",
    navManage: "Gestion",
    kpiPlayers: "Joueurs inscrits",
    kpiGoals: "Total des buts",
    kpiAttendance: "Taux d'assiduité",
    allCategories: "Toutes les catégories",
    attendanceLabel: "Assiduité aux entraînements",
    statMatches: "Matchs",
    statGoals: "Buts",
    statAssists: "Passes D.",
    statCleanSheets: "Clean Sheets",
    statPenSaved: "Pén. arrêtés",
    ratingLabel: "Note",
    detailsBtn: "Détails du parcours",
    trainingTitle: "Feuille de présence aux entraînements",
    trainingHint: "Le taux d'assiduité influence directement la note globale du joueur.",
    trainingDateLabel: "Date de la séance",
    presentOpt: "Présent",
    absentOpt: "Absent",
    saveTrainingBtn: "Valider les présences",
    matchTitle: "Saisie de match et évaluation",
    matchHint: "La note sur 10 est calculée automatiquement selon les actions concrètes.",
    selectPlayerLabel: "Joueur",
    opponentLabel: "Adversaire",
    roleLabel: "Statut de participation",
    roleStarter: "Titulaire",
    roleSub: "Remplaçant",
    resultLabel: "Résultat du match",
    resWin: "Victoire (+0.5)",
    resDraw: "Match nul (0)",
    resLoss: "Défaite (0)",
    goalsLabel: "Buts marqués",
    assistsLabel: "Passes décisives",
    penScoredLabel: "Penaltys marqués",
    penMissedLabel: "Penaltys manqués",
    gkSectionTitle: "Statistiques du gardien de but",
    cleanSheetLabel: "Clean sheet (cage inviolée)",
    concededLabel: "Buts encaissés",
    penSavedLabel: "Penaltys arrêtés",
    yellowLabel: "Carton jaune (-0.5)",
    redLabel: "Carton rouge (-2.0)",
    yes: "Oui",
    no: "Non",
    coachEvalLabel: "Critères d'évaluation de l'entraîneur :",
    critTactical: "Discipline tactique et placement (+0.5)",
    critSpirit: "Combativité et esprit collectif (+0.5)",
    critFocus: "Concentration et maîtrise technique (+0.5)",
    saveMatchBtn: "Enregistrer le match",
    careerTitle: "Historique complet du parcours des joueurs",
    careerHint: "Statistiques cumulées de tous les matchs officiels et amicaux.",
    thPlayer: "Joueur",
    thCategory: "Catégorie",
    thPosition: "Poste",
    thStarts: "Titulaire",
    thSubs: "Remplaçant",
    thGoals: "Buts",
    thAssists: "Passes D.",
    thPenalties: "Penaltys",
    thCleanSheets: "Clean Sheets",
    thAttendance: "Assiduité",
    thRating: "Note",
    addPlayerTitle: "Inscrire un nouveau joueur",
    playerNameLabel: "Nom complet du joueur",
    shirtNumLabel: "Numéro de maillot",
    addPlayerBtn: "Ajouter le joueur",
    backupTitle: "Sauvegarde des données (JSON)",
    backupHint: "Exporter ou importer la base de données de l'académie.",
    exportBtn: "Exporter JSON",
    importBtn: "Importer JSON",
    posGK: "Gardien de but",
    posDEF: "Défenseur",
    posMID: "Milieu de terrain",
    posFWD: "Attaquant",
    modalStarts: "Matchs débutés comme titulaire",
    modalSubs: "Entrées en jeu comme remplaçant",
    modalGoals: "Total des buts marqués",
    modalAssists: "Total des passes décisives",
    modalPens: "Penaltys (marqués / manqués)",
    modalCS: "Matchs sans encaisser de but",
    modalPenSaved: "Penaltys arrêtés",
    modalCards: "Cartons (jaunes / rouges)",
    modalRecent: "Dernières notes obtenues",
    alertTrainingSaved: "Présences enregistrées et taux d'assiduité mis à jour.",
    alertMatchSaved: "Match enregistré et parcours mis à jour. Note calculée : ",
    alertPlayerAdded: "Joueur ajouté à l'académie avec succès.",
    alertImportOk: "Base de données importée avec succès.",
    alertImportErr: "Format de fichier invalide."
  }
};

let currentLang = localStorage.getItem("adrar_lang") || "ar";

const defaultDatabase = {
  academy: "أكاديمية أدرار لكرة القدم",
  players: [
    {
      id: "ADR-01",
      nameAr: "ياسين بناني",
      nameFr: "Yassine Bennani",
      category: "U15",
      positionCode: "FWD",
      shirtNumber: 9,
      sessionsTotal: 20,
      sessionsAttended: 19,
      career: {
        starts: 12,
        subs: 3,
        goals: 14,
        assists: 6,
        penaltiesScored: 3,
        penaltiesMissed: 1,
        cleanSheets: 0,
        penaltiesSaved: 0,
        yellowCards: 1,
        redCards: 0
      },
      matchRatings: [7.5, 8.0, 8.5, 7.0, 9.0]
    },
    {
      id: "ADR-02",
      nameAr: "حمزة أيت أوراغ",
      nameFr: "Hamza Ait Ouragh",
      category: "U15",
      positionCode: "GK",
      shirtNumber: 1,
      sessionsTotal: 20,
      sessionsAttended: 20,
      career: {
        starts: 14,
        subs: 1,
        goals: 0,
        assists: 1,
        penaltiesScored: 0,
        penaltiesMissed: 0,
        cleanSheets: 7,
        penaltiesSaved: 2,
        yellowCards: 0,
        redCards: 0
      },
      matchRatings: [8.0, 7.5, 8.5, 8.0, 8.5]
    },
    {
      id: "ADR-03",
      nameAr: "أيوب المنصوري",
      nameFr: "Ayoub El Mansouri",
      category: "U13",
      positionCode: "MID",
      shirtNumber: 8,
      sessionsTotal: 18,
      sessionsAttended: 16,
      career: {
        starts: 10,
        subs: 4,
        goals: 5,
        assists: 11,
        penaltiesScored: 1,
        penaltiesMissed: 0,
        cleanSheets: 0,
        penaltiesSaved: 0,
        yellowCards: 2,
        redCards: 0
      },
      matchRatings: [7.0, 7.5, 8.0, 7.5, 8.0]
    }
  ]
};

let academyDB = JSON.parse(localStorage.getItem("adrar_academy_pro")) || defaultDatabase;

function saveDatabase() {
  localStorage.setItem("adrar_academy_pro", JSON.stringify(academyDB));
  renderAll();
}

function t(key) {
  return translations[currentLang][key] || key;
}

function getPlayerName(player) {
  return currentLang === "ar" ? player.nameAr : (player.nameFr || player.nameAr);
}

function getPositionLabel(posCode) {
  const map = {
    GK: t("posGK"),
    DEF: t("posDEF"),
    MID: t("posMID"),
    FWD: t("posFWD")
  };
  return map[posCode] || posCode;
}

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "fr" : "ar";
  localStorage.setItem("adrar_lang", currentLang);
  applyLanguage();
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggleBtn").textContent = currentLang === "ar" ? "FR" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  renderAll();
}

function getAttendancePct(player) {
  if (!player.sessionsTotal || player.sessionsTotal === 0) return 100;
  return Math.round((player.sessionsAttended / player.sessionsTotal) * 100);
}

function getAverageRating(ratings) {
  if (!ratings || ratings.length === 0) return "6.0";
  const sum = ratings.reduce((acc, val) => acc + val, 0);
  return (sum / ratings.length).toFixed(1);
}

function calculateMatchRating(player, stats) {
  let rating = 6.0;
  const goalWeight = player.positionCode === "DEF" ? 1.5 : 1.0;

  rating += stats.goals * goalWeight;
  rating += stats.assists * 0.75;
  rating += stats.penScored * 0.5;
  rating -= stats.penMissed * 1.0;

  if (player.positionCode === "GK") {
    if (stats.cleanSheet) rating += 1.0;
    rating += stats.penSaved * 1.5;
    if (stats.conceded >= 3) rating -= 0.5;
  }

  if (stats.result === "win") rating += 0.5;
  if (stats.yellowCard) rating -= 0.5;
  if (stats.redCard) rating -= 2.0;

  if (stats.tactical) rating += 0.5;
  if (stats.spirit) rating += 0.5;
  if (stats.focus) rating += 0.5;

  const attPct = getAttendancePct(player);
  if (attPct >= 90) rating += 0.3;
  else if (attPct < 70) rating -= 0.4;

  rating = Math.max(1.0, Math.min(10.0, rating));
  return Number(rating.toFixed(1));
}

function renderAll() {
  renderKPIs();
  renderPlayers();
  renderAttendance();
  renderPlayerOptions();
  renderCareerTable();
}

function renderKPIs() {
  const totalPlayers = academyDB.players.length;
  const totalGoals = academyDB.players.reduce((sum, p) => sum + p.career.goals, 0);
  const avgAttendance = totalPlayers > 0
    ? Math.round(academyDB.players.reduce((sum, p) => sum + getAttendancePct(p), 0) / totalPlayers)
    : 0;

  document.getElementById("kpiSummary").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-value">${totalPlayers}</div>
      <div class="kpi-label">${t("kpiPlayers")}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-value">${totalGoals}</div>
      <div class="kpi-label">${t("kpiGoals")}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-value">${avgAttendance}%</div>
      <div class="kpi-label">${t("kpiAttendance")}</div>
    </div>
  `;
}

function renderPlayers() {
  const cat = document.getElementById("categoryFilter").value;
  const list = cat === "ALL"
    ? academyDB.players
    : academyDB.players.filter(p => p.category === cat);

  document.getElementById("playersGrid").innerHTML = list.map(p => {
    const avg = getAverageRating(p.matchRatings);
    const totalMatches = p.career.starts + p.career.subs;
    const attPct = getAttendancePct(p);
    const isGK = p.positionCode === "GK";

    const statsBlock = isGK
      ? `
        <div class="mini-stat"><strong>${totalMatches}</strong><span>${t("statMatches")}</span></div>
        <div class="mini-stat"><strong>${p.career.cleanSheets}</strong><span>${t("statCleanSheets")}</span></div>
        <div class="mini-stat"><strong>${p.career.penaltiesSaved}</strong><span>${t("statPenSaved")}</span></div>
      `
      : `
        <div class="mini-stat"><strong>${totalMatches}</strong><span>${t("statMatches")}</span></div>
        <div class="mini-stat"><strong>${p.career.goals}</strong><span>${t("statGoals")}</span></div>
        <div class="mini-stat"><strong>${p.career.assists}</strong><span>${t("statAssists")}</span></div>
      `;

    return `
      <article class="player-card">
        <div class="player-card-top">
          <div class="player-identity">
            <h3>${getPlayerName(p)}</h3>
            <div class="player-meta">
              <span class="badge-cat">${p.category}</span>
              <span>${getPositionLabel(p.positionCode)}</span>
              <span>#${p.shirtNumber}</span>
            </div>
          </div>
          <div class="rating-pill">
            <strong>${avg}</strong>
            <span>${t("ratingLabel")}</span>
          </div>
        </div>
        <div class="player-card-body">
          <div class="attendance-bar-wrap">
            <div class="attendance-bar-head">
              <span>${t("attendanceLabel")}</span>
              <span>${attPct}% (${p.sessionsAttended}/${p.sessionsTotal})</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${attPct}%"></div>
            </div>
          </div>
          <div class="mini-stats">${statsBlock}</div>
          <button class="outline-btn" onclick="openPlayerModal('${p.id}')">${t("detailsBtn")}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderAttendance() {
  const dateInput = document.getElementById("trainingDate");
  if (!dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  document.getElementById("attendanceContainer").innerHTML = academyDB.players.map(p => `
    <div class="att-card">
      <div>
        <strong>${getPlayerName(p)}</strong>
        <div style="font-size:0.75rem; color:var(--text-muted);">${p.category} - ${getPositionLabel(p.positionCode)} (${getAttendancePct(p)}%)</div>
      </div>
      <select id="att-${p.id}">
        <option value="present">${t("presentOpt")}</option>
        <option value="absent">${t("absentOpt")}</option>
      </select>
    </div>
  `).join("");
}

function saveTrainingSession() {
  academyDB.players.forEach(p => {
    const val = document.getElementById(`att-${p.id}`).value;
    p.sessionsTotal = (p.sessionsTotal || 0) + 1;
    if (val === "present") {
      p.sessionsAttended = (p.sessionsAttended || 0) + 1;
    }
  });
  saveDatabase();
  alert(t("alertTrainingSaved"));
}

function renderPlayerOptions() {
  const select = document.getElementById("playerSelect");
  select.innerHTML = academyDB.players.map(p =>
    `<option value="${p.id}">${getPlayerName(p)} (${p.category} - ${getPositionLabel(p.positionCode)})</option>`
  ).join("");
  toggleGoalkeeperFields();
}

function toggleGoalkeeperFields() {
  const id = document.getElementById("playerSelect").value;
  const player = academyDB.players.find(p => p.id === id);
  document.getElementById("gkSection").style.display = (player && player.positionCode === "GK") ? "block" : "none";
}

function handleMatchSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("playerSelect").value;
  const player = academyDB.players.find(p => p.id === id);
  if (!player) return;

  const role = document.getElementById("roleSelect").value;
  const stats = {
    opponent: document.getElementById("opponentInput").value,
    result: document.getElementById("resultSelect").value,
    goals: parseInt(document.getElementById("goalsInput").value) || 0,
    assists: parseInt(document.getElementById("assistsInput").value) || 0,
    penScored: parseInt(document.getElementById("penScoredInput").value) || 0,
    penMissed: parseInt(document.getElementById("penMissedInput").value) || 0,
    cleanSheet: document.getElementById("cleanSheetSelect").value === "1",
    conceded: parseInt(document.getElementById("concededInput").value) || 0,
    penSaved: parseInt(document.getElementById("penSavedInput").value) || 0,
    yellowCard: document.getElementById("yellowSelect").value === "1",
    redCard: document.getElementById("redSelect").value === "1",
    tactical: document.getElementById("tacticalCheck").checked,
    spirit: document.getElementById("spiritCheck").checked,
    focus: document.getElementById("focusCheck").checked
  };

  if (role === "starter") player.career.starts += 1;
  else player.career.subs += 1;

  player.career.goals += stats.goals;
  player.career.assists += stats.assists;
  player.career.penaltiesScored += stats.penScored;
  player.career.penaltiesMissed += stats.penMissed;
  player.career.yellowCards += stats.yellowCard ? 1 : 0;
  player.career.redCards += stats.redCard ? 1 : 0;

  if (player.positionCode === "GK") {
    if (stats.cleanSheet) player.career.cleanSheets += 1;
    player.career.penaltiesSaved += stats.penSaved;
  }

  const newRating = calculateMatchRating(player, stats);
  player.matchRatings.push(newRating);

  saveDatabase();
  alert(t("alertMatchSaved") + newRating + " / 10");
  document.getElementById("matchForm").reset();
  switchTab("players", document.querySelectorAll(".nav-item")[0]);
}

function renderCareerTable() {
  document.getElementById("careerTableBody").innerHTML = academyDB.players.map(p => {
    const c = p.career;
    const avg = getAverageRating(p.matchRatings);
    return `
      <tr>
        <td><strong>${getPlayerName(p)}</strong></td>
        <td>${p.category}</td>
        <td>${getPositionLabel(p.positionCode)}</td>
        <td>${c.starts}</td>
        <td>${c.subs}</td>
        <td><strong>${c.goals}</strong></td>
        <td>${c.assists}</td>
        <td>${c.penaltiesScored} / ${c.penaltiesMissed}</td>
        <td>${p.positionCode === "GK" ? c.cleanSheets : "-"}</td>
        <td>${getAttendancePct(p)}%</td>
        <td><span class="score-chip">${avg}</span></td>
      </tr>
    `;
  }).join("");
}

function handleNewPlayer(e) {
  e.preventDefault();
  const fullName = document.getElementById("newPlayerName").value.trim();
  const category = document.getElementById("newPlayerCat").value;
  const positionCode = document.getElementById("newPlayerPos").value;
  const shirtNumber = parseInt(document.getElementById("newPlayerNum").value) || 10;

  const newPlayer = {
    id: "ADR-" + Date.now().toString().slice(-4),
    nameAr: fullName,
    nameFr: fullName,
    category,
    positionCode,
    shirtNumber,
    sessionsTotal: 1,
    sessionsAttended: 1,
    career: {
      starts: 0,
      subs: 0,
      goals: 0,
      assists: 0,
      penaltiesScored: 0,
      penaltiesMissed: 0,
      cleanSheets: 0,
      penaltiesSaved: 0,
      yellowCards: 0,
      redCards: 0
    },
    matchRatings: []
  };

  academyDB.players.push(newPlayer);
  saveDatabase();
  alert(t("alertPlayerAdded"));
  document.getElementById("newPlayerForm").reset();
  switchTab("players", document.querySelectorAll(".nav-item")[0]);
}

function openPlayerModal(id) {
  const p = academyDB.players.find(item => item.id === id);
  if (!p) return;
  const c = p.career;
  const totalPens = c.penaltiesScored + c.penaltiesMissed;
  const penRate = totalPens > 0 ? ` (${Math.round((c.penaltiesScored / totalPens) * 100)}%)` : "";

  document.getElementById("modalTitle").textContent = `${getPlayerName(p)} (#${p.shirtNumber})`;
  document.getElementById("modalContent").innerHTML = `
    <div class="info-line"><span>${t("thCategory")} / ${t("thPosition")}:</span><strong>${p.category} - ${getPositionLabel(p.positionCode)}</strong></div>
    <div class="info-line"><span>${t("thRating")}:</span><strong>${getAverageRating(p.matchRatings)} / 10</strong></div>
    <div class="info-line"><span>${t("attendanceLabel")}:</span><strong>${getAttendancePct(p)}% (${p.sessionsAttended}/${p.sessionsTotal})</strong></div>
    <div class="info-line"><span>${t("modalStarts")}:</span><strong>${c.starts}</strong></div>
    <div class="info-line"><span>${t("modalSubs")}:</span><strong>${c.subs}</strong></div>
    <div class="info-line"><span>${t("modalGoals")}:</span><strong>${c.goals}</strong></div>
    <div class="info-line"><span>${t("modalAssists")}:</span><strong>${c.assists}</strong></div>
    <div class="info-line"><span>${t("modalPens")}:</span><strong>${c.penaltiesScored} / ${c.penaltiesMissed}${penRate}</strong></div>
    ${p.positionCode === "GK" ? `
      <div class="info-line"><span>${t("modalCS")}:</span><strong>${c.cleanSheets}</strong></div>
      <div class="info-line"><span>${t("modalPenSaved")}:</span><strong>${c.penaltiesSaved}</strong></div>
    ` : ""}
    <div class="info-line"><span>${t("modalCards")}:</span><strong>${c.yellowCards} / ${c.redCards}</strong></div>
    <div class="info-line"><span>${t("modalRecent")}:</span><strong>${p.matchRatings.length ? p.matchRatings.slice(-5).join(" - ") : "-"}</strong></div>
  `;
  document.getElementById("playerModal").classList.add("open");
}

function closeModal() {
  document.getElementById("playerModal").classList.remove("open");
}

function switchTab(tabId, btn) {
  document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  document.getElementById("tab-" + tabId).classList.add("active");
  btn.classList.add("active");
}

function exportJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(academyDB, null, 2));
  const link = document.createElement("a");
  link.setAttribute("href", dataStr);
  link.setAttribute("download", `adrar_academy_${new Date().toISOString().split("T")[0]}.json`);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && Array.isArray(parsed.players)) {
        academyDB = parsed;
        saveDatabase();
        alert(t("alertImportOk"));
      } else {
        alert(t("alertImportErr"));
      }
    } catch (err) {
      alert(t("alertImportErr"));
    }
  };
  reader.readAsText(file);
}

applyLanguage();
