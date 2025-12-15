const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");

const name = document.getElementById("name");
const email = document.getElementById("email");
const username = document.getElementById("username");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const loginPass = document.getElementById("loginPass");
function showSignup() {
  loginBox.classList.add("hidden");
  signupBox.classList.remove("hidden");
}

function showLogin() {
  signupBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
}
phone.addEventListener("input", () => {
  phone.value = phone.value.replace(/[^0-9]/g, "");
});
function signup() {
  if (!name.value || !email.value || !username.value ||
      !phone.value || !password.value || !confirm.value) {
    alert("Please fill all fields");
    return;
  }

  if (password.value !== confirm.value) {
    alert("Passwords do not match");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({
    email: email.value,
    username: username.value,
    password: password.value
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully");
  showLogin();
}

function login() {
  const userInput = document.getElementById("loginUser").value.trim();
  const passInput = document.getElementById("loginPass").value;

  if (!userInput || !passInput) {
    alert("Please enter username/email and password");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(user =>
    (user.username === userInput || user.email === userInput) &&
    user.password === passInput
  );

  if (validUser) {
    alert("Login successful");
  } else {
    alert("Invalid username or password");
  }
}
function forgotPassword() {
  alert("Forgot password clicked");
}
function toggleLoginPassword() {
  loginPass.type = loginPass.type === "password" ? "text" : "password";
}

function toggleSignupPassword() {
  password.type = password.type === "password" ? "text" : "password";
}

function toggleConfirmPassword() {
  confirm.type = confirm.type === "password" ? "text" : "password";
}












