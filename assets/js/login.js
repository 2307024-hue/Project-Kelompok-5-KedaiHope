const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const forgotForm = document.getElementById('forgotForm');

    document.getElementById('toRegister').onclick = () => {
      loginForm.classList.remove('active');
      registerForm.classList.add('active');
    };

    document.getElementById('toLogin1').onclick = () => {
      registerForm.classList.remove('active');
      loginForm.classList.add('active');
    };

    document.getElementById('toForgot').onclick = () => {
      loginForm.classList.remove('active');
      forgotForm.classList.add('active');
    };

    document.getElementById('toLogin2').onclick = () => {
      forgotForm.classList.remove('active');
      loginForm.classList.add('active');
    };
// DATA AKUN 
const dummyUser = {
  email: "user@gmail.com",
  password: "password123"
};

// VALIDASI LOGIN
loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const usernameEmail = loginForm.querySelector('input[type="text"]');
  const password = loginForm.querySelector('input[type="password"]');

  let valid = true;

  removeErrors(loginForm);

  // Validasi tidak boleh kosong
  if (usernameEmail.value.trim() === "") {
    showError(usernameEmail, "Email atau Username tidak boleh kosong");
    valid = false;
  }

  if (password.value.trim() === "") {
    showError(password, "Password tidak boleh kosong");
    valid = false;
  }

  // Jika tidak kosong, cek kecocokan data
  if (valid) {
    const input = usernameEmail.value.trim();
    const passInput = password.value.trim();

    const matchUser =
      (input === dummyUser.email || input === dummyUser.username) &&
      passInput === dummyUser.password;

    if (!matchUser) {
      showError(password, "Email/Username atau Password salah");
      password.style.borderColor = "red";
      return;
    }

    alert("Login Berhasil (Client-side only)");
  }
});


// VALIDASI REGISTER
registerForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const nama = registerForm.querySelector('input[type="text"]');
  const email = registerForm.querySelector('input[type="email"]');
  const pass = registerForm.querySelectorAll('input[type="password"]')[0];
  const confirmPass = registerForm.querySelectorAll('input[type="password"]')[1];

  let valid = true;

  removeErrors(registerForm);

  // Validasi nama
  if (nama.value.trim() === "") {
    showError(nama, "Nama tidak boleh kosong");
    valid = false;
  }

  // Validasi email
  if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    showError(email, "Format email tidak valid");
    valid = false;
  }

  // Password minimal 6 karakter
  if (pass.value.length < 6) {
    showError(pass, "Password minimal 6 karakter");
    valid = false;
  }

  // Confirm password harus sama
  if (confirmPass.value !== pass.value) {
    showError(confirmPass, "Konfirmasi password tidak sesuai");
    valid = false;
  }

  if (valid) {
    alert("Registrasi Berhasil (Client-side only)");
  }
});

// MENAMPILKAN ERROR
function showError(input, message) {
  const errorMsg = document.createElement("p");
  errorMsg.className = "error-msg";
  errorMsg.innerText = message;
  errorMsg.style.color = "yellow";
  errorMsg.style.fontSize = "12px";
  errorMsg.style.margin = "0";
  errorMsg.style.textAlign = "left";

  input.style.borderColor = "red";

  input.insertAdjacentElement("afterend", errorMsg);
}

// MENGHAPUS ERROR SEBELUMNYA
function removeErrors(form) {
  const errors = form.querySelectorAll(".error-msg");
  errors.forEach(err => err.remove());

  const inputs = form.querySelectorAll("input");
  inputs.forEach(inp => inp.style.borderColor = "#cfd4d9");
}


    