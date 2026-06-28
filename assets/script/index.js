import { sidebar, gridField } from "./Components/field.js";
import { UpdateOpacity } from "./Animations/sidebarAnimation.js";

// window.addEventListener("scroll", UpdateOpacity);
// window.addEventListener("resize", UpdateOpacity);
// window.addEventListener("DOMContentLoaded", () => {
//     console.log("Page is ready");

//     UpdateOpacity();
// });

// const sidebarHover = new gridField({row : 1, column : 1, classname : "containerHover" , columnSpan : 3})

// const sidebarFiller = new gridField({row : 1, column : 1, classname : "containerFiller"})

// const sidebarMain = new gridField({row: 2,column : 1, classname: "containerMain"});

// const sidebarContact = new gridField({row : 3, column : 1, classname:"containerContact"});

const contact = new gridField({row: 4, column: 1, columnSpan: 2, classname: "contact"});

const landingPage = new gridField({row : 1, column : 1 , columnSpan : 2, classname : "landingPage"})

const quote = new gridField({row: 2, column: 1, columnSpan: 2, classname: "quote"});

const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 4, classname : "sidebar"})

const sidebarMain = new gridField({row : 2, column : 1, classname : "sidebarMain"});

const sidebarPortfolio = new gridField({row : 3, column : 1, classname : "sidebarPortfolio"});

const sidebarContact = new gridField({row : 4, column : 1, classname : "sidebarContact"});

const portfolioItems = new gridField({row : 3, column : 1, columnSpan : 2, classname : "portfolioItems"});


const options = {
  root: null, // null = viewport
  threshold: .1, // 10% visible
};

const elementVis = document.querySelector(".sidebarElement");
const elementUnvis = document.querySelector(".plsdontseeme")
const sideBarAsElement = document.querySelector(".sidebar");

const observerVis = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sideBarAsElement.style.opacity = "1"
    }
  });
}, options);

const observerUnvis = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sideBarAsElement.style.opacity = "0"
    }
  });
}, options);

observerVis.observe(elementVis);    
observerUnvis.observe(elementUnvis);

    




// const sideBar = new sidebar({rowSpan: 3, classname: "sidebar", NumOfRows: 3})
// sideBar.setHeight()
// sideBar.place()