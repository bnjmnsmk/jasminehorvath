import { gridField, sidebar } from "./Components/field.js";

function HoverPosition(title){
  title.style.transform = "translateX(0) rotate(0deg)";
}
function BasePosition(title, titleHeight){
  title.style.transform = `rotate(-90deg) translateX(-${titleHeight / 2}px)` ;
}
function BasePosition_SHOWREEL(title, containerHeight, titleHeight){
  title.style.transform = `rotate(-90deg) translateX(-${(containerHeight - titleHeight) / 2}px)`
}
function HoverPosition_SHOWREEL(title, containerHeight, titleHeight){
  title.style.transform = `translateY(${0}px) rotate(0deg) `;
}

const containers = document.querySelectorAll(".workContainer");
const title_SHOWREEL = document.querySelector(".title.SHOWREEL");

function InitializePosition(containers){
  containers.forEach(container => {
  const title = container.querySelector(".title");
  const titleHeight = title.offsetWidth;
  const containerHeight = container.offsetHeight;

  
  
  title.style.transform = `rotate(-90deg) translateX(-${titleHeight / 2}px)`
  title_SHOWREEL.style.transform = `rotate(-90deg) translateX(-${(containerHeight - titleHeight)  / 2}px)`
});
};


function AddHoverEvent(container){

  containers.forEach(container => {
    const title = container.querySelector(".title");
    const titleHeight = title.offsetWidth;
    const containerHeight = container.offsetHeight;

    title.style.transition = "transform .5s ease";


    container.addEventListener("mouseenter",() => {
      if (!container.classList.contains("SHOWREEL")){
        HoverPosition(title);
      }
      else{
        HoverPosition_SHOWREEL(title, containerHeight, titleHeight);
      }
    });

    container.addEventListener("mouseleave",() => {
      if (!container.classList.contains("SHOWREEL")){
      BasePosition(title, titleHeight);
      }
      else{
      BasePosition_SHOWREEL(title, containerHeight, titleHeight);
      }
    });
  });
}


InitializePosition(containers);
AddHoverEvent(containers);

const contact = new gridField({row: 2, column: 1, classname: "contact", columnSpan:2});
contact.place();
const sideBar = new sidebar({rowSpan: 2, classname: "sidebar", NumOfRows: 2})
sideBar.setHeight()

const containerMain = new gridField({row: 1, column: 1, classname: "containerMain"});
containerMain.place()

const containerContact = new gridField({row: 2, column: 1, classname: "containerContact"});
containerContact.place();
const sidebarHover = new gridField({row: 1, column: 1, classname: "sidebarHover"});