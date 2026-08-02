const navText = document.querySelector(".navText");
const navBar = document.querySelector(".mobileNavBar");

const sections = [
    {
        element: document?.querySelector(".landingPage"),
        text: "Main"
    },
    {
        element: document?.querySelector(".quote"),
        text: "Main"
    },
    {
        element: document?.querySelector(".portfolioItems"),
        text: "Portfolio"
    },
    {
        element: document?.querySelector(".contact"),
        text: "Contact"
    },
    {
        element: document?.querySelector(".archiveObserverStart"),
        text: "Archive"
    },
    {
        element: document?.querySelector(".archiveObserverEnd"),
        text: "Archive"
    },
    {
        element: document?.querySelector(".prismModelObserverStart"),
        text: "PRISM Model"
    },
    {
        element: document?.querySelector(".prismModelObserverEnd"),
        text: "PRISM Model"
    },
    {
        element: document?.querySelector(".right"),
        text: "About"
    },
    {
        element: document?.querySelector(".left"),
        text: "About"
    },
    {
        element: document?.querySelector(".projectObserver"),
        text: `${new URLSearchParams(window.location.search).get("from")}`
    }

];

const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {

        navText.textContent = entry.target.dataset.nav;
        
        if (entry.target.classList.contains("landingPage")) {
            navBar.style.opacity = "0";
        } else {
            navBar.style.opacity = "1";
        }

    }
}, {
    threshold: 0.7
});

sections
    .filter(section => section.element)
    .forEach(section => {
        section.element.dataset.nav = section.text;
        observer.observe(section.element);
    });


navBar.addEventListener("click", () => {
    navBar.classList.toggle("open");
});

document.addEventListener("click", (event) => {
    if (!navBar.contains(event.target)) {
        navBar.classList.remove("open");
    }
});