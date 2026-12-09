//adding javascript to show dialog boxes
const npModal = document.querySelector("#np-modal");
const bronzeModal = document.querySelector("#bronze-modal");
const silverModal = document.querySelector("#silver-modal")
const goldModal = document.querySelector("#gold-modal");

document.querySelector("#open-np").addEventListener("click", () => {
    npModal.showModal();
});

document.querySelector("#open-bronze").addEventListener("click", () => {
    bronzeModal.showModal();
});

document.querySelector("#open-silver").addEventListener("click", () => {
    silverModal.showModal();
});

document.querySelector("#open-gold").addEventListener("click", () => {
    goldModal.showModal();
});

document.querySelectorAll(".close-modal").forEach(button => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});

// adding hidden feild when the page loads
const timestamp = document.querySelector("#timestamp");
timestamp.value = new Date().toLocaleString();
