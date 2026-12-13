const navButton = document.querySelector('#menu-button');
const navBar = document.querySelector('#nav-bar');

if (navButton && navBar) {
    navButton.addEventListener('click', () => {
        const isOpen = navButton.classList.toggle('show');
        navButton.setAttribute('aria-expanded', isOpen);
        navBar.classList.toggle('show');
    });
}

document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;
