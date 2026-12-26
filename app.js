import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, query } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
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

// رابط كروب الواتساب الرسمي للأكاديمية
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/G9yDSJ4IgX6BSIYGSNC3ks?s=sh&p=i&iam=2";

const MONTHS_KEYS = ["sep", "oct", "nov", "dec", "jan", "feb", "mar", "apr", "may", "jun"];

// =========================================================================
// الثوابت الرسمية للتعريفة المالية (بالدرهم)
// =========================================================================
const FEE_KIT = 150;
const FEE_INSURANCE = 100;
const FEE_ENROLLMENT = 50;
const FEE_PACK_NORMAL = 300;
const FEE_PACK_SIBLING = 250;
const FEE_MONTHLY_NORMAL = 120;
const FEE_MONTHLY_SIBLING = 100;

const FORMATIONS = {
  "4-3-3": [
    { slot: "GK", label: "GK", x: 50, y: 90 },
    { slot: "LB", label: "LB", x: 16, y: 72 },
    { slot: "LCB", label: "CB", x: 38, y: 75 },
    { slot: "RCB", label: "CB", x: 62, y: 75 },
    { slot: "RB", label: "RB", x: 84, y: 72 },
    { slot: "LCM", label: "CM", x: 26, y: 50 },
    { slot: "CDM", label: "CDM", x: 50, y: 55 },
    { slot: "RCM", label: "CM", x: 74, y: 50 },
    { slot: "LW", label: "LW", x: 20, y: 24 },
    { slot: "ST", label: "ST", x: 50, y: 18 },
    { slot: "RW", label: "RW", x: 80, y: 24 }
  ],
  "4-4-2": [
    { slot: "GK", label: "GK", x: 50, y: 90 },
    { slot: "LB", label: "LB", x: 16, y: 72 },
    { slot: "LCB", label: "CB", x: 38, y: 75 },
    { slot: "RCB", label: "CB", x: 62, y: 75 },
    { slot: "RB", label: "RB", x: 84, y: 72 },
    { slot: "LM", label: "LM", x: 16, y: 48 },
    { slot: "LCM", label: "CM", x: 38, y: 50 },
    { slot: "RCM", label: "CM", x: 62, y: 50 },
    { slot: "RM", label: "RM", x: 84, y: 48 },
    { slot: "LS", label: "ST", x: 36, y: 20 },
    { slot: "RS", label: "ST", x: 64, y: 20 }
  ],
  "4-2-3-1": [
    { slot: "GK", label: "GK", x: 50, y: 90 },
    { slot: "LB", label: "LB", x: 16, y: 73 },
    { slot: "LCB", label: "CB", x: 38, y: 76 },
    { slot: "RCB", label: "CB", x: 62, y: 76 },
    { slot: "RB", label: "RB", x: 84, y: 73 },
    { slot: "LDM", label: "CDM", x: 35, y: 56 },
    { slot: "RDM", label: "CDM", x: 65, y: 56 },
    { slot: "LAM", label: "LW", x: 20, y: 36 },
    { slot: "CAM", label: "CAM", x: 50, y: 38 },
    { slot: "RAM", label: "RW", x: 80, y: 36 },
    { slot: "ST", label: "ST", x: 50, y: 18 }
  ],
  "3-5-2": [
    { slot: "GK", label: "GK", x: 50, y: 90 },
    { slot: "LCB", label: "CB", x: 25, y: 74 },
    { slot: "CB", label: "CB", x: 50, y: 76 },
    { slot: "RCB", label: "CB", x: 75, y: 74 },
    { slot: "LWB", label: "LWB", x: 14, y: 50 },
    { slot: "LCM", label: "CM", x: 32, y: 52 },
    { slot: "CDM", label: "CDM", x: 50, y: 56 },
    { slot: "RCM", label: "CM", x: 68, y: 52 },
    { slot: "RWB", label: "RWB", x: 86, y: 50 },
    { slot: "LS", label: "ST", x: 36, y: 22 },
    { slot: "RS", label: "ST", x: 64, y: 22 }
  ]
};

let tacticalLineup = JSON.parse(localStorage.getItem("adrar_lineup") || "{}");
let activeTacticalSlot = null;
let playersList = [];
let convocationsList = [];
let sponsorsList = [];
let liveMatchData = {
  opponent: "الخصم",
  homeScore: 0,
  awayScore: 0,
  status: "قبل المباراة",
  events: []
};

// متغيرات الأرشيف الرقمي (سكان البطاقة الوطنية وعقد الازدياد)
let compressedPhotoBase64 = "";
let compressedCinScanBase64 = "";
let compressedBirthActScanBase64 = "";

// =========================================================================
// 2. قاموس الترجمة الكامل (العربية / الفرنسية)
// =========================================================================
const i18n = {
  ar: {
    academyName: "أكاديمية أدرار لكرة القدم التوامة",
    academySubtitle: "المنصة الرسمية لتتبع المسار والملفات الإدارية",
    roleViewer: "وضع الاطلاع",
    roleAdmin: "صلاحية المسؤول",
    navDashboard: "لوحة القيادة",
    navTactics: "التكتيك",
    navConvocations: "الاستدعاءات",
    navTraining: "التداريب",
    navCareer: "سجل المسار",
    navMatch: "+ مباراة",
    navFinance: "المالية",
    navManage: "الإدارة",
    sponsorsTitle: "🤝 شركاء ورعاة الأكاديمية",
    sponsorsSubtitle: "المساهمون الرسميون في دعم المواهب الشابة بأكاديمية أدرار التوامة.",
    manageSponsorsTitle: "🤝 إضافة راعي محلي جديد (Sponsor)",
    manageSponsorsDesc: "يظهر إعلان الراعي في لوحة القيادة مع عداد تلقائي لعدد النقرات.",
    addSponsorBtn: "+ إضافة",
    createConvTitle: "📢 إنشاء استدعاء مباراة جديد",
    createConvDesc: "أضف تفاصيل المباراة ورابط موقع الملعب (GPS) ومشاركة التنقل لأولياء الأمور.",
    convDateLabel: "التاريخ",
    convTimeLabel: "التوقيت",
    convStadiumLabel: "اسم الملعب",
    convGpsLabel: "رابط Google Maps (GPS)",
    saveConvBtn: "نشر الاستدعاء للجميع",
    missingDocsTitle: "⚠️ إشعارات وثائق العصبة الناقصة (مراكش آسفي)",
    missingDocsDesc: "قائمة اللاعبين الذين تنقصهم إحدى وثائق العصبة المطلوبة مع زر تذكير مباشر لولي الأمر عبر واتساب.",
    tacticsTitle: "🧩 اللوحة التكتيكية التفاعلية (Ardoise Tactique)",
    tacticsSubtitle: "اختر الخطة والفئة العمرية، ثم اضغط على أي مركز في الملعب لتعيين لاعب من الفريق.",
    clearPitchBtn: "إعادة تعيين",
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
    thDiscount: "إخوة (100/250)",
    thKitPack: "البذلة (150)",
    thActions: "إجراءات",
    careerTitle: "السجل الإحصائي لمسار اللاعبين",
    careerSubtitle: "مرتبون من الأصغر سناً إلى الأكبر.",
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
    financeTitle: "💳 المالية (البذلة 150 | التأمين 100 | الانخراط 50 = 300 د.م | الإخوة 250 د.م و100 د.م/شهر)",
    financeSubtitle: "اللاعبون مرتبون من الأصغر سناً إلى الأكبر. اضغط على أي خانة لتغيير حالتها أو إصدار وصل PDF.",
    thMonthlyFee: "الواجب الشهري",
    thRegInsurance: "التأمين+الانخراط (150)",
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
    excelSectionDesc: "استورد لائحة اللاعبين بضغطة زر، أو صدّر ملف التأمين والواجبات والمسار الرياضي.",
    importExcelBtn: "⬆️ استيراد ملف Excel للاعبين (رفع مباشر للسحابة)",
    exportExcelAdminBtn: "⬇️ ملف الإدارة والتأمين (.xlsx)",
    exportExcelFinanceBtn: "⬇️ سجل الواجبات الشهرية (.xlsx)",
    exportExcelStatsBtn: "⬇️ سجل المسار الرياضي (.xlsx)",
    addPlayerTitle: "إضافة / تعديل الملف الإداري والرياضي والمالي للاعب",
    addPlayerSubtitle: "جميع المعطيات الإدارية والمالية محمية ولا تظهر إلا للمسؤول المصرح له.",
    secIdentity: "1. الهوية والبيانات الرياضية",
    secGuardian: "2. بيانات ولي الأمر ووثائق العصبة المطلوبة",
    secDna: "3. مؤشرات تطور اللاعب (Player DNA / 99)",
    secFinance: "4. الواجبات الشهرية (120 / 100 للإخوة)، التأمين، البذلة والانخراط",
    playerNameArLabel: "الاسم الكامل للاعب (بالعربية) *",
    playerNameFrLabel: "الاسم الكامل للاعب (بالفرنسية) *",
    matriculeLabel: "رقم التسجيل (Matricule) *",
    birthDateLabel: "تاريخ الازدياد *",
    shirtNumLabel: "رقم القميص *",
    guardianNameLabel: "الاسم الكامل لولي الأمر *",
    guardianCinLabel: "ب ت و لولي الأمر (CIN) *",
    phoneLabel: "رقم هاتف ولي الأمر *",
    addressLabel: "العنوان الكامل",
    birthActLabel: "رقم عقد الازدياد",
    licenceLabel: "رقم الرخصة الجامعية",
    medicalCertLabel: "شهادة طبية",
    commitmentLabel: "الاتفاقية / الالتزام",
    docJ6Label: "ج 6 (J6)",
    missingOpt: "ناقصة",
    doneOpt: "متوفرة",
    monthlyFeeLabel: "الواجب الشهري (د.م) * [120 عادي | 100 إخوة]",
    discountLabel: "تخفيض شهري للإخوة (20 د.م للإخوة)",
    regFeeLabel: "التأمين والانخراط (د.م) [100 تأمين + 50 انخراط = 150]",
    kitFeeLabel: "البذلة الرياضية (150 د.م)",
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
    ageLabel: "سنة"
  },
  fr: {
    academyName: "Académie Adrar de Football Touama",
    academySubtitle: "Plateforme officielle de suivi du parcours et gestion administrative",
    roleViewer: "Mode Consultation",
    roleAdmin: "Administrateur",
    navDashboard: "Accueil",
    navTactics: "Tactique",
    navConvocations: "Convocations",
    navTraining: "Entraînements",
    navCareer: "Parcours",
    navMatch: "+ Match",
    navFinance: "Finances",
    navManage: "Gestion",
    sponsorsTitle: "🤝 Partenaires & Sponsors",
    sponsorsSubtitle: "Nos partenaires officiels qui soutiennent les jeunes talents.",
    manageSponsorsTitle: "🤝 Ajouter un Sponsor local",
    manageSponsorsDesc: "Affiché sur le tableau de bord avec compteur de clics en temps réel.",
    addSponsorBtn: "+ Ajouter",
    createConvTitle: "📢 Publier une convocation de match",
    createConvDesc: "Ajoutez les détails du match, le lien GPS et le covoiturage.",
    convDateLabel: "Date",
    convTimeLabel: "Heure",
    convStadiumLabel: "Stade",
    convGpsLabel: "Lien Google Maps (GPS)",
    saveConvBtn: "Publier la convocation",
    missingDocsTitle: "⚠️ Alertes Pièces Manquantes (Ligue Marrakech-Safi)",
    missingDocsDesc: "Joueurs avec documents de la ligue manquants et rappel WhatsApp.",
    tacticsTitle: "🧩 Ardoise Tactique Interactive",
    tacticsSubtitle: "Choisissez la formation et cliquez sur un poste pour y placer un joueur.",
    clearPitchBtn: "Réinitialiser",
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
    thDiscount: "Fratrie (100/250)",
    thKitPack: "Tenue (150)",
    thActions: "Actions",
    careerTitle: "Historique statistique du parcours",
    careerSubtitle: "Classés du plus jeune au plus âgé.",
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
    financeTitle: "💳 Finances (Tenue 150 | Ass. 100 | Insc. 50 = 300 DH | Fratrie: 250 DH et 100 DH/mois)",
    financeSubtitle: "Classés du plus jeune au plus âgé. Cliquez pour basculer (Payé / Impayé) ou générer le reçu PDF.",
    thMonthlyFee: "Mensualité",
    thRegInsurance: "Ass.+Insc. (150)",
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
    excelSectionDesc: "Importez la liste des joueurs en un clic ou exportez vos bilans.",
    importExcelBtn: "⬆️ Importer fichier Excel des joueurs (Cloud)",
    exportExcelAdminBtn: "⬇️ Liste Assurance / Admin (.xlsx)",
    exportExcelFinanceBtn: "⬇️ Registre Cotisations (.xlsx)",
    exportExcelStatsBtn: "⬇️ Bilan Parcours Sportif (.xlsx)",
    addPlayerTitle: "Ajouter / Modifier le dossier administratif, financier et sportif",
    addPlayerSubtitle: "Les données personnelles et financières sont strictement réservées à l'administrateur.",
    secIdentity: "1. Identité et données sportives",
    secGuardian: "2. Tuteur légal et documents de la Ligue",
    secDna: "3. Radar de progression (Player DNA / 99)",
    secFinance: "4. Cotisations (120 / 100 Fratrie), Tenue, Assurance et Inscription",
    playerNameArLabel: "Nom complet du joueur (Arabe) *",
    playerNameFrLabel: "Nom complet du joueur (Français) *",
    matriculeLabel: "Numéro de Matricule *",
    birthDateLabel: "Date de naissance *",
    shirtNumLabel: "Numéro de maillot *",
    guardianNameLabel: "Nom complet du Parent / Tuteur *",
    guardianCinLabel: "CIN du Tuteur *",
    phoneLabel: "Téléphone du Tuteur *",
    addressLabel: "Adresse complète",
    birthActLabel: "Acte de Naissance",
    licenceLabel: "N° Licence",
    medicalCertLabel: "Certificat médical",
    commitmentLabel: "Engagement / Convention",
    docJ6Label: "J6",
    missingOpt: "Manquant",
    doneOpt: "Fourni",
    monthlyFeeLabel: "Cotisation mensuelle (DH) * [120 | 100 Fratrie]",
    discountLabel: "Remise Fratrie mensuelle (20 DH)",
    regFeeLabel: "Assurance & Inscription (100 + 50 = 150 DH)",
    kitFeeLabel: "Tenue sportive (150 DH)",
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
    ageLabel: "ans"
  }
};

let currentLang = localStorage.getItem("adrar_lang") || "ar";
let isAdmin = false;

const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' fill='%230f172a'/><circle cx='60' cy='44' r='22' fill='%23eab308'/><path d='M24 108c0-20 16-34 36-34s36 14 36 34' fill='%2310b981'/></svg>";

function getDefaultPayments() {
  return {
    registrationPaid: false,
    kitPaid: false,
    months: { sep: false, oct: false, nov: false, dec: false, jan: false, feb: false, mar: false, apr: false, may: false, jun: false }
  };
}

function sortPlayersYoungestFirst(list) {
  return [...list].sort((a, b) => {
    const da = a.birthDate ? new Date(a.birthDate).getTime() : 0;
    const db = b.birthDate ? new Date(b.birthDate).getTime() : 0;
    if (da && db) return db - da;
    if (da) return -1;
    if (db) return 1;
    return (a.nameAr || "").localeCompare(b.nameAr || "");
  });
}

// =========================================================================
// 3. المزامنة السحابية مع Firestore
// =========================================================================
onAuthStateChanged(auth, (user) => {
  setAdminState(!!user);
  renderAll();
});

onSnapshot(query(collection(db, "players")), (snap) => {
  const raw = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  playersList = sortPlayersYoungestFirst(raw);
  renderAll();
});

onSnapshot(collection(db, "convocations"), (snap) => {
  convocationsList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  renderConvocations();
});

onSnapshot(collection(db, "sponsors"), (snap) => {
  sponsorsList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  renderSponsors();
});

onSnapshot(doc(db, "live", "current"), (snap) => {
  if (snap.exists()) {
    liveMatchData = snap.data();
  }
  renderLiveMatch();
});

onSnapshot(collection(db, "match_album"), (snap) => {
  const grid = document.getElementById("matchAlbumGrid");
  if (!grid) return;
  const photos = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  grid.innerHTML = photos.map(ph => `
    <div style="position:relative; border-radius:12px; overflow:hidden; border:1px solid rgba(234,179,8,0.4);">
      <img src="${ph.img}" style="width:100%; height:140px; object-fit:cover; display:block;" />
      ${isAdmin ? `<button onclick="deleteAlbumPhoto('${ph.id}')" style="position:absolute; top:4px; left:4px; background:rgba(239,68,68,0.85); color:#fff; border:none; border-radius:6px; padding:2px 6px; cursor:pointer;">✕</button>` : ""}
    </div>
  `).join("");
});

function setAdminState(adminStatus) {
  isAdmin = adminStatus;
  const setDisplay = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.style.display = val;
  };
  const badge = document.getElementById("roleIndicator");
  setDisplay("navMatchBtn", isAdmin ? "flex" : "none");
  setDisplay("navFinanceBtn", isAdmin ? "flex" : "none");
  setDisplay("navManageBtn", isAdmin ? "flex" : "none");
  setDisplay("adminTrainingControls", isAdmin ? "block" : "none");
  setDisplay("convocationAdminBox", isAdmin ? "block" : "none");
  setDisplay("waBroadcastBox", isAdmin ? "block" : "none");
  setDisplay("adminLiveControls", isAdmin ? "block" : "none");
  setDisplay("adminAlbumUpload", isAdmin ? "block" : "none");
  setDisplay("authLoggedOutView", isAdmin ? "none" : "block");
  setDisplay("authLoggedInView", isAdmin ? "block" : "none");

  if (badge) {
    badge.className = isAdmin ? "role-badge admin" : "role-badge viewer";
    badge.textContent = isAdmin ? t("roleAdmin") : t("roleViewer");
  }
}

window.handleAdminLogin = async function(e) {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, document.getElementById("adminEmail").value.trim(), document.getElementById("adminPassword").value);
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
// 4. طاولة التحكم المباشرة + مولّد الأفيش + ألبوم الصور
// =========================================================================
function renderLiveMatch() {
  const oppEl = document.getElementById("liveOpponentName");
  const homeEl = document.getElementById("liveScoreHome");
  const awayEl = document.getElementById("liveScoreAway");
  const statusEl = document.getElementById("liveMatchStatus");
  const eventsEl = document.getElementById("liveEventsList");

  if (oppEl) oppEl.textContent = liveMatchData.opponent || "الخصم";
  if (homeEl) homeEl.textContent = liveMatchData.homeScore || 0;
  if (awayEl) awayEl.textContent = liveMatchData.awayScore || 0;
  if (statusEl) statusEl.textContent = liveMatchData.status || "قبل المباراة";
  if (eventsEl) {
    eventsEl.innerHTML = (liveMatchData.events || []).map(e => `<div>• ${e}</div>`).join("");
  }
}

window.updateLiveMatch = async function() {
  if (!isAdmin) return;
  liveMatchData.opponent = document.getElementById("liveOppInput").value.trim() || liveMatchData.opponent;
  liveMatchData.status = document.getElementById("liveStatusInput").value;
  await setDoc(doc(db, "live", "current"), liveMatchData);
};

window.changeLiveScore = async function(team, delta) {
  if (!isAdmin) return;
  if (team === "home") liveMatchData.homeScore = Math.max(0, (liveMatchData.homeScore || 0) + delta);
  if (team === "away") liveMatchData.awayScore = Math.max(0, (liveMatchData.awayScore || 0) + delta);
  await setDoc(doc(db, "live", "current"), liveMatchData);
};

window.addLiveEvent = async function() {
  if (!isAdmin) return;
  const txt = prompt("أدخل الحدث (مثال: 23' هدف محمد | 40' بطاقة صفراء يوسف):");
  if (!txt) return;
  liveMatchData.events = [...(liveMatchData.events || []), txt];
  await setDoc(doc(db, "live", "current"), liveMatchData);
};

window.resetLiveMatch = async function() {
  if (!isAdmin || !confirm("تصفير نتيجة وأحداث المباراة المباشرة؟")) return;
  liveMatchData = { opponent: "الخصم", homeScore: 0, awayScore: 0, status: "قبل المباراة", events: [] };
  await setDoc(doc(db, "live", "current"), liveMatchData);
};

window.printMatchReportPdf = function() {
  const win = window.open("", "_blank", "width=650,height=700");
  win.document.write(`
    <html dir="rtl" lang="ar"><head><title>تقرير المباراة</title>
    <style>body{font-family:Arial,sans-serif;padding:24px;} .box{border:2px solid #064e3b;padding:20px;border-radius:12px;} h1{color:#064e3b;text-align:center;}</style></head>
    <body><div class="box">
      <h1>أكاديمية أدرار لكرة القدم التوامة</h1>
      <h2 style="text-align:center;">تقرير المباراة الرسمي</h2>
      <p><strong>المباراة:</strong> أدرار التوامة (${liveMatchData.homeScore}) - (${liveMatchData.awayScore}) ${liveMatchData.opponent}</p>
      <p><strong>الحالة:</strong> ${liveMatchData.status}</p>
      <h3>أحداث المباراة:</h3>
      <ul>${(liveMatchData.events || []).map(e => `<li>${e}</li>`).join("") || "<li>لا توجد أحداث مسجلة</li>"}</ul>
    </div><script>window.onload=()=>window.print();<\/script></body></html>
  `);
  win.document.close();
};

window.generateMatchPoster = function() {
  const canvas = document.getElementById("matchPosterCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const type = document.getElementById("posterType").value;
  const opp = document.getElementById("posterOpponent").value.trim() || "الفريق الخصم";
  const dateStr = document.getElementById("posterDate").value.trim();
  const placeStr = document.getElementById("posterPlace").value.trim();
  const scoreStr = document.getElementById("posterScore").value.trim();

  const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
  grad.addColorStop(0, "#064e3b");
  grad.addColorStop(0.5, "#090d16");
  grad.addColorStop(1, "#1e293b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = "#eab308";
  ctx.lineWidth = 14;
  ctx.strokeRect(30, 30, 1020, 1020);

  ctx.textAlign = "center";
  ctx.fillStyle = "#fef08a";
  ctx.font = "bold 56px Cairo, Arial";
  ctx.fillText(type === "matchday" ? "يوم المباراة | MATCHDAY" : "النتيجة النهائية | FULL TIME", 540, 160);

  ctx.fillStyle = "#34d399";
  ctx.font = "bold 40px Cairo, Arial";
  ctx.fillText("أكاديمية أدرار لكرة القدم التوامة", 540, 260);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 88px Cairo, Arial";
  ctx.fillText("أدرار التوامة", 540, 460);

  ctx.fillStyle = "#eab308";
  ctx.font = "bold 110px Rajdhani, Arial";
  ctx.fillText(type === "matchday" ? "VS" : scoreStr, 540, 610);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 88px Cairo, Arial";
  ctx.fillText(opp, 540, 760);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 42px Cairo, Arial";
  ctx.fillText(`📅 ${dateStr}   |   📍 ${placeStr}`, 540, 940);
};

window.downloadMatchPoster = function() {
  const canvas = document.getElementById("matchPosterCanvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = `Adrar_Poster_${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
};

window.uploadAlbumPhoto = function(event) {
  if (!isAdmin) return;
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = async function() {
      const canvas = document.createElement("canvas");
      canvas.width = 480; canvas.height = 480;
      const ctx = canvas.getContext("2d");
      const m = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 480, 480);
      const id = "PH-" + Date.now();
      await setDoc(doc(db, "match_album", id), { id, img: canvas.toDataURL("image/jpeg", 0.72) });
      event.target.value = "";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
};

window.deleteAlbumPhoto = async function(id) {
  if (!isAdmin) return;
  await deleteDoc(doc(db, "match_album", id));
};

// =========================================================================
// 5. إعلانات كروب الواتساب الموحدة
// =========================================================================
window.sendEventToWhatsAppGroup = async function() {
  const type = document.getElementById("waEventType")?.value || "training";
  const category = document.getElementById("waEventCategory")?.value || "جميع الفئات";
  const dateVal = document.getElementById("waEventDate")?.value || new Date().toISOString().split("T")[0];
  const timeVal = document.getElementById("waEventTime")?.value || "10:00";
  const placeVal = document.getElementById("waEventPlace")?.value.trim() || "سيتم التحديد لاحقاً";
  const noteVal = document.getElementById("waEventNote")?.value.trim();

  const headers = {
    training: "⚽ *إعلان عن حصة تدريبية*",
    league_match: "🏆 *استدعاء لمباراة إقصائيات العصبة*",
    plateau: "🎪 *إعلان عن مشاركة في بلاطو (Plateau)*",
    trip: "🚌 *إعلان عن رحلة / خرجة رياضية*"
  };

  const title = headers[type] || headers.training;

  let msg = `🌟 *أكاديمية أدرار لكرة القدم التوامة* 🌟\n\n`;
  msg += `${title}\n`;
  msg += `👥 الفئة المعنية: *${category}*\n`;
  msg += `📅 التاريخ: *${dateVal}*\n`;
  msg += `⏰ التوقيت: *${timeVal}*\n`;
  msg += `📍 المكان/الوجهة: *${placeVal}*\n`;

  if (noteVal) msg += `📝 ملاحظة: *${noteVal}*\n`;

  msg += `\n`;
  if (type === "league_match") {
    msg += `المرجو من اللاعبين المستدعين الحضور في الوقت المحدد بالبذلة الرسمية كاملة. بالتوفيق للأبطال! 💪⚽`;
  } else if (type === "plateau") {
    msg += `المرجو الحضور بالبذلة الكاملة وقارورة الماء واحترام توقيت التجمع. بالتوفيق للجميع! 💪`;
  } else if (type === "trip") {
    msg += `المرجو الالتزام بتوقيت الانطلاق وتوجيهات المؤطرين. رحلة ممتعة وموفقة للجميع! 🚌✨`;
  } else {
    msg += `المرجو الحضور في الوقت المحدد بالبذلة الرياضية وقارورة الماء. بالتوفيق للجميع! 💪`;
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(msg);
      alert("✅ تم نسخ الإعلان بنجاح!\nسيتم الآن فتح كروب الواتساب، قم فقط بـ (لصق / Coller) ثم إرسال.");
    } else {
      prompt("انسخ الإعلان التالي وأرسله في الكروب:", msg);
    }
  } catch (err) {
    prompt("انسخ الإعلان التالي وأرسله في الكروب:", msg);
  }

  window.open(WHATSAPP_GROUP_URL, "_blank", "noopener");
};

// =========================================================================
// 6. روابط واتساب الذكية
// =========================================================================
function buildWhatsAppNumber(rawPhone) {
  if (!rawPhone) return "";
  let digits = String(rawPhone).replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "212" + digits.slice(1);
  else if (digits.length === 9 && (digits.startsWith("6") || digits.startsWith("7"))) digits = "212" + digits;
  return digits;
}

function getFinanceWhatsAppUrl(player) {
  const waNum = buildWhatsAppNumber(player.phone);
  if (!waNum) return "#";
  const st = getPlayerPaidStats(player);
  const unpaidMonths = MONTHS_KEYS
    .filter(m => !st.payments.months[m])
    .map(m => t("m" + m.charAt(0).toUpperCase() + m.slice(1)));

  const msg = currentLang === "ar"
    ? `السلام عليكم ${player.guardianName || "ولي الأمر"}، معكم إدارة أكاديمية أدرار لكرة القدم التوامة. نذكركم بالواجبات الشهرية الخاصة باللاعب ${player.nameAr} (${st.effectiveMonthly} د.م/شهر${st.isSibling ? " - تسعيرة الإخوة" : ""}). الأشهر المتبقية: ${unpaidMonths.length ? unpaidMonths.join("، ") : "لا يوجد"}. شكراً لتعاونكم ⚽`
    : `Bonjour ${player.guardianName || ""}, Académie Adrar Touama. Rappel cotisations de ${player.nameFr || player.nameAr} (${st.effectiveMonthly} DH/mois${st.isSibling ? " - Tarif fratrie" : ""}). Mois restants : ${unpaidMonths.length ? unpaidMonths.join(", ") : "Aucun"}. Merci ⚽`;

  return `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
}

function getMissingDocsWhatsAppUrl(player, missingArr) {
  const waNum = buildWhatsAppNumber(player.phone);
  if (!waNum) return "#";
  const msg = currentLang === "ar"
    ? `السلام عليكم ${player.guardianName || "ولي الأمر"}، إدارة أكاديمية أدرار لكرة القدم التوامة. لإتمام ملف تسجيل اللاعب ${player.nameAr} لدى العصبة، المرجو موافاتنا بالوثائق الناقصة التالية: ${missingArr.join("، ")}. شكراً لتعاونكم ⚽`
    : `Bonjour ${player.guardianName || ""}, Académie Adrar Touama. Pour finaliser le dossier Ligue de ${player.nameFr || player.nameAr}, merci de fournir : ${missingArr.join(", ")}. Merci ⚽`;
  return `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
}

// =========================================================================
// 7. وصل الأداء PDF
// =========================================================================
window.printPaymentReceipt = function(playerId) {
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  const st = getPlayerPaidStats(p);
  const paidMonthsNames = MONTHS_KEYS
    .filter(m => st.payments.months[m])
    .map(m => t("m" + m.charAt(0).toUpperCase() + m.slice(1)))
    .join("، ");

  const logoUrl = new URL("logo.png", window.location.href).href;

  const win = window.open("", "_blank", "width=650,height=740");
  win.document.write(`
    <html dir="rtl" lang="ar">
    <head>
      <title>وصل أداء - ${p.nameAr}</title>
      <style>
        body { font-family: 'Cairo', Arial, sans-serif; padding: 30px; color: #0f172a; }
        .box { border: 2px solid #064e3b; border-radius: 12px; padding: 24px; max-width: 550px; margin: auto; }
        .receipt-head { text-align:center; margin-bottom:14px; }
        .receipt-head img { width:84px; height:84px; object-fit:contain; margin-bottom:8px; }
        h1 { color: #064e3b; margin: 0 0 4px; font-size: 20px; text-align:center; }
        .sub { text-align:center; color:#ca8a04; font-weight:bold; margin-bottom:18px; font-size:14px; }
        .row { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px dashed #cbd5e1; font-size:14px; }
        .total { font-size: 18px; font-weight: 900; color: #064e3b; margin-top: 14px; text-align:center; background:#ecfdf5; padding:10px; border-radius:8px; }
        .sign { display:flex; justify-content:space-between; margin-top:38px; font-size:13px; }
      </style>
    </head>
    <body>
      <div class="box">
        <div class="receipt-head">
          <img src="${logoUrl}" onerror="this.style.display='none'" alt="Logo" />
          <h1>أكاديمية أدرار لكرة القدم التوامة</h1>
          <div class="sub">وصل أداء الواجبات الشهرية، البذلة، التأمين والانخراط</div>
        </div>
        <div class="row"><span>تاريخ الإصدار:</span><strong>${new Date().toLocaleDateString("fr-MA")}</strong></div>
        <div class="row"><span>اللاعب:</span><strong>${p.nameAr} (${p.category})</strong></div>
        <div class="row"><span>رقم الانخراط:</span><strong>${p.matricule || "-"}</strong></div>
        <div class="row"><span>ولي الأمر:</span><strong>${p.guardianName || "-"}</strong></div>
        <div class="row"><span>نوع التعريفة:</span><strong>${st.isSibling ? "تسعيرة الإخوة (مخفضة)" : "التعريفة العادية"}</strong></div>
        <div class="row"><span>حزمة التسجيل (البذلة 150 + التأمين 100 + الانخراط 50):</span><strong>${st.packTotal} د.م (${st.payments.kitPaid && st.payments.registrationPaid ? "خالص ✅" : "غير مكتمل"})</strong></div>
        <div class="row"><span>الواجب الشهري:</span><strong>${st.effectiveMonthly} د.م / شهر</strong></div>
        <div class="row"><span>الأشهر المؤداة (${st.paidMonthsCount}):</span><strong>${paidMonthsNames || "لا يوجد"}</strong></div>
        <div class="total">المجموع الإجمالي المؤدى: ${st.totalPaid} درهم</div>
        <div class="sign"><span>توقيع ولي الأمر</span><span>خاتم وتوقيع الإدارة</span></div>
      </div>
      <script>window.onload = () => window.print();<\/script>
    </body>
    </html>
  `);
  win.document.close();
};

// =========================================================================
// 8. إشعارات وثائق العصبة الناقصة
// =========================================================================
function getMissingDocs(p) {
  const missing = [];
  if (!p.birthAct || String(p.birthAct).trim() === "") missing.push(currentLang === "ar" ? "عقد الازدياد" : "Acte de naissance");
  if (!p.medicalCert) missing.push(currentLang === "ar" ? "شهادة طبية" : "Certificat médical");
  if (!p.commitment) missing.push(currentLang === "ar" ? "الاتفاقية / الالتزام" : "Engagement / Convention");
  if (!p.guardianCin || String(p.guardianCin).trim() === "") missing.push(currentLang === "ar" ? "ب ت و لولي الأمر" : "CIN Tuteur");
  if (!p.docJ6) missing.push(currentLang === "ar" ? "ج 6" : "J6");
  return missing;
}

function renderMissingDocsAlerts() {
  if (!isAdmin) return;
  const panel = document.getElementById("missingDocsPanel");
  const list = document.getElementById("missingDocsList");
  if (!panel || !list) return;
  const playersWithMissing = playersList
    .map(p => ({ p, missing: getMissingDocs(p) }))
    .filter(item => item.missing.length > 0);

  if (!playersWithMissing.length) {
    panel.style.display = "none";
    return;
  }

  panel.style.display = "block";
  list.innerHTML = playersWithMissing.map(({ p, missing }) => `
    <div class="att-item">
      <div>
        <strong>${getPlayerName(p)}</strong> <span style="color:var(--gold-light); font-size:0.74rem;">(${p.category})</span>
        <div style="font-size:0.78rem; color:#fca5a5; margin-top:3px;">
          ${currentLang === "ar" ? "تنقصه:" : "Manquant :"} <strong>${missing.join(" • ")}</strong>
        </div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <button class="fc-edit-mini-btn" onclick="editPlayerProfile('${p.id}')" title="تحديث الوثائق">✏️</button>
        ${p.phone ? `<a class="wa-btn" href="${getMissingDocsWhatsAppUrl(p, missing)}" target="_blank" rel="noopener">💬</a>` : ""}
      </div>
    </div>
  `).join("");
}

// =========================================================================
// 9. استدعاءات المباريات + GPS + التنقل المشترك
// =========================================================================
window.handleSaveConvocation = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;
  const convId = "CONV-" + Date.now();
  await setDoc(doc(db, "convocations", convId), {
    id: convId,
    opponent: document.getElementById("convOpponent").value.trim(),
    category: document.getElementById("convCategory").value,
    date: document.getElementById("convDate").value,
    time: document.getElementById("convTime").value,
    stadium: document.getElementById("convStadium").value.trim(),
    gps: document.getElementById("convGps").value.trim(),
    carpools: []
  });
  e.target.reset();
};

window.addCarpoolOffer = async function(convId) {
  const c = convocationsList.find(x => x.id === convId);
  if (!c) return;
  const name = prompt(currentLang === "ar" ? "اسم ولي الأمر:" : "Nom du parent :");
  if (!name) return;
  const seats = prompt(currentLang === "ar" ? "عدد المقاعد المتاحة في السيارة:" : "Nombre de places disponibles :", "2");
  if (!seats) return;
  const updated = [...(c.carpools || []), `${name} (${seats} مقاعد)`];
  await setDoc(doc(db, "convocations", convId), { ...c, carpools: updated });
};

window.deleteConvocation = async function(convId) {
  if (!isAdmin) return;
  await deleteDoc(doc(db, "convocations", convId));
};

function renderConvocations() {
  const wrap = document.getElementById("convocationsList");
  if (!wrap) return;
  if (!convocationsList.length) {
    wrap.innerHTML = `<div class="fc-panel" style="text-align:center; color:var(--text-muted);">${currentLang === "ar" ? "لا توجد استدعاءات مباريات حالياً." : "Aucune convocation pour le moment."}</div>`;
    return;
  }

  wrap.innerHTML = convocationsList.map(c => {
    const shareText = `📢 استدعاء مباراة - أكاديمية أدرار لكرة القدم التوامة\nالفئة: ${c.category}\nالمنافس: ${c.opponent}\nالتاريخ: ${c.date} الساعة ${c.time}\nالملعب: ${c.stadium}${c.gps ? `\nالموقع (GPS): ${c.gps}` : ""}`;
    const waShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    const carpoolHtml = (c.carpools || []).map(cp => `<span class="pay-chip paid" style="cursor:default;">🚗 ${cp}</span>`).join(" ");

    return `
      <div class="conv-card">
        <div class="conv-top">
          <strong style="color:var(--gold-light); font-size:1.05rem;">أكاديمية أدرار التوامة VS ${c.opponent}</strong>
          <span class="rate-pill">${c.category}</span>
        </div>
        <div class="modal-stat-row"><span>📅 ${t("convDateLabel")}:</span><strong>${c.date} • ${c.time}</strong></div>
        <div class="modal-stat-row"><span>🏟️ ${t("convStadiumLabel")}:</span><strong>${c.stadium}</strong></div>
        ${carpoolHtml ? `<div style="margin-top:8px; display:flex; flex-wrap:wrap; gap:6px;">${carpoolHtml}</div>` : ""}
        <div class="conv-actions">
          ${c.gps ? `<a class="pdf-btn" href="${c.gps}" target="_blank" rel="noopener">📍 GPS</a>` : ""}
          <button class="fc-secondary-btn" style="width:auto; padding:6px 12px;" onclick="addCarpoolOffer('${c.id}')">🚗 + تنقل مشترك</button>
          <a class="wa-btn" href="${waShare}" target="_blank" rel="noopener">💬 مشاركة واتساب</a>
          ${isAdmin ? `<button class="fc-danger-btn" style="width:auto; padding:6px 10px;" onclick="deleteConvocation('${c.id}')">🗑️</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

// =========================================================================
// 10. ركن الرعاة المحليين (Sponsors)
// =========================================================================
window.handleAddSponsor = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;
  const id = "SP-" + Date.now();
  await setDoc(doc(db, "sponsors", id), {
    id,
    name: document.getElementById("sponsorName").value.trim(),
    link: document.getElementById("sponsorLink").value.trim(),
    clicks: 0
  });
  e.target.reset();
};

window.trackSponsorClick = async function(sponsorId) {
  const s = sponsorsList.find(x => x.id === sponsorId);
  if (!s) return;
  await setDoc(doc(db, "sponsors", sponsorId), { ...s, clicks: (s.clicks || 0) + 1 });
};

window.deleteSponsor = async function(sponsorId) {
  if (!isAdmin) return;
  await deleteDoc(doc(db, "sponsors", sponsorId));
};

function renderSponsors() {
  const wrap = document.getElementById("sponsorsBannerList");
  const adminWrap = document.getElementById("adminSponsorsList");
  if (wrap) {
    wrap.innerHTML = sponsorsList.length
      ? sponsorsList.map(s => `
          <a class="sponsor-card" href="${s.link}" target="_blank" rel="noopener" onclick="trackSponsorClick('${s.id}')">
            <div class="sponsor-name">${s.name}</div>
            <div class="sponsor-meta">👆 ${s.clicks || 0} ${currentLang === "ar" ? "نقرة" : "clics"}</div>
          </a>
        `).join("")
      : `<div style="color:var(--text-muted); font-size:0.82rem;">${currentLang === "ar" ? "مساحة متاحة للرعاة والشركاء المحليين." : "Espace réservé aux partenaires locaux."}</div>`;
  }
  if (adminWrap && isAdmin) {
    adminWrap.innerHTML = sponsorsList.map(s => `
      <div class="att-item">
        <div><strong>${s.name}</strong> <span style="color:var(--gold-light); font-size:0.75rem;">(${s.clicks || 0} نقرات)</span></div>
        <button class="fc-danger-btn" style="width:auto; padding:4px 10px;" onclick="deleteSponsor('${s.id}')">🗑️</button>
      </div>
    `).join("");
  }
}

// =========================================================================
// 11. رادار تطور اللاعب (Player DNA SVG)
// =========================================================================
function buildPlayerDnaSvg(dna) {
  const tech = Number(dna?.tech ?? 70);
  const tac = Number(dna?.tac ?? 68);
  const phy = Number(dna?.phy ?? 72);
  const men = Number(dna?.men ?? 75);

  const cx = 100, cy = 100, maxR = 68;
  const pTech = `${cx},${cy - (tech / 100) * maxR}`;
  const pTac = `${cx + (tac / 100) * maxR},${cy}`;
  const pPhy = `${cx},${cy + (phy / 100) * maxR}`;
  const pMen = `${cx - (men / 100) * maxR},${cy}`;

  return `
    <div class="radar-wrap">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <polygon points="100,32 168,100 100,168 32,100" fill="none" stroke="rgba(255,255,255,0.18)" />
        <polygon points="100,66 134,100 100,134 66,100" fill="none" stroke="rgba(255,255,255,0.12)" />
        <line x1="100" y1="32" x2="100" y2="168" stroke="rgba(255,255,255,0.12)" />
        <line x1="32" y1="100" x2="168" y2="100" stroke="rgba(255,255,255,0.12)" />
        <polygon points="${pTech} ${pTac} ${pPhy} ${pMen}" fill="rgba(234,179,8,0.3)" stroke="#eab308" stroke-width="2" />
        <text x="100" y="20" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="bold">TECH ${tech}</text>
        <text x="184" y="104" text-anchor="end" fill="#34d399" font-size="11" font-weight="bold">TAC ${tac}</text>
        <text x="100" y="190" text-anchor="middle" fill="#34d399" font-size="11" font-weight="bold">PHY ${phy}</text>
        <text x="16" y="104" text-anchor="start" fill="#fef08a" font-size="11" font-weight="bold">MEN ${men}</text>
      </svg>
    </div>
  `;
}

// =========================================================================
// 12. اللوحة التكتيكية التفاعلية
// =========================================================================
window.renderTacticalPitch = function() {
  const formationKey = document.getElementById("tacticsFormation")?.value || "4-3-3";
  const pitch = document.getElementById("tacticalPitch");
  if (!pitch) return;

  const slots = FORMATIONS[formationKey] || FORMATIONS["4-3-3"];
  pitch.innerHTML = slots.map(s => {
    const assignedId = tacticalLineup[`${formationKey}_${s.slot}`];
    const p = assignedId ? playersList.find(item => item.id === assignedId) : null;
    return `
      <div class="pitch-node" style="left:${s.x}%; top:${s.y}%;" onclick="openTacticsPicker('${formationKey}_${s.slot}', '${s.label}')">
        <div class="pitch-circle ${p ? "filled" : ""}">${p ? `#${p.shirtNumber}` : s.label}</div>
        <div class="pitch-label">${p ? getPlayerName(p).split(" ")[0] : s.label}</div>
      </div>
    `;
  }).join("");
};

window.openTacticsPicker = function(slotKey, slotLabel) {
  activeTacticalSlot = slotKey;
  const cat = document.getElementById("tacticsCategory")?.value || "ALL";
  const filtered = playersList.filter(p => cat === "ALL" || p.category === cat);
  document.getElementById("tacticsModalTitle").textContent = currentLang === "ar" ? `اختر لاعباً لمركز (${slotLabel})` : `Choisir un joueur (${slotLabel})`;
  document.getElementById("tacticsPlayerPicker").innerHTML = filtered.map(p => `
    <div class="att-item" onclick="assignPlayerToSlot('${p.id}')">
      <div><strong>${getPlayerName(p)}</strong><div style="font-size:0.75rem; color:var(--text-muted);">${p.category} • ${getPosShort(p.positionCode)} • #${p.shirtNumber}</div></div>
      <span class="rate-pill">${getAverageRating(p.matchRatings)}</span>
    </div>
  `).join("");
  document.getElementById("tacticsModal").classList.add("open");
};

window.assignPlayerToSlot = function(playerId) {
  if (!activeTacticalSlot) return;
  tacticalLineup[activeTacticalSlot] = playerId;
  localStorage.setItem("adrar_lineup", JSON.stringify(tacticalLineup));
  closeTacticsModal();
  renderTacticalPitch();
};

window.clearTacticalLineup = function() {
  tacticalLineup = {};
  localStorage.removeItem("adrar_lineup");
  renderTacticalPitch();
};

window.closeTacticsModal = () => document.getElementById("tacticsModal").classList.remove("open");

// =========================================================================
// 13. حساب السن، الفئات السنية، ضغط الصور والأرشيف الرقمي
// =========================================================================
function calculateAge(birthDateStr) {
  if (!birthDateStr) return "";
  const today = new Date();
  const birth = new Date(birthDateStr);
  if (isNaN(birth.getTime())) return "";
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? age : "";
}

function detectCategoryFromBirthYear(birthDateStr) {
  if (!birthDateStr) return "Minime";
  const year = new Date(birthDateStr).getFullYear();
  if (isNaN(year)) return "Minime";

  if (year >= 2017) return "Débutant";
  if (year === 2015 || year === 2016) return "Poussin";
  if (year === 2013 || year === 2014) return "Benjamin";
  if (year === 2011 || year === 2012) return "Minime";
  if (year === 2009 || year === 2010) return "Cadet";
  if (year >= 2006 && year <= 2008) return "Junior";
  return "Junior";
}

window.autoDetectCategory = function() {
  const dob = document.getElementById("newBirthDate").value;
  if (dob) {
    document.getElementById("newPlayerCat").value = detectCategoryFromBirthYear(dob);
  }
};

window.previewPlayerPhoto = function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement("canvas");
      canvas.width = 240; canvas.height = 240;
      const ctx = canvas.getContext("2d");
      const minSide = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, 240, 240);
      compressedPhotoBase64 = canvas.toDataURL("image/jpeg", 0.72);
      document.getElementById("photoPreviewImg").src = compressedPhotoBase64;
      document.getElementById("photoPreviewWrap").style.display = "block";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
};

// ضغط وحفظ صور الأرشيف الرقمي (مضغوطة لـ maxDim=700 و quality=0.65 لضمان عدم تجاوز حد 1MB)
window.previewArchiveDoc = function(event, docType) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxDim = 700;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.65);
      if (docType === "cin") {
        compressedCinScanBase64 = dataUrl;
        document.getElementById("cinScanPreviewImg").src = dataUrl;
        document.getElementById("cinScanPreviewWrap").style.display = "block";
      } else if (docType === "birthAct") {
        compressedBirthActScanBase64 = dataUrl;
        document.getElementById("birthActScanPreviewImg").src = dataUrl;
        document.getElementById("birthActScanPreviewWrap").style.display = "block";
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
};

window.openArchiveViewer = function(playerId, docType) {
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  const src = docType === "cin" ? p.cinScan : p.birthActScan;
  if (!src) return;
  const title = docType === "cin"
    ? `🪪 البطاقة الوطنية للأب - ${p.nameAr}`
    : `📄 عقد الازدياد - ${p.nameAr}`;
  document.getElementById("archiveViewerTitle").textContent = title;
  document.getElementById("archiveViewerImg").src = src;
  const dl = document.getElementById("archiveDownloadLink");
  dl.href = src;
  dl.download = `${p.nameFr || p.nameAr}_${docType}.jpg`;
  document.getElementById("archiveViewerModal").classList.add("open");
};

window.closeArchiveViewer = () => document.getElementById("archiveViewerModal").classList.remove("open");

async function persistPlayer(playerObj) {
  await setDoc(doc(db, "players", playerObj.id), playerObj);
}

// =========================================================================
// 14. تدبير المالية
// =========================================================================
function getPlayerPaidStats(p) {
  const isSibling = Number(p.siblingDiscount || 0) > 0 || !!p.isSibling;
  const monthlyFee = Number(p.monthlyFee ?? (isSibling ? FEE_MONTHLY_SIBLING : FEE_MONTHLY_NORMAL));
  const siblingDiscount = isSibling ? Math.max(0, FEE_MONTHLY_NORMAL - FEE_MONTHLY_SIBLING) : Number(p.siblingDiscount || 0);
  const effectiveMonthly = isSibling ? FEE_MONTHLY_SIBLING : monthlyFee;

  const packTotal = isSibling ? FEE_PACK_SIBLING : FEE_PACK_NORMAL;
  const regFee = isSibling ? (FEE_INSURANCE + FEE_ENROLLMENT - 50) : (FEE_INSURANCE + FEE_ENROLLMENT);
  const kitFee = FEE_KIT;

  const payments = p.payments || getDefaultPayments();
  const monthsObj = payments.months || {};

  let paidMonthsCount = 0;
  MONTHS_KEYS.forEach(m => { if (monthsObj[m]) paidMonthsCount++; });

  const regPaidAmount = payments.registrationPaid ? regFee : 0;
  const kitPaidAmount = payments.kitPaid ? kitFee : 0;
  const totalPaid = (paidMonthsCount * effectiveMonthly) + regPaidAmount + kitPaidAmount;

  return { isSibling, monthlyFee, siblingDiscount, effectiveMonthly, regFee, kitFee, packTotal, payments, paidMonthsCount, totalPaid };
}

window.toggleSiblingStatus = async function(playerId) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  const nowSibling = !(Number(p.siblingDiscount || 0) > 0 || !!p.isSibling);
  p.isSibling = nowSibling;
  p.monthlyFee = nowSibling ? FEE_MONTHLY_SIBLING : FEE_MONTHLY_NORMAL;
  p.siblingDiscount = nowSibling ? 20 : 0;
  await persistPlayer(p);
};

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

window.toggleKitPayment = async function(playerId) {
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === playerId);
  if (!p) return;
  if (!p.payments) p.payments = getDefaultPayments();
  p.payments.kitPaid = !p.payments.kitPaid;
  await persistPlayer(p);
};

function renderFinanceTable() {
  if (!isAdmin) return;
  const kpiEl = document.getElementById("financeKpiRow");
  const tbody = document.getElementById("financeTableBody");
  if (!kpiEl || !tbody) return;
  const q = (document.getElementById("financeSearchInput")?.value || "").trim().toLowerCase();

  let grandTotalRevenue = 0, totalPaidMonthsAll = 0, totalRegPaidAll = 0;
  playersList.forEach(p => {
    const st = getPlayerPaidStats(p);
    grandTotalRevenue += st.totalPaid;
    totalPaidMonthsAll += st.paidMonthsCount;
    if (st.payments.registrationPaid) totalRegPaidAll++;
  });

  kpiEl.innerHTML = `
    <div class="kpi-box"><div class="kpi-num">${grandTotalRevenue}</div><div class="kpi-lbl">${t("kpiTotalRevenue")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${totalPaidMonthsAll}</div><div class="kpi-lbl">${t("kpiPaidMonthCount")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${totalRegPaidAll} / ${playersList.length}</div><div class="kpi-lbl">${t("kpiRegPaidCount")}</div></div>
  `;

  const filtered = playersList.filter(p =>
    !q || (p.nameAr && p.nameAr.toLowerCase().includes(q)) || (p.nameFr && p.nameFr.toLowerCase().includes(q)) || (p.matricule && p.matricule.toLowerCase().includes(q))
  );

  tbody.innerHTML = filtered.map(p => {
    const st = getPlayerPaidStats(p);
    const age = calculateAge(p.birthDate);
    const monthsCells = MONTHS_KEYS.map(m => {
      const isPaid = !!st.payments.months[m];
      return `<td><button class="pay-chip ${isPaid ? "paid" : "unpaid"}" onclick="toggleMonthPayment('${p.id}', '${m}')">${isPaid ? "✅" : "❌"}</button></td>`;
    }).join("");

    return `
      <tr>
        <td>${p.matricule || "-"}</td>
        <td><strong>${getPlayerName(p)}</strong><div style="font-size:0.72rem; color:var(--text-muted);">${age !== "" ? `${age} ${t("ageLabel")}` : ""}</div></td>
        <td><strong>${st.effectiveMonthly} DH</strong></td>
        <td><button class="pay-chip ${st.isSibling ? "paid" : "unpaid"}" onclick="toggleSiblingStatus('${p.id}')">${st.isSibling ? "إخوة ✅" : "عادي"}</button></td>
        <td><button class="pay-chip ${st.payments.registrationPaid ? "paid" : "unpaid"}" onclick="toggleRegistrationPayment('${p.id}')">${st.payments.registrationPaid ? `✅ ${st.regFee}` : `❌ ${st.regFee}`}</button></td>
        <td><button class="pay-chip ${st.payments.kitPaid ? "paid" : "unpaid"}" onclick="toggleKitPayment('${p.id}')">${st.payments.kitPaid ? `✅ ${st.kitFee}` : `❌ ${st.kitFee}`}</button></td>
        ${monthsCells}
        <td><span class="rate-pill">${st.totalPaid} DH</span></td>
        <td style="display:flex; gap:5px; justify-content:center;">
          <button class="pdf-btn" onclick="printPaymentReceipt('${p.id}')" title="وصل PDF">🧾 PDF</button>
          ${p.phone ? `<a class="wa-btn" href="${getFinanceWhatsAppUrl(p)}" target="_blank" rel="noopener">💬</a>` : ""}
        </td>
      </tr>
    `;
  }).join("");
}

// =========================================================================
// 15. استيراد وتصدير Excel (.xlsx)
// =========================================================================
function formatExcelDate(val) {
  if (!val) return "";
  if (typeof val === "number") {
    const d = new Date(Math.floor(val - 25569) * 86400 * 1000);
    if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
  }
  return String(val).split("T")[0].split(" ")[0].trim();
}

function formatMoroccanPhone(val) {
  if (!val) return "";
  let str = String(val).replace(/\.0$/, "").replace(/\s+/g, "").trim();
  if (str.length === 9 && (str.startsWith("6") || str.startsWith("7") || str.startsWith("5"))) str = "0" + str;
  return str;
}

window.importFromExcel = function(event) {
  if (!isAdmin || typeof XLSX === "undefined") return;
  const file = event.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById("importProgressText");
  statusEl.textContent = currentLang === "ar" ? "جاري قراءة الملف ورفع البيانات..." : "Importation en cours...";

  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      const wb = XLSX.read(new Uint8Array(e.target.result), { type: "array" });
      const rawRows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "" });
      let headerIdx = 0;
      for (let i = 0; i < Math.min(rawRows.length, 10); i++) {
        const s = rawRows[i].join(" ").toLowerCase();
        if (s.includes("nom") || s.includes("matricule") || s.includes("tuteur")) { headerIdx = i; break; }
      }
      const headers = rawRows[headerIdx].map(h => String(h).trim().toLowerCase());
      const findCol = (kws) => headers.findIndex(h => kws.some(k => h.includes(k)));
      const idxMat = findCol(["matricule"]), idxName = findCol(["nom et prénom", "nom", "joueur"]),
            idxCat = findCol(["catégorie", "categorie"]), idxDob = findCol(["date de naissance", "naissance"]),
            idxGuard = findCol(["parent", "tuteur"]),
            idxPhone = findCol(["téléphone", "telephone", "tel"]), idxAddr = findCol(["adresse"]),
            idxAct = findCol(["acte"]), idxLic = findCol(["licensse", "licence"]), idxCin = findCol(["cin"]);

      let count = 0;
      for (let r = headerIdx + 1; r < rawRows.length; r++) {
        const row = rawRows[r];
        const fullName = idxName >= 0 ? String(row[idxName]).trim() : "";
        if (!fullName) continue;
        const matRaw = idxMat >= 0 ? String(row[idxMat]).replace(/\.0$/, "").trim() : String(r);
        const dob = idxDob >= 0 ? formatExcelDate(row[idxDob]) : "";
        const category = (idxCat >= 0 && String(row[idxCat]).trim()) || detectCategoryFromBirthYear(dob);
        const shirtNum = parseInt(matRaw) || (count + 1);

        await persistPlayer({
          id: "ADR-M" + (matRaw || r) + "-" + count,
          matricule: matRaw,
          nameAr: fullName,
          nameFr: fullName,
          birthDate: dob,
          category,
          positionCode: "FWD",
          shirtNumber: shirtNum > 99 ? (count + 1) : shirtNum,
          guardianName: idxGuard >= 0 ? String(row[idxGuard]).trim() : "",
          guardianCin: idxCin >= 0 ? String(row[idxCin]).trim().toUpperCase() : "",
          phone: idxPhone >= 0 ? formatMoroccanPhone(row[idxPhone]) : "",
          address: idxAddr >= 0 ? String(row[idxAddr]).trim() : "",
          birthAct: idxAct >= 0 ? String(row[idxAct]).replace(/\.0$/, "").trim() : "",
          licence: idxLic >= 0 ? String(row[idxLic]).replace(/\.0$/, "").trim() : "",
          medicalCert: false,
          commitment: false,
          docJ6: false,
          cinScan: "",
          birthActScan: "",
          dna: { tech: 70, tac: 68, phy: 72, men: 75 },
          isSibling: false,
          monthlyFee: FEE_MONTHLY_NORMAL,
          siblingDiscount: 0,
          registrationFee: FEE_INSURANCE + FEE_ENROLLMENT,
          kitFee: FEE_KIT,
          payments: getDefaultPayments(),
          photo: "",
          sessionsTotal: 1,
          sessionsAttended: 1,
          career: { starts: 0, subs: 0, goals: 0, assists: 0, penaltiesScored: 0, penaltiesMissed: 0, cleanSheets: 0, penaltiesSaved: 0, yellowCards: 0, redCards: 0 },
          matchRatings: []
        });
        count++;
      }
      statusEl.textContent = currentLang === "ar" ? `✅ تم استيراد ${count} لاعب بنجاح!` : `✅ ${count} joueurs importés !`;
      event.target.value = "";
    } catch (err) {
      statusEl.textContent = "⚠️ تعذر قراءة ملف Excel.";
    }
  };
  reader.readAsArrayBuffer(file);
};

window.exportToExcelAdmin = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;
  const rows = playersList.map((p, i) => ({
    "N°": i + 1, "Matricule": p.matricule || "", "Nom et prénom": p.nameFr || p.nameAr || "",
    "Catégorie": p.category || "", "Date de naissance": p.birthDate || "", "Âge": calculateAge(p.birthDate),
    "Parent / Tuteur": p.guardianName || "", "Téléphone": p.phone || "", "Adresse": p.address || "",
    "Acte de naissance": p.birthAct || "Manquant", "N° Licence": p.licence || "", "CIN Tuteur": p.guardianCin || "Manquant",
    "Certificat Médical": p.medicalCert ? "Fourni" : "Manquant",
    "Engagement / Convention": p.commitment ? "Fourni" : "Manquant",
    "J6": p.docJ6 ? "Fourni" : "Manquant",
    "Scan CIN": p.cinScan ? "Oui" : "Non",
    "Scan Acte": p.birthActScan ? "Oui" : "Non"
  }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "ADMIN");
  XLSX.writeFile(wb, `Academie_Adrar_Assurance_${new Date().toISOString().split("T")[0]}.xlsx`);
};

window.exportToExcelFinance = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;
  const rows = playersList.map((p, i) => {
    const st = getPlayerPaidStats(p), m = st.payments.months;
    return {
      "N°": i + 1, "Matricule": p.matricule || "", "Joueur": p.nameFr || p.nameAr || "",
      "Âge": calculateAge(p.birthDate),
      "Tarif": st.isSibling ? "Fratrie (250 / 100)" : "Normal (300 / 120)",
      "Mensualité (DH)": st.effectiveMonthly,
      "Assurance+Inscription": st.payments.registrationPaid ? `Payé (${st.regFee})` : "Impayé",
      "Tenue (150 DH)": st.payments.kitPaid ? `Payé (${st.kitFee})` : "Impayé",
      "Sep": m.sep ? "Payé" : "Impayé", "Oct": m.oct ? "Payé" : "Impayé", "Nov": m.nov ? "Payé" : "Impayé",
      "Déc": m.dec ? "Payé" : "Impayé", "Jan": m.jan ? "Payé" : "Impayé", "Fév": m.feb ? "Payé" : "Impayé",
      "Mar": m.mar ? "Payé" : "Impayé", "Avr": m.apr ? "Payé" : "Impayé", "Mai": m.may ? "Payé" : "Impayé", "Juin": m.jun ? "Payé" : "Impayé",
      "Total Encaissé (DH)": st.totalPaid
    };
  });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "FINANCES");
  XLSX.writeFile(wb, `Academie_Adrar_Cotisations_${new Date().toISOString().split("T")[0]}.xlsx`);
};

window.exportToExcelStats = function() {
  if (!isAdmin || typeof XLSX === "undefined") return;
  const rows = playersList.map((p, i) => {
    const c = p.career || {};
    return {
      "N°": i + 1, "Matricule": p.matricule || "", "Joueur": p.nameFr || p.nameAr || "",
      "Âge": calculateAge(p.birthDate),
      "Catégorie": p.category || "", "Poste": getPosFull(p.positionCode),
      "Titulaire": c.starts || 0, "Remplaçant": c.subs || 0, "Buts": c.goals || 0, "Passes D.": c.assists || 0,
      "Assiduité": getAttendancePct(p) + "%", "Note (/10)": getAverageRating(p.matchRatings)
    };
  });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "PARCOURS");
  XLSX.writeFile(wb, `Academie_Adrar_Parcours_${new Date().toISOString().split("T")[0]}.xlsx`);
};

// =========================================================================
// 16. الحسابات وعرض الواجهات
// =========================================================================
const t = (key) => i18n[currentLang][key] || key;
const getPlayerName = (p) => currentLang === "ar" ? p.nameAr : (p.nameFr || p.nameAr);
const getPosShort = (c) => currentLang === "fr" ? ({ GK: "GB", DEF: "DEF", MID: "MIL", FWD: "ATT" }[c] || c) : ({ GK: "حارس", DEF: "مدافع", MID: "وسط", FWD: "مهاجم" }[c] || c);
const getPosFull = (c) => ({ GK: t("posGK"), DEF: t("posDEF"), MID: t("posMID"), FWD: t("posFWD") }[c] || c);
const getAttendancePct = (p) => p.sessionsTotal ? Math.round((p.sessionsAttended / p.sessionsTotal) * 100) : 100;
const getAverageRating = (r) => (r && r.length) ? (r.reduce((a, b) => a + b, 0) / r.length).toFixed(1) : "6.0";

function calculateMatchRating(player, stats) {
  let rating = 6.0 + stats.goals * (player.positionCode === "DEF" ? 1.5 : 1.0) + stats.assists * 0.75 + stats.penScored * 0.5 - stats.penMissed;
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
  const att = getAttendancePct(player);
  if (att >= 90) rating += 0.3; else if (att < 70) rating -= 0.4;
  return Number(Math.max(1.0, Math.min(10.0, rating)).toFixed(1));
}

function renderAll() {
  renderKPIs();
  renderPlayers();
  renderLiveMatch();
  renderTacticalPitch();
  renderConvocations();
  renderSponsors();
  renderTraining();
  renderCareerTable();
  renderPlayerSelect();
  renderFinanceTable();
  renderMissingDocsAlerts();
}

function renderKPIs() {
  const kpiRow = document.getElementById("kpiRow");
  if (!kpiRow) return;
  const total = playersList.length;
  const goals = playersList.reduce((s, p) => s + (p.career?.goals || 0), 0);
  const avgAtt = total ? Math.round(playersList.reduce((s, p) => s + getAttendancePct(p), 0) / total) : 0;
  kpiRow.innerHTML = `
    <div class="kpi-box"><div class="kpi-num">${total}</div><div class="kpi-lbl">${t("kpiPlayers")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${goals}</div><div class="kpi-lbl">${t("kpiGoals")}</div></div>
    <div class="kpi-box"><div class="kpi-num">${avgAtt}%</div><div class="kpi-lbl">${t("kpiAttendance")}</div></div>
  `;
}

window.renderPlayers = function() {
  const grid = document.getElementById("playersCardsGrid");
  if (!grid) return;
  const cat = document.getElementById("categoryFilter")?.value || "ALL";
  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const filtered = playersList.filter(p => (cat === "ALL" || p.category === cat) && (!q || (p.nameAr && p.nameAr.toLowerCase().includes(q)) || (p.nameFr && p.nameFr.toLowerCase().includes(q)) || (p.matricule && p.matricule.toLowerCase().includes(q)) || String(p.shirtNumber) === q));

  grid.innerHTML = filtered.map(p => {
    const avg = getAverageRating(p.matchRatings), totalMatches = (p.career?.starts || 0) + (p.career?.subs || 0), attPct = getAttendancePct(p), age = calculateAge(p.birthDate);
    const attrs = p.positionCode === "GK"
      ? `<div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${p.career?.cleanSheets || 0}</span><span class="fc-attr-lbl">${t("attrCS")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${p.career?.penaltiesSaved || 0}</span><span class="fc-attr-lbl">${t("attrPenSaved")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>`
      : `<div class="fc-attr-row"><span class="fc-attr-val">${totalMatches}</span><span class="fc-attr-lbl">${t("attrMatches")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${p.career?.goals || 0}</span><span class="fc-attr-lbl">${t("attrGoals")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${p.career?.assists || 0}</span><span class="fc-attr-lbl">${t("attrAssists")}</span></div><div class="fc-attr-row"><span class="fc-attr-val">${attPct}%</span><span class="fc-attr-lbl">${t("attrAtt")}</span></div>`;

    return `
      <article class="fc-player-card">
        <div class="fc-card-upper">
          <div class="fc-ovr-col"><span class="fc-ovr-num">${avg}</span><span class="fc-pos-tag">${getPosShort(p.positionCode)}</span><span class="fc-cat-tag">${p.category} ${age !== "" ? `• ${age} ${t("ageLabel")}` : ""}</span></div>
          <div class="fc-avatar-wrap"><img class="fc-avatar" src="${p.photo || defaultAvatar}" alt="${getPlayerName(p)}" /><span class="fc-shirt-badge">#${p.shirtNumber}</span></div>
        </div>
        <div class="fc-player-title"><h3>${getPlayerName(p)}</h3>${p.matricule ? `<div class="fc-matricule-sub">ID: ${p.matricule}</div>` : ""}</div>
        <div class="fc-attributes">${attrs}</div>
        <div class="fc-card-actions">
          <button class="fc-card-btn" onclick="openPlayerModal('${p.id}')">${t("detailsBtn")}</button>
          ${isAdmin ? `<button class="fc-edit-mini-btn" onclick="editPlayerProfile('${p.id}')" title="تعديل / الأرشيف">📁</button>` : ""}
        </div>
      </article>
    `;
  }).join("");
};

function renderTraining() {
  const d = document.getElementById("trainingDate");
  if (d && !d.value) d.value = new Date().toISOString().split("T")[0];
  const editList = document.getElementById("attendanceEditList");
  if (editList) {
    editList.innerHTML = playersList.map(p => `
      <div class="att-item"><div><strong>${getPlayerName(p)}</strong><div style="font-size:0.75rem; color:var(--text-muted);">${p.category} • #${p.shirtNumber}</div></div><select id="att-${p.id}"><option value="present">${t("presentOpt")}</option><option value="absent">${t("absentOpt")}</option></select></div>
    `).join("");
  }
  const summaryTable = document.getElementById("trainingSummaryTable");
  if (summaryTable) {
    summaryTable.innerHTML = playersList.map(p => `
      <tr><td>${p.matricule || "-"}</td><td><strong>${getPlayerName(p)}</strong></td><td>${p.category}</td><td>${p.sessionsAttended}</td><td>${p.sessionsTotal}</td><td><span class="rate-pill">${getAttendancePct(p)}%</span></td></tr>
    `).join("");
  }
}

window.saveTrainingSession = async function() {
  if (!isAdmin) return;
  for (const p of playersList) {
    p.sessionsTotal = (p.sessionsTotal || 0) + 1;
    if (document.getElementById(`att-${p.id}`).value === "present") p.sessionsAttended = (p.sessionsAttended || 0) + 1;
    await persistPlayer(p);
  }
  alert(currentLang === "ar" ? "تم حفظ الحضور ونشر التحديث للجميع." : "Présences enregistrées.");
};

function renderCareerTable() {
  const tbody = document.getElementById("careerTableBody");
  if (!tbody) return;
  tbody.innerHTML = playersList.map(p => {
    const c = p.career || {}, age = calculateAge(p.birthDate);
    return `<tr><td>${p.matricule || "-"}</td><td><strong>${getPlayerName(p)}</strong><div style="font-size:0.72rem; color:var(--text-muted);">${age !== "" ? `${age} ${t("ageLabel")}` : ""}</div></td><td>${p.category}</td><td>${getPosFull(p.positionCode)}</td><td>${c.starts || 0}</td><td>${c.subs || 0}</td><td><strong>${c.goals || 0}</strong></td><td>${c.assists || 0}</td><td>${c.penaltiesScored || 0}/${c.penaltiesMissed || 0}</td><td>${p.positionCode === "GK" ? (c.cleanSheets || 0) : "-"}</td><td><span class="rate-pill">${getAverageRating(p.matchRatings)}</span></td></tr>`;
  }).join("");
}

function renderPlayerSelect() {
  const sel = document.getElementById("playerSelect");
  if (!sel) return;
  sel.innerHTML = playersList.map(p => `<option value="${p.id}">${getPlayerName(p)} (${p.category} - #${p.shirtNumber})</option>`).join("");
  toggleGoalkeeperFields();
}

window.toggleGoalkeeperFields = function() {
  const sel = document.getElementById("playerSelect");
  const gk = document.getElementById("gkSection");
  if (!sel || !gk) return;
  const p = playersList.find(item => item.id === sel.value);
  gk.style.display = (p && p.positionCode === "GK") ? "block" : "none";
};

window.handleMatchSubmit = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;
  const p = playersList.find(item => item.id === document.getElementById("playerSelect").value);
  if (!p) return;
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
  if (document.getElementById("roleSelect").value === "starter") p.career.starts += 1; else p.career.subs += 1;
  p.career.goals += stats.goals; p.career.assists += stats.assists;
  p.career.penaltiesScored += stats.penScored; p.career.penaltiesMissed += stats.penMissed;
  p.career.yellowCards += stats.yellowCard ? 1 : 0; p.career.redCards += stats.redCard ? 1 : 0;
  if (p.positionCode === "GK") { if (stats.cleanSheet) p.career.cleanSheets += 1; p.career.penaltiesSaved += stats.penSaved; }
  const rating = calculateMatchRating(p, stats);
  p.matchRatings.push(rating);
  await persistPlayer(p);
  alert((currentLang === "ar" ? "تم نشر تحديث المباراة. التقييم: " : "Match publié. Note : ") + rating + " / 10");
  document.getElementById("matchForm").reset();
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
};

// =========================================================================
// 17. إضافة وتعديل وحذف اللاعب (مع الأرشيف الرقمي)
// =========================================================================
window.handleSavePlayerProfile = async function(e) {
  e.preventDefault();
  if (!isAdmin) return;
  const editId = document.getElementById("editPlayerId").value;
  const existing = editId ? playersList.find(item => item.id === editId) : null;
  const sibDisc = Number(document.getElementById("newSiblingDiscount").value) || 0;
  const isSib = sibDisc > 0;

  await persistPlayer({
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
    medicalCert: document.getElementById("newMedicalCert").value === "1",
    commitment: document.getElementById("newCommitment").value === "1",
    docJ6: document.getElementById("newDocJ6").value === "1",
    cinScan: compressedCinScanBase64 || (existing?.cinScan || ""),
    birthActScan: compressedBirthActScanBase64 || (existing?.birthActScan || ""),
    dna: {
      tech: Number(document.getElementById("newDnaTech").value) || 70,
      tac: Number(document.getElementById("newDnaTac").value) || 68,
      phy: Number(document.getElementById("newDnaPhy").value) || 72,
      men: Number(document.getElementById("newDnaMen").value) || 75
    },
    isSibling: isSib,
    monthlyFee: isSib ? FEE_MONTHLY_SIBLING : (Number(document.getElementById("newMonthlyFee").value) || FEE_MONTHLY_NORMAL),
    siblingDiscount: sibDisc,
    registrationFee: Number(document.getElementById("newRegFee").value) || (FEE_INSURANCE + FEE_ENROLLMENT),
    kitFee: Number(document.getElementById("newKitFee").value) || FEE_KIT,
    payments: existing?.payments || getDefaultPayments(),
    photo: compressedPhotoBase64 || (existing ? existing.photo : ""),
    sessionsTotal: existing ? existing.sessionsTotal : 1,
    sessionsAttended: existing ? existing.sessionsAttended : 1,
    career: existing ? existing.career : { starts: 0, subs: 0, goals: 0, assists: 0, penaltiesScored: 0, penaltiesMissed: 0, cleanSheets: 0, penaltiesSaved: 0, yellowCards: 0, redCards: 0 },
    matchRatings: existing ? existing.matchRatings : []
  });
  resetPlayerForm();
  alert(currentLang === "ar" ? "تم حفظ ونشر ملف اللاعب والأرشيف بنجاح." : "Dossier enregistré.");
  switchTab("dashboard", document.querySelectorAll(".fc-nav-btn")[0]);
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
  document.getElementById("newPlayerCat").value = p.category || "Minime";
  document.getElementById("newPlayerPos").value = p.positionCode || "FWD";
  document.getElementById("newPlayerNum").value = p.shirtNumber || 10;
  document.getElementById("newGuardianName").value = p.guardianName || "";
  document.getElementById("newGuardianCin").value = p.guardianCin || "";
  document.getElementById("newPhone").value = p.phone || "";
  document.getElementById("newAddress").value = p.address || "";
  document.getElementById("newBirthAct").value = p.birthAct || "";
  document.getElementById("newLicence").value = p.licence || "";
  document.getElementById("newMedicalCert").value = p.medicalCert ? "1" : "0";
  document.getElementById("newCommitment").value = p.commitment ? "1" : "0";
  document.getElementById("newDocJ6").value = p.docJ6 ? "1" : "0";
  document.getElementById("newDnaTech").value = p.dna?.tech ?? 70;
  document.getElementById("newDnaTac").value = p.dna?.tac ?? 68;
  document.getElementById("newDnaPhy").value = p.dna?.phy ?? 72;
  document.getElementById("newDnaMen").value = p.dna?.men ?? 75;
  document.getElementById("newMonthlyFee").value = p.monthlyFee ?? FEE_MONTHLY_NORMAL;
  document.getElementById("newSiblingDiscount").value = p.siblingDiscount ?? (p.isSibling ? 20 : 0);
  document.getElementById("newRegFee").value = p.registrationFee ?? (FEE_INSURANCE + FEE_ENROLLMENT);
  document.getElementById("newKitFee").value = p.kitFee ?? FEE_KIT;
  if (p.photo) { document.getElementById("photoPreviewImg").src = p.photo; document.getElementById("photoPreviewWrap").style.display = "block"; }
  else { document.getElementById("photoPreviewWrap").style.display = "none"; }
  if (p.cinScan) { document.getElementById("cinScanPreviewImg").src = p.cinScan; document.getElementById("cinScanPreviewWrap").style.display = "block"; }
  else { document.getElementById("cinScanPreviewWrap").style.display = "none"; }
  if (p.birthActScan) { document.getElementById("birthActScanPreviewImg").src = p.birthActScan; document.getElementById("birthActScanPreviewWrap").style.display = "block"; }
  else { document.getElementById("birthActScanPreviewWrap").style.display = "none"; }
  document.getElementById("saveProfileBtn").textContent = t("updatePlayerBtn");
  document.getElementById("cancelEditBtn").style.display = "block";
  switchTab("manage", document.getElementById("navManageBtn"));
};

window.resetPlayerForm = function() {
  document.getElementById("editPlayerId").value = "";
  document.getElementById("playerAdminForm").reset();
  compressedPhotoBase64 = "";
  compressedCinScanBase64 = "";
  compressedBirthActScanBase64 = "";
  document.getElementById("photoPreviewWrap").style.display = "none";
  document.getElementById("cinScanPreviewWrap").style.display = "none";
  document.getElementById("birthActScanPreviewWrap").style.display = "none";
  document.getElementById("saveProfileBtn").textContent = t("addPlayerBtn");
  document.getElementById("cancelEditBtn").style.display = "none";
};

window.deletePlayerProfile = async function(id) {
  if (!isAdmin || !confirm(currentLang === "ar" ? "حذف ملف هذا اللاعب نهائياً؟" : "Supprimer ce joueur ?")) return;
  await deleteDoc(doc(db, "players", id));
  closeModal();
};

// =========================================================================
// 18. النوافذ والتنقل واللغة (مع قسم الأرشيف داخل بطاقة اللاعب)
// =========================================================================
window.openPlayerModal = function(id) {
  const p = playersList.find(item => item.id === id);
  if (!p) return;
  const c = p.career || {}, age = calculateAge(p.birthDate), fin = getPlayerPaidStats(p);
  const missing = getMissingDocs(p);

  const archiveSectionHtml = isAdmin ? `
    <div style="margin-top:10px; padding:10px; border-radius:10px; background:rgba(15,23,42,0.7); border:1px solid rgba(234,179,8,0.35);">
      <div style="font-size:0.85rem; font-weight:800; color:#fef08a; margin-bottom:8px;">📁 الأرشيف الرقمي للوثائق (سكان)</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${p.cinScan
          ? `<button class="fc-secondary-btn" style="flex:1; padding:8px; font-size:0.82rem;" onclick="openArchiveViewer('${p.id}', 'cin')">🪪 عرض البطاقة الوطنية</button>`
          : `<button class="fc-secondary-btn" style="flex:1; padding:8px; font-size:0.82rem; opacity:0.65;" onclick="closeModal(); editPlayerProfile('${p.id}')">🪪 + إضافة CIN</button>`}
        ${p.birthActScan
          ? `<button class="fc-secondary-btn" style="flex:1; padding:8px; font-size:0.82rem;" onclick="openArchiveViewer('${p.id}', 'birthAct')">📄 عرض عقد الازدياد</button>`
          : `<button class="fc-secondary-btn" style="flex:1; padding:8px; font-size:0.82rem; opacity:0.65;" onclick="closeModal(); editPlayerProfile('${p.id}')">📄 + إضافة العقد</button>`}
      </div>
    </div>
  ` : "";

  const adminBox = isAdmin ? `
    <div class="admin-only-box">
      <div class="admin-only-title">${t("adminBoxTitle")}</div>
      <div class="modal-stat-row"><span>${t("matriculeLabel")}:</span><strong>${p.matricule || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("birthDateLabel")}:</span><strong>${p.birthDate || "-"} ${age !== "" ? `(${age} ${t("ageLabel")})` : ""}</strong></div>
      <div class="modal-stat-row"><span>${t("guardianNameLabel")}:</span><strong>${p.guardianName || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("guardianCinLabel")}:</span><strong>${p.guardianCin || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("phoneLabel")}:</span><strong dir="ltr">${p.phone || "-"}</strong></div>
      <div class="modal-stat-row"><span>${t("thTotalPaid")}:</span><strong>${fin.totalPaid} DH</strong></div>
      ${archiveSectionHtml}
      ${missing.length ? `<div style="margin-top:8px; padding:8px; border-radius:8px; background:rgba(239,68,68,0.12); color:#fca5a5; font-size:0.78rem;">⚠️ وثائق العصبة الناقصة: <strong>${missing.join(" • ")}</strong></div>` : `<div style="margin-top:8px; padding:6px; border-radius:8px; background:rgba(16,185,129,0.12); color:#6ee7b7; font-size:0.78rem;">✅ ملف العصبة مكتمل</div>`}
      <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
        <button class="fc-primary-btn" style="padding:8px; flex:1;" onclick="closeModal(); editPlayerProfile('${p.id}')">${t("updatePlayerBtn")}</button>
        <button class="pdf-btn" onclick="printPaymentReceipt('${p.id}')">🧾 PDF</button>
        ${p.phone ? `<a class="wa-btn" href="${getFinanceWhatsAppUrl(p)}" target="_blank" rel="noopener">💬</a>` : ""}
        <button class="fc-danger-btn" style="padding:8px; width:auto;" onclick="deletePlayerProfile('${p.id}')">🗑️</button>
      </div>
    </div>
  ` : "";

  document.getElementById("modalTitle").textContent = `${getPlayerName(p)} (#${p.shirtNumber})`;
  document.getElementById("modalBody").innerHTML = `
    <div style="text-align:center; margin-bottom:8px;">
      <img src="${p.photo || defaultAvatar}" style="width:82px; height:82px; border-radius:50%; object-fit:cover; border:2px solid #eab308;" />
    </div>
    ${buildPlayerDnaSvg(p.dna)}
    <div class="modal-stat-row"><span>${t("thCategory")} / ${t("thPosition")}:</span><strong>${p.category} - ${getPosFull(p.positionCode)}</strong></div>
    <div class="modal-stat-row"><span>${t("thRating")}:</span><strong>${getAverageRating(p.matchRatings)} / 10</strong></div>
    <div class="modal-stat-row"><span>${t("thAttRate")}:</span><strong>${getAttendancePct(p)}% (${p.sessionsAttended}/${p.sessionsTotal})</strong></div>
    <div class="modal-stat-row"><span>${t("modalGoals")} / ${t("modalAssists")}:</span><strong>${c.goals || 0} / ${c.assists || 0}</strong></div>
    ${adminBox}
  `;
  document.getElementById("playerModal").classList.add("open");
};

window.closeModal = () => document.getElementById("playerModal").classList.remove("open");
window.openAuthModal = () => document.getElementById("authModal").classList.add("open");
window.closeAuthModal = () => document.getElementById("authModal").classList.remove("open");

window.switchTab = function(tabId, btn) {
  document.querySelectorAll(".fc-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".fc-nav-btn").forEach(b => b.classList.remove("active"));
  const target = document.getElementById("tab-" + tabId);
  if (target) target.classList.add("active");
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
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = currentLang === "ar" ? "FR" : "عربي";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (i18n[currentLang][k]) el.textContent = i18n[currentLang][k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang][k]) el.placeholder = i18n[currentLang][k];
  });
  setAdminState(isAdmin);
  renderAll();
}

applyLanguage();
