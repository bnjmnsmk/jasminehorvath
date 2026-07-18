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