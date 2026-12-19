// ==========================================
// MATHBUDDY - NOTES UNLOCK SYSTEM
// ==========================================

(function () {

    const MONEY_KEY = "MATH_READ_MONEY_NOTES";
    const FRACTION_KEY = "MATH_READ_FRACTION_NOTES";

    const page = location.pathname.split("/").pop().toLowerCase();

    // ==========================================
    // 1. CHECK NOTES PROGRESS
    // ==========================================

    function hasMoneyNotes() {
        return localStorage.getItem(MONEY_KEY) === "true";
    }

    function hasFractionNotes() {
        return localStorage.getItem(FRACTION_KEY) === "true";
    }

    function isEnglish() {
        return (
            localStorage.getItem("app_lang") ||
            localStorage.getItem("mathbuddy_lang")
        ) === "en";
    }

    // ==========================================
    // 2. RECORD OPENED NOTES
    // ==========================================

    if (page === "nota-wang.html") {

        localStorage.setItem(MONEY_KEY, "true");

        localStorage.setItem("MATH_READ_NOTES", "true");

    }

    if (page === "nota-pecahan.html") {

        localStorage.setItem(FRACTION_KEY, "true");

        localStorage.setItem("MATH_READ_NOTES", "true");

    }

    // ==========================================
    // 3. IDENTIFY GAME TOPIC
    // ==========================================

    function topicFor(url) {

        if (url.origin !== location.origin) return null;

        const file = url.pathname.split("/").pop().toLowerCase();

        if (file === "wang.html") return "money";

        if (file === "pecahan.html") return "fraction";

        if (file === "kayak.html") return "kayak";

        if (file === "peta.html") {

            if (!url.searchParams.has("topic")) {
                return "explore";
            }

            return url.searchParams.get("topic") === "fraction"
                ? "fraction"
                : "money";
        }

        return null;
    }

    // ==========================================
    // 4. GAME UNLOCK CONDITIONS
    // ==========================================

    function isUnlocked(topic) {

        // Money game requires Money Notes
        if (topic === "money") {
            return hasMoneyNotes();
        }

        // Fraction game requires Fraction Notes
        if (topic === "fraction") {
            return hasFractionNotes();
        }

        // Kayak requires both notes
        if (topic === "kayak") {
            return hasMoneyNotes() && hasFractionNotes();
        }

        // Explore Quest requires at least one note
        if (topic === "explore") {
            return hasMoneyNotes() || hasFractionNotes();
        }

        return true;
    }

    // ==========================================
    // 5. LOCKED GAME MESSAGE
    // ==========================================

    function openNotes(topic, replace = false) {

        const messages = {

            money: [
                "Buka Nota Wang dahulu untuk membuka permainan ini.",
                "Open the Money Notes first to unlock this game."
            ],

            fraction: [
                "Buka Nota Pecahan dahulu untuk membuka permainan ini.",
                "Open the Fraction Notes first to unlock this game."
            ],

            kayak: [
                "Buka kedua-dua Nota Wang dan Nota Pecahan untuk membuka Lumba Kayak.",
                "Open both Money and Fraction Notes to unlock Kayak Race."
            ],

            explore: [
                "Buka salah satu nota pembelajaran dahulu.",
                "Open a learning note first."
            ]

        };

        alert(messages[topic][isEnglish() ? 1 : 0]);

        if (replace) {
            window.location.replace("nota.html");
        } else {
            window.location.assign("nota.html");
        }
    }

    // ==========================================
    // 6. PREVENT DIRECT GAME ACCESS
    // ==========================================

    function guardPage() {

        const topic = topicFor(new URL(location.href));

        if (!isUnlocked(topic)) {

            openNotes(topic, true);

            return false;
        }

        // If only Fraction Notes have been opened,
        // redirect Explore Quest to Fraction Map.

        if (
            topic === "explore" &&
            !hasMoneyNotes() &&
            hasFractionNotes()
        ) {

            location.replace("peta.html?topic=fraction");

            return false;
        }

        return true;
    }

    if (!guardPage()) return;

    // ==========================================
    // 7. DISPLAY LOCKED GAME CARDS
    // ==========================================

    function renderLocks() {

        document.querySelectorAll(
            "a.elevated-card[href]"
        ).forEach(card => {

            const topic = topicFor(
                new URL(card.href, location.href)
            );

            if (!topic) return;

            const locked = !isUnlocked(topic);

            card.classList.toggle(
                "mb-game-locked",
                locked
            );

            let badge = card.querySelector(".mb-lock-badge");

            if (locked && !badge) {

                badge = document.createElement("span");

                badge.className = "mb-lock-badge";

                badge.dataset.ms = "🔒 Terkunci";

                badge.dataset.en = "🔒 Locked";

                badge.textContent = isEnglish()
                    ? badge.dataset.en
                    : badge.dataset.ms;

                card.appendChild(badge);

            } else if (!locked && badge) {

                badge.remove();

            }

        });

    }

    // ==========================================
    // 8. LOCKED GAME STYLING
    // ==========================================

    function init() {

        const style = document.createElement("style");

        style.textContent = `

            .mb-game-locked {
                position: relative;
                opacity: 0.58;
                cursor: not-allowed;
            }

            .mb-lock-badge {
                position: absolute;
                z-index: 10;
                top: 12px;
                right: 12px;
                padding: 6px 10px;
                border-radius: 10px;
                background: #1e293b;
                color: #ffffff;
                font-size: 12px;
                font-weight: 800;
            }

        `;

        document.head.appendChild(style);

        renderLocks();
    }

    // ==========================================
    // 9. HANDLE GAME CLICKS
    // ==========================================

    document.addEventListener("click", function (event) {

        const link = event.target.closest?.("a[href]");

        if (!link) return;

        const topic = topicFor(
            new URL(link.href, location.href)
        );

        if (!topic || isUnlocked(topic)) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        openNotes(topic);

    }, true);

    // ==========================================
    // 10. INITIALIZE SYSTEM
    // ==========================================

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", init);

    } else {

        init();

    }

    // Update lock status when returning to Main Hub

    window.addEventListener("pageshow", function () {

        if (guardPage()) renderLocks();

    });

    // Update lock status when storage changes

    window.addEventListener("storage", function (event) {

        if (
            event.key === MONEY_KEY ||
            event.key === FRACTION_KEY ||
            event.key === null
        ) {

            if (guardPage()) renderLocks();

        }

    });

})();