
let matches = JSON.parse(localStorage.getItem("matches"))||[];
let predictions = JSON.parse(localStorage.getItem("predictions"))||[];
let scores = JSON.parse(localStorage.getItem("scores"))||{};

// عرض صفحة توقعات المشاركين
function displayPredictionsPage(){
  const container = document.getElementById("matchesList");
  if(!container) return;
  container.innerHTML="";
  const now = new Date();
  matches.forEach(m=>{
    const deadline = new Date(m.deadline);
    if(now<deadline){
      const div=document.createElement("div");
      div.innerHTML=`<b>${m.home} vs ${m.away}</b> - <input type="text" placeholder="مثال: 2-1" onchange="addPrediction(${m.id}, this.value)">`;
      container.appendChild(div);
    }
  });
}

function addPrediction(matchId,value){
  predictions.push({matchId,value});
  localStorage.setItem("predictions",JSON.stringify(predictions));
}

// عرض النتائج اليومية
function displayDailyResultsPage(){
  const container = document.getElementById("dailyResultsList");
  if(!container) return;
  container.innerHTML="";
  const today = new Date().toISOString().split('T')[0];
  matches.forEach(m=>{
    if(m.result && m.date.startsWith(today)){
      const correctPlayers = predictions.filter(p=>p.matchId===m.id && p.value===m.result).map(p=>p.playerName||"لا يوجد");
      const div=document.createElement("div");
      div.innerHTML=`<b>${m.home} vs ${m.away}</b> - النتيجة: ${m.result} - صحيح: ${correctPlayers.join(",")}`;
      container.appendChild(div);
    }
  });
}

// عرض جدول المسابقة
function displayRankingPage(){
  const container = document.getElementById("rankingList");
  if(!container) return;
  container.innerHTML="";
  const ranking = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  ranking.forEach(([player,points],i)=>{
    const div=document.createElement("div");
    div.innerHTML=`${i+1}. ${player} - ${points} نقاط`;
    container.appendChild(div);
  });
}

// واجهة المدير
function displayAdminPage(){
  const container = document.getElementById("matchesAdminList");
  if(!container) return;
  container.innerHTML="";
  matches.forEach(m=>{
    const div=document.createElement("div");
    div.innerHTML=`<b>${m.home} vs ${m.away}</b> - ${m.date} - آخر وقت للتوقع: ${m.deadline} - النتيجة: ${m.result||"غير مدخلة"}`;
    container.appendChild(div);
  });
}
