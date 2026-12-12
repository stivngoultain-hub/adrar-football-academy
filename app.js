const initialAcademyData = {
  academyName: "أكاديمية أدرار لكرة القدم",
  season: "2026/2027",
  players: [
    {
      id: "ADR-101",
      name: "ياسين بناني",
      category: "U15",
      position: "مهاجم",
      isGoalkeeper: false,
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
      id: "ADR-102",
      name: "حمزة أيت أوراغ",
      category: "U15",
      position: "حارس مرمى",
      isGoalkeeper: true,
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
      id: "ADR-103",
      name: "أيوب المنصوري",
      category: "U13",
      position: "وسط ميدان",
      isGoalkeeper: false,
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
  ],
  matchLogs: []
};

let academyDB = JSON.parse(localStorage.getItem("adrar_academy_v2")) || initialAcademyData;

function saveDB() {
  localStorage.setItem("adrar_academy_v2", JSON.stringify(academyDB));
  renderAll();
}

function getAttendancePct(player) {
  if (!player.sessionsTotal || player.sessionsTotal === 0) return 100;
  return Math.round((player.sessionsAttended / player.sessionsTotal) * 100);
}

function getAverageRating(ratingsArray) {
  if (!ratingsArray || ratingsArray.length === 0) return "6.0";
  const sum = ratingsArray.reduce((a, b) => a + b, 0);
  return (sum / ratingsArray.length).toFixed(1);
}

// معادلة التقييم الملموس من 10
function calculateMatchRating(player, stats) {
  let rating = 6.0;

  const goalWeight = player.position === "مدافع" ? 1.5 : 1.0;
  rating += stats.goals * goalWeight;
  rating += stats.assists * 0.75;

  rating += stats.penScored * 0.5;
  rating -= stats.penMissed * 1.0;

  if (player.isGoalkeeper) {
    if (stats.cleanSheet) rating += 1.0;
    rating += stats.penSaved * 1.5;
    if (stats.goalsConceded >= 3) rating -= 0.5;
  }

  if (stats.matchResult === "win") rating += 0.5;
  if (stats.yellowCard) rating -= 0.5;
  if (stats.redCard) rating -= 2.0;

  if (stats.tacticalDiscipline) rating += 0.5;
  if (stats.teamSpirit) rating += 0.5;
  if (stats.mentalFocus) rating += 0.5;

  // ربط نسبة الحضور في التداريب بالتقييم
  const attPct = getAttendancePct(player);
  if (attPct >= 90) rating += 0.3;
  else if (attPct < 70) rating -= 0.4;

  rating = Math.max(1.0, Math.min(10.0, rating));
  return Number(rating.toFixed(1));
}

// تحديث الواجهات
function renderAll() {
  renderSummary();
  renderPlayerCards();
  renderAttendanceList();
  renderSelectOptions();
  renderCareerTable();
}

function renderSummary() {
  const totalPlayers = academyDB.players.length;
  const totalGoals = academyDB.players.reduce((sum, p) => sum + p.career.goals, 0);
  const avgAtt = totalPlayers > 0
    ? Math.round(academyDB.players.reduce((sum, p) => sum + getAttendancePct(p), 0) / totalPlayers)
    : 0;

  document.getElementById("topSummary").innerHTML = `
    <div class="stat-box">
      <div class="num">${totalPlayers}</div>
      <div class="lbl">لاعب مسجل</div>
    </div>
    <div class="stat-box">
      <div class="num">${totalGoals}</div>
      <div class="lbl">إجمالي الأهداف</div>
    </div>
    <div class="stat-box">
      <div class="num">${avgAtt}%</div>
      <div class="lbl">معدل المواظبة</div>
    </div>
  `;
}

function renderPlayerCards() {
  const filterCat = document.getElementById("categoryFilter").value;
  const filtered = filterCat === "ALL"
    ? academyDB.players
    : academyDB.players.filter(p => p.category === filterCat);

  const container = document.getElementById("playersCardsContainer");
  container.innerHTML = filtered.map(p => {
    const avgRating = getAverageRating(p.matchRatings);
    const totalMatches = p.career.starts + p.career.subs;
    const attPct = getAttendancePct(p);

    const statsHtml = p.isGoalkeeper
      ? `
        <div class="fut-stat-item"><span>${totalMatches}</span><small>مباريات</small></div>
        <div class="fut-stat-item"><span>${p.career.cleanSheets}</span><small>كلين شيت</small></div>
        <div class="fut-stat-item"><span>${p.career.penaltiesSaved}</span><small>صد جزاء</small></div>
      `
      : `
        <div class="fut-stat-item"><span>${totalMatches}</span><small>مباريات</small></div>
        <div class="fut-stat-item"><span>${p.career.goals}</span><small>أهداف</small></div>
        <div class="fut-stat-item"><span>${p.career.assists}</span><small>أسيست</small></div>
      `;

    return `
      <div class="fut-card">
        <div class="fut-top">
          <div class="fut-rating">
            <div class="score">${avgRating}</div>
            <div class="pos">${p.position}</div>
          </div>
          <div class="fut-info">
            <span class="cat">${p.category}</span>
            <div class="number">#${p.shirtNumber}</div>
          </div>
        </div>
        <div class="fut-name">${p.name}</div>
        <div class="fut-att">نسبة المواظبة في التداريب: ${attPct}% (${p.sessionsAttended}/${p.sessionsTotal})</div>
        <div class="fut-stats">${statsHtml}</div>
        <button class="btn-details" onclick="openPlayerModal('${p.id}')">📋 سجل الكاريير الكامل</button>
      </div>
    `;
  }).join("");
}

// الحضور والغياب
function renderAttendanceList() {
  const dateInput = document.getElementById("trainingDate");
  if (!dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  const list = document.getElementById("attendanceList");
  list.innerHTML = academyDB.players.map(p => `
    <div class="att-row">
      <div>
        <strong>${p.name}</strong>
        <div style="font-size:0.75rem; color:var(--muted);">${p.category} - ${p.position} (الحضور: ${getAttendancePct(p)}%)</div>
      </div>
      <select id="att-${p.id}">
        <option value="present">✅ حاضر</option>
        <option value="absent">❌ غائب</option>
      </select>
    </div>
  `).join("");
}

function saveTrainingSession() {
  academyDB.players.forEach(p => {
    const status = document.getElementById(`att-${p.id}`).value;
    p.sessionsTotal = (p.sessionsTotal || 0) + 1;
    if (status === "present") {
      p.sessionsAttended = (p.sessionsAttended || 0) + 1;
    }
  });
  saveDB();
  alert("✅ تم تسجيل حضور الحصة التدريبية وتحديث نسب المواظبة لجميع اللاعبين!");
}

// المباريات
function renderSelectOptions() {
  const select = document.getElementById("playerSelect");
  select.innerHTML = academyDB.players.map(p =>
    `<option value="${p.id}">${p.name} (${p.category} - ${p.position})</option>`
  ).join("");
  toggleGKFields();
}

function toggleGKFields() {
  const selectedId = document.getElementById("playerSelect").value;
  const player = academyDB.players.find(p => p.id === selectedId);
  document.getElementById("gkFields").style.display = (player && player.isGoalkeeper) ? "block" : "none";
}

function handleMatchSubmit(e) {
  e.preventDefault();
  const playerId = document.getElementById("playerSelect").value;
  const player = academyDB.players.find(p => p.id === playerId);
  if (!player) return;

  const partType = document.getElementById("participationType").value;
  const stats = {
    opponent: document.getElementById("opponentName").value,
    matchResult: document.getElementById("matchResult").value,
    goals: parseInt(document.getElementById("goalsScored").value) || 0,
    assists: parseInt(document.getElementById("assistsMade").value) || 0,
    penScored: parseInt(document.getElementById("penScored").value) || 0,
    penMissed: parseInt(document.getElementById("penMissed").value) || 0,
    cleanSheet: document.getElementById("cleanSheet").value === "1",
    goalsConceded: parseInt(document.getElementById("goalsConceded").value) || 0,
    penSaved: parseInt(document.getElementById("penSaved").value) || 0,
    yellowCard: document.getElementById("yellowCard").value === "1",
    redCard: document.getElementById("redCard").value === "1",
    tacticalDiscipline: document.getElementById("tacticalDiscipline").checked,
    teamSpirit: document.getElementById("teamSpirit").checked,
    mentalFocus: document.getElementById("mentalFocus").checked
  };

  if (partType === "starter") player.career.starts += 1;
  else player.career.subs += 1;

  player.career.goals += stats.goals;
  player.career.assists += stats.assists;
  player.career.penaltiesScored += stats.penScored;
  player.career.penaltiesMissed += stats.penMissed;
  player.career.yellowCards += stats.yellowCard ? 1 : 0;
  player.career.redCards += stats.redCard ? 1 : 0;

  if (player.isGoalkeeper) {
    if (stats.cleanSheet) player.career.cleanSheets += 1;
    player.career.penaltiesSaved += stats.penSaved;
  }

  const newRating = calculateMatchRating(player, stats);
  player.matchRatings.push(newRating);

  saveDB();
  alert(`✅ تم حفظ أداء ${player.name}!\nالتقييم المحسوب للمباراة: ${newRating} / 10`);
  document.getElementById("matchForm").reset();
  switchTab("cards", document.querySelectorAll(".tab-btn")[0]);
}

// إضافة لاعب جديد
function handleNewPlayer(e) {
  e.preventDefault();
  const name = document.getElementById("newPlayerName").value.trim();
  const category = document.getElementById("newPlayerCat").value;
  const position = document.getElementById("newPlayerPos").value;
  const shirtNumber = parseInt(document.getElementById("newPlayerNum").value) || 10;

  const newPlayer = {
    id: "ADR-" + Date.now().toString().slice(-4),
    name,
    category,
    position,
    isGoalkeeper: position === "حارس مرمى",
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
  saveDB();
  alert(`🎉 تم تسجيل اللاعب ${name} في أكاديمية أدرار بنجاح!`);
  document.getElementById("newPlayerForm").reset();
  switchTab("cards", document.querySelectorAll(".tab-btn")[0]);
}

// جدول الكاريير
function renderCareerTable() {
  const tbody = document.getElementById("careerTableBody");
  tbody.innerHTML = academyDB.players.map(p => {
    const c = p.career;
    const avg = getAverageRating(p.matchRatings);
    return `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.category}</td>
        <td>${p.position}</td>
        <td>${c.starts}</td>
        <td>${c.subs}</td>
        <td><strong>${c.goals}</strong></td>
        <td>${c.assists}</td>
        <td>${c.penaltiesScored} / ${c.penaltiesMissed}</td>
        <td>${p.isGoalkeeper ? c.cleanSheets : "-"}</td>
        <td>${getAttendancePct(p)}%</td>
        <td><span class="badge-rate">${avg}</span></td>
      </tr>
    `;
  }).join("");
}

// نافذة التفاصيل
function openPlayerModal(id) {
  const p = academyDB.players.find(item => item.id === id);
  if (!p) return;
  const c = p.career;
  const totalPens = c.penaltiesScored + c.penaltiesMissed;
  const penRate = totalPens > 0 ? Math.round((c.penaltiesScored / totalPens) * 100) + "%" : "لا يوجد";

  document.getElementById("modalPlayerName").textContent = `${p.name} (#${p.shirtNumber})`;
  document.getElementById("modalBody").innerHTML = `
    <div class="detail-row"><span>الفئة والمركز:</span><strong>${p.category} - ${p.position}</strong></div>
    <div class="detail-row"><span>المعدل العام (التقييم):</span><strong>${getAverageRating(p.matchRatings)} / 10</strong></div>
    <div class="detail-row"><span>نسبة الحضور في التداريب:</span><strong>${getAttendancePct(p)}% (${p.sessionsAttended} من ${p.sessionsTotal})</strong></div>
    <div class="detail-row"><span>مباريات دخل فيها أساسي:</span><strong>${c.starts}</strong></div>
    <div class="detail-row"><span>مباريات دخل فيها احتياطي:</span><strong>${c.subs}</strong></div>
    <div class="detail-row"><span>مجموع الأهداف:</span><strong>${c.goals}</strong></div>
    <div class="detail-row"><span>مجموع الأسيست:</span><strong>${c.assists}</strong></div>
    <div class="detail-row"><span>ركلات الجزاء (مسجلة / ضائعة):</span><strong>${c.penaltiesScored} مسجلة | ${c.penaltiesMissed} ضائعة (${penRate})</strong></div>
    ${p.isGoalkeeper ? `
      <div class="detail-row"><span>مباريات بشباك نظيفة (Clean Sheets):</span><strong>${c.cleanSheets}</strong></div>
      <div class="detail-row"><span>ركلات جزاء متصدى لها:</span><strong>${c.penaltiesSaved}</strong></div>
    ` : ""}
    <div class="detail-row"><span>البطاقات (صفراء / حمراء):</span><strong>🟨 ${c.yellowCards} | 🟥 ${c.redCards}</strong></div>
    <div class="detail-row"><span>آخر التقييمات:</span><strong>${p.matchRatings.length ? p.matchRatings.slice(-5).join(" - ") : "لم يلعب بعد"}</strong></div>
  `;
  document.getElementById("playerModal").classList.add("open");
}

function closeModal() {
  document.getElementById("playerModal").classList.remove("open");
}

function switchTab(tabName, btn) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabName).classList.add("active");
  btn.classList.add("active");
}

// تصدير واستيراد JSON
function exportJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(academyDB, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `adrar_academy_backup_${new Date().toISOString().split("T")[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported && Array.isArray(imported.players)) {
        academyDB = imported;
        saveDB();
        alert("✅ تم استيراد بيانات الأكاديمية بنجاح!");
      } else {
        alert("⚠️ صيغة الملف غير صحيحة.");
      }
    } catch (err) {
      alert("⚠️ خطأ في قراءة ملف JSON.");
    }
  };
  reader.readAsText(file);
}

renderAll();
