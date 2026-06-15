import { sidebar, gridField } from "./Components/field.js";
import { UpdateOpacity } from "./Animations/sidebarAnimation.js";

// window.addEventListener("scroll", UpdateOpacity);
// window.addEventListener("resize", UpdateOpacity);
// window.addEventListener("DOMContentLoaded", () => {
//     console.log("Page is ready");

//     UpdateOpacity();
// });

const sidebarHover = new gridField({row : 1, column : 1, classname : "containerHover" , columnSpan : 3})

const sidebarFiller = new gridField({row : 1, column : 1, classname : "containerFiller"})

const sidebarMain = new gridField({row: 2,column : 1, classname: "containerMain"});

const sidebarContact = new gridField({row : 3, column : 1, classname:"containerContact"});

const contact = new gridField({row: 3, column: 1, columnSpan: 2, classname: "contact"});

const quote = new gridField({row: 2, column: 1, columnSpan: 2, classname: "quote"});

const sideBar = new sidebar({rowSpan: 3, classname: "sidebar", NumOfRows: 3})
sideBar.setHeight()
sideBar.place()