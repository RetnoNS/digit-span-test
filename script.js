let mode = "forward";

let level = 1;

let trial = 1;

let digits = [];

let forwardScore = 0;

let backwardScore = 0;

let timer;

let timeLeft = 30;


// =======================
// JUMLAH DIGIT
// =======================
function getDigitCount(){

  if(level === 1){
    return 2;
  }

  return level + 1;
}


// =======================
// START TEST
// =======================
function startTest(){

  document.getElementById("instruction")
    .classList.add("hidden");

  document.getElementById("forwardIntro")
    .classList.remove("hidden");
}


// =======================
// START FORWARD
// =======================
function startForwardTest(){

  mode = "forward";

  level = 1;

  trial = 1;

  document.getElementById("forwardIntro")
    .classList.add("hidden");

  document.getElementById("test")
    .classList.remove("hidden");

  nextTrial();
}


// =======================
// START BACKWARD
// =======================
function startBackwardTest(){

  mode = "backward";

  level = 1;

  trial = 1;

  document.getElementById("backwardIntro")
    .classList.add("hidden");

  document.getElementById("test")
    .classList.remove("hidden");

  nextTrial();
}


// =======================
// NEXT TRIAL
// =======================
function nextTrial(){

  document.getElementById("feedback")
    .innerText = "";

  document.getElementById("inputArea")
    .classList.add("hidden");

  document.getElementById("answer")
    .value = "";


  // ===================
  // SELESAI LEVEL 8
  // ===================
  if(level > 8){

    if(mode === "forward"){

      document.getElementById("test")
        .classList.add("hidden");

      document.getElementById("backwardIntro")
        .classList.remove("hidden");

      return;

    }else{

      showResult();

      return;
    }
  }


  // ===================
  // UI INFO
  // ===================
  document.getElementById("mode")
    .innerText = mode.toUpperCase();

  document.getElementById("level")
    .innerText = "Level " + level;

  document.getElementById("trialInfo")
    .innerText = "Trial " + trial + "/2";


  // ===================
  // TIMER TEXT
  // ===================
  if(level === 1){

    document.getElementById("timer")
      .innerText = "";

  }else{

    document.getElementById("timer")
      .innerText = "Waktu: 30 detik";
  }


  // ===================
  // NOTE LATIHAN
  // ===================
  if(level === 1){

    document.getElementById("note")
      .innerText =
      "Level 1 adalah latihan (tidak dinilai)";

  }else{

    document.getElementById("note")
      .innerText = "";
  }


  // ===================
  // GENERATE ANGKA
  // ===================
  digits = [];

  let count = getDigitCount();

  for(let i = 0; i < count; i++){

    digits.push(
      Math.floor(Math.random() * 9)
    );
  }


  // ===================
  // WARNING HANYA TRIAL 1
  // ===================
  if(trial === 1){

    showWarning();

  }else{

    showDigits();
  }
}


// =======================
// WARNING LEVEL
// =======================
function showWarning(){

  let warning =
    document.getElementById("warning");

  let countdown = 3;

  let digitCount =
    getDigitCount();


  // HIDE INFO
  document.getElementById("mode")
    .style.display = "none";

  document.getElementById("level")
    .style.display = "none";

  document.getElementById("trialInfo")
    .style.display = "none";

  document.getElementById("note")
    .style.display = "none";

  document.getElementById("timer")
    .style.display = "none";


  function renderWarning(){

    warning.innerHTML =

      "<span style='font-size:36px; font-weight:bold; color:black;'>LEVEL "
      + level +
      "</span>"

      +

      "<br><br>"

      +

      "<span style='font-size:24px; font-weight:bold; color:black;'>Level ini terdiri dari "
      + digitCount +
      " digit angka</span>"

      +

      "<br><br><br>"

      +

      "<span style='font-size:30px; font-weight:bold; color:#764ba2;'>Dimulai dalam "
      + countdown +
      "</span>";
  }

  renderWarning();


  let interval = setInterval(() => {

    countdown--;

    if(countdown > 0){

      renderWarning();

    }else{

      clearInterval(interval);

      warning.innerHTML = "";


      // SHOW INFO
      document.getElementById("mode")
        .style.display = "block";

      document.getElementById("level")
        .style.display = "block";

      document.getElementById("trialInfo")
        .style.display = "block";

      document.getElementById("note")
        .style.display = "block";

      document.getElementById("timer")
        .style.display = "block";


      showDigits();
    }

  },1000);
}


// =======================
// SHOW DIGITS
// =======================
function showDigits(){

  let digitDiv =
    document.getElementById("digit");

  digitDiv.innerText = "";

  let i = 0;

  let interval = setInterval(() => {

    digitDiv.innerText +=
      digits[i] + " ";

    i++;

    if(i >= digits.length){

      clearInterval(interval);

      setTimeout(() => {

        digitDiv.innerText = "";

        document.getElementById("inputArea")
          .classList.remove("hidden");

        startTimer();

      },1000);
    }

  },1000);
}


// =======================
// TIMER
// =======================
function startTimer(){

  // latihan tidak ada timer
  if(level === 1){
    return;
  }

  clearInterval(timer);

  timeLeft = 30;

  document.getElementById("timer")
    .innerText =
    "⏳ " + timeLeft + " detik";

  timer = setInterval(() => {

    timeLeft--;

    document.getElementById("timer")
      .innerText =
      "⏳ " + timeLeft + " detik";

    // waktu habis
    if(timeLeft <= 0){

      clearInterval(timer);

      document.getElementById("feedback")
        .innerText = "Waktu Habis";

      setTimeout(() => {

        processWrongAnswer();

      },1000);
    }

  },1000);
}


// =======================
// SUBMIT ANSWER
// =======================
function submitAnswer(){

  clearInterval(timer);

  let ans =
    document.getElementById("answer")
    .value.trim();

    // pastikan hanya angka
    ans = ans.replace(/[^0-9]/g, "");

  document.getElementById("answer")
    .value = "";


  let correct =
    digits.join("");


  // BACKWARD
  if(mode === "backward"){

    correct =
      digits.slice().reverse().join("");
  }


  let isCorrect =
    ans === correct;


  // ===================
  // FEEDBACK
  // ===================
  if(isCorrect){

    document.getElementById("feedback")
      .innerText = "Correct";

  }else{

    document.getElementById("feedback")
      .innerText = "Wrong";
  }


  setTimeout(() => {

    // ===================
    // JIKA BENAR
    // ===================
    if(isCorrect){

      // SCORE
      if(level >= 2){

        if(mode === "forward"){

          forwardScore++;

        }else{

          backwardScore++;
        }
      }

      // NEXT LEVEL
      level++;

      trial = 1;

      nextTrial();

    }else{

      processWrongAnswer();
    }

  },1000);
}


// =======================
// LOGIC JAWABAN SALAH
// =======================
function processWrongAnswer(){

  // ===================
  // LEVEL LATIHAN
  // ===================
  if(level === 1){

    // trial 1 -> trial 2
    if(trial === 1){

      trial = 2;

    }else{

      // selesai latihan langsung level 2
      level = 2;

      trial = 1;
    }

    nextTrial();

    return;
  }


  // ===================
  // LEVEL NORMAL
  // ===================

  // SALAH PERTAMA
  if(trial === 1){

    trial = 2;

    nextTrial();

  }else{

    // FORWARD -> BACKWARD
    if(mode === "forward"){

      document.getElementById("test")
        .classList.add("hidden");

      document.getElementById("backwardIntro")
        .classList.remove("hidden");

    }else{

      // BACKWARD -> RESULT
      showResult();
    }
  }
}


// =======================
// RESULT
// =======================
function showResult(){

  clearInterval(timer);

  document.getElementById("test")
    .classList.add("hidden");

  document.getElementById("result")
    .classList.remove("hidden");


  document.getElementById("forwardResult")
    .innerText =
    "Forward Score: "
    + forwardScore;


  document.getElementById("backwardResult")
    .innerText =
    "Backward Score: "
    + backwardScore;

   document.getElementById("totalResult")
    .innerText =
    "Total Score: "
    + (forwardScore + backwardScore);
}