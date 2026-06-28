import { gridField, sidebar } from "./Components/field.js";

const portfolioItems = new gridField({row : 1, column : 1, classname : "portfolioItems", rowSpan : 1, columnSpan : 2});

const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 2, classname : "sidebar"})

const sidebarPortfolio = new gridField({row : 1, column : 1, classname : "sidebarPortfolio"});

const sidebarContact = new gridField({row : 2, column : 1, classname : "sidebarContact"});

const contact = new gridField({row : 2, column : 1 , classname : "contact", columnSpan : 2});

const sidebarHover = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 1, classname : "sidebarHover"});


const sideBarAsElement = document.querySelector(".sidebar");
const sidebarHoverAsElement = document.querySelector(".sidebarHover");
const sideBarElements = document.querySelectorAll(".sidebarElement");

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