import { gridField, sidebar } from "./Components/field.js";


const portfolioItems = new gridField({row : 1, column : 1, classname : "portfolioItems", rowSpan : 1, columnSpan : 2});
portfolioItems.place();

const sideBar =  new sidebar({row : 1, column : 1, NumOfRows : 2, classname : "sidebar", rowSpan:2})
sideBar.setHeight()
sideBar.place()

const containerPortfolio = new gridField({row : 1, column: 1, classname : "containerPortfolio"})
containerPortfolio.place();

const containerContact = new gridField({row : 2, column: 1, classname : "containerContact"})
containerContact.place()

const containerHover = new gridField({row : 1, column: 1, classname : "containerHover", columnSpan : 2})
containerHover.place()

const contact = new gridField({row : 2, column : 1 , classname : "contact", columnSpan : 2});
contact.place()