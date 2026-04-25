// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
    App.init();
});

const App = {

    init() {
        this.smoothScroll();
        this.typewriterInit();
        this.initObserver();
        this.firstVisit();
        this.dynamicMessage();
    },

    // ===== SCROLL SUAVE =====
    smoothScroll() {
        document.querySelectorAll("nav a, footer a, .cta").forEach(link => {
            link.addEventListener("click", e => {
                const targetId = link.getAttribute("href");

                if (targetId.startsWith("#")) {
                    e.preventDefault();
                    const target = document.querySelector(targetId);

                    if (target) {
                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }
                }
            });
        });
    },

    // ===== TYPEWRITER MEJORADO =====
    typewriterInit() {
    const el = document.querySelector(".quote");
    if (!el) return;

    const phrases = [
        "No elegir también es una elección… y siempre te lleva a algún lugar.",
        "Si no decides hacia dónde ir… algo más decidirá por ti.",
        "El tiempo pasa… incluso cuando tú no te mueves.",
        "A veces no hacer nada se siente seguro… hasta que pasa demasiado tiempo.",
        "Puedes hacer algo bien todos los días… y aun así no saber por qué lo haces.",
        "La rutina es cómoda… hasta que te das cuenta de que no te lleva a ningún lugar nuevo.",
        "Avanzar no siempre significa acercarte a donde quieres estar.",
        "Estás aprendiendo… pero no siempre lo que necesitas.",
        "A veces basta con intentar algo diferente… aunque no sepas qué pasará.",
        "No necesitas tener todo claro… solo empezar a moverte."

    ];

    // Evitar repetir la última frase
    let lastIndex = localStorage.getItem("lastPhraseIndex");
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * phrases.length);
    } while (randomIndex == lastIndex && phrases.length > 1);

    localStorage.setItem("lastPhraseIndex", randomIndex);

    const text = phrases[randomIndex];
    el.textContent = "";

    let i = 0;

    const type = () => {
        if (i < text.length) {
            el.textContent += text[i];
            i++;
            requestAnimationFrame(type);
        }
    };

    type();
},

    // ===== FADE-IN CON OBSERVER =====
    initObserver() {
        const elements = document.querySelectorAll("section, .post");

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        }, {
            threshold: 0.1
        });

        elements.forEach(el => {
            el.classList.add("hidden");
            observer.observe(el);
        });
    },

    // ===== PRIMERA VISITA =====
    firstVisit() {
        const visited = localStorage.getItem("visited");

        if (!visited) {
            setTimeout(() => {
                alert("Bienvenido a Looking for the Right Direction");
            }, 500);

            localStorage.setItem("visited", "true");
        }
    },

    // ===== MENSAJE DINÁMICO =====
    dynamicMessage() {
        const inicio = document.querySelector("#inicio");
        if (!inicio) return;

        const messages = [
            "Tal vez hoy encuentres algo...",
            "O tal vez solo te encuentres a ti.",
            "No todas las respuestas llegan rápido."
        ];

        const random = messages[Math.floor(Math.random() * messages.length)];

        const p = document.createElement("p");
        p.textContent = random;
        p.style.opacity = "0";
        p.style.transition = "1s";

        inicio.appendChild(p);

        setTimeout(() => {
            p.style.opacity = "1";
        }, 600);
    }

};