
document.addEventListener("DOMContentLoaded", () => {

    // ACTUALIZAR AÑO DEL FOOTER

    const footerText = document.querySelector(".footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} CASA BRAVA. DEMOSTRACIÓN KYRO DIGITAL STUDIO.`;
    }


    // MENÚ MÓVIL

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        function cerrarMenu() {
            menuToggle.classList.remove("active");
            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        }

        menuToggle.addEventListener("click", () => {

            const menuAbierto =
                menuToggle.classList.toggle("active");

            mainNav.classList.toggle("open", menuAbierto);

            menuToggle.setAttribute(
                "aria-expanded",
                String(menuAbierto)
            );

            menuToggle.setAttribute(
                "aria-label",
                menuAbierto ? "Cerrar menú" : "Abrir menú"
            );

        });

        // Cerrar al seleccionar una sección

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", cerrarMenu);

        });

        // Cerrar al pulsar fuera del menú

        document.addEventListener("click", (event) => {

            const clicDentroDelMenu =
                mainNav.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clicDentroDelMenu) {
                cerrarMenu();
            }

        });

        // Cerrar con la tecla ESC

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                cerrarMenu();
                menuToggle.focus();
            }

        });

        // Cerrar si se cambia a pantalla grande

        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {
                cerrarMenu();
            }

        });

    }


    // EFECTO DE APARICIÓN DE SECCIONES

    const sections = document.querySelectorAll(
        ".about, .menu, .gallery, .contact"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(section => {

        section.classList.add("reveal");
        observer.observe(section);

    });


    // EFECTO DE LA BARRA DE NAVEGACIÓN

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        });

    }

});
