
/* ========================================
   ASIA BENNETT — PROFESSIONAL PORTFOLIO
   Shared JavaScript
======================================== */


/* WEBSITE SETTINGS */

const linkedinURL =
    "https://www.linkedin.com/in/asia-m-bennett-backtothe06";
const emailAddress =
    "asiabennett06@gmail.com";


/* ========================================
   SHARED NAVIGATION
======================================== */

const header = document.getElementById("site-header");

if (header) {

    header.className = "site-header";

    header.innerHTML = `

        <a href="index.html" class="brand">
            Asia Bennett.
        </a>

        <nav class="main-nav" aria-label="Main navigation">

            <a href="index.html">Home</a>

            <details class="dropdown">

                <summary>Career</summary>

                <div class="dropdown-menu">

                    <a href="resume.html">
                        Résumé
                    </a>

                    <a href="cover-letter.html">
                        Cover Letter
                    </a>

                </div>

            </details>

            <details class="dropdown">

                <summary>Portfolio</summary>

                <div class="dropdown-menu">

                    <a href="written-skills.html">
                        Written Skills
                    </a>

                    <a href="soft-skills.html">
                        Soft Skills
                    </a>

                    <a href="web-examples.html">
                        Web Examples
                    </a>

                    <a href="programming-examples.html">
                        Programming Examples
                    </a>

                    <a href="database-examples.html">
                        Database Examples
                    </a>
                    <a href="project-reflection.html">Project Reflection</a>

                </div>

            </details>

            <a href="${linkedinURL}"
               target="_blank"
               rel="noopener noreferrer">

                LinkedIn &#8599;

            </a>

        </nav>

    `;

}


/* ========================================
   SHARED FOOTER
======================================== */

const footer = document.getElementById("site-footer");

if (footer) {

    footer.innerHTML = `

        <span>
            Asia Bennett &copy; ${new Date().getFullYear()}
        </span>

        <span>
            Personal &amp; Professional Portfolio
        </span>

        <span>
            Designed with purpose.
        </span>

    `;

}


/* ========================================
   DROPDOWN FUNCTIONALITY
======================================== */

const dropdowns =
    document.querySelectorAll(".dropdown");


// Close other dropdowns when one opens

dropdowns.forEach(dropdown => {

    dropdown.addEventListener("toggle", () => {

        if (dropdown.open) {

            dropdowns.forEach(other => {

                if (other !== dropdown) {
                    other.open = false;
                }

            });

        }

    });

});


// Close when clicking outside

document.addEventListener("click", event => {

    dropdowns.forEach(dropdown => {

        if (!dropdown.contains(event.target)) {
            dropdown.open = false;
        }

    });

});


// Close when pressing Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        dropdowns.forEach(dropdown => {

            if (dropdown.open) {

                dropdown.open = false;
                dropdown.querySelector("summary").focus();

            }

        });

    }

});


/* ========================================
   ACTIVE PAGE HIGHLIGHTING
======================================== */

const currentPage =
    window.location.pathname.split("/").pop()
    || "index.html";

document.querySelectorAll(".main-nav a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");
        link.setAttribute("aria-current", "page");

        const parentDropdown =
            link.closest(".dropdown");

        if (parentDropdown) {
            parentDropdown.classList.add("current");
        }

    }

});


/* ========================================
   AUTOMATIC LINKEDIN AND EMAIL LINKS
======================================== */

document.querySelectorAll("[data-linkedin]").forEach(link => {

    link.href = linkedinURL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

});

document.querySelectorAll("[data-email]").forEach(link => {

    link.href = `mailto:${emailAddress}`;

});


/* ========================================
   IMAGE FALLBACKS
======================================== */

document.querySelectorAll("img[data-fallback]").forEach(img => {

    const hideImage = () => {
        img.style.display = "none";
    };

    img.addEventListener("error", hideImage);

    if (img.complete && img.naturalWidth === 0) {
        hideImage();
    }

});

/* ========================================
   PRINT FUNCTIONALITY
======================================== */

document.querySelectorAll("[data-print]").forEach(button => {

    button.addEventListener("click", () => {

        window.print();

    });

});
document.querySelectorAll("[data-print]").forEach(button => {
    button.addEventListener("click", () => {
        window.print();
    });
});