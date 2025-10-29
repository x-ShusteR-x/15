
let timeoutId = null;
const colorBtn = document.getElementById("colorBtn");
const cancelBtn = document.getElementById("cancelBtn");
const myDiv = document.getElementById("myDiv");

colorBtn.onclick = function() {
  colorBtn.disabled = true;
  timeoutId = setTimeout(function() {
    myDiv.style.background = "blue";
    colorBtn.disabled = false;
  }, 2000);
};

cancelBtn.onclick = function() {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
    colorBtn.disabled = false;
  }
};


function startTimer() {
  let time = 5;
  let timerDiv = document.getElementById("timer");
  timerDiv.innerText = time;
  let timerId = setInterval(function() {
    time--;
    timerDiv.innerText = time >= 0 ? time : "הזמן נגמר";
    if (time < 0) {
      clearInterval(timerId);
    }
  }, 1000);
}

function customIndexOf(str, char) {
  if (!str || typeof str !== "string" || char.length !== 1) return -1;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) return i;
  }
  return -1;
}
function runCustomIndexOf() {
  const str = document.getElementById("strInput").value;
  const char = document.getElementById("charInput").value;
  const idx = customIndexOf(str, char);
  document.getElementById("indexResult").innerText = "אינדקס: " + idx;
}


function loadUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(users => {
      let usersList = document.getElementById("usersList");
      usersList.innerHTML = "";
      users.forEach(user => {
        let li = document.createElement("li");
        li.innerText = user.username + " - " + user.address.city;
        usersList.appendChild(li);
      });
    });
}
