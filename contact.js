document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // HAMBURGER MENU
    // =========================

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if(hamburger && navMenu){

        hamburger.addEventListener("click", () => {

            navMenu.classList.toggle("active");

        });

        document.querySelectorAll(".nav-menu a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

            });

        });

    }

    // =========================
    // HEADER SHADOW ON SCROLL
    // =========================

    const header = document.querySelector("header");

    if(header){

        window.addEventListener("scroll", () => {

            if(window.scrollY > 50){

                header.style.background = "rgba(255,255,255,0.96)";
                header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.12)";

            }

            else{

                header.style.background = "rgba(255,255,255,0.82)";
                header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";

            }

        });

    }

    // =========================
    // SMOOTH FADE-IN ANIMATION
    // =========================

    const cards = document.querySelectorAll(".contact-card, .section-title, .map");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{
        threshold:0.2
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.8s ease";

        observer.observe(card);

    });

    // =========================
    // INQUIRY POPUP
    // =========================

    const inquiryForm = document.getElementById("inquiryForm");
    const popup = document.getElementById("popup");
    const popupDetails = document.getElementById("popupDetails");
    const closePopup = document.getElementById("closePopup");

    if(inquiryForm && popup && popupDetails && closePopup){

        inquiryForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const inquiryType = document.getElementById("inquiryType").value;
            const message = document.getElementById("message").value.trim();

            popupDetails.innerHTML = `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
                <p><strong>Message:</strong> ${message}</p>
            `;

            popup.classList.add("show");
            inquiryForm.reset();

        });

        closePopup.addEventListener("click", () => {

            popup.classList.remove("show");

        });

        popup.addEventListener("click", (event) => {

            if(event.target === popup){

                popup.classList.remove("show");

            }

        });

    }

});

