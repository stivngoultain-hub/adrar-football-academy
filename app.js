import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// =========================================================================
// 1. إعدادات FIREBASE لمشروع أكاديمية أدرار (adraracademy-e70a1)
// =========================================================================
const firebaseConfig = {
  apiKey: "AIzaSyBvY724LoAP03kAvTpaClWP2ubH20mE00w",
  authDomain: "adraracademy-e70a1.firebaseapp.com",
  projectId: "adraracademy-e70a1",
  storageBucket: "adraracademy-e70a1.firebasestorage.app",
  messagingSenderId: "554931035900",
  appId: "1:554931035900:web:98335f154b6ce499878179"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const MONTHS_KEYS = ["sep", "oct", "nov", "dec", "jan", "feb", "mar", "apr", "may", "jun"];

// =========================================================================
// 2. قاموس الترجمة الكامل (العربية الفصحى / الفرنسية)
// =========================================================================
const i18n = {
  ar: {
    academyName: "أكاديمية أدرار لكرة القدم",
    academySubtitle: "المنصة الرسمية لتتبع المسار والملفات الإدارية",
    roleViewer: "وضع الاطلاع",
    roleAdmin: "صلاحية المسؤول",
    navDashboard: "لوحة القيادة",
    navTraining: "التداريب",
    navCareer: "سجل المسار",
    navMatch: "+ مباراة",
    navFinance: "الواجبات الشهرية",
    navManage: "الإدارة والملفات",
    kpiPlayers: "اللاعبون المسجلون",
    kpiGoals: "إجمالي الأهداف",
    kpiAttendance: "معدل المواظبة",
    kpiTotalRevenue: "المداخيل المحصلة (د.م)",
    kpiPaidMonthCount: "الأقساط الشهرية المؤداة",
    kpiRegPaidCount: "المؤدون للتأمين والانخراط",
    allCategories: "جميع الفئات العمرية",
    searchPlaceholder: "بحث بالاسم، رقم القميص، أو رقم الانخراط...",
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
    thMatricule: "رقم الانخراط",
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
    financeTitle: "💳 سجل الواجبات الشهرية ورسوم التأمين",
    financeSubtitle: "اضغط على أي شهر لتغيير حالته بين (خالص ✅) و(غير خالص ❌) ويتم الحفظ تلقائياً في السحابة.",
    thMonthlyFee: "الواجب (د.م)",
    thRegInsurance: "التأمين والانخراط",
    mSep: "شتنبر",
    mOct: "أكتوبر",
    mNov: "نونبر",
    mDec: "دجنبر",
    mJan: "يناير",
    mFeb: "فبراير",
    mMar: "مارس",
    mApr: "أبريل",
    mMay: "ماي",
    mJun: "يونيو",
    thTotalPaid: "المجموع المؤدى",
    paidText: "خالص",
    unpaidText: "غير خالص",
    excelSectionTitle: "📊 الاستيراد والتصدير المباشر لملفات Excel (.xlsx)",
    excelSectionDesc: "استورد لائحة اللاعبين من ملف الإكسيل بضغطة زر واحدة، أو صدّر ملف التأمين والواجبات الشهرية والمسار الرياضي.",
    importExcelBtn: "⬆️ استيراد ملف Excel للاعبين (رفع مباشر للسحابة)",
    exportExcelAdminBtn: "⬇️ ملف الإدارة والتأمين (.xlsx)",
    exportExcelFinanceBtn: "⬇️ سجل الواجبات الشهرية (.xlsx)",
    exportExcelStatsBtn: "⬇️ سجل المسار الرياضي (.xlsx)",
    addPlayerTitle: "إضافة / تعديل الملف الإداري والرياضي والمالي للاعب",
    addPlayerSubtitle: "جميع المعطيات الإدارية والمالية محمية ولا تظهر إلا للمسؤول المصرح له.",
    secIdentity: "1. الهوية والبيانات الرياضية",
    secGuardian: "2. بيانات ولي الأمر والوثائق القانونية",
    secFinance: "3. الواجبات الشهرية ورسوم الانخراط والتأمين",
    playerNameArLabel: "الاسم الكامل للاعب (بالعربية) *",
    playerNameFrLabel: "الاسم الكامل للاعب (بالفرنسية) *",
    matriculeLabel: "رقم التسجيل (Matricule) *",
    birthDateLabel: "تاريخ الازدياد *",
    shirtNumLabel: "رقم القميص *",
    guardianNameLabel: "الاسم الكامل لولي الأمر *",
    guardianCinLabel: "رقم البطاقة الوطنية لولي الأمر (CIN) *",
    phoneLabel: "رقم هاتف ولي الأمر *",
    addressLabel: "العنوان الكامل",
    birthActLabel: "رقم عقد الازدياد (Acte de Naissance)",
    licenceLabel: "رقم الرخصة الجامعية (N° Licence)",
    monthlyFeeLabel: "قيمة الواجب الشهري (بالدرهم) *",
    regFeeLabel: "واجب الانخراط والتأمين السنوي (بالدرهم)",
    playerPhotoLabel: "الصورة الشخصية للاعب (تُضغط تلقائياً)",
    addPlayerBtn: "حفظ ونشر ملف اللاعب",
    updatePlayerBtn: "تحديث بيانات اللاعب",
    cancelBtn: "إلغاء التعديل",
    posGK: "حارس مرمى",
    posDEF: "مدافع",
    posMID: "وسط ميدان",
    posFWD: "مهاجم",
    authTitle: "بوابة أمن النظام - دخول المسؤول",
    authDesc: "تتيح هذه البوابة لمدير النظام إدخال وتعديل الملفات الإدارية والمالية والرياضية وتصدير البيانات، بينما تبقى البيانات الرياضية متاحة للاطلاع للرئيس والنائب والمدرب.",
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
    modalRecent: "آخر التقييمات المحسوبة",
    adminBoxTitle: "🔒 الملف الإداري والمالي وولي الأمر (خاص بالمسؤول)",
    ageLabel: "السن"
  },
  fr: {
    academyName: "Académie Adrar de Football",
    academySubtitle: "Plateforme officielle de suivi du parcours et gestion administrative",
    roleViewer: "Mode Consultation",
    roleAdmin: "Administrateur",
    navDashboard: "Tableau de bord",
    navTraining: "Entraînements",
    navCareer: "Parcours",
    navMatch: "+ Match",
    navFinance: "Cotisations",
    navManage: "Gestion & Excel",
    kpiPlayers: "Joueurs inscrits",
    kpiGoals: "Total des buts",
    kpiAttendance: "Taux d'assiduité",
    kpiTotalRevenue: "Recettes encaissées (DH)",
    kpiPaidMonthCount: "Mensualités réglées",
    kpiRegPaidCount: "Assurances réglées",
    allCategories: "Toutes les catégories",
    searchPlaceholder: "Rechercher par nom, numéro ou matricule...",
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
    thMatricule: "Matricule",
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
    financeTitle: "💳 Registre des cotisations mensuelles et assurances",
    financeSubtitle: "Cliquez sur un mois pour basculer entre (Payé ✅) et (Impayé ❌) avec sauvegarde automatique.",
    thMonthlyFee: "Cotisation (DH)",
    thRegInsurance: "Assurance / Inscr.",
    mSep: "Sep",
    mOct: "Oct",
    mNov: "Nov",
    mDec: "Déc",
    mJan: "Jan",
    mFeb: "Fév",
    mMar: "Mar",
    mApr: "Avr",
    mMay: "Mai",
    mJun: "Juin",
    thTotalPaid: "Total Payé",
    paidText: "Payé",
    unpaidText: "Impayé",
    excelSectionTitle: "📊 Importation et Exportation directe Excel (.xlsx)",
    excelSectionDesc: "Importez la liste des joueurs depuis votre fichier Excel en un clic, ou exportez les listes d'assurance, cotisations et parcours.",
    importExcelBtn: "⬆️ Importer fichier Excel des joueurs (Cloud)",
    exportExcelAdminBtn: "⬇️ Liste Assurance / Admin (.xlsx)",
    exportExcelFinanceBtn: "⬇️ Registre Cotisations (.xlsx)",
    exportExcelStatsBtn: "⬇️ Bilan Parcours Sportif (.xlsx)",
    addPlayerTitle: "Ajouter / Modifier le dossier administratif, financier et sportif",
    addPlayerSubtitle: "Les données personnelles et financières sont strictement réservées à l'administrateur.",
    secIdentity: "1. Identité et données sportives",
    secGuardian: "2. Tuteur légal et documents administratifs",
    secFinance: "3. Cotisations mensuelles et assurance annuelle",
    playerNameArLabel: "Nom complet du joueur (Arabe) *",
    playerNameFrLabel: "Nom complet du joueur (Français) *",
    matriculeLabel: "Numéro de Matricule *",
    birthDateLabel: "Date de naissance *",
    shirtNumLabel: "Numéro de maillot *",
    guardianNameLabel: "Nom complet du Parent / Tuteur *",
    guardianCinLabel: "N° CIN du Tuteur *",
    phoneLabel: "Téléphone du Tuteur *",
    addressLabel: "Adresse complète",
    birthActLabel: "N° Acte de Naissance",
    licenceLabel: "N° Licence",
    monthlyFeeLabel: "Montant de la cotisation mensuelle (DH) *",
    regFeeLabel: "Frais d'inscription et assurance annuelle (DH)",
    playerPhotoLabel: "Photo du joueur (optimisée automatiquement)",
    addPlayerBtn: "Enregistrer et publier le dossier",
    updatePlayerBtn: "Mettre à jour le dossier",
    cancelBtn: "Annuler",
    posGK: "Gardien de but",
    posDEF: "Défenseur",
    posMID: "Milieu de terrain",
    posFWD: "Attaquant",
    authTitle: "Portail Sécurisé - Accès Administrateur",
    authDesc: "Cet espace permet à l'administrateur de gérer les dossiers et d'importer/exporter les fichiers Excel.",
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
    modalRecent: "Dernières notes obtenues",
    adminBoxTitle: "🔒 Dossier Administratif & Financier (Réservé Admin)",
    ageLabel: "Âge"
  }
};

let currentLang = localStorage.getItem("adrar_lang") || "ar";
let isAdmin = false;
let compressedPhotoBase64 = "";
let playersList = [];

const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' fill='%230f172a'/><circle cx='60' cy='44' r='22' fill='%23eab308'/><path d='M24 108c0-20 16-34 36-34s36 14 36 34' fill='%2310b981'/></svg>";

function getDefaultPayments() {
  return {
    registrationPaid: false,
    months: { sep: false, oct: false, nov: false, dec: false, jan: false, feb: false, mar: false, apr: false, may: false, jun: false }
  };
}

// =========================================================================
// 3. المزامنة السحابية الفورية وإدارة الصلاحيات
// =========================================================================
onAuthStateChanged(auth, (user) => {
  setAdminState(!!user);
  renderAll();
});

const playersQuery = query(collection(db, "players"), orderBy("shirtNumber", "asc"));
onSnapshot(playersQuery, (snapshot) => {
  playersList = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
  renderAll();
}, (error) => {
  console.error("Firestore error:", error);
});

function setAdminState(adminStatus) {
  isAdmin = adminStatus;
  const badge = document.getElementById("roleIndicator");
  const navMatch = document.getElementById("navMatchBtn");
  const navFinance = document.getElementById("navFinanceBtn");
  const navManage = document.getElementById("navManageBtn");
  const adminTraining = document.getElementById("adminTrainingControls");
  const loggedOutView = document.getElementById("authLoggedOutView");
  const loggedInView = document.getElementById("authLoggedInView");

  if (isAdmin) {
    badge.className = "role-badge admin";
    badge.textContent = t("roleAdmin");
    navMatch.style.display = "flex";
    navFinance.style.display = "flex";
    navManage.style.display = "flex";
    adminTraining.style.display = "block";
    loggedOutView.style.display = "none";
    loggedInView.style.display = "block";
  } else {
    badge.className = "role-badge viewer";
    badge.textContent = t("roleViewer");
    navMatch.style.display = "none";
    navFinance.style.display = "none";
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

  try {
    await signInWithEmailAndPassword(auth, email, password);
    closeAuthModal();
  } catch (err) {
    alert(currentLang === "ar" ? "البريد الإلكتروني أو كلمة المرور غير صحيحة." : "E-mail ou mot de passe incorrect.");
  }
};

window.handleAdminLogout = async function() {
  await signOut(auth);
  closeAuthModal();
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
};

// =========================================================================
// 4. حساب السن تلقائياً وضغط الصورة وحفظ الملفات
// =========================================================================
function calculateAge(birthDateStr) {
  if (!birthDateStr) return "";
  const today = new Date();
  const birth = new Date(birthDateStr);
  if (isNaN(birth.getTime())) return "";
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 ? age : "";
}

function detectCategoryFromAge(age) {
  if (age === "" || age === null || isNaN(age)) return "U15";
  if (age <= 9) return "U9";
  if (age <= 11) return "U11";
  if (age <= 13) return "U13";
  if (age <= 15) return "U15";
  return "U17";
}

window.autoDetectCategory = function() {
  const birthDate = document.getElementById("newBirthDate").value;
  const age = calculateAge(birthDate);
  if (age === "") return;
  document.getElementById("newPlayerCat").value = detectCategoryFromAge(age);
};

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
  await setDoc(doc(db, "players", playerObj.id), playerObj);
}

// =========================================================================
// 5. تدبير الواجبات الشهرية والتأمين (Finance)
// =========================================================================
function getPlayerPaidStats(p) {
  const monthlyFee = Number(p.monthlyFee ?? 100);
  const regFee = Number(p.registrationFee ?? 150);
  const payments = p.payments || getDefaultPayments();
  const monthsObj = payments.months || {};

  let paidMonthsCount = 0;
  MONTHS_KEYS.forEach(m => {
    if (monthsObj[m]) paidMonthsCount++;
  });

  const regPaidAmount = payments.registrationPaid ? regFee : 0;
  const totalPaid = (paidMonthsCount * monthlyFee) + regPaidAmount;
  return { monthlyFee, regFee, payments, paidMonthsCount, totalPaid };
}

window.toggleMonthPayment = async function(playerId, monthKey) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  if (!p.payments) p.payments = getDefaultPayments();
  if (!p.payments.months) p.payments.months = getDefaultPayments().months;

  p.payments.months[monthKey] = !p.payments.months[monthKey];
  await persistPlayer(p);
};

window.toggleRegistrationPayment = async function(playerId) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  if (!p.payments) p.payments = getDefaultPayments();

  p.payments.registrationPaid = !p.payments.registrationPaid;
  await persistPlayer(p);
};

window.updatePlayerMonthlyFee = async function(playerId, newVal) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  p.monthlyFee = Math.max(0, Number(newVal) || 0);
  await persistPlayer(p);
};

function renderFinanceTable() {
  if (!isAdmin) return;
  const q = (document.getElementById("financeSearchInput")?.value || "").trim().toLowerCase();

  let grandTotalRevenue = 0;
  let totalPaidMonthsAll = 0;
  let totalRegPaidAll = 0;

  playersList.forEach(p => {
    const st = getPlayerPaidStats(p);
    grandTotalRevenue += st.totalPaid;
    totalPaidMonthsAll += st.paidMonthsCount;
    if (st.payments.registrationPaid) totalRegPaidAll++;
  });

  document.getElementById("financeKpiRow").innerHTML = `
    <div class="kpi-box"><div class="kpi-num">${grandTotalRevenue}</div><div class="kpi-lbl">${t("kpiTotalRevenue")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${totalPaidMonthsAll}</div><div class="kpi-lbl">${t("kpiPaidMonthCount")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${totalRegPaidAll} / ${playersList.length}</div><div class="kpi-lbl">${t("kpiRegPaidCount")}</div></div>
  `;

  const filtered = playersList.filter(p =>
    !q ||
    (p.nameAr && p.nameAr.toLowerCase().includes(q)) ||
    (p.nameFr && p.nameFr.toLowerCase().includes(q)) ||
    (p.matricule && p.matricule.toLowerCase().includes(q))
  );

  document.getElementById("financeTableBody").innerHTML = filtered.map(p => {
    const st = getPlayerPaidStats(p);
    const regPaid = st.payments.registrationPaid;

    const monthsCells = MONTHS_KEYS.map(m => {
      const isPaid = !!st.payments.months[m];
      return `
        <td>
          <button class="pay-chip ${isPaid ? "paid" : "unpaid"}" onclick="toggleMonthPayment('${p.id}', '${m}')">
            ${isPaid ? "✅" : "❌"}
          </button>
        </td>
      `;
    }).join("");

    return `
      <tr>
        <td>${p.matricule || "-"}</td>
        <td><strong>${getPlayerName(p)}</strong></td>
        <td>
          <input type="number" class="fee-mini-input" value="${st.monthlyFee}" onchange="updatePlayerMonthlyFee('${p.id}', this.value)" />
        </td>
        <td>
          <button class="pay-chip ${regPaid ? "paid" : "unpaid"}" onclick="toggleRegistrationPayment('${p.id}')">
            ${regPaid ? `✅ ${t("paidText")}` : `❌ ${t("unpaidText")}`}
          </button>
        </td>
        ${monthsCells}
        <td><span class="rate-pill">${st.totalPaid} DH</span></td>
      </tr>
    `;
  }).join("");
}

// =========================================================================
// 6. استيراد وتصدير ملفات EXCEL (.xlsx) مباشرة
// =========================================================================
function formatExcelDate(val) {
  if (!val) return "";
  if (typeof val === "number") {
    const utcDays = Math.floor(val - 25569);
    const dateObj = new Date(utcDays * 86400 * 1000);
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toISOString().split("T")[0];
    }
  }
  const str = String(val).trim();
  if (str.includes("T")) return str.split("T")[0];
  if (str.includes(" ")) return str.split(" ")[0];
  return str;
}

function formatMoroccanPhone(val) {
  if (!val) return "";
  let str = String(val).replace(/\.0$/, "").replace(/\s+/g, "").trim();
  if (str.length === 9 && (str.startsWith("6") || str.startsWith("7") || str.startsWith("5"))) {
    str = "0" + str;
  }
  return str;
}

window.importFromExcel = function(event) {
  if (!isAdmin) return;
  const file = event.target.files[0];
  if (!file) return;

  if (typeof XLSX === "undefined") {
    alert("مكتبة Excel قيد التحميل، يرجى المحاولة بعد ثوانٍ.");
    return;
  }

  const statusEl = document.getElementById("importProgressText");
  statusEl.textContent = currentLang === "ar" ? "جاري قراءة الملف ورفع البيانات..." : "Lecture et importation en cours...";

  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

      let headerRowIndex = 0;
      for (let i = 0; i < Math.min(rawRows.length, 10); i++) {
        const rowStr = rawRows[i].join(" ").toLowerCase();
        if (rowStr.includes("nom") || rowStr.includes("matricule") || rowStr.includes("tuteur")) {
          headerRowIndex = i;
          break;
        }
      }

      const headers = rawRows[headerRowIndex].map(h => String(h).trim().toLowerCase());
      const findCol = (keywords) => headers.findIndex(h => keywords.some(k => h.includes(k)));

      const idxMat = findCol(["matricule"]);
      const idxName = findCol(["nom et prénom", "nom", "joueur"]);
      const idxCat = findCol(["catégorie", "categorie"]);
      const idxDob = findCol(["date de naissance", "naissance"]);
      const idxAge = findCol(["âge", "age"]);
      const idxGuard = findCol(["parent", "tuteur"]);
      const idxPhone = findCol(["téléphone", "telephone", "tel"]);
      const idxAddr = findCol(["adresse"]);
      const idxAct = findCol(["acte"]);
      const idxLic = findCol(["licensse", "licence"]);
      const idxCin = findCol(["cin"]);

      let importedCount = 0;

      for (let r = headerRowIndex + 1; r < rawRows.length; r++) {
        const row = rawRows[r];
        const fullName = idxName >= 0 ? String(row[idxName]).trim() : "";
        if (!fullName) continue;

        const matRaw = idxMat >= 0 ? String(row[idxMat]).replace(/\.0$/, "").trim() : String(r);
        const dob = idxDob >= 0 ? formatExcelDate(row[idxDob]) : "";
        const excelAge = idxAge >= 0 ? parseInt(row[idxAge]) : NaN;
        const computedAge = dob ? calculateAge(dob) : excelAge;
        const rawCat = idxCat >= 0 ? String(row[idxCat]).trim() : "";
        const category = rawCat || detectCategoryFromAge(computedAge);

        const guardianName = idxGuard >= 0 ? String(row[idxGuard]).trim() : "";
        const phone = idxPhone >= 0 ? formatMoroccanPhone(row[idxPhone]) : "";
        const address = idxAddr >= 0 ? String(row[idxAddr]).trim() : "";
        const birthAct = idxAct >= 0 ? String(row[idxAct]).replace(/\.0$/, "").trim() : "";
        const licence = idxLic >= 0 ? String(row[idxLic]).replace(/\.0$/, "").trim() : "";
        const guardianCin = idxCin >= 0 ? String(row[idxCin]).trim().toUpperCase() : "";

        const docId = "ADR-M" + (matRaw || r) + "-" + importedCount;
        const shirtNum = parseInt(matRaw) || (importedCount + 1);

        const playerObj = {
          id: docId,
          matricule: matRaw,
          nameAr: fullName,
          nameFr: fullName,
          birthDate: dob,
          category: category,
          positionCode: "FWD",
          shirtNumber: shirtNum > 99 ? (importedCount + 1) : shirtNum,
          guardianName: guardianName,
          guardianCin: guardianCin,
          phone: phone,
          address: address,
          birthAct: birthAct,
          licence: licence,
          monthlyFee: 100,
          registrationFee: 150,
          payments: getDefaultPayments(),
          photo: "",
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

        await persistPlayer(playerObj);
        importedCount++;
      }

      statusEl.textContent = currentLang === "ar"
        ? `✅ تم استيراد ${importedCount} لاعب بنجاح وحفظهم في السحابة!`
        : `✅ ${importedCount} joueurs importés et enregistrés avec succès !`;
      event.target.value = "";
    } catch (err) {
      console.error(err);
      statusEl.textContent = currentLang === "ar"
        ? "⚠️ تعذر قراءة ملف Excel، تأكد من صلاحيات Firestore."
        : "⚠️ Erreur lors de l'importation du fichier Excel.";
    }
  };
  reader.readAsArrayBuffer(file);
};

window.exportToExcelAdmin = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;

  const rows = playersList.map((p, index) => ({
    "N°": index + 1,
    "Matricule": p.matricule || "",
    "Nom et prénom": p.nameFr || p.nameAr || "",
    "Catégorie": p.category || "",
    "Date de naissance": p.birthDate || "",
    "Âge": calculateAge(p.birthDate),
    "Parent / Tuteur": p.guardianName || "",
    "Téléphone": p.phone || "",
    "Adresse": p.address || "",
    "Nom de l'Association": "Académie Adrar de Football",
    "N° Acte de Naissance": p.birthAct || "",
    "N° Licence": p.licence || "",
    "N° CIN Tuteur": p.guardianCin || ""
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "LISTE DES JOUEURS");
  const dateStr = new Date().toISOString().split("T")[0];
  XLSX.writeFile(workbook, `Academie_Adrar_Assurance_${dateStr}.xlsx`);
};

window.exportToExcelFinance = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;

  const rows = playersList.map((p, index) => {
    const st = getPlayerPaidStats(p);
    const m = st.payments.months;
    return {
      "N°": index + 1,
      "Matricule": p.matricule || "",
      "Joueur": p.nameFr || p.nameAr || "",
      "Parent / Tuteur": p.guardianName || "",
      "Téléphone": p.phone || "",
      "Cotisation Mensuelle (DH)": st.monthlyFee,
      "Assurance & Inscription": st.payments.registrationPaid ? `Payé (${st.regFee} DH)` : "Impayé",
      "Septembre": m.sep ? "Payé" : "Impayé",
      "Octobre": m.oct ? "Payé" : "Impayé",
      "Novembre": m.nov ? "Payé" : "Impayé",
      "Décembre": m.dec ? "Payé" : "Impayé",
      "Janvier": m.jan ? "Payé" : "Impayé",
      "Février": m.feb ? "Payé" : "Impayé",
      "Mars": m.mar ? "Payé" : "Impayé",
      "Avril": m.apr ? "Payé" : "Impayé",
      "Mai": m.may ? "Payé" : "Impayé",
      "Juin": m.jun ? "Payé" : "Impayé",
      "Mois Payés": st.paidMonthsCount,
      "Total Encaissé (DH)": st.totalPaid
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "COTISATIONS_MENSUELLES");
  const dateStr = new Date().toISOString().split("T")[0];
  XLSX.writeFile(workbook, `Academie_Adrar_Cotisations_${dateStr}.xlsx`);
};

window.exportToExcelStats = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;

  const rows = playersList.map((p, index) => {
    const c = p.career || {};
    return {
      "N°": index + 1,
      "Matricule": p.matricule || "",
      "Joueur (FR)": p.nameFr || "",
      "اللاعب (AR)": p.nameAr || "",
      "Catégorie": p.category || "",
      "Poste": getPosFull(p.positionCode),
      "Titulaire": c.starts || 0,
      "Remplaçant": c.subs || 0,
      "Buts": c.goals || 0,
      "Passes Décisives": c.assists || 0,
      "Penaltys Marqués": c.penaltiesScored || 0,
      "Penaltys Manqués": c.penaltiesMissed || 0,
      "Clean Sheets": p.positionCode === "GK" ? (c.cleanSheets || 0) : "-",
      "Penaltys Arrêtés": p.positionCode === "GK" ? (c.penaltiesSaved || 0) : "-",
      "Assiduité (%)": getAttendancePct(p) + "%",
      "Note Globale (/10)": getAverageRating(p.matchRatings)
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "PARCOURS_SPORTIF");
  const dateStr = new Date().toISOString().split("T")[0];
  XLSX.writeFile(workbook, `Academie_Adrar_Parcours_${dateStr}.xlsx`);
};

// =========================================================================
// 7. الحسابات الدقيقة ومعادلة التقييم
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
// 8. عرض الواجهات
// =========================================================================
function renderAll() {
  renderKPIs();
  renderPlayers();
  renderTraining();
  renderCareerTable();
  renderPlayerSelect();
  renderFinanceTable();
}

function renderKPIs() {
  const totalPlayers = playersList.length;
  const totalGoals = playersList.reduce((s, p) => s + (p.career?.goals || 0), 0);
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
      (p.nameAr && p.nameAr.toLowerCase().includes(q)) ||
      (p.nameFr && p.nameFr.toLowerCase().includes(q)) ||
      (p.matricule && p.matricule.toLowerCase().includes(q)) ||
      String(p.shirtNumber) === q;
    return matchCat && matchText;
  });

  document.getElementById("playersCardsGrid").innerHTML = filtered.map(p => {
    const avg = getAverageRating(p.matchRatings);
    const totalMatches = (p.career?.starts || 0) + (p.career?.subs || 0);
    const attPct = getAttendancePct(p);
    const photoSrc = p.photo || defaultAvatar;
    const isGK = p.positionCode === "GK";

    const attrsHtml = isGK
      ? `
        <div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.cleanSheets || 0}</span><span class="fc-attr-lbl">${t("attrCS")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.penaltiesSaved || 0}</span><span class="fc-attr-lbl">${t("attrPenSaved")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.starts || 0}</span><span class="fc-attr-lbl">${t("attrStarts")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.assists || 0}</span><span class="fc-attr-lbl">${t("attrAssists")}</span></div>
      `
      : `
        <div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.goals || 0}</span><span class="fc-attr-lbl">${t("attrGoals")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.assists || 0}</span><span class="fc-attr-lbl">${t("attrAssists")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.starts || 0}</span><span class="fc-attr-lbl">${t("attrStarts")}</span></div>
        <div class="fc-attr-row"><span class="fc-attr-val">${p.career?.penaltiesScored || 0}/${(p.career?.penaltiesScored || 0) + (p.career?.penaltiesMissed || 0)}</span><span class="fc-attr-lbl">${t("attrPens")}</span></div>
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
          ${p.matricule ? `<div class="fc-matricule-sub">ID: ${p.matricule}</div>` : ""}
        </div>
        <div class="fc-attributes">${attrsHtml}</div>
        <div class="fc-card-actions">
          <button class="fc-card-btn" onclick="openPlayerModal('${p.id}')">${t("detailsBtn")}</button>
          ${isAdmin ? `<button class="fc-edit-mini-btn" onclick="editPlayerProfile('${p.id}')" title="تعديل">✏️</button>` : ""}
        </div>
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
      <td>${p.matricule || "-"}</td>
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
  try {
    for (const p of playersList) {
      const status = document.getElementById(`att-${p.id}`).value;
      p.sessionsTotal = (p.sessionsTotal || 0) + 1;
      if (status === "present") {
        p.sessionsAttended = (p.sessionsAttended || 0) + 1;
      }
      await persistPlayer(p);
    }
    alert(currentLang === "ar" ? "تم حفظ الحضور ونشر التحديث للجميع." : "Présences enregistrées et publiées.");
  } catch (err) {
    alert(currentLang === "ar" ? "حدث خطأ أثناء الحفظ، تأكد من إعدادات Firestore." : "Erreur lors de l'enregistrement.");
  }
};

function renderCareerTable() {
  document.getElementById("careerTableBody").innerHTML = playersList.map(p => {
    const c = p.career || {};
    return `
      <tr>
        <td>${p.matricule || "-"}</td>
        <td><strong>${getPlayerName(p)}</strong></td>
        <td>${p.category}</td>
        <td>${getPosFull(p.positionCode)}</td>
        <td>${c.starts || 0}</td>
        <td>${c.subs || 0}</td>
        <td><strong>${c.goals || 0}</strong></td>
        <td>${c.assists || 0}</td>
        <td>${c.penaltiesScored || 0} / ${c.penaltiesMissed || 0}</td>
        <td>${p.positionCode === "GK" ? (c.cleanSheets || 0) : "-"}</td>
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

  try {
    await persistPlayer(p);
    alert((currentLang === "ar" ? "تم نشر تحديث المباراة. التقييم: " : "Match publié. Note : ") + rating + " / 10");
    document.getElementById("matchForm").reset();
    switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
  } catch (err) {
    alert(currentLang === "ar" ? "تعذر الحفظ في السحابة، تأكد من قواعد Firestore." : "Erreur cloud.");
  }
};

// =========================================================================
// 9. إضافة وتعديل وحذف الملف الإداري والرياضي والمالي للاعب
// =========================================================================
window.handleSavePlayerProfile = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;

  const editId = document.getElementById("editPlayerId").value;
  const existing = editId ? playersList.find(item => item.id === editId) : null;

  const playerObj = {
    id: existing ? existing.id : "ADR-" + Date.now().toString().slice(-6),
    matricule: document.getElementById("newMatricule").value.trim(),
    nameAr: document.getElementById("newPlayerNameAr").value.trim(),
    nameFr: document.getElementById("newPlayerNameFr").value.trim(),
    birthDate: document.getElementById("newBirthDate").value,
    category: document.getElementById("newPlayerCat").value,
    positionCode: document.getElementById("newPlayerPos").value,
    shirtNumber: parseInt(document.getElementById("newPlayerNum").value) || 10,
    guardianName: document.getElementById("newGuardianName").value.trim(),
    guardianCin: document.getElementById("newGuardianCin").value.trim().toUpperCase(),
    phone: document.getElementById("newPhone").value.trim(),
    address: document.getElementById("newAddress").value.trim(),
    birthAct: document.getElementById("newBirthAct").value.trim(),
    licence: document.getElementById("newLicence").value.trim(),
    monthlyFee: Number(document.getElementById("newMonthlyFee").value) || 100,
    registrationFee: Number(document.getElementById("newRegFee").value) || 150,
    payments: existing && existing.payments ? existing.payments : getDefaultPayments(),
    photo: compressedPhotoBase64 || (existing ? existing.photo : ""),
    sessionsTotal: existing ? existing.sessionsTotal : 1,
    sessionsAttended: existing ? existing.sessionsAttended : 1,
    career: existing ? existing.career : {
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
    matchRatings: existing ? existing.matchRatings : []
  };

  try {
    await persistPlayer(playerObj);
    resetPlayerForm();
    alert(currentLang === "ar" ? "تم حفظ ونشر ملف اللاعب بنجاح." : "Dossier du joueur enregistré et publié.");
    switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
  } catch (err) {
    alert(currentLang === "ar" ? "حدث خطأ أثناء الحفظ." : "Erreur lors de l'enregistrement.");
  }
};

window.editPlayerProfile = function(id) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === id);
  if (!p) return;

  document.getElementById("editPlayerId").value = p.id;
  document.getElementById("newMatricule").value = p.matricule || "";
  document.getElementById("newPlayerNameAr").value = p.nameAr || "";
  document.getElementById("newPlayerNameFr").value = p.nameFr || "";
  document.getElementById("newBirthDate").value = p.birthDate || "";
  document.getElementById("newPlayerCat").value = p.category || "U15";
  document.getElementById("newPlayerPos").value = p.positionCode || "FWD";
  document.getElementById("newPlayerNum").value = p.shirtNumber || 10;
  document.getElementById("newGuardianName").value = p.guardianName || "";
  document.getElementById("newGuardianCin").value = p.guardianCin || "";
  document.getElementById("newPhone").value = p.phone || "";
  document.getElementById("newAddress").value = p.address || "";
  document.getElementById("newBirthAct").value = p.birthAct || "";
  document.getElementById("newLicence").value = p.licence || "";
  document.getElementById("newMonthlyFee").value = p.monthlyFee ?? 100;
  document.getElementById("newRegFee").value = p.registrationFee ?? 150;

  if (p.photo) {
    document.getElementById("photoPreviewImg").src = p.photo;
    document.getElementById("photoPreviewWrap").style.display = "block";
  } else {
    document.getElementById("photoPreviewWrap").style.display = "none";
  }

  document.getElementById("saveProfileBtn").textContent = t("updatePlayerBtn");
  document.getElementById("cancelEditBtn").style.display = "block";
  switchTab("manage", document.getElementById("navManageBtn"));
};

window.resetPlayerForm = function() {
  document.getElementById("editPlayerId").value = "";
  document.getElementById("playerAdminForm").reset();
  compressedPhotoBase64 = "";
  document.getElementById("photoPreviewWrap").style.display = "none";
  document.getElementById("saveProfileBtn").textContent = t("addPlayerBtn");
  document.getElementById("cancelEditBtn").style.display = "none";
};

window.deletePlayerProfile = async function(id) {
  if (!isAdmin) return;
  const msg = currentLang === "ar" ? "هل أنت متأكد من حذف ملف هذا اللاعب نهائياً؟" : "Supprimer définitivement ce joueur ?";
  if (!confirm(msg)) return;
  await deleteDoc(doc(db, "players", id));
  closeModal();
};

// =========================================================================
// 10. النوافذ والتنقل وتغيير اللغة
// =========================================================================
window.openPlayerModal = function(id) {
  const p = playersList.find(item => item.id === id);
  if (!p) return;
  const c = p.career || {};
  const totalPens = (c.penaltiesScored || 0) + (c.penaltiesMissed || 0);
  const penRate = totalPens > 0 ? ` (${Math.round((c.penaltiesScored / totalPens) * 100)}%)` : "";
  const age = calculateAge(p.birthDate);
  const fin = getPlayerPaidStats(p);

  const adminSectionHtml = isAdmin ? `
    <div class="admin-only-box">
      <div class="admin-only-title">${t("adminBoxTitle")}</div>
      <div class="modal-stat-row"><span>${t("matriculeLabel")}:</span><strong>${p.matricule || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("birthDateLabel")}:</span><strong>${p.birthDate || "-"} ${age !== "" ? `(${age} ${t("ageLabel")})` : ""}</strong></div>
      <div class="modal-stat-row"><span>${t("guardianNameLabel")}:</span><strong>${p.guardianName || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("guardianCinLabel")}:</span><strong>${p.guardianCin || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("phoneLabel")}:</span><strong dir="ltr">${p.phone || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("addressLabel")}:</span><strong>${p.address || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("birthActLabel")}:</span><strong>${p.birthAct || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("licenceLabel")}:</span><strong>${p.licence || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("thMonthlyFee")}:</span><strong>${fin.monthlyFee} DH (${fin.paidMonthsCount}/10)</strong></div>
      <div class="modal-stat-row"><span>${t("thRegInsurance")}:</span><strong>${fin.payments.registrationPaid ? `✅ ${t("paidText")} (${fin.regFee} DH)` : `❌ ${t("unpaidText")}`}</strong></div>
      <div class="modal-stat-row"><span>${t("thTotalPaid")}:</span><strong>${fin.totalPaid} DH</strong></div>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="fc-primary-btn" style="padding:8px;" onclick="closeModal(); editPlayerProfile('${p.id}')">${t("updatePlayerBtn")}</button>
        <button class="fc-danger-btn" style="padding:8px; width:auto;" onclick="deletePlayerProfile('${p.id}')">🗑️</button>
      </div>
    </div>
  ` : "";

  document.getElementById("modalTitle").textContent = `${getPlayerName(p)} (#${p.shirtNumber})`;
  document.getElementById("modalBody").innerHTML = `
    <div style="text-align:center; margin-bottom:12px;">
      <img src="${p.photo || defaultAvatar}" style="width:86px; height:86px; border-radius:50%; object-fit:cover; border:2px solid #eab308;" />
    </div>
    <div class="modal-stat-row"><span>${t("thCategory")} / ${t("thPosition")}:</span><strong>${p.category} - ${getPosFull(p.positionCode)}</strong></div>
    <div class="modal-stat-row"><span>${t("thRating")}:</span><strong>${getAverageRating(p.matchRatings)} / 10</strong></div>
    <div class="modal-stat-row"><span>${t("thAttRate")}:</span><strong>${getAttendancePct(p)}% (${p.sessionsAttended}/${p.sessionsTotal})</strong></div>
    <div class="modal-stat-row"><span>${t("modalStarts")}:</span><strong>${c.starts || 0}</strong></div>
    <div class="modal-stat-row"><span>${t("modalSubs")}:</span><strong>${c.subs || 0}</strong></div>
    <div class="modal-stat-row"><span>${t("modalGoals")}:</span><strong>${c.goals || 0}</strong></div>
    <div class="modal-stat-row"><span>${t("modalAssists")}:</span><strong>${c.assists || 0}</strong></div>
    <div class="modal-stat-row"><span>${t("modalPens")}:</span><strong>${c.penaltiesScored || 0} / ${c.penaltiesMissed || 0}${penRate}</strong></div>
    ${p.positionCode === "GK" ? `
      <div class="modal-stat-row"><span>${t("modalCS")}:</span><strong>${c.cleanSheets || 0}</strong></div>
      <div class="modal-stat-row"><span>${t("modalPenSaved")}:</span><strong>${c.penaltiesSaved || 0}</strong></div>
    ` : ""}
    <div class="modal-stat-row"><span>${t("modalCards")}:</span><strong>${c.yellowCards || 0} / ${c.redCards || 0}</strong></div>
    <div class="modal-stat-row"><span>${t("modalRecent")}:</span><strong>${p.matchRatings && p.matchRatings.length ? p.matchRatings.slice(-5).join(" - ") : "-"}</strong></div>
    ${adminSectionHtml}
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
  if (btn) btn.classList.add("active");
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
