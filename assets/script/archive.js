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
function dynamicGeneration_dockCardTags(tagNames, tagContainer){
    tagNames.forEach(tagName => {

        const dockCardTag = document.createElement("dock-card-tag")

        dockCardTag.setAttribute("data-tagName", tagName);
        dockCardTag.classList.add("tag");
        tagContainer.appendChild(dockCardTag);
    });
}

function assignEvents_tagButton_Click(func, tags){
    customElements.whenDefined("dock-card-tag").then(() => {
        func(tags, activeTags);
    });
}
function tagButton_Click(tags, activeTags)
{
    tags.forEach(tag => {
        tag.addEventListener("click", () => {
            const tint = tag.querySelector(".tagTint")
            const tagTitle = tag.querySelector(".tagName")

            // Setting a tag active
            tag.classList.toggle("active");
            tint.classList.toggle("active");
            tagTitle.classList.toggle("active");
            

            const attributeName = tag.getAttribute("data-tagName");
            // Adds it to the active Tags 
            activeTags.toggle()  
            // console.log(activeTags)
        });
    });
}

function assignEvents_clearButton_Click(clearButton, func, tags){
    clearButton.addEventListener("click", () => {func(tags)})
}
function clearButton_Click(tags){
    tags.forEach(tag => {
        const tint = tag.querySelector(".tagTint");
        const tagTitle = tag.querySelector(".tagName");
        tag.classList.remove("active");
        tint.classList.remove("active");
        tagTitle.classList.remove("active");
    });
}

const contact = new gridField({row: 2, column: 1, columnSpan: 2, classname: "contact"});
const main = new gridField({row : 1, column : 1, columnSpan : 2, classname : "main", })

const tagNames = ["VFX","3D","Concept design","Game design",
                 "Sound design","Projection mapping","Light art",
                 "VJ","Installation","Performance","Photography",
                 "Videography","Postproduction","Webdesign","Creative writing","Editorial design",
                 "Motion design","Digital Art","Animation","Character design","Enviroment design",
                 "Textile design","Jewellery","AI","Mixed media","Fashion"];
const tagContainer = document.querySelector(".tags");
dynamicGeneration_dockCardTags(tagNames, tagContainer); //WORKS

const tags = tagContainer.querySelectorAll(".tag");
const activeTags = new Tags();
assignEvents_tagButton_Click(tagButton_Click, tags, activeTags); 

const clearButton = document.querySelector(".clearButton");
assignEvents_clearButton_Click(clearButton, clearButton_Click, tags);

