
/* ==========================================
   SUVAI ILLAM - HEADER JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       ELEMENT SELECTORS
    ====================================== */

    const html = document.documentElement;

    const menuToggle = document.getElementById("siMenuToggle");
    const headerContent = document.getElementById("siHeaderContent");
    const header = document.querySelector(".si-header");

    const themeToggle = document.querySelector(
    "#siThemeToggle, #siDarkToggle"
);
    const rtlToggle = document.getElementById("siRtlToggle");


    /* ======================================
       MOBILE MENU TOGGLE
    ====================================== */

    if (menuToggle && headerContent) {

        menuToggle.addEventListener("click", function () {

            const isOpen = headerContent.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close Menu" : "Open Menu"
            );

            document.body.classList.toggle("si-menu-open", isOpen);

        });

    }


    /* ======================================
       DROPDOWN FUNCTIONALITY
    ====================================== */

    const dropdownItems = document.querySelectorAll(
        ".si-has-dropdown"
    );

    dropdownItems.forEach(function (item) {

        const dropdownButton = item.querySelector(
            ".si-dropdown-toggle"
        );

        if (!dropdownButton) return;

        dropdownButton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const isOpen = item.classList.contains("si-dropdown-open");

            // Close other dropdowns
            dropdownItems.forEach(function (otherItem) {

                otherItem.classList.remove("si-dropdown-open");

                const otherButton = otherItem.querySelector(
                    ".si-dropdown-toggle"
                );

                if (otherButton) {
                    otherButton.setAttribute("aria-expanded", "false");
                }

            });

            // Toggle selected dropdown
            if (!isOpen) {

                item.classList.add("si-dropdown-open");

                dropdownButton.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* ======================================
       CLOSE MOBILE MENU FUNCTION
    ====================================== */

    function closeMobileMenu() {

        if (!menuToggle || !headerContent) return;

        headerContent.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open Menu");

        document.body.classList.remove("si-menu-open");

        dropdownItems.forEach(function (item) {

            item.classList.remove("si-dropdown-open");

            const button = item.querySelector(
                ".si-dropdown-toggle"
            );

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }

        });

    }


    /* ======================================
       CLOSE MENU AFTER NAVIGATION CLICK
    ====================================== */

    const navigationLinks = document.querySelectorAll(
        ".si-nav-link, .si-dropdown-menu a"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 1024) {
                closeMobileMenu();
            }

        });

    });


    /* ======================================
       CLOSE MENU ON OUTSIDE CLICK
    ====================================== */

    document.addEventListener("click", function (event) {

        if (
            header &&
            !header.contains(event.target) &&
            headerContent &&
            headerContent.classList.contains("active")
        ) {

            closeMobileMenu();

        }

    });


    /* ======================================
       ESCAPE KEY
    ====================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMobileMenu();

            dropdownItems.forEach(function (item) {

                item.classList.remove("si-dropdown-open");

            });

        }

    });


    /* ======================================
       RESPONSIVE MENU RESET
    ====================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {

            closeMobileMenu();

        }

    });


    /* ======================================
       DARK MODE FUNCTIONALITY
       CLASS: dark-mode
       STORAGE: prepvera-theme
    ====================================== */

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        const isDark = html.classList.contains("dark-mode");

        icon.classList.toggle("fa-moon", !isDark);

        icon.classList.toggle("fa-sun", isDark);

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to Light Mode" : "Switch to Dark Mode"
        );

        themeToggle.setAttribute(
            "title",
            isDark ? "Light Mode" : "Dark Mode"
        );

    }


    // Load saved theme

    const savedTheme = localStorage.getItem("prepvera-theme");

    if (savedTheme === "dark") {

        html.classList.add("dark-mode");

    } else if (savedTheme === "light") {

        html.classList.remove("dark-mode");

    }

    updateThemeIcon();


    // Toggle theme

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            html.classList.toggle("dark-mode");

            const isDark = html.classList.contains("dark-mode");

            localStorage.setItem(
                "prepvera-theme",
                isDark ? "dark" : "light"
            );

            updateThemeIcon();

        });

    }


    /* ======================================
       RTL FUNCTIONALITY
       ATTRIBUTE: dir="rtl"
       STORAGE: prepvera-direction
    ====================================== */

    function updateRtlIcon() {

        if (!rtlToggle) return;

        const isRTL = html.getAttribute("dir") === "rtl";

        rtlToggle.setAttribute(
            "aria-label",
            isRTL ? "Switch to LTR" : "Switch to RTL"
        );

        rtlToggle.setAttribute(
            "title",
            isRTL ? "Switch to LTR" : "Switch to RTL"
        );

    }


    // Load saved direction

    const savedDirection = localStorage.getItem(
        "prepvera-direction"
    );

    if (savedDirection === "rtl") {

        html.setAttribute("dir", "rtl");

    } else {

        html.setAttribute("dir", "ltr");

    }

    updateRtlIcon();


    // Toggle RTL

    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const isRTL = html.getAttribute("dir") === "rtl";

            const newDirection = isRTL ? "ltr" : "rtl";

            html.setAttribute("dir", newDirection);

            localStorage.setItem(
                "prepvera-direction",
                newDirection
            );

            updateRtlIcon();

        });

    }


    /* ======================================
       INITIALIZE HEADER
    ====================================== */

    closeMobileMenu();

});
















/* ==========================================
   SUVAI ILLAM - HERO SLIDER JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".si-hero-slider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".si-hero-slide");
    const dots = document.querySelectorAll(".si-hero-dot");

    const prevButton = document.querySelector(".si-hero-prev");
    const nextButton = document.querySelector(".si-hero-next");

    if (!slides.length) return;

    let currentSlide = 0;
    let autoSlideInterval;

    const slideDuration = 5000;
    const totalSlides = slides.length;


    // CHECK RTL DIRECTION
    function isRTL() {
        return document.documentElement.getAttribute("dir") === "rtl";
    }


    // SHOW SLIDE
    function showSlide(index) {

        currentSlide = (index + totalSlides) % totalSlides;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }


    // NEXT SLIDE
    function nextSlide() {

        if (isRTL()) {
            showSlide(currentSlide - 1);
        } else {
            showSlide(currentSlide + 1);
        }

    }


    // PREVIOUS SLIDE
    function prevSlide() {

        if (isRTL()) {
            showSlide(currentSlide + 1);
        } else {
            showSlide(currentSlide - 1);
        }

    }


    // STOP AUTO SLIDE
    function stopAutoSlide() {

        clearInterval(autoSlideInterval);

    }


    // START AUTO SLIDE
    function startAutoSlide() {

        stopAutoSlide();

        autoSlideInterval = setInterval(function () {

            nextSlide();

        }, slideDuration);

    }


    // NEXT BUTTON
    if (nextButton) {

        nextButton.addEventListener("click", function () {

            nextSlide();
            startAutoSlide();

        });

    }


    // PREVIOUS BUTTON
    if (prevButton) {

        prevButton.addEventListener("click", function () {

            prevSlide();
            startAutoSlide();

        });

    }


    // DOT NAVIGATION
    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);
            startAutoSlide();

        });

    });


    // PAUSE ON MOUSE HOVER
    slider.addEventListener("mouseenter", function () {

        stopAutoSlide();

    });


    // RESUME ON MOUSE LEAVE
    slider.addEventListener("mouseleave", function () {

        startAutoSlide();

    });


    // TOUCH SWIPE SUPPORT
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

        stopAutoSlide();

    }, { passive: true });


    slider.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const swipeDistance = touchEndX - touchStartX;

        if (Math.abs(swipeDistance) > 50) {

            if (swipeDistance < 0) {
                nextSlide();
            } else {
                prevSlide();
            }

        }

        startAutoSlide();

    }, { passive: true });


    // PAUSE WHEN TAB IS NOT VISIBLE
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }

    });


    // INITIALIZE
    showSlide(0);
    startAutoSlide();

});













/* ==========================================
   SUVAI ILLAM - LOGIN PAGE JAVASCRIPT
   Password Show / Hide
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       PASSWORD SHOW / HIDE
    ===================================== */

    const passwordButtons = document.querySelectorAll(
        "[data-password-toggle]"
    );

    passwordButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const inputId = button.getAttribute(
                "data-password-toggle"
            );

            const passwordInput = document.getElementById(inputId);
            const icon = button.querySelector("i");

            if (!passwordInput) return;

            const showPassword = passwordInput.type === "password";

            passwordInput.type = showPassword ? "text" : "password";

            if (icon) {
                icon.className = showPassword
                    ? "fa-regular fa-eye-slash"
                    : "fa-regular fa-eye";
            }

            button.setAttribute(
                "aria-label",
                showPassword ? "Hide password" : "Show password"
            );

        });

    });


    /* =====================================
       LOGIN FORM
    ===================================== */

    const loginForm = document.getElementById("siLoginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail");
            const password = document.getElementById("loginPassword");

            if (!email || !password) return;

            if (!email.value.trim() || !password.value.trim()) {
                return;
            }

            // Front-end demo only.
            // Connect backend authentication here.

            console.log("Login form submitted");

        });

    }

});

















/* ==========================================
   SUVAI ILLAM - REGISTER PAGE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("siRegisterForm");

    if (!registerForm) return;

    const nameInput = document.getElementById("registerName");
    const emailInput = document.getElementById("registerEmail");
    const phoneInput = document.getElementById("registerPhone");
    const passwordInput = document.getElementById("registerPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const termsCheckbox = document.getElementById("registerTerms");

    /* =====================================
       MESSAGE ELEMENT
    ===================================== */

    const message = document.createElement("div");

    message.className = "si-register-message";

    message.style.display = "none";

    registerForm.insertBefore(
        message,
        registerForm.querySelector(".si-register-submit")
    );


    function showMessage(text, type) {

        message.textContent = text;
        message.style.display = "block";

        message.style.padding = "11px 14px";
        message.style.marginTop = "5px";
        message.style.borderRadius = "8px";
        message.style.fontSize = "13px";
        message.style.fontWeight = "500";
        message.style.lineHeight = "1.5";

        if (type === "error") {

            message.style.background = "#FCE8E5";
            message.style.color = "#A12622";
            message.style.border = "1px solid #E8B4AE";

        } else {

            message.style.background = "#E5F3E8";
            message.style.color = "#246B37";
            message.style.border = "1px solid #B8DCC0";

        }

    }


    function hideMessage() {

        message.style.display = "none";

    }


    /* =====================================
       PASSWORD MATCH VALIDATION
    ===================================== */

    confirmPasswordInput.addEventListener("input", function () {

        hideMessage();

        confirmPasswordInput.setCustomValidity("");

        if (
            confirmPasswordInput.value &&
            passwordInput.value !== confirmPasswordInput.value
        ) {

            confirmPasswordInput.setCustomValidity(
                "Passwords do not match."
            );

        }

    });

    passwordInput.addEventListener("input", function () {

        hideMessage();

        confirmPasswordInput.setCustomValidity("");

        if (
            confirmPasswordInput.value &&
            passwordInput.value !== confirmPasswordInput.value
        ) {

            confirmPasswordInput.setCustomValidity(
                "Passwords do not match."
            );

        }

    });


    /* =====================================
       FORM SUBMISSION
    ===================================== */

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        hideMessage();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Check required fields
        if (!registerForm.checkValidity()) {

            registerForm.reportValidity();
            return;

        }

        // Check name
        if (!name) {

            showMessage("Please enter your full name.", "error");
            nameInput.focus();
            return;

        }

        // Check email
        if (!email) {

            showMessage("Please enter your email address.", "error");
            emailInput.focus();
            return;

        }

        // Check phone
        if (!phone) {

            showMessage("Please enter your phone number.", "error");
            phoneInput.focus();
            return;

        }

        // Check password match
        if (password !== confirmPassword) {

            showMessage(
                "Password and Confirm Password do not match.",
                "error"
            );

            confirmPasswordInput.focus();
            return;

        }

        // Check terms
        if (!termsCheckbox.checked) {

            showMessage(
                "Please accept the Terms & Conditions to continue.",
                "error"
            );

            termsCheckbox.focus();
            return;

        }

        // Frontend validation successful
        showMessage(
            "Your details have been validated successfully. Account creation requires backend integration.",
            "success"
        );

        console.log("Registration form validation successful.");

    });

});



/* =========================================
   BREAKFAST MENU CATEGORY FILTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".si-menu-filter");

    const menuCards = document.querySelectorAll(
        ".si-breakfast-menu-card"
    );

    if (!filterButtons.length || !menuCards.length) {
        return;
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = this.dataset.filter;

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Add active class to clicked button
            this.classList.add("active");

            // Filter menu cards
            menuCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });

        });

    });

});











/* =========================================
   COMPLETE LUNCH MENU - CATEGORY FILTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const lunchFilters = document.querySelectorAll(".si-lunch-filter");
    const lunchCards = document.querySelectorAll(".si-lunch-menu-card");

    if (!lunchFilters.length || !lunchCards.length) return;

    lunchFilters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            // Remove active class from all filters
            lunchFilters.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Add active class to clicked filter
            this.classList.add("active");

            const selectedCategory = this.dataset.filter;

            // Filter menu cards
            lunchCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });

        });

    });

});











/* ==========================================
   COMPLETE DINNER MENU FILTER
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const dinnerFilters = document.querySelectorAll(
        ".si-dinner-menu-filter"
    );

    const dinnerCards = document.querySelectorAll(
        ".si-complete-dinner-card"
    );

    if (!dinnerFilters.length || !dinnerCards.length) {
        return;
    }

    dinnerFilters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            const selectedCategory = this.dataset.filter;

            // Active filter button
            dinnerFilters.forEach(function (button) {
                button.classList.remove("active");
            });

            this.classList.add("active");

            // Filter dinner cards
            dinnerCards.forEach(function (card) {

                const categories = (
                    card.dataset.category || ""
                ).split(/\s+/);

                if (
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory)
                ) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }

            });

        });

    });

});










// SCROLL TO TOP
document.addEventListener("DOMContentLoaded", function () {

    const scrollTopBtn = document.getElementById("siScrollTop");

    if (!scrollTopBtn) return;

    // Show button after scrolling
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    // Scroll to top on click
    scrollTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});