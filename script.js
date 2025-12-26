const messages = [
    "Que estas fechas estén llenas de calma y buenos momentos ✨",
    "Disfruta la magia de diciembre 🎄",
    "Que nunca falte una sonrisa en estas fiestas ❄️",
    "Momentos simples también hacen una gran Navidad 🌟",
    "Un pequeño detalle puede alegrar el día 🎁"
];

let index = 0;

const textElement = document.getElementById("text");
const button = document.getElementById("btnMessage");

/* Cambiar mensaje */
button.addEventListener("click", () => {
    textElement.style.opacity = 0;

    setTimeout(() => {
        index = (index + 1) % messages.length;
        textElement.textContent = messages[index];
        textElement.style.opacity = 0.9;
    }, 600);
});

/* Crear nieve ligera */
const snowContainer = document.getElementById("snow");

for (let i = 0; i < 30; i++) {
    const snow = document.createElement("span");
    snow.textContent = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.animationDuration = Math.random() * 5 + 5 + "s";
    snow.style.opacity = Math.random();
    snowContainer.appendChild(snow);
}
