const openmodalbtn = document.getElementById("openmodalbtn");
const modaloverlay = document.getElementById("modaloverlay");
const modal = document.getElementById("modal");

// ШУКАЄМО ПРАВИЛЬНИЙ КЛАС З HTML
const modalclose = document.querySelector(".modal-window__close-btn");

function handleOpenModal() {
    modaloverlay.classList.add("opened");
    // Якщо ти використовуєш анімацію для самої модалки, додаємо клас і їй
    modal.classList.add("opened"); 
    document.body.style.overflow = "hidden"; // Блокуємо скрол фону
}

function handleCloseModal() {
    modaloverlay.classList.remove("opened");
    modal.classList.remove("opened");
    document.body.style.overflow = ""; // Повертаємо скрол
}

// ВІДКРИТТЯ
openmodalbtn.addEventListener("click", (e) => {
    e.preventDefault();
    handleOpenModal();
});

// ЗАКРИТТЯ ПО ХРЕСТИКУ
if (modalclose) {
    modalclose.addEventListener("click", (e) => {
        e.preventDefault();
        handleCloseModal();
    });
}

// ЗАКРИТТЯ ПО КЛІКУ НА ФОН (Оверлей)
modaloverlay.addEventListener("click", (e) => {
    // Якщо клікнули саме на фон, а не на вміст модалки
    if (e.target === modaloverlay) {
        handleCloseModal();
    }
});