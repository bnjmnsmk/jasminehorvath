import { gridField, sidebar } from "./Components/field.js";


const portfolioItems = new gridField({row : 1, column : 1, classname : "portfolioItems", rowSpan : 1, columnSpan : 2});


const sideBar =  new sidebar({row : 1, column : 1, NumOfRows : 2, classname : "sidebar", rowSpan:2})
sideBar.setHeight()
sideBar.place()

const containerPortfolio = new gridField({row : 1, column: 1, classname : "containerPortfolio"})


const containerContact = new gridField({row : 2, column: 1, classname : "containerContact"})


const containerHover = new gridField({row : 1, column: 1, classname : "containerHover", columnSpan : 2})


const contact = new gridField({row : 2, column : 1 , classname : "contact", columnSpan : 2});
