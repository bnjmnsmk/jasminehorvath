import { sidebar, gridField } from "./Components/field.js";
import { UpdateOpacity } from "./Animations/sidebarAnimation.js";

// const wakeywakey = await fetch("https://jasminehorvath-backendapi.onrender.com/archive");

const contact = new gridField({row: 5, column: 1, columnSpan: 2, classname: "contact"});

const landingPage = new gridField({row : 1, column : 1 , columnSpan : 2, classname : "landingPage"})

const quote = new gridField({row: 2, column: 1, columnSpan: 2, classname: "quote"});

const about = new gridField({row: 4, column: 1, columnSpan: 2, classname: "about"});

const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 5, classname : "sidebar"})

const sidebarMain = new gridField({row : 2, column : 1, classname : "sidebarMain"});

const sidebarPortfolio = new gridField({row : 3, column : 1, classname : "sidebarPortfolio"});

const sidebarAbout = new gridField({row : 4, column : 1, classname : "sidebarAbout"});

const sidebarContact = new gridField({row : 5, column : 1, classname : "sidebarContact"});

const portfolioItems = new gridField({row : 3, column : 1, columnSpan : 2, classname : "portfolioItems"});

const sidebarHover = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 1, classname : "sidebarHover"});


const options = {
  root: null, // null = viewport
  threshold: .1, // 10% visible
};

const elementVis = document.querySelector(".sidebarElement");
const elementUnvis = document.querySelector(".plsdontseeme");
const sideBarAsElement = document.querySelector(".sidebar");
const sidebarHoverAsElement = document.querySelector(".sidebarHover");
const sideBarElements = document.querySelectorAll(".sidebarElement");


const observerVis = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sideBarAsElement.style.opacity = "1"
      sideBarAsElement.classList.add("bounce")
      sidebarHoverAsElement.style.display = "flex"

      sideBarAsElement.addEventListener("animationend", () => {
        setTimeout(() => {
          sideBarAsElement.style.width = "50px";
          sideBarAsElement.classList.remove("bounce");
        }, 2000);
      }, { once: true });
    }
  });
}, options);

const observerUnvis = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sideBarAsElement.style.opacity = "0"
      sidebarHoverAsElement.style.display = "none"
    }
  });
}, options);

observerVis.observe(elementVis);    
observerUnvis.observe(elementUnvis);


sidebarHoverAsElement.addEventListener("mouseenter", () => {
  if (sideBarAsElement.classList.contains("bounce")){
    sideBarAsElement.classList.remove("bounce");
  }
  sideBarAsElement.style.width = "300%"
  sidebarHoverAsElement.style.transform = "translateX(0)"
  sidebarHoverAsElement.style.opacity = "1"

  sideBarElements.forEach((el)=> {
    el.style.transition = "all 0s"
    el.style.opacity = "0"
  })
})
sidebarHoverAsElement.addEventListener("mouseleave", () => {
  sideBarAsElement.style.width = "100%"
  sidebarHoverAsElement.style.transform = "translateX(-100px)"
  sidebarHoverAsElement.style.opacity = "0"
  
  sideBarElements.forEach((el)=> {
    el.style.transition = "all 1s"
    el.style.opacity = "1"
  })
})

const mediaQuery = window.matchMedia("(max-width: 768px)");



if (!mediaQuery.matches){
  const portfolioItemsAsElement = document.querySelectorAll(".portfolioItem");

  portfolioItemsAsElement.forEach(portfolioItem => {

    const effect = portfolioItem.querySelector(".effect")
    const portfolioItemInitial = portfolioItem.querySelector(".portfolioItemInitial")
    const portfolioItemTitle = portfolioItem.querySelector(".portfolioItemTitle")
    const portfolioItemTag = portfolioItem.querySelector(".portfolioItemTag")
    const portfolioItemHover = portfolioItem.querySelector(".portfolioItemHover")
    const hoverPic = portfolioItem.querySelector(".hoverPic")

    portfolioItem.addEventListener("mouseenter", ()=>{
      portfolioItem.style.width = "400px";

      effect.style.backdropFilter = "blur(10px)";
      effect.style.transition = "backdrop-filter 0s ease";

      portfolioItemTitle.style.opacity = "0";
      portfolioItemTitle.style.transition = "all .2s ease";

      portfolioItemTag?.style.setProperty("opacity", "1");
      portfolioItemTag?.style.setProperty("scale", "1.5");

      portfolioItemHover.style.opacity = "1";
      portfolioItemHover.style.scale = "1";
      portfolioItemHover.style.transition = "opacity 1.5s ease, scale .7s ease";

      hoverPic.style.scale = "1";
      hoverPic.style.display = "block";
    })

    portfolioItem.addEventListener("mouseleave", ()=>{
      portfolioItem.style.width = "150px";

      effect.style.backdropFilter = "blur(2px)";
      effect.style.transition = "backdrop-filter 0s ease";

      portfolioItemTitle.style.opacity = "1";
      portfolioItemTitle.style.transition = "all 1s ease"

      portfolioItemTag?.style.setProperty("opacity", "1");
      portfolioItemTag?.style.setProperty("scale", "1");

      portfolioItemHover.style.opacity = "0";
      portfolioItemHover.style.scale = "0";
      portfolioItemHover.style.transition = "opacity 1.5s ease, scale .7s ease"; 
      
      hoverPic.style.scale = "0";
      hoverPic.style.display = "block"; 
  })
})
}
else{
  const portfolioItemsAsElement = document.querySelectorAll(".portfolioItem");

  portfolioItemsAsElement.forEach(portfolioItem => {
    portfolioItem.addEventListener("click", () => {
      portfolioItemsAsElement.forEach(item => {
        if (item !== portfolioItem) {
          item.classList.remove("hovered");
        }
      });

      portfolioItem.classList.toggle("hovered");
    });
  });
}

function handleScreenChange(e) {
  if (e.matches) {
    console.log("Mobile");
  } else {
    console.log("Desktop");
  }
}

// Run once on page load
handleScreenChange(mediaQuery)


// For waking up
async function loadProjectData(){

    const params = new URLSearchParams(window.location.search);
    const title = params.get("title");
    console.log(title)

    fetch("https://jasminehorvath-backend.bnjmnsmk.workers.dev/archive")
        .then(res => res.json())
        .then(projects =>{
            document.dispatchEvent(new Event("dataLoaded"));
          })
}



loadProjectData()