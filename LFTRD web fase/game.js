// ===== ELEMENTOS DEL DOM =====
const textElement = document.getElementById("text");
const choicesElement = document.getElementById("choices");
window.scenes = scenes;
const TEXT_SPEED = 25;
let isTyping = false;
let skipTyping = false;


// ===== ESTADO =====
let currentScene = "start";

// ===== TYPEWRITER =====
function typeWriter(text, element, baseSpeed = 30, callback) {
    element.textContent = "";
    let i = 0;
    isTyping = true;
    skipTyping = false;

    function write() {
        if (skipTyping) {
            element.textContent = text;
            isTyping = false;
            if (callback) callback();
            return;
        }

        if (i < text.length) {
            const char = text[i];
            element.textContent += char;
            i++;

            // 👇 velocidad dinámica
            let delay = baseSpeed;

            if (char === "." || char === "…" || char === ",") {
                delay = baseSpeed * 3;
            } else if (char === "\n") {
                delay = baseSpeed * 4;
            }

            setTimeout(write, delay);
        } else {
            isTyping = false;
            if (callback) callback();
        }
    }

    write();
}

// ===== MOSTRAR ESCENA =====
function showScene(sceneKey) {
    const scene = window.scenes[sceneKey];

    if (!scene) {
        console.error("Escena no encontrada:", sceneKey);
        return;
    }

    const sceneContainer = document.getElementById("scene");

    sceneContainer.classList.add("fade-out");

    setTimeout(() => {
        sceneContainer.classList.remove("fade-out");

        choicesElement.innerHTML = "";

        typeWriter(scene.text, textElement, 20, () => {
            showChoices(scene.choices);
        });

    }, 200);
}

// ===== OPCIONES =====
function showChoices(choices) {
    choicesElement.innerHTML = "";

    choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.textContent = choice.text;

        button.style.opacity = "0";
        button.style.transform = "translateY(10px)";
        button.style.transition = "0.4s";

        button.addEventListener("click", () => {
            showScene(choice.next);
        });

        choicesElement.appendChild(button);

        setTimeout(() => {
            button.style.opacity = "1";
            button.style.transform = "translateY(0)";
        }, index * 150);
    });
}

// ===== CLICK EFFECT =====
document.addEventListener("click", () => {
    if (isTyping) {
        skipTyping = true;
    }
});

// ===== INICIO =====
showScene(currentScene);