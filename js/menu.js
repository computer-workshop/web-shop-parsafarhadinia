
// پیدا کردن دکمه منو
const menuButton = document.getElementById("menu-toggle");

// پیدا کردن خود منو
const mainNav = document.getElementById("main-nav");

// بررسی وجود دکمه و منو
if (menuButton && mainNav) {

    // گوش دادن به کلیک دکمه
    menuButton.addEventListener("click", function () {

        // باز و بسته کردن منو
        mainNav.classList.toggle("menu-open");

    });

}
