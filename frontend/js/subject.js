const user = localStorage.getItem("userName");
let subjects = JSON.parse(localStorage.getItem(user + "_subjects")) || [];

function createSubject(){
  const subjectInput = document.getElementById("subjectName");
  const subject = subjectInput.value.trim();

  if(subject === ""){
    alert("Please enter subject name");
    return;
  }

  subjects.push(subject);
  localStorage.setItem(user + "_subjects", JSON.stringify(subjects));

  subjectInput.value = "";
  renderSubjects();
}

function renderSubjects(){
  const container = document.getElementById("subjectList");
  container.innerHTML = "";

  subjects.forEach(sub => {
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `<h3>${sub}</h3>`;
    card.onclick = () => openSubject(sub);
    container.appendChild(card);
  });
}

function openSubject(sub){
  localStorage.setItem("currentSubject", sub);
  window.location.href = "chat.html";
}

function goBack(){
  window.location.href = "dashboard.html";
}

renderSubjects();
