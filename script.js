document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // Shared pointer state (fixes ReferenceError in spiderweb canvas)
    let mouseX = -9999;
    let mouseY = -9999;
    let hasMovedMouse = false;

    // === BACKGROUND VISUAL ELEMENTS ===

    function createBlockchainNodes() {
        const container = document.body;
        const fragment = document.createDocumentFragment();
        const count = window.innerWidth < 768 ? 6 : 12;
        for (let i = 0; i < count; i++) {
            const node = document.createElement("div");
            node.className = "blockchain-node";
            node.style.left = Math.random() * 100 + "%";
            node.style.top = Math.random() * 100 + "%";
            node.style.animationDelay = Math.random() * 6 + "s";
            node.style.animationDuration = 4 + Math.random() * 3 + "s";
            fragment.appendChild(node);
        }
        container.appendChild(fragment);
    }

    function createFloatingSymbols() {
        const symbols = ["◆", "⬡", "◇"];
        const container = document.body;
        const fragment = document.createDocumentFragment();
        const count = window.innerWidth < 768 ? 4 : 8;
        for (let i = 0; i < count; i++) {
            const symbol = document.createElement("div");
            symbol.className = "floating-symbol";
            symbol.setAttribute("aria-hidden", "true");
            symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            symbol.style.left = Math.random() * 100 + "%";
            symbol.style.top = Math.random() * 100 + "%";
            symbol.style.animationDelay = Math.random() * 8 + "s";
            symbol.style.color = Math.random() > 0.5 ? "#627eea" : "#00f5ff";
            fragment.appendChild(symbol);
        }
        container.appendChild(fragment);
    }

    function createHexagonGrid() {
        const grid = document.getElementById("hexagon-grid");
        if (!grid) return;
        grid.innerHTML = "";
        const hexSize = window.innerWidth < 768 ? 140 : 110;
        const fragment = document.createDocumentFragment();
        for (let x = 0; x < window.innerWidth; x += hexSize) {
            for (let y = 0; y < window.innerHeight; y += hexSize) {
                const hex = document.createElement("div");
                hex.className = "hexagon";
                hex.style.width = hexSize + "px";
                hex.style.height = hexSize + "px";
                hex.style.left = x + "px";
                hex.style.top = y + "px";
                hex.style.animationDelay = Math.random() * 4 + "s";
                fragment.appendChild(hex);
            }
        }
        grid.appendChild(fragment);
    }

    function createParticles() {
        const container = document.body;
        setInterval(() => {
            if (document.hidden) return;
            if (Math.random() > 0.7) {
                const particle = document.createElement("div");
                particle.className = "particle";
                particle.style.left = Math.random() * window.innerWidth + "px";
                particle.style.bottom = "-10px";
                particle.style.setProperty("--tx", (Math.random() - 0.5) * 200 + "px");
                particle.style.animationDuration = 5 + Math.random() * 5 + "s";
                container.appendChild(particle);
                setTimeout(() => particle.remove(), 10000);
            }
        }, 350);
    }

    function createConnectingLines() {
        const svg = document.getElementById("bg-tech-svg");
        if (!svg) return;
        setInterval(() => {
            if (document.hidden) return;
            if (Math.random() > 0.8) {
                const x1 = Math.random() * window.innerWidth;
                const y1 = Math.random() * window.innerHeight;
                const x2 = x1 + (Math.random() - 0.5) * 300;
                const y2 = y1 + (Math.random() - 0.5) * 300;

                const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                line.setAttribute("x1", x1);
                line.setAttribute("y1", y1);
                line.setAttribute("x2", x2);
                line.setAttribute("y2", y2);
                line.setAttribute("class", "tech-line");
                svg.appendChild(line);
                setTimeout(() => line.remove(), 4000);
            }
        }, 450);
    }

    if (!prefersReducedMotion) {
        createBlockchainNodes();
        createFloatingSymbols();
        createHexagonGrid();
        createParticles();
        createConnectingLines();

        let hexResizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(hexResizeTimer);
            hexResizeTimer = setTimeout(createHexagonGrid, 250);
        });
    }

    // === RESUME DOWNLOAD MODAL (Accessible) ===

    const resumeModal = document.getElementById("resume-modal");
    const resumeConfirmBtn = document.getElementById("resume-confirm-btn");
    const resumeCancelBtn = document.getElementById("resume-cancel-btn");
    const resumeDownloadBtn = document.getElementById("resume-download-btn");
    const resumeMessageEl = document.getElementById("resume-message");
    const funnyMessages = [
        "> Initializing resume download sequence...<br>> Are you SURE you want to see how awesome I am?<br>> This might change your hiring decisions!",
        "> WARNING: Resume contains concentrated engineering energy!<br>> Side effects may include: Instant Interview Invites<br>> Proceed at your own risk!",
        "> ALERT: You are about to download excellence!<br>> Calibrating backend-systems metrics...<br>> Ready for review!",
        "> Resume.pdf is loading...<br>> Checking open-source telemetry...<br>> Buckle up!"
    ];

    let lastFocusedEl = null;

    function openResumeModal() {
        if (!resumeModal) return;
        lastFocusedEl = document.activeElement;
        resumeModal.classList.add("active");
        resumeModal.setAttribute("aria-hidden", "false");
        if (resumeMessageEl) {
            resumeMessageEl.innerHTML = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        }
        if (resumeConfirmBtn) resumeConfirmBtn.focus();
    }

    function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.remove("active");
        resumeModal.setAttribute("aria-hidden", "true");
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    function downloadResume() {
        closeResumeModal();
        const link = document.createElement("a");
        link.href = "resume.pdf";
        link.download = "Apurve_Karanwal_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    if (resumeDownloadBtn && resumeModal) {
        resumeDownloadBtn.addEventListener("click", (e) => {
            e.preventDefault();
            openResumeModal();
        });
    }
    if (resumeConfirmBtn) resumeConfirmBtn.addEventListener("click", downloadResume);
    if (resumeCancelBtn) resumeCancelBtn.addEventListener("click", closeResumeModal);
    if (resumeModal) {
        resumeModal.addEventListener("click", (e) => {
            if (e.target === resumeModal) closeResumeModal();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && resumeModal.classList.contains("active")) {
                closeResumeModal();
            }
        });
    }

    // === HERO TYPEWRITER ===

    const textToType =
        "> [STATUS: ONLINE] Backend & DevOps-Focused Engineer. Building reliable APIs, job systems, and production-minded software.";
    const typeWriterElement = document.getElementById("hero-typewriter");
    let typewriterStarted = false;

    function startTypewriter() {
        if (!typeWriterElement || typewriterStarted) return;
        typewriterStarted = true;
        if (prefersReducedMotion) {
            typeWriterElement.textContent = textToType;
            return;
        }
        typeWriterElement.textContent = "";
        let i = 0;
        function typeNext() {
            if (i < textToType.length) {
                typeWriterElement.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeNext, 28);
            }
        }
        typeNext();
    }

    // === PRELOADER (Guarded for pages without preloader, e.g., contributions.html) ===

    const preloader = document.getElementById("preloader");
    const progressBar = document.getElementById("progress-bar");
    const loaderText = document.getElementById("loader-text");
    const loaderSubtext = document.getElementById("loader-subtext");

    function dismissPreloader() {
        if (preloader && !preloader.classList.contains("fade-out")) {
            preloader.classList.add("fade-out");
            preloader.setAttribute("aria-hidden", "true");
        }
        document.body.style.overflow = "";
        startTypewriter();
    }

    if (preloader && progressBar && loaderText && loaderSubtext) {
        if (prefersReducedMotion) {
            dismissPreloader();
        } else {
            let width = 0;
            const interval = setInterval(() => {
                width += Math.floor(Math.random() * 8) + 5;

                if (width > 30 && width < 55) {
                    loaderSubtext.innerText = "> LOADING_ASSETS...";
                } else if (width >= 55 && width < 85) {
                    loaderSubtext.innerText = "> ESTABLISHING_LINK...";
                } else if (width >= 85) {
                    loaderSubtext.innerText = "> DECODING_DATA...";
                }

                if (width >= 100) {
                    width = 100;
                    clearInterval(interval);
                    loaderText.innerText = "ACCESS GRANTED";
                    loaderSubtext.innerText = "> WELCOME_USER";
                    progressBar.style.backgroundColor = "var(--color-accent-secondary)";
                    setTimeout(dismissPreloader, 350);
                }
                progressBar.style.width = width + "%";
            }, 25);

            // Safety fallback so preloader can never trap users
            setTimeout(() => {
                clearInterval(interval);
                dismissPreloader();
            }, 1800);
        }
    } else {
        document.body.style.overflow = "";
        startTypewriter();
    }

    // === LIVE SYSTEM STATUS CLOCK (Explicit IST / Asia/Kolkata) ===

    const timeElement = document.getElementById("live-time");
    const dateElement = document.getElementById("live-date");
    const uptimeElement = document.getElementById("session-uptime");
    const sessionStartMs = Date.now();

    function formatElapsed(ms) {
        const totalSec = Math.floor(ms / 1000);
        const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
        const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
        const secs = String(totalSec % 60).padStart(2, "0");
        return `${hrs}:${mins}:${secs}`;
    }

    function updateClock() {
        const now = new Date();
        if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
                hour12: false,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
        }
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
                year: "numeric",
                month: "short",
                day: "2-digit"
            });
        }
        if (uptimeElement) {
            uptimeElement.textContent = formatElapsed(Date.now() - sessionStartMs);
        }
    }

    if (timeElement || dateElement || uptimeElement) {
        updateClock();
        setInterval(updateClock, 1000);
    }

    // === SCROLL REVEAL ===

    const animatedSections = document.querySelectorAll(".animated-section");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("fade-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        animatedSections.forEach((section) => observer.observe(section));
    } else {
        animatedSections.forEach((section) => section.classList.add("fade-in"));
    }

    // === CUSTOM CURSOR & SHARED POINTER TRACKING ===

    const customCursor = document.getElementById("custom-cursor");
    const cursorTrail = document.getElementById("cursor-trail");
    const skull = document.getElementById("cyber-skull");
    let skullRafPending = false;

    function updateSkullTransform() {
        skullRafPending = false;
        if (!skull || !hasMovedMouse) return;
        const x = (mouseX / window.innerWidth - 0.5) * 2;
        const y = (mouseY / window.innerHeight - 0.5) * 2;
        skull.style.transform = `rotateX(${-y * 25}deg) rotateY(${x * 25}deg)`;
    }

    if (isFinePointer && !prefersReducedMotion) {
        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            hasMovedMouse = true;

            if (customCursor) {
                customCursor.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
            }
            if (skull && !skullRafPending) {
                skullRafPending = true;
                requestAnimationFrame(updateSkullTransform);
            }
        }, { passive: true });

        if (customCursor && cursorTrail) {
            let trailX = window.innerWidth / 2;
            let trailY = window.innerHeight / 2;

            function updateCursorTrail() {
                if (hasMovedMouse) {
                    trailX += (mouseX - trailX) * 0.45;
                    trailY += (mouseY - trailY) * 0.45;
                    cursorTrail.style.transform = `translate3d(${trailX - 16}px, ${trailY - 16}px, 0)`;
                }
                requestAnimationFrame(updateCursorTrail);
            }
            requestAnimationFrame(updateCursorTrail);

            document.body.addEventListener("mouseover", (e) => {
                if (e.target.closest("a, button, input, textarea, select, .project-card, .pixel-btn-3d, .pixel-block-3d")) {
                    document.body.classList.add("cursor-hover");
                }
            }, { passive: true });

            document.body.addEventListener("mouseout", (e) => {
                if (e.target.closest("a, button, input, textarea, select, .project-card, .pixel-btn-3d, .pixel-block-3d")) {
                    document.body.classList.remove("cursor-hover");
                }
            }, { passive: true });
        }
    }

    // === SPIDERWEB CANVAS ===

    const swCanvas = document.getElementById("spiderweb-canvas");
    if (swCanvas && !prefersReducedMotion) {
        const sctx = swCanvas.getContext("2d");
        const isMobile = window.innerWidth < 768;
        const numParticles = isMobile ? 18 : 50;
        const connectionDistance = isMobile ? 85 : 120;
        const mouseConnectionDistance = isMobile ? 0 : 180;
        let rafId = null;

        function resizeSw() {
            swCanvas.width = window.innerWidth;
            swCanvas.height = window.innerHeight;
        }
        window.addEventListener("resize", resizeSw);
        resizeSw();

        class Particle {
            constructor() {
                this.x = Math.random() * swCanvas.width;
                this.y = Math.random() * swCanvas.height;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > swCanvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > swCanvas.height) this.vy *= -1;
            }
            draw() {
                sctx.beginPath();
                sctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
                sctx.fillStyle = "rgba(0, 245, 255, 0.5)";
                sctx.fill();
            }
        }

        const particles = Array.from({ length: numParticles }, () => new Particle());

        function drawSpiderweb() {
            if (document.hidden) {
                rafId = null;
                return;
            }
            sctx.clearRect(0, 0, swCanvas.width, swCanvas.height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                if (hasMovedMouse && mouseConnectionDistance > 0) {
                    const dxm = mouseX - particles[i].x;
                    const dym = mouseY - particles[i].y;
                    const distm = Math.sqrt(dxm * dxm + dym * dym);
                    if (distm < mouseConnectionDistance) {
                        sctx.beginPath();
                        sctx.moveTo(particles[i].x, particles[i].y);
                        sctx.lineTo(mouseX, mouseY);
                        sctx.strokeStyle = `rgba(252, 211, 77, ${1 - distm / mouseConnectionDistance})`;
                        sctx.lineWidth = 1.5;
                        sctx.stroke();
                    }
                }

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < connectionDistance) {
                        sctx.beginPath();
                        sctx.moveTo(particles[i].x, particles[i].y);
                        sctx.lineTo(particles[j].x, particles[j].y);
                        sctx.strokeStyle = `rgba(0, 245, 255, ${0.4 * (1 - dist / connectionDistance)})`;
                        sctx.lineWidth = 0.5;
                        sctx.stroke();
                    }
                }
            }
            rafId = requestAnimationFrame(drawSpiderweb);
        }

        drawSpiderweb();
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && rafId === null) {
                drawSpiderweb();
            }
        });
    }

    // === COPY PAGE LINK (contributions.html) ===

    const copyBtn = document.getElementById("copy-page-link-btn");
    const copyText = document.getElementById("copy-link-text");
    if (copyBtn && copyText) {
        const defaultLabel = copyText.textContent.trim();
        const defaultBg = copyBtn.style.backgroundColor || "#047857";
        const defaultColor = copyBtn.style.color || "#ffffff";

        function showCopyFeedback(label, bg, color) {
            copyText.textContent = label;
            copyBtn.style.backgroundColor = bg;
            copyBtn.style.color = color;
            setTimeout(() => {
                copyText.textContent = defaultLabel;
                copyBtn.style.backgroundColor = defaultBg;
                copyBtn.style.color = defaultColor;
            }, 2200);
        }

        function fallbackCopy(text) {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            return ok;
        }

        copyBtn.addEventListener("click", () => {
            const targetUrl = window.location.href.split("#")[0];
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(targetUrl)
                    .then(() => showCopyFeedback("Copied!", "var(--color-accent-secondary)", "var(--color-text-dark)"))
                    .catch(() => {
                        const ok = fallbackCopy(targetUrl);
                        showCopyFeedback(ok ? "Copied!" : "Copy Failed", ok ? "var(--color-accent-secondary)" : "#b91c1c", ok ? "var(--color-text-dark)" : "#ffffff");
                    });
            } else {
                const ok = fallbackCopy(targetUrl);
                showCopyFeedback(ok ? "Copied!" : "Copy Failed", ok ? "var(--color-accent-secondary)" : "#b91c1c", ok ? "var(--color-text-dark)" : "#ffffff");
            }
        });
    }

    // === CONTRIBUTIONS FILTER BAR (contributions.html) ===

    const filterBtns = document.querySelectorAll("[data-pr-filter]");
    const prSections = document.querySelectorAll("section[data-pr-category]");
    const prCountEl = document.getElementById("pr-visible-count");

    if (filterBtns.length && prSections.length) {
        const totalPrs = document.querySelectorAll("section[data-pr-category] .pr-card").length;
        if (prCountEl) prCountEl.textContent = `Showing ${totalPrs} of ${totalPrs} merged PRs`;

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const filter = btn.getAttribute("data-pr-filter");
                let visibleCount = 0;

                filterBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-pressed", String(active));
                });

                prSections.forEach((section) => {
                    const category = section.getAttribute("data-pr-category");
                    const show = filter === "all" || category === filter;
                    section.style.display = show ? "" : "none";
                    if (show) {
                        visibleCount += section.querySelectorAll(".pr-card").length;
                    }
                });

                if (prCountEl) {
                    prCountEl.textContent = `Showing ${visibleCount} of ${totalPrs} merged PRs`;
                }
            });
        });
    }
});
