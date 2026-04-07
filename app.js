function signup(){
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  let user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem(email, JSON.stringify(user));

  document.getElementById("message").innerText = "Signup Successful!";
}

function login(){
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let user = JSON.parse(localStorage.getItem(email));

  if(user && user.password === password){
    document.getElementById("message").innerText = "Login Successful!";
  } else {
    document.getElementById("message").innerText = "Invalid Email or Password";
  }
}