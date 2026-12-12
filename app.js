import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, updateDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// =========================================================================
// 1. إعدادات FIREBASE الخاصة بأكاديمية أدرار (عوض القيم بمشروعك في Firebase)
// =========================================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

let db = null;
let auth = null;
let isFirebaseConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY";

if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

// =========================================================================
// 2. قاموس الترجمة الكامل (العربية الفصحى / الفرنسية)
// =========================================================================
const i18n = {
  ar: {
    academyName: "أكاديمية أدرار لكرة القدم",
    academySubtitle: "المنصة الرسمية لتتبع المسار وتقييم الأداء",
    roleViewer: "وضع الاطلاع",
    roleAdmin: "صلاحية المسؤول",
    navDashboard: "لوحة القيادة",
    navTraining: "التداريب",
    navCareer: "سجل المسار",
    navMatch: "+ مباراة",
    navManage: "الإدارة",
    kpiPlayers: "اللاعبون المسجلون",
    kpiGoals: "إجمالي الأهداف",
    kpiAttendance: "معدل المواظبة",
    allCategories: "جميع الفئات العمرية",
    searchPlaceholder: "بحث باسم اللاعب أو الرقم...",
    attrMatches: "مباريات",
    attrGoals: "أهداف",
    attrAssists: "تمريرات",
    attrAtt: "مواظبة",
    attrStarts: "أساسي",
    attrPens: "جزاء",
    attrCS: "شباك نظيفة",
    attrPenSaved: "صد جزاء",
    detailsBtn: "بطاقة المسار الكاملة",
    trainingTitle: "سجل المواظبة والحضور في التداريب",
    trainingSubtitle: "نسبة الحضور في التداريب تنعكس مباشرة على مؤشر الجاهزية والتقييم العام.",
    sessionDateLabel: "تاريخ الحصة التدريبية",
    presentOpt: "حاضر",
    absentOpt: "غائب",
    saveAttendanceBtn: "اعتماد الحضور وتحديث السجل السحابي",
    thPlayer: "اللاعب",
    thCategory: "الفئة",
    thPosition: "المركز",
    thSessionsAtt: "الحصص الحاضرة",
    thSessionsTot: "مجموع الحصص",
    thAttRate: "نسبة المواظبة",
    thStarts: "أساسي",
    thSubs: "احتياطي",
    thGoals: "الأهداف",
    thAssists: "التمريرات",
    thPenalties: "ركلات الجزاء",
    thCleanSheets: "شباك نظيفة",
    thRating: "التقييم",
    careerTitle: "السجل الإحصائي لمسار اللاعبين",
    careerSubtitle: "بيانات دقيقة ومحدثة لحظياً لجميع عناصر الأكاديمية.",
    matchTitle: "إدخال ورقة مباراة وتقييم الأداء",
    matchSubtitle: "يتم احتساب التقييم تلقائياً بناءً على الأداء الفعلي والالتزام في الملعب.",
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
    saveMatchBtn: "حفظ المباراة ونشر التحديث",
    addPlayerTitle: "إضافة لاعب جديد وبطاقته الشخصية",
    playerNameArLabel: "الاسم الكامل (بالعربية)",
    playerNameFrLabel: "الاسم الكامل (بالفرنسية)",
    shirtNumLabel: "رقم القميص",
    playerPhotoLabel: "صورة اللاعب (تُضغط تلقائياً للبطاقة)",
    addPlayerBtn: "إضافة اللاعب ونشر البطاقة",
    posGK: "حارس مرمى",
    posDEF: "مدافع",
    posMID: "وسط ميدان",
    posFWD: "مهاجم",
    authTitle: "بوابة أمن النظام - دخول المسؤول",
    authDesc: "تتيح هذه البوابة لمدير النظام إدخال وتعديل بيانات اللاعبين والمباريات، بينما تبقى البيانات متاحة للاطلاع للرئيس والنائب والمدرب.",
    emailLabel: "البريد الإلكتروني",
    passLabel: "كلمة المرور",
    loginBtn: "تسجيل الدخول كمسؤول",
    loggedInMsg: "أنت متصل الآن بصلاحيات المسؤول الكاملة.",
    logoutBtn: "تسجيل الخروج والعودة لوضع الاطلاع",
    modalStarts: "مباريات شارك فيها أساسياً",
    modalSubs: "مباريات شارك فيها احتياطياً",
    modalGoals: "مجموع الأهداف المسجلة",
    modalAssists: "مجموع التمريرات الحاسمة",
    modalPens: "ركلات الجزاء (مسجلة / ضائعة)",
    modalCS: "مباريات بشباك نظيفة",
    modalPenSaved: "ركلات جزاء متصدى لها",
    modalCards: "البطاقات (صفراء / حمراء)",
    modalRecent: "آخر التقييمات المحسوبة"
  },
  fr: {
    academyName: "Académie Adrar de Football",
    academySubtitle: "Plateforme officielle de suivi du parcours et des performances",
    roleViewer: "Mode Consultation",
    roleAdmin: "Administrateur",
    navDashboard: "Tableau de bord",
    navTraining: "Entraînements",
    navCareer: "Parcours",
    navMatch: "+ Match",
    navManage: "Gestion",
    kpiPlayers: "Joueurs inscrits",
    kpiGoals: "Total des buts",
    kpiAttendance: "Taux d'assiduité",
    allCategories: "Toutes les catégories",
    searchPlaceholder: "Rechercher par nom ou numéro...",
    attrMatches: "Matchs",
    attrGoals: "Buts",
    attrAssists: "Passes D.",
    attrAtt: "Assiduité",
    attrStarts: "Titulaire",
    attrPens: "Penaltys",
    attrCS: "Clean Sheets",
    attrPenSaved: "Pén. arrêtés",
    detailsBtn: "Fiche complète du parcours",
    trainingTitle: "Registre de présence aux entraînements",
    trainingSubtitle: "Le taux d'assiduité influence directement la note globale du joueur.",
    sessionDateLabel: "Date de la séance",
    presentOpt: "Présent",
    absentOpt: "Absent",
    saveAttendanceBtn: "Valider et publier sur le cloud",
    thPlayer: "Joueur",
    thCategory: "Catégorie",
    thPosition: "Poste",
    thSessionsAtt: "Séances présentes",
    thSessionsTot: "Total séances",
    thAttRate: "Assiduité",
    thStarts: "Titulaire",
    thSubs: "Remplaçant",
    thGoals: "Buts",
    thAssists: "Passes D.",
    thPenalties: "Penaltys",
    thCleanSheets: "Clean Sheets",
    thRating: "Note",
    careerTitle: "Historique statistique du parcours",
    careerSubtitle: "Données précises et synchronisées en temps réel.",
    matchTitle: "Saisie de match et évaluation",
    matchSubtitle: "La note sur 10 est calculée automatiquement selon les actions réelles.",
    selectPlayerLabel: "Joueur",
    opponentLabel: "Adversaire",
    roleLabel: "Statut",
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
    gkSectionTitle: "Statistiques du gardien",
    cleanSheetLabel: "Clean sheet",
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
    saveMatchBtn: "Enregistrer et publier",
    addPlayerTitle: "Ajouter un nouveau joueur",
    playerNameArLabel: "Nom complet (Arabe)",
    playerNameFrLabel: "Nom complet (Français)",
    shirtNumLabel: "Numéro de maillot",
    playerPhotoLabel: "Photo du joueur (optimisée automatiquement)",
    addPlayerBtn: "Ajouter et publier la carte",
    posGK: "Gardien de but",
    posDEF: "Défenseur",
    posMID: "Milieu de terrain",
    posFWD: "Attaquant",
    authTitle: "Portail Sécurisé - Accès Administrateur",
    authDesc: "Cet espace permet à l'administrateur de gérer les données. Le président, le vice-président et l'entraîneur ont un accès direct en consultation.",
    emailLabel: "Adresse e-mail",
    passLabel: "Mot de passe",
    loginBtn: "Se connecter",
    loggedInMsg: "Vous êtes connecté avec les droits d'administrateur.",
    logoutBtn: "Se déconnecter",
    modalStarts: "Matchs débutés comme titulaire",
    modalSubs: "Entrées en jeu comme remplaçant",
    modalGoals: "Total des buts marqués",
    modalAssists: "Total des passes décisives",
    modalPens: "Penaltys (marqués / manqués)",
    modalCS: "Matchs sans encaisser de but",
    modalPenSaved: "Penaltys arrêtés",
    modalCards: "Cartons (jaunes / rouges)",
    modalRecent: "Dernières notes obtenues"
  }
};

let currentLang = localStorage.getItem("adrar_lang") || "ar";
let isAdmin = false;
let compressedPhotoBase64 = "";

// صورة افتراضية أنيقة للاعبين بدون صورة
const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' fill='%230f172a'/><circle cx='60' cy='44' r='22' fill='%23eab308'/><path d='M24 108c0-20 16-34 36-34s36 14 36 34' fill='%2310b981'/></svg>";

// بيانات أولية في حال عدم ربط Firebase بعد
let playersList = JSON.parse(localStorage.getItem("adrar_fc25_players")) || [
  {
    id: "ADR-01",
    nameAr: "ياسين بناني",
    nameFr: "Yassine Bennani",
    category: "U15",
    positionCode: "FWD",
    shirtNumber: 9,
    photo: "",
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
    matchRatings: [7.8, 8.2, 8.6, 7.9, 9.1]
  },
  {
    id: "ADR-02",
    nameAr: "حمزة أيت أوراغ",
    nameFr: "Hamza Ait Ouragh",
    category: "U15",
    positionCode: "GK",
    shirtNumber: 1,
    photo: "",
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
    matchRatings: [8.1, 7.8, 8.5, 8.2, 8.7]
  }
];

// =========================================================================
// 3. إدارة الصلاحيات والأمان (Firebase Auth + Local Fallback)
// =========================================================================
if (isFirebaseConfigured) {
  onAuthStateChanged(auth, (user) => {
    setAdminState(!!user);
  });

  // الاستماع المباشر للتحديثات من السحابة للرئيس والنائب والمدرب
  const q = query(collection(db, "players"), orderBy("shirtNumber", "asc"));
  onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      playersList = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
      renderAll();
    }
  });
} else {
  // وضع التجربة المحلي إذا لم يتم إدخال مفاتيح Firebase بعد
  isAdmin = sessionStorage.getItem("adrar_local_admin") === "true";
  setAdminState(isAdmin);
}

function setAdminState(adminStatus) {
  isAdmin = adminStatus;
  const badge = document.getElementById("roleIndicator");
  const navMatch = document.getElementById("navMatchBtn");
  const navManage = document.getElementById("navManageBtn");
  const adminTraining = document.getElementById("adminTrainingControls");
  const loggedOutView = document.getElementById("authLoggedOutView");
  const loggedInView = document.getElementById("authLoggedInView");

  if (isAdmin) {
    badge.className = "role-badge admin";
    badge.textContent = t("roleAdmin");
    navMatch.style.display = "flex";
    navManage.style.display = "flex";
    adminTraining.style.display = "block";
    loggedOutView.style.display = "none";
    loggedInView.style.display = "block";
  } else {
    badge.className = "role-badge viewer";
    badge.textContent = t("roleViewer");
    navMatch.style.display = "none";
    navManage.style.display = "none";
    adminTraining.style.display = "none";
    loggedOutView.style.display = "block";
    loggedInView.style.display = "none";
  }
}

window.handleAdminLogin = async function(e) {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  if (isFirebaseConfigured) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      closeAuthModal();
    } catch (err) {
      alert(currentLang === "ar" ? "بيانات الدخول غير صحيحة." : "Identifiants incorrects.");
    }
  } else {
    // دخول تجريبي محلي بكلمة مرور افتراضية (adrar2026) إلى حين ربط Firebase
    if (password === "adrar2026") {
      sessionStorage.setItem("adrar_local_admin", "true");
      setAdminState(true);
      closeAuthModal();
    } else {
      alert(currentLang === "ar" ? "كلمة المرور غير صحيحة (للتجربة: adrar2026)" : "Mot de passe incorrect (Démo: adrar2026)");
    }
  }
};

window.handleAdminLogout = async function() {
  if (isFirebaseConfigured) {
    await signOut(auth);
  } else {
    sessionStorage.removeItem("adrar_local_admin");
    setAdminState(false);
  }
  closeAuthModal();
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
};

// =========================================================================
// 4. ضغط الصورة وحفظ البيانات في السحابة
// =========================================================================
window.previewPlayerPhoto = function(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement("canvas");
      const size = 240;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

      compressedPhotoBase64 = canvas.toDataURL("image/jpeg", 0.78);
      document.getElementById("photoPreviewImg").src = compressedPhotoBase64;
      document.getElementById("photoPreviewWrap").style.display = "block";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
};

async function persistPlayer(playerObj) {
  if (isFirebaseConfigured) {
    await setDoc(doc(db, "players", playerObj.id), playerObj);
  } else {
    const idx = playersList.findIndex(p => p.id === playerObj.id);
    if (idx >= 0) playersList[idx] = playerObj;
    else playersList.push(playerObj);
    localStorage.setItem("adrar_fc25_players", JSON.stringify(playersList));
    renderAll();
  }
}

// =========================================================================
// 5. الحسابات الدقيقة ومعادلة التقييم
// =========================================================================
function t(key) {
  return i18n[currentLang][key] || key;
}

function getPlayerName(p) {
  return currentLang === "ar" ? p.nameAr : (p.nameFr || p.nameAr);
}

function getPosShort(code) {
  if (currentLang === "fr") {
    return { GK: "GB", DEF: "DEF", MID: "MIL", FWD: "ATT" }[code] || code;
  }
  return { GK: "حارس", DEF: "مدافع", MID: "وسط", FWD: "مهاجم" }[code] || code;
}

function getPosFull(code) {
  return { GK: t("posGK"), DEF: t("posDEF"), MID: t("posMID"), FWD: t("posFWD") }[code] || code;
}

function getAttendancePct(p) {
  if (!p.sessionsTotal) return 100;
  return Math.round((p.sessionsAttended / p.sessionsTotal) * 100);
}

function getAverageRating(ratings) {
  if (!ratings || !ratings.length) return "6.0";
  const sum = ratings.reduce((a, b) => a + b, 0);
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

  return Number(Math.max(1.0, Math.min(10.0, rating)).toFixed(1));
}

// =========================================================================
// 6. عرض الواجهات (FC 25 Cards, Training, Career)
// =========================================================================
function renderAll() {
  renderKPIs();
  renderPlayers();
  renderTraining();
  renderCareerTable();
  renderPlayerSelect();
}

function renderKPIs() {
  const totalPlayers = playersList.length;
  const totalGoals = playersList.reduce((s, p) => s + p.career.goals, 0);
  const avgAtt = totalPlayers
    ? Math.round(playersList.reduce((s, p) => s + getAttendancePct(p), 0) / totalPlayers)
    : 0;

  document.getElementById("kpiRow").innerHTML = `
    <div class="kpi-box"><div class="kpi-num">${totalPlayers}</div><div class="kpi-lbl">${t("kpiPlayers")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${totalGoals}</div><div class="kpi-lbl">${t("kpiGoals")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${avgAtt}%</div><div class="kpi-lbl">${t("kpiAttendance")}</div></div>
  `;
}

window.renderPlayers = function() {
  const cat = document.getElementById("categoryFilter").value;
  const q = document.getElementById("searchInput").value.trim().toLowerCase();

  const filtered = playersList.filter(p => {
    const matchCat = cat === "ALL" || p.category === cat;
    const matchText = !q ||
      p.nameAr.toLowerCase().includes(q) ||
      (p.nameFr && p.nameFr.toLowerCase().includes(q)) ||
      String(p.shirtNumber) === q;
    return matchCat && matchText;
  });

  document.getElementById("playersCardsGrid").innerHTML = filtered.map(p => {
    const avg = getAverageRating(p.matchRatings);
    const totalMatches = p.career.starts + p.career.subs;
    const attPct = getAttendancePct(p);
    const photoSrc = p.photo || defaultAvatar;
    const isGK = p.positionCode === "GK";

    const attrsHtml = isGK
      ? `
        <div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.cleanSheets}</span><span class="fc-attr-lbl">${t("attrCS")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.penaltiesSaved}</span><span class="fc-attr-lbl">${t("attrPenSaved")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.starts}</span><span class="fc-attr-lbl">${t("attrStarts")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.assists}</span><span class="fc-attr-lbl">${t("attrAssists")}</span></div>
      `
      : `
        <div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.goals}</span><span class="fc-attr-lbl">${t("attrGoals")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.assists}</span><span class="fc-attr-lbl">${t("attrAssists")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.starts}</span><span class="fc-attr-lbl">${t("attrStarts")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career.penaltiesScored}/${p.career.penaltiesScored + p.career.penaltiesMissed}</span><span class="fc-attr-lbl">${t("attrPens")}</span></div>
      `;

    return `
      <article class="fc-player-card">
        <div class="fc-card-upper">
          <div class="fc-ovr-col">
            <span class="fc-ovr-num">${avg}</span>
            <span class="fc-pos-tag">${getPosShort(p.positionCode)}</span>
            <span class="fc-cat-tag">${p.category}</span>
          </div>
          <div class="fc-avatar-wrap">
            <img class="fc-avatar" src="${photoSrc}" alt="${getPlayerName(p)}" />
            <span class="fc-shirt-badge">#${p.shirtNumber}</span>
          </div>
        </div>
        <div class="fc-player-title">
          <h3>${getPlayerName(p)}</h3>
        </div>
        <div class="fc-attributes">${attrsHtml}</div>
        <button class="fc-card-btn" onclick="openPlayerModal('${p.id}')">${t("detailsBtn")}</button>
      </article>
    `;
  }).join("");
};

function renderTraining() {
  const dateInput = document.getElementById("trainingDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  document.getElementById("attendanceEditList").innerHTML = playersList.map(p => `
    <div class="att-item">
      <div>
        <strong>${getPlayerName(p)}</strong>
        <div style="font-size:0.75rem; color:var(--text-muted);">${p.category} • #${p.shirtNumber}</div>
      </div>
      <select id="att-${p.id}">
        <option value="present">${t("presentOpt")}</option>
        <option value="absent">${t("absentOpt")}</option>
      </select>
    </div>
  `).join("");

  document.getElementById("trainingSummaryTable").innerHTML = playersList.map(p => `
    <tr>
      <td><strong>${getPlayerName(p)}</strong></td>
      <td>${p.category}</td>
      <td>${p.sessionsAttended}</td>
      <td>${p.sessionsTotal}</td>
      <td><span class="rate-pill">${getAttendancePct(p)}%</span></td>
    </tr>
  `).join("");
}

window.saveTrainingSession = async function() {
  if (!isAdmin) return;
  for (const p of playersList) {
    const status = document.getElementById(`att-${p.id}`).value;
    p.sessionsTotal = (p.sessionsTotal || 0) + 1;
    if (status === "present") {
      p.sessionsAttended = (p.sessionsAttended || 0) + 1;
    }
    await persistPlayer(p);
  }
  alert(currentLang === "ar" ? "تم حفظ الحضور ونشر التحديث للجميع." : "Présences enregistrées et publiées.");
};

function renderCareerTable() {
  document.getElementById("careerTableBody").innerHTML = playersList.map(p => {
    const c = p.career;
    return `
      <tr>
        <td><strong>${getPlayerName(p)}</strong></td>
        <td>${p.category}</td>
        <td>${getPosFull(p.positionCode)}</td>
        <td>${c.starts}</td>
        <td>${c.subs}</td>
        <td><strong>${c.goals}</strong></td>
        <td>${c.assists}</td>
        <td>${c.penaltiesScored} / ${c.penaltiesMissed}</td>
        <td>${p.positionCode === "GK" ? c.cleanSheets : "-"}</td>
        <td><span class="rate-pill">${getAverageRating(p.matchRatings)}</span></td>
      </tr>
    `;
  }).join("");
}

function renderPlayerSelect() {
  const sel = document.getElementById("playerSelect");
  sel.innerHTML = playersList.map(p =>
    `<option value="${p.id}">${getPlayerName(p)} (${p.category} - #${p.shirtNumber})</option>`
  ).join("");
  toggleGoalkeeperFields();
}

window.toggleGoalkeeperFields = function() {
  const id = document.getElementById("playerSelect").value;
  const p = playersList.find(item => item.id === id);
  document.getElementById("gkSection").style.display = (p && p.positionCode === "GK") ? "block" : "none";
};

window.handleMatchSubmit = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;

  const id = document.getElementById("playerSelect").value;
  const p = playersList.find(item => item.id === id);
  if (!p) return;

  const role = document.getElementById("roleSelect").value;
  const stats = {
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

  if (role === "starter") p.career.starts += 1;
  else p.career.subs += 1;

  p.career.goals += stats.goals;
  p.career.assists += stats.assists;
  p.career.penaltiesScored += stats.penScored;
  p.career.penaltiesMissed += stats.penMissed;
  p.career.yellowCards += stats.yellowCard ? 1 : 0;
  p.career.redCards += stats.redCard ? 1 : 0;

  if (p.positionCode === "GK") {
    if (stats.cleanSheet) p.career.cleanSheets += 1;
    p.career.penaltiesSaved += stats.penSaved;
  }

  const rating = calculateMatchRating(p, stats);
  p.matchRatings.push(rating);

  await persistPlayer(p);
  alert((currentLang === "ar" ? "تم نشر تحديث المباراة. التقييم: " : "Match publié. Note : ") + rating + " / 10");
  document.getElementById("matchForm").reset();
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
};

window.handleNewPlayer = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;

  const newPlayer = {
    id: "ADR-" + Date.now().toString().slice(-5),
    nameAr: document.getElementById("newPlayerNameAr").value.trim(),
    nameFr: document.getElementById("newPlayerNameFr").value.trim(),
    category: document.getElementById("newPlayerCat").value,
    positionCode: document.getElementById("newPlayerPos").value,
    shirtNumber: parseInt(document.getElementById("newPlayerNum").value) || 10,
    photo: compressedPhotoBase64,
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

  await persistPlayer(newPlayer);
  compressedPhotoBase64 = "";
  document.getElementById("photoPreviewWrap").style.display = "none";
  document.getElementById("newPlayerForm").reset();
  alert(currentLang === "ar" ? "تم نشر بطاقة اللاعب بنجاح." : "Carte du joueur publiée.");
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
};

// =========================================================================
// 7. النوافذ والتنقل وتغيير اللغة
// =========================================================================
window.openPlayerModal = function(id) {
  const p = playersList.find(item => item.id === id);
  if (!p) return;
  const c = p.career;
  const totalPens = c.penaltiesScored + c.penaltiesMissed;
  const penRate = totalPens > 0 ? ` (${Math.round((c.penaltiesScored / totalPens) * 100)}%)` : "";

  document.getElementById("modalTitle").textContent = `${getPlayerName(p)} (#${p.shirtNumber})`;
  document.getElementById("modalBody").innerHTML = `
    <div style="text-align:center; margin-bottom:12px;">
      <img src="${p.photo || defaultAvatar}" style="width:86px; height:86px; border-radius:50%; object-fit:cover; border:2px solid #eab308;" />
    </div>
    <div class="modal-stat-row"><span>${t("thCategory")} / ${t("thPosition")}:</span><strong>${p.category} - ${getPosFull(p.positionCode)}</strong></div>
    <div class="modal-stat-row"><span>${t("thRating")}:</span><strong>${getAverageRating(p.matchRatings)} / 10</strong></div>
    <div class="modal-stat-row"><span>${t("thAttRate")}:</span><strong>${getAttendancePct(p)}% (${p.sessionsAttended}/${p.sessionsTotal})</strong></div>
    <div class="modal-stat-row"><span>${t("modalStarts")}:</span><strong>${c.starts}</strong></div>
    <div class="modal-stat-row"><span>${t("modalSubs")}:</span><strong>${c.subs}</strong></div>
    <div class="modal-stat-row"><span>${t("modalGoals")}:</span><strong>${c.goals}</strong></div>
    <div class="modal-stat-row"><span>${t("modalAssists")}:</span><strong>${c.assists}</strong></div>
    <div class="modal-stat-row"><span>${t("modalPens")}:</span><strong>${c.penaltiesScored} / ${c.penaltiesMissed}${penRate}</strong></div>
    ${p.positionCode === "GK" ? `
      <div class="modal-stat-row"><span>${t("modalCS")}:</span><strong>${c.cleanSheets}</strong></div>
      <div class="modal-stat-row"><span>${t("modalPenSaved")}:</span><strong>${c.penaltiesSaved}</strong></div>
    ` : ""}
    <div class="modal-stat-row"><span>${t("modalCards")}:</span><strong>${c.yellowCards} / ${c.redCards}</strong></div>
    <div class="modal-stat-row"><span>${t("modalRecent")}:</span><strong>${p.matchRatings.length ? p.matchRatings.slice(-5).join(" - ") : "-"}</strong></div>
  `;
  document.getElementById("playerModal").classList.add("open");
};

window.closeModal = () => document.getElementById("playerModal").classList.remove("open");
window.openAuthModal = () => document.getElementById("authModal").classList.add("open");
window.closeAuthModal = () => document.getElementById("authModal").classList.remove("open");

window.switchTab = function(tabId, btn) {
  document.querySelectorAll(".fc-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".fc-nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabId).classList.add("active");
  btn.classList.add("active");
};

window.toggleLanguage = function() {
  currentLang = currentLang === "ar" ? "fr" : "ar";
  localStorage.setItem("adrar_lang", currentLang);
  applyLanguage();
};

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langBtn").textContent = currentLang === "ar" ? "FR" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang][key]) el.placeholder = i18n[currentLang][key];
  });

  setAdminState(isAdmin);
  renderAll();
}

applyLanguage();
