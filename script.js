function generatePassword() {
  const uppercase = document.getElementById("uppercase").checked;
  const numbers = document.getElementById("numbers").checked;
  const symbols = document.getElementById("symbols").checked;

  let lowerChars = "abcdefghijklmnopqrstuvwxyz";
  let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let numberChars = "0123456789";
  let symbolChars = "!@#$%^&*()_+[]{}";

  let allChars = lowerChars;

  if (uppercase) allChars += upperChars;
  if (numbers) allChars += numberChars;
  if (symbols) allChars += symbolChars;

  let password = "";
  let length = 10;

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  const passwordField = document.getElementById("password");
  passwordField.value = password;

  checkStrength(password);

  // Glow animation
  passwordField.classList.add("glow");
  setTimeout(() => {
    passwordField.classList.remove("glow");
  }, 500);
}

/* Password strength function */
function checkStrength(password) {
  const bar = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[\W]/.test(password)) strength++;

  switch (strength) {
    case 1:
      bar.style.width = "25%";
      bar.style.background = "red";
      text.textContent = "Weak";
      break;
    case 2:
      bar.style.width = "50%";
      bar.style.background = "orange";
      text.textContent = "Medium";
      break;
    case 3:
      bar.style.width = "75%";
      bar.style.background = "yellowgreen";
      text.textContent = "Strong";
      break;
    case 4:
      bar.style.width = "100%";
      bar.style.background = "green";
      text.textContent = "Very Strong";
      break;
    default:
      bar.style.width = "0%";
      text.textContent = "";
  }
}
const toggle = document.getElementById("togglePassword");
const passwordField = document.getElementById("password");

toggle.addEventListener("click", () => {
  const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
  passwordField.setAttribute("type", type);

  // Change icon
  toggle.textContent = type === "password" ? "👁️" : "🙈";
});