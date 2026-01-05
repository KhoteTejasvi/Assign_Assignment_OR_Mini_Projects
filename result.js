let topic = localStorage.topic;
let data = quizData[topic];
let answers = JSON.parse(localStorage.answers || "[]");

let correct = 0;
data.forEach((q,i)=>{
  if(answers[i] === q.ans) correct++;
});

let total = data.length;
let percent = Math.round((correct / total) * 100);
let pass = percent >= 40;

let card = document.getElementById("resultCard");

if(pass){
  card.innerHTML = `
    <div class="result-icon">🎉</div>
    <h2 style="color:#198754">Congratulations!</h2>
    <p class="result-msg">You have PASSED the quiz</p>

    <div class="result-score-box">
      <span>${correct} / ${total}</span>
      <small>Correct Answers</small>
    </div>

    <div class="result-percent" style="color:#198754">${percent}%</div>
  `;

  startCrackers();
}else{
  card.innerHTML = `
    <div class="result-icon">😔</div>
    <h2 style="color:#dc3545">Try Again</h2>
    <p class="result-msg">You have FAILED the quiz</p>

    <div class="result-score-box">
      <span>${correct} / ${total}</span>
      <small>Correct Answers</small>
    </div>

    <div class="result-percent" style="color:#dc3545">${percent}%</div>
  `;
}

/* ===== CRACKER BLAST FUNCTION ===== */
function startCrackers(){
  const container = document.getElementById("cracker-container");

  setInterval(()=>{
    const cx = Math.random() * window.innerWidth;
    const cy = Math.random() * window.innerHeight * 0.5;

    for(let i=0;i<28;i++){
      const spark = document.createElement("div");
      spark.classList.add("spark");

      const colors = ["red","green","blue","yellow","pink"];
      spark.classList.add(colors[Math.floor(Math.random()*colors.length)]);

      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 120 + 40;

      spark.style.left = cx + "px";
      spark.style.top = cy + "px";
      spark.style.setProperty("--x", Math.cos(angle)*distance + "px");
      spark.style.setProperty("--y", Math.sin(angle)*distance + "px");

      container.appendChild(spark);
      setTimeout(()=>spark.remove(),1200);
    }
  }, 700);
}

/* ===== NAVIGATION ===== */
function goReview(){
  window.location = "review.html";
}

function goDashboard(){
  window.location = "dashboard.html";
}
