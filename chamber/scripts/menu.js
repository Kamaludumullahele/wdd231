const navButton = document.querySelector('#menu-button');
const navBar = document.querySelector('#nav-bar');

if (navButton && navBar) {
    navButton.addEventListener('click', () => {
        navButton.classList.toggle('show');
        navBar.classList.toggle('show');
    });
}

const year = document.getElementById("currentyear");
if (year) year.textContent = new Date().getFullYear();

const lastMod = document.getElementById("lastModified");
if (lastMod) lastMod.textContent = `Last Modified: ${document.lastModified}`;
