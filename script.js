 /* ==========================================
   LIMITLEZZ NETWORK
   GLOBAL JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeCopyIP();
    initializeCounters();
    initializeRevealAnimations();
    initializeGalleryFilter();

});

/* ==========================================
   COPY SERVER IP
========================================== */

function initializeCopyIP() {

    const copyBtn = document.getElementById("copyIP");

    if (!copyBtn) return;

    copyBtn.addEventListener("click", () => {

        const serverIP = "play.limitlezznetwork.qzz.io";

        navigator.clipboard.writeText(serverIP);

        copyBtn.innerHTML =
            '<i class="bi bi-check-circle-fill"></i> Copied';

        setTimeout(() => {

            copyBtn.innerHTML =
                '<i class="bi bi-copy"></i> Copy IP';

        }, 2500);

    });

}

/* ==========================================
   ANIMATED COUNTERS
========================================== */

function initializeCounters() {

    const counters =
        document.querySelectorAll(".counter");

    if (!counters.length) return;

    counters.forEach(counter => {

        const target =
            parseInt(counter.dataset.target);

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            if (count < target) {

                count += speed;

                counter.innerText =
                    Math.floor(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

}

/* ==========================================
   SCROLL REVEAL
========================================== */

function initializeRevealAnimations() {

    const elements =
        document.querySelectorAll(
            ".card, section h2, section h1"
        );

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-element"
                    );

                }

            });

        }, {
            threshold: 0.15
        });

    elements.forEach(element => {

        element.classList.add(
            "hidden-element"
        );

        observer.observe(element);

    });

}

/* ==========================================
   GALLERY FILTER
========================================== */

function initializeGalleryFilter() {

    const buttons =
        document.querySelectorAll(".filter-btn");

    const items =
        document.querySelectorAll(".gallery-item");

    if (!buttons.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const filter =
                button.dataset.filter;

            items.forEach(item => {

                if (
                    filter === "all" ||
                    item.classList.contains(filter)
                ) {

                    item.style.display =
                        "block";

                } else {

                    item.style.display =
                        "none";

                }

            });

        });

    });

}

/* ==========================================
   HEADER SHADOW ON SCROLL
========================================== */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.35)";

    } else {

        navbar.style.boxShadow = "none";

    }

});

/* ==========================================
   CURRENT YEAR
========================================== */

const yearElements =
    document.querySelectorAll(".current-year");

yearElements.forEach(element => {

    element.textContent =
        new Date().getFullYear();

});