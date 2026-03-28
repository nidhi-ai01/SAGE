function slideToSignup(){
  document.getElementById("authSlider").style.transform = "translateX(-400px)";
}

function slideToLogin(){
  document.getElementById("authSlider").style.transform = "translateX(0px)";
}

function toggleLoginPassword(){
  let input = document.getElementById("loginPassword");
  input.type = input.type === "password" ? "text" : "password";
}

function toggleSignupPassword(){
  let input = document.getElementById("signupPassword");
  input.type = input.type === "password" ? "text" : "password";
}
function handleSignup(){

  const name = document.querySelectorAll(".auth-form")[1]
                .querySelector("input[type='text']").value;

  const email = document.querySelectorAll(".auth-form")[1]
                .querySelector("input[type='email']").value;

  const password = document.getElementById("signupPassword").value;

  if(name === "" || email === "" || password === ""){
    alert("Please fill all fields");
    return;
  }

  // Store temporarily
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("Signup successful!");

  slideToLogin();
}


function handleLogin(){

  const email = document.querySelectorAll(".auth-form")[0]
                .querySelector("input[type='email']").value;

  const password = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if(email === storedEmail && password === storedPassword){
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}
