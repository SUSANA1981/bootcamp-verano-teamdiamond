const STORAGE = "bootCampVeranoTeamdiamondV1";
const DAYS = 31;
const ADMIN_CODE = "SUSI-ADMIN-2026";

const motivators = [
  "Hoy solo necesitas avanzar 20 minutos. No hace falta épica, hace falta acción.",
  "La constancia no grita, pero construye resultados.",
  "No compites con nadie. Compites con la excusa que ibas a poner hoy.",
  "Cada conversación es una semilla. Algunas germinan cuando menos lo esperas.",
  "No busques hacerlo perfecto. Busca hacerlo.",
  "Tu negocio crece cuando tú decides moverte.",
  "Los pequeños pasos repetidos cambian el juego.",
  "Hoy puede empezar una conversación importante.",
  "La acción vence al miedo. Siempre.",
  "No esperes tener ganas. Empieza y las ganas te alcanzan."
];

const dayData = [
  ["Crea intriga","Publica una historia o publicación creando curiosidad, sin vender todavía."],
  ["Crea tu segundo Facebook","Crea o revisa tu segunda cuenta y empieza a prepararla."],
  ["Calienta tu nueva cuenta","Publica e interactúa de forma natural para dar vida al perfil."],
  ["Publica en Milanuncios","Crea un anuncio de oportunidad o ingresos extra."],
  ["Contacta en Milanuncios","Envía mensajes a personas que buscan empleo."],
  ["Descubre Nextdoor","Crea perfil y publica tu primer anuncio."],
  ["Conversaciones en Nextdoor","Inicia conversaciones con personas de tu zona."],
  ["Retoma conversaciones de producto","Reactiva conversaciones antiguas con posibles consumidores."],
  ["Crea awareness del negocio","Despierta curiosidad por la oportunidad sin presionar."],
  ["Cata de perfumería","Realiza una cata sencilla o prepara una experiencia de perfumes."],
  ["Starter Kit 5+1","Deja el Starter Kit a una persona de confianza."],
  ["Reactivación de consumo","Recupera clientes o personas que pidieron información."],
  ["Reactivación de negocio","Contacta con personas que valoraron la oportunidad."],
  ["Busca cuentas madre","Crea una lista de perfiles con potencial."],
  ["Prospección en frío por redes","Rompe el hielo con personas que todavía no te conocen."],
  ["Conecta después del primer mensaje","Crea confianza antes de invitar."],
  ["Invitación directa","Haz una invitación clara, sencilla y sin presión."],
  ["Starter Kit o cata","Genera confianza a través de la experiencia."],
  ["Seguimiento con relación","Fortalece relación con clientes y antiguos socios."],
  ["Publica en Marketplace","Crea un anuncio atractivo en Facebook Marketplace."],
  ["Publica en Wallapop","Abre otro escaparate gratuito para productos."],
  ["Publica el negocio en Wallapop","Publica un anuncio sobre la oportunidad de negocio."],
  ["Estados de WhatsApp","Haz que tus estados trabajen por ti durante el día."],
  ["Visualizaciones en conversaciones","Inicia conversaciones desde quienes ven tus estados."],
  ["Starter Kit o cata de perfumería","Crea una experiencia para que conozcan productos."],
  ["Muestra tu día a día","Graba un vídeo natural trabajando tu negocio."],
  ["Buscamos equipo","Publica que estás ampliando tu equipo."],
  ["Pide recomendaciones","Pide referidos a personas que ya confían en ti."],
  ["Invierte en tu mente","Visualiza dos vídeos de desarrollo personal."],
  ["Constancia","Elige cinco acciones para mantener 90 días."],
  ["Lo has conseguido","Haz balance, comparte tu experiencia y solicita diploma."]
];

const demoParticipants = [
  {id:"1001", name:"Ainoa", surname:"Demo", sponsor:"Susana Blanco", city:"Madrid", days:17, points:170, proofs:15, streak:17},
  {id:"1002", name:"Alicia", surname:"Demo", sponsor:"Nelly Pais", city:"Valencia", days:21, points:210, proofs:18, streak:21},
  {id:"1003", name:"Cristina", surname:"Demo", sponsor:"Cristina Garrido", city:"Sevilla", days:14, points:140, proofs:13, streak:14},
  {id:"1004", name:"Faby", surname:"Demo", sponsor:"Pilar Pérez", city:"Madrid", days:9, points:90, proofs:8, streak:9}
];


const badgeDefinitions = [
  {id:"first_step", icon:"👣", title:"Primer paso", desc:"Completa el día 1", check:(days, done)=>done.has(1)},
  {id:"streak_7", icon:"🔥", title:"Racha 7", desc:"Completa 7 días", check:(days)=>days >= 7},
  {id:"halfway", icon:"🌗", title:"Media vuelta", desc:"Completa 15 días", check:(days)=>days >= 15},
  {id:"perfume_action", icon:"🌸", title:"Perfumista en acción", desc:"Completa cata o Starter Kit", check:(days, done)=>done.has(10) || done.has(11) || done.has(18) || done.has(25)},
  {id:"mind_growth", icon:"🧠", title:"Mente en crecimiento", desc:"Completa el día 29", check:(days, done)=>done.has(29)},
  {id:"summer_finisher", icon:"🏆", title:"Summer Finisher", desc:"Completa los 31 días", check:(days)=>days >= 31}
];

function getUnlockedBadges(participantId){
  const db = getDB();
  const done = new Set(db.proofs.filter(p => p.participantId === participantId).map(p => Number(p.day)));
  const days = done.size;
  return badgeDefinitions.filter(b => b.check(days, done)).map(b => b.id);
}

function renderBadges(participantId){
  const container = $("badgesGrid");
  if(!container) return;

  const unlocked = new Set(getUnlockedBadges(participantId));

  container.innerHTML = badgeDefinitions.map(badge => {
    const isUnlocked = unlocked.has(badge.id);
    return `
      <div class="badge-card ${isUnlocked ? "unlocked" : ""}">
        <div class="badge-icon">${isUnlocked ? badge.icon : "🔒"}</div>
        <strong>${badge.title}</strong>
        <small>${badge.desc}</small>
      </div>
    `;
  }).join("");
}

function showAchievement(message){
  const toast = document.createElement("div");
  toast.className = "toast-achievement";
  toast.innerHTML = `<h3>🏅 ¡Logro desbloqueado!</h3><p>${message}</p>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}


let session = null;

function $(id){ return document.getElementById(id); }

function goHome(){
  $("coverView").classList.add("hidden");
  $("topbar").classList.remove("hidden");
  $("homeView").classList.remove("hidden");
}
window.goHome = goHome;

// Acceso oculto para administradora:
// añade ?admin=1 al final de la URL
if(new URLSearchParams(window.location.search).get("admin") === "1"){
  $("coverView").classList.add("hidden");
  $("topbar").classList.remove("hidden");
  hideAll();
  $("adminLoginView").classList.remove("hidden");
}

function fakeVideo(){
  alert("Aquí irá el enlace al vídeo explicativo del día. En esta versión queda preparado el botón.");
}
window.fakeVideo = fakeVideo;

function getDB(){
  const raw = localStorage.getItem(STORAGE);
  if(raw) return JSON.parse(raw);
  const db = {season:"Boot Camp Verano Julio", participants:[], proofs:[], history:[]};
  saveDB(db);
  return db;
}
function saveDB(db){ localStorage.setItem(STORAGE, JSON.stringify(db)); }

function allParticipants(){
  const db = getDB();
  const real = db.participants.map(p => ({
    ...p,
    days: completedDays(p.id),
    points: completedDays(p.id)*10,
    proofs: db.proofs.filter(pr => pr.participantId === p.id).length,
    streak: completedDays(p.id)
  }));
  return [...demoParticipants, ...real];
}

function hideAll(){
  ["homeView","participantRegisterView","adminLoginView","participantApp","adminApp"].forEach(id=>$(id).classList.add("hidden"));
  $("participantNav").classList.add("hidden");
  $("adminNav").classList.add("hidden");
  $("logoutBtn").classList.add("hidden");
}

$("participantBtn").addEventListener("click", () => {
  hideAll();
  $("participantRegisterView").classList.remove("hidden");
});
const adminBtn = $("adminBtn");
if(adminBtn){
  adminBtn.addEventListener("click", () => {
    hideAll();
    $("adminLoginView").classList.remove("hidden");
  });
}

$("startParticipant").addEventListener("click", () => {
  const name = $("pName").value.trim();
  const surname = $("pSurname").value.trim();
  const essensId = $("pEssensId").value.trim();
  const email = $("pEmail").value.trim();
  const phone = $("pPhone").value.trim();
  const sponsor = $("pSponsor").value;
  const city = $("pCity").value.trim();
  const goal = $("pGoal").value.trim();

  if(!name || !surname || !essensId){
    alert("Faltan nombre, apellidos o ID.");
    return;
  }
  if(!$("pCommit").checked){
    alert("Tienes que aceptar el compromiso para comenzar.");
    return;
  }

  const db = getDB();
  const exists = db.participants.find(p => p.id === essensId);
  let participant = exists;
  if(!participant){
    participant = {id:essensId, name, surname, email, phone, sponsor, city, goal, committedAt:new Date().toLocaleString("es-ES")};
    db.participants.push(participant);
    saveDB(db);
  }

  session = {role:"participant", id:participant.id};
  enterParticipant();
});

$("loginAdmin").addEventListener("click", () => {
  if($("adminCode").value.trim().toUpperCase() !== ADMIN_CODE){
    alert("Código incorrecto. Código admin incorrecto..");
    return;
  }
  const name = $("adminName").value;
  session = {role:"admin", name, superAdmin:name === "Susana Blanco"};
  enterAdmin();
});

$("logoutBtn").addEventListener("click", () => {
  session = null;
  hideAll();
  $("topbar").classList.add("hidden");
  $("coverView").classList.remove("hidden");
});

function enterParticipant(){
  hideAll();
  $("participantApp").classList.remove("hidden");
  $("participantNav").classList.remove("hidden");
  $("logoutBtn").classList.remove("hidden");
  populateDaySelect();
  renderParticipant();
}

function enterAdmin(){
  hideAll();
  $("adminApp").classList.remove("hidden");
  $("adminNav").classList.remove("hidden");
  $("logoutBtn").classList.remove("hidden");
  renderAdmin();
}

function showParticipantTab(id){
  document.querySelectorAll("#participantApp .tab").forEach(t=>t.classList.remove("active"));
  $(id).classList.add("active");
  const tabs = ["pDashboard","pDay","pUpload","pRanking","pDiploma","pProfile"];
  document.querySelectorAll("#participantNav .nav").forEach((n,i)=>n.classList.toggle("active", tabs[i]===id));
  renderParticipant();
}
window.showParticipantTab = showParticipantTab;

function showAdminTab(id){
  document.querySelectorAll("#adminApp .tab").forEach(t=>t.classList.remove("active"));
  $(id).classList.add("active");
  const tabs = ["aDashboard","aRanking","aProofs","aSeason"];
  document.querySelectorAll("#adminNav .nav").forEach((n,i)=>n.classList.toggle("active", tabs[i]===id));
  renderAdmin();
}
window.showAdminTab = showAdminTab;

function populateDaySelect(){
  $("uploadDay").innerHTML = dayData.map((d,i)=>`<option value="${i+1}">Día ${i+1} · ${d[0]}</option>`).join("");
}

function completedDays(participantId){
  const db = getDB();
  return new Set(db.proofs.filter(p => p.participantId === participantId).map(p => Number(p.day))).size;
}

function currentParticipant(){
  return getDB().participants.find(p => p.id === session.id);
}

function renderParticipant(){
  if(!session || session.role !== "participant") return;
  const p = currentParticipant();
  if(!p) return;

  const db = getDB();
  const proofs = db.proofs.filter(pr => pr.participantId === p.id);
  const days = completedDays(p.id);
  const percent = Math.min(100, Math.round(days / DAYS * 100));
  const currentDay = Math.min(DAYS, days + 1);

  $("participantWelcome").textContent = `${p.name} ${p.surname}`;
  $("participantTeam").textContent = `ID ${p.id} · Equipo de ${p.sponsor}`;
  $("pPercent").textContent = `${percent}%`;
  $("pBar").style.width = `${percent}%`;
  $("pDays").textContent = days;
  $("pPoints").textContent = days * 10;
  $("pProofs").textContent = proofs.length;
  $("pStreak").textContent = days;
  $("todayTitle").textContent = `Día ${currentDay} · ${dayData[currentDay-1][0]}`;
  $("motivationText").textContent = motivators[(currentDay-1) % motivators.length];
  $("diplomaName").textContent = `${p.name} ${p.surname}`;

  renderCalendar(p.id, currentDay);
  renderGuide(currentDay);
  renderBadges(p.id);
  renderRanking("participantRanking");
  renderProfile(p, proofs);
}

function renderCalendar(participantId, currentDay){
  const db = getDB();
  const doneDays = new Set(db.proofs.filter(p => p.participantId === participantId).map(p => Number(p.day)));
  $("calendar").innerHTML = "";
  for(let i=1;i<=DAYS;i++){
    const done = doneDays.has(i);
    const div = document.createElement("div");
    div.className = "day" + (i === currentDay ? " current":"");
    div.innerHTML = `<small>DÍA</small><strong>${i}</strong><div class="day-icons"><span class="icon ${done?'done':''}">✓</span><span class="icon ${done?'done':''}">📷</span></div>`;
    div.onclick = () => { renderGuide(i); showParticipantTab("pDay"); };
    $("calendar").appendChild(div);
  }
}

function renderGuide(day){
  const [title, desc] = dayData[day-1];
  $("dayGuideTitle").textContent = `Día ${day} · ${title}`;
  $("uploadDay").value = day;
  $("dayGuide").innerHTML = `
    <div class="guide-block"><h3>🎯 Objetivo</h3><p>${desc}</p></div>
    <div class="guide-block"><h3>💡 ¿Por qué hacemos esta actividad?</h3><p>Para construir hábito, generar conversaciones y mantener visible tu negocio de forma sencilla.</p></div>
    <div class="guide-block"><h3>✅ Tarea del día</h3><p>Ve el vídeo del grupo, realiza la actividad, sube tu prueba y marca el día como completado.</p></div>
    <div class="guide-block"><h3>✔ Checklist</h3><p>☐ He visto el vídeo.<br>☐ He realizado la actividad.<br>☐ He subido mi prueba.</p></div>
    <div class="guide-block"><h3>💎 Consejo TEAMDIAMOND</h3><p>La constancia vence al talento cuando el talento no es constante.</p></div>
  `;
}

$("saveProof").addEventListener("click", async () => {
  const p = currentParticipant();
  const day = Number($("uploadDay").value);
  const text = $("uploadText").value.trim();
  const metric = Number($("uploadMetric").value || 0);
  const files = Array.from($("uploadFiles").files || []);

  if(!text){
    alert("Escribe qué has hecho.");
    return;
  }

  const beforeBadges = new Set(getUnlockedBadges(p.id));
  const media = await Promise.all(files.slice(0,5).map(fileToDataURL));
  const db = getDB();
  db.proofs.push({
    id: "proof_" + Date.now(),
    participantId:p.id,
    participantName:`${p.name} ${p.surname}`,
    sponsor:p.sponsor,
    day,
    title:dayData[day-1][0],
    text,
    metric,
    media,
    createdAt:new Date().toLocaleString("es-ES"),
    status:"Pendiente revisión"
  });
  saveDB(db);

  $("uploadText").value = "";
  $("uploadMetric").value = "";
  $("uploadFiles").value = "";

  const afterBadges = getUnlockedBadges(p.id);
  const newBadgeId = afterBadges.find(id => !beforeBadges.has(id));
  if(newBadgeId){
    const badge = badgeDefinitions.find(b => b.id === newBadgeId);
    showAchievement(`${badge.icon} ${badge.title}: ${badge.desc}`);
  }else{
    alert("¡Prueba subida! Día completado 🎉");
  }
  showParticipantTab("pDashboard");
});

function fileToDataURL(file){
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function renderRanking(targetId){
  const people = allParticipants().sort((a,b)=>b.points-a.points || b.proofs-a.proofs);
  $(targetId).innerHTML = people.map((p,i)=>`
    <div class="rank">
      <div class="num">${i+1}</div>
      <div><div class="name">${escapeHTML(p.name)} ${escapeHTML(p.surname || "")}</div><div class="meta">ID ${p.id} · ${escapeHTML(p.sponsor || "")}</div></div>
      <div class="score">${p.points} pts<br><span class="meta">${p.days}/31 días</span></div>
    </div>
  `).join("");
}

function renderProfile(p, proofs){
  $("participantProfile").innerHTML = `
    <div class="guide-block"><h3>${escapeHTML(p.name)} ${escapeHTML(p.surname)}</h3><p>ID: ${escapeHTML(p.id)}<br>Email: ${escapeHTML(p.email || "-")}<br>WhatsApp: ${escapeHTML(p.phone || "-")}<br>Equipo: ${escapeHTML(p.sponsor)}<br>Ciudad: ${escapeHTML(p.city || "-")}</p></div>
    <div class="guide-block"><h3>Objetivo</h3><p>${escapeHTML(p.goal || "Sin objetivo indicado")}</p></div>
    <div class="guide-block"><h3>Compromiso aceptado</h3><p>${escapeHTML(p.committedAt)}</p></div>
    <div class="guide-block"><h3>Insignias desbloqueadas</h3><p>${getUnlockedBadges(p.id).length} de ${badgeDefinitions.length}</p></div>
  `;
}

function adminVisibleParticipants(){
  const people = allParticipants();
  if(session.superAdmin) return people;
  return people.filter(p => p.sponsor === session.name);
}

function adminVisibleProofs(){
  const db = getDB();
  if(session.superAdmin) return db.proofs;
  return db.proofs.filter(p => p.sponsor === session.name);
}

function renderAdmin(){
  if(!session || session.role !== "admin") return;

  const people = adminVisibleParticipants();
  const proofs = adminVisibleProofs();
  const totalDays = people.reduce((sum,p)=>sum + (p.days || 0),0);
  const avg = people.length ? Math.round((totalDays/(people.length*DAYS))*100) : 0;

  $("adminWelcome").textContent = `Hola, ${session.name}`;
  $("adminScope").textContent = session.superAdmin ? "Puedes ver todos los equipos." : "Solo ves las participantes asignadas a tu equipo.";
  $("teamFilterLabel").textContent = session.superAdmin ? "Todos los equipos" : session.name;
  $("aParticipants").textContent = people.length;
  $("aProofs").textContent = proofs.length;
  $("aCompleted").textContent = totalDays;
  $("aAvg").textContent = avg + "%";

  $("adminParticipants").innerHTML = people.map(p=>`
    <div class="person">
      <div><div class="name">${escapeHTML(p.name)} ${escapeHTML(p.surname || "")}</div><div class="meta">ID ${p.id} · ${escapeHTML(p.city || "-")} · ${p.days}/31 días · ${p.proofs} pruebas</div></div>
      <div class="score">${p.points} pts</div>
    </div>
  `).join("") || "<p>No hay participantes todavía.</p>";

  renderRanking("adminRanking");
  renderAdminProofs(proofs);
  $("adminRaw").textContent = JSON.stringify(getDB(), null, 2);
}

function renderAdminProofs(proofs){
  $("adminProofs").innerHTML = proofs.slice().reverse().map(pr=>`
    <div class="proof">
      <div>
        <div class="name">${escapeHTML(pr.participantName)}</div>
        <div class="meta">Día ${pr.day} · ${escapeHTML(pr.title)} · ${escapeHTML(pr.createdAt)}</div>
        <p>${escapeHTML(pr.text)}</p>
        <div class="${pr.status === 'Aprobada' ? 'status-ok':'status-pending'}">${escapeHTML(pr.status)}</div>
      </div>
      <div>${(pr.media || []).slice(0,2).map(m=>`<img src="${m}" alt="prueba">`).join("")}</div>
    </div>
  `).join("") || "<p>Aún no hay pruebas subidas.</p>";
}

$("newSeasonBtn").addEventListener("click", () => {
  const db = getDB();
  db.history.push({season:db.season, closedAt:new Date().toLocaleString("es-ES"), participants:allParticipants()});
  db.season = "Boot Camp Verano Agosto";
  db.proofs = [];
  saveDB(db);
  alert("Temporada de agosto creada. Contadores reiniciados en la demo.");
  renderAdmin();
});

$("exportDataBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(getDB(),null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bootcamp_verano_teamdiamond_datos_demo.json";
  a.click();
  URL.revokeObjectURL(url);
});

$("resetDemoBtn").addEventListener("click", () => {
  if(confirm("¿Borrar todos los datos de la demo?")){
    localStorage.removeItem(STORAGE);
    location.reload();
  }
});

function escapeHTML(str){
  return String(str || "").replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
}
