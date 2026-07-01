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
    
    filterElements(){
        const archiveElements = document.querySelectorAll("archive-element");
        archiveElements.forEach(element => {
            const tagsArray = element.getAttribute("data-tags").split(",");
            // console.log(tagsArray)
            
            const hasMatch = tagsArray.some(item => this.tags.has(item))

            if (hasMatch) 
                element.style.display = "grid"
            else    
                element.style.display = "none"
        })
        if (this.tags.size == 0)
            archiveElements.forEach(element => {
                element.style.display = "grid"
            })

        // console.log(this.tags)
        const wrappers = document.querySelectorAll('.wrapper');
        wrappers.forEach(wrapper => {
            const archiveElements = wrapper.querySelectorAll('archive-element')
                const allHidden = [...archiveElements].every(element => {
                    return getComputedStyle(element).display === 'none';
                })
            wrapper.style.display = allHidden ? 'none' : 'grid';
        })
    }

    clearElements(){
        const archiveElements = document.querySelectorAll("archive-element");
        archiveElements.forEach(element => {
            element.style.display = "grid"
        })

        this.tags.clear();

        const wrappers = document.querySelectorAll('.wrapper')
        wrappers.forEach(wrapper => {
            wrapper.style.display = "grid";
        })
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
            activeTags.toggle(attributeName)  
            // console.log(activeTags)
            activeTags.filterElements();
            // console.log("Clicked")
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
    activeTags.clearElements();

    const wrappers = document.querySelectorAll()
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
dynamicGeneration_dockCardTags(tagNames, tagContainer);

const tags = tagContainer.querySelectorAll(".tag");
const activeTags = new Tags();
assignEvents_tagButton_Click(tagButton_Click, tags, activeTags); 

const clearButton = document.querySelector(".clearButton");
assignEvents_clearButton_Click(clearButton, clearButton_Click, tags);


function dynamicGeneration_archiveElements(data){

    data.forEach(project => {
        const archiveContainer = document.querySelector(`.wrapper [data-year="${project.year}"]`);
        // console.log(project.year, archiveContainer)
        const archiveElement = document.createElement("archive-element");
        archiveElement.setAttribute("data-year", project.year);
        archiveElement.setAttribute("data-title", project.title);
        archiveElement.setAttribute("data-tags", project.tags)

        // console.log(project.title, project.year, archiveElement.getAttribute("data-tags").split(","));
        archiveContainer.appendChild(archiveElement);

        // archiveContainer.style.display = archiveContainer.hasChildNodes()
        //     ?"grid"
        //     :"none"

        
        
    })
    document.dispatchEvent(new Event("archiveGenerated"));
}
async function getArchiveData() {
    const res = await fetch("https://jasminehorvath-backendapi.onrender.com/archive");
    const data = await res.json();
    dynamicGeneration_archiveElements(data);
}
getArchiveData();

