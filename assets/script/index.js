import { sidebar, gridField } from "./Components/field.js";
import { UpdateOpacity } from "./Animations/sidebarAnimation.js";

window.addEventListener("scroll", UpdateOpacity);
window.addEventListener("resize", UpdateOpacity);
window.addEventListener("DOMContentLoaded", () => {
    console.log("Page is ready");

    UpdateOpacity();
});



const sidebarMain = new gridField({row: 2,column:1, classname: "containerMain"});
sidebarMain.place();
const sidebarContact = new gridField({row:3,column: 1, classname:"containerContact"});
sidebarContact.place();

const contact = new gridField({row: 3, column: 1, columnSpan: 2, classname: "contact"});
contact.place();

const quote = new gridField({row: 2, column: 1, columnSpan: 2, classname: "quote"});
quote.place();


const sideBar = new sidebar({rowSpan: 3, classname: "sidebar", NumOfRows: 3})
sideBar.setHeight()
sideBar.place()