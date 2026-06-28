import { sidebar, gridField } from "./Components/field.js";

class Tags{
    constructor(){
        this.tags = new Set()
    }
    toggle(string){
        this.tags.has(string)
            ?this.tags.delete(string)
            :this.tags.add(string)
    } 
}

const contact = new gridField({row: 2, column: 1, columnSpan: 2, classname: "contact"});
const main = new gridField({row : 1, column : 1, columnSpan : 2, classname : "main", })

const tagNames = ["VFX","3D","Concept design","Game design",
                 "Sound design","Projection mapping","Light art",
                 "VJ","Installation","Performance","Photography",
                 "Videography","Postproduction","Webdesign","Creative writing","Editorial design",
                 "Motion design","Digital Art","Animation","Character design","Enviroment design",
                 "Textile design","Jewellery","AI","Mixed media","Fashion"]
const tagContainer = document.querySelector(".tags");

tagNames.forEach(tagName => {

    const dockCardTag = document.createElement("dock-card-tag")
    dockCardTag.setAttribute("data-tagName", tagName);
    dockCardTag.classList.add("tag");
    tagContainer.appendChild(dockCardTag);
});

const tags = tagContainer.querySelectorAll(".tag");
const activeTags = new Tags();

customElements.whenDefined("dock-card-tag").then(() => {
  document.querySelectorAll(".tag").forEach(tag => {
    tag.addEventListener("click", () => {
        
        const tint = tag.querySelector(".tagTint")
        const tagTitle = tag.querySelector(".tagName")
        tag.classList.toggle("active")
        tint.classList.toggle("active")
        tagTitle.classList.toggle("active")
        activeTags.toggle(tag.getAttribute("data-tagName"))
        console.log(activeTags)    
    });
  });
});




