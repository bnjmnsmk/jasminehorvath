import { sidebar, gridField } from "./Components/field.js";
import { UpdateOpacity } from "./Animations/sidebarAnimation.js";

// const wakeywakey = await fetch("https://jasminehorvath-backendapi.onrender.com/archive");

const contact = new gridField({row: 4, column: 1, columnSpan: 2, classname: "contact"});

const landingPage = new gridField({row : 1, column : 1 , columnSpan : 2, classname : "landingPage"})

const quote = new gridField({row: 2, column: 1, columnSpan: 2, classname: "quote"});

const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 4, classname : "sidebar"})

const sidebarMain = new gridField({row : 2, column : 1, classname : "sidebarMain"});

const sidebarPortfolio = new gridField({row : 3, column : 1, classname : "sidebarPortfolio"});

const sidebarContact = new gridField({row : 4, column : 1, classname : "sidebarContact"});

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
      sidebarHoverAsElement.style.display = "flex"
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


const items = document.querySelectorAll(".portfolioItem");
const canHover = window.matchMedia("(hover: hover)").matches;

items.forEach(item => {

  if (canHover) {
    console.log("IT CAN HOVER")
    item.addEventListener("mouseenter", () => {
      item.classList.add("portfolioItemExpanded");
    });

    item.addEventListener("mouseleave", () => {
      item.classList.remove("portfolioItemExpanded");
    });
  } else {
    console.log("TI CANT")
    item.addEventListener("click", () => {
      item.classList.toggle("portfolioItemExpanded");
    });
  }

});

