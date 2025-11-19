const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const hamburger = document.getElementById('hamburger');

    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('minimize');
      content.classList.toggle('minimize');
    });

 const sidebarLinks = document.querySelectorAll('.menu a');

sidebarLinks.forEach(link => {
  link.addEventListener('click', () => {

    sidebarLinks.forEach(item => item.classList.remove('active'));

    link.classList.add('active');
  });
});

// localStorage.setItem("namaPengguna", "Allisa");

const namaPengguna = localStorage.getItem("namaPengguna") || "Allisa";

// === TAMPILKAN DI HEADER "Selamat Datang, [Nama]" ===
const headerTitle = document.querySelector(".topbar h1");
if (headerTitle) {
    headerTitle.textContent = `Selamat Datang, ${namaPengguna}`;
}

// === TAMPILKAN DI PROFILE NAMA ADMIN ===
const adminName = document.querySelector(".admin-name");
if (adminName) {
    adminName.textContent = namaPengguna;
}

// === TAMPILKAN INISIAL DI AVATAR ===
const avatar = document.querySelector(".avatar");
if (avatar) {
    avatar.textContent = namaPengguna.charAt(0).toUpperCase();
}


