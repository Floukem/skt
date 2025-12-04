/* ============================================================
   FUNÇÕES DE SUPORTE
   ============================================================ */

// Função segura para selecionar elementos (evita erros se não existirem)
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);


/* ============================================================
   MENU MOBILE / HAMBURGER
   ============================================================ */
const hamburger = $("#hamburger");
const navLinks = $("#navLinks");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });
}


/* ============================================================
   DROPDOWN (DESKTOP + MOBILE)
   ============================================================ */
const dropdownButtons = $$(".dropdown-btn");

if (dropdownButtons.length > 0) {
    dropdownButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();

            const dropdown = btn.closest(".dropdown");
            if (!dropdown) return;

            // Fecha outros dropdowns
            $$(".dropdown.open").forEach((d) => {
                if (d !== dropdown) d.classList.remove("open");
            });

            dropdown.classList.toggle("open");
        });
    });

    // Fechar dropdown ao clicar fora
    document.addEventListener("click", () => {
        $$(".dropdown.open").forEach((d) => d.classList.remove("open"));
    });
}


/* ============================================================
   CARROSSEL
   ============================================================ */
const slides = $$(".slide");
const indicatorsContainer = $("#indicators");
const nextBtn = $("#nextSlide");
const prevBtn = $("#prevSlide");

let currentIndex = 0;

if (slides.length > 0 && indicatorsContainer) {

    // Criar indicadores dinamicamente
    slides.forEach((_, index) => {
        const dot = document.createElement("div");
        dot.className = "dot" + (index === 0 ? " active" : "");
        dot.addEventListener("click", () => goToSlide(index));
        indicatorsContainer.appendChild(dot);
    });

    const dots = $$(".dot");

    function updateCarousel() {
        slides.forEach((s) => s.classList.remove("active"));
        dots.forEach((d) => d.classList.remove("active"));

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    function goToSlide(i) {
        currentIndex = i;
        updateCarousel();
    }

    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (prevBtn) prevBtn.addEventListener("click", prevSlide);

    // Auto-slide seguro
    setInterval(() => {
        if (document.hasFocus()) nextSlide();
    }, 6000);
}


/* ============================================================
   BOTÃO SkAI
   ============================================================ */
const skaiButtons = $$(".skai");

if (skaiButtons.length > 0) {
    skaiButtons.forEach((btn) => {
        const img = btn.querySelector("img");
        if (!img) return;

        img.style.width = "70px";
        img.style.height = "auto";
        img.style.transition = "0.5s";

        const defaultSrc = "img/identidades_visuais/skai/SkAI - Extended.png";
        const hoverSrc   = "img/identidades_visuais/skai/SkAI - Extended2.png";

        btn.addEventListener("mouseenter", () => (img.src = hoverSrc));
        btn.addEventListener("mouseleave", () => (img.src = defaultSrc));
    });
}


/* ============================================================
   ACCORDION
   ============================================================ */
const accordions = $$(".accordion");

if (accordions.length > 0) {
    accordions.forEach((accordion) => {
        accordion.addEventListener("click", () => {
            const body = accordion.querySelector(".accordion-body");
            if (body) body.classList.toggle("active");
        });
    });
}
