let topic = localStorage.getItem("topic");

if (!quizData[topic]) {
  alert("Invalid topic selected");
  window.location = "dashboard.html";
}

let data = quizData[topic];
let i = 0;
let ans = new Array(data.length).fill(undefined);

let time = 30;
let timer;

/* TIMER */
function startTimer(){
  clearInterval(timer);
  time = 30;
  $("#timer").text(time);

  timer = setInterval(()=>{
    time--;
    $("#timer").text(time);

    if(time === 0){
      clearInterval(timer);
      if(ans[i] === undefined) ans[i] = null;
      nextQuestion();
    }
  },1000);
}

/* LOAD QUESTION */
function loadQuestion(){
  $("#question").text((i+1) + ". " + data[i].q);
  $("#options").html("");

  data[i].options.forEach((o,x)=>{
    $("#options").append(`
      <label class="option-card">
        <input type="radio" name="op" value="${x}">
        ${o}
      </label>
    `);
  });

  $("#qCount").text(`Question ${i+1} of ${data.length}`);

  $("#nextBtn").text(i === data.length - 1 ? "Submit" : "Next");

  drawPalette();
  startTimer();
}

/* SIDEBAR */
function drawPalette(){
  $("#palette").html("");

  for(let x=0;x<data.length;x++){
    let cls = "skipped";

    if(ans[x] !== undefined){
      cls = ans[x] === data[x].ans ? "correct" : "wrong";
    }

    if(x === i) cls = "current";

    $("#palette").append(`<span class="${cls}">${x+1}</span>`);
  }
}

/* NEXT / SUBMIT */
function nextQuestion(){
  clearInterval(timer);

  let v = $("input[name=op]:checked").val();
  if(v !== undefined) ans[i] = parseInt(v);

  // LAST QUESTION → RESULT PAGE
  if(i === data.length - 1){
    localStorage.setItem("answers", JSON.stringify(ans));
    window.location = "result.html";
    return;
  }

  i++;
  loadQuestion();
}

$("#nextBtn").click(nextQuestion);

/* START */
loadQuestion();
