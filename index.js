
        const menuBtn = document.getElementById("menu-btn");
        const closeBtn = document.getElementById("close-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const overlay = document.getElementById("overlay");

        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("scale-0");
            overlay.classList.remove("hidden");
        });

        function closeMenu() {
            mobileMenu.classList.add("scale-0");
            overlay.classList.add("hidden");
        }

        closeBtn.addEventListener("click", closeMenu);
        overlay.addEventListener("click", closeMenu);


        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                closeMenu();
            }
        });
    