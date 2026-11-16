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
        let elementCounter = 0;
        archiveElements.forEach(element => {
            const tagsArray = element.getAttribute("data-tags").split(",");
            // console.log(tagsArray)
            
            const hasMatch = tagsArray.some(item => this.tags.has(item))

            if (hasMatch){
                element.style.display = "grid"
                elementCounter++;
            }
                
            else    
                element.style.display = "none"
        })
        if (this.tags.size == 0)
            archiveElements.forEach(element => {
                element.style.display = "grid"
            })
        const wrappers = document.querySelectorAll('.wrapper');
        wrappers.forEach(wrapper => {
            const archiveElements = wrapper.querySelectorAll('archive-element')
                const allHidden = [...archiveElements].every(element => {
                    return getComputedStyle(element).display === 'none';
                })
            wrapper.style.display = allHidden ? 'none' : 'grid';
        })
        updatetagResultsCounter();
    }

    clearElements(){
        const archiveElements = document.querySelectorAll("archive-element");
        let elementCounter = 0;
        archiveElements.forEach(element => {
            element.style.display = "grid"
            elementCounter++;
        })

        this.tags.clear();

        const wrappers = document.querySelectorAll('.wrapper')
        wrappers.forEach(wrapper => {
            wrapper.style.display = "grid";
        })
        updatetagResultsCounter();
    }
}

function updatetagResultsCounter(init=false){

    const archiveElements = document.querySelectorAll("archive-element");
    var elementCounter = 0;
    archiveElements.forEach(element => {
        if (element.style.display == "grid")
            elementCounter++;
    })
    const elementCounterWidget = document.querySelector(".tagResultsCounter")
    const elementCounterWidget_Mobile = document.querySelector(".tagResultsCounter.mobile")
    if (init){
        elementCounterWidget.textContent = `Use tags to filter projects // 26 results`;
        elementCounterWidget_Mobile.textContent = `// 26 results`;
        
    }
        
    else{
        elementCounterWidget.textContent = elementCounter >= 10 
            ? `Use tags to filter projects // ${elementCounter} results`
            : `Use tags to filter projects // 0${elementCounter} results`
        elementCounterWidget_Mobile.textContent = elementCounter >= 10
            ? `// ${elementCounter} results`
            : `// 0${elementCounter} results`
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


}

const contact = new gridField({row: 2, column: 1, columnSpan: 2, classname: "contact"});
const main = new gridField({row : 1, column : 1, columnSpan : 2, classname : "mainArchive", })

const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 2, classname : "sidebar"});

const sidebarHover = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 1, classname : "sidebarHover"});

const sidebarPortfolio = new gridField({row : 1, column : 1, classname : "sidebarWrap"});

const sidebarContact = new gridField({row : 2, column : 1, classname : "sidebarContact"});

// const sidebarHover = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 1, classname : "sidebarHover"});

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

const tagNames = ["VFX","3D","Concept design","Game design",
                 "Sound design","Projection mapping","Light art",
                 "VJ","Installation","Experimental art","Photography",
                 "Videography","Post production","Web design","Creative writing","Editorial design",
                 "Motion design","Digital art","Animation","Character design","Environment design",
                 "Textile design","Jewellery","AI","Mixed media","Fashion","Performance"];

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
        
        const archiveElement = document.createElement("archive-element");
        archiveElement.setAttribute("data-year", project.year);
        archiveElement.setAttribute("data-title", project.title);
        archiveElement.setAttribute("data-tags", project.tags)

        const folderName = project.folderName;
        const coverPic = project.coverPicture || project.fileNames.find(file => file.includes("cover"));
        
        const coverPicURL = `archive/${folderName}/${coverPic}`;
        console.log(coverPicURL);
        archiveElement.setAttribute("data-coverPicURL", coverPicURL)
        
        if (!project.showreel)
            archiveContainer.appendChild(archiveElement);   
    })
    document.dispatchEvent(new Event("archiveGenerated"));
}
async function getArchiveData() {
    const res = await fetch("https://jasminehorvath-backend.bnjmnsmk.workers.dev/archive");
    const data = await res.json();
    data.sort((a, b) => a.importance - b.importance);
    dynamicGeneration_archiveElements(data);
    updatetagResultsCounter(true)
    document.dispatchEvent(new Event("dataLoaded"));

} 
document.addEventListener("dataLoaded", ()=>{
    console.log("docs Loaded")
})
getArchiveData();


const mobileClearButton = document.querySelector(".clearButton.mobile")
assignEvents_clearButton_Click(mobileClearButton, clearButton_Click, tags)


const xBtn = document.querySelector(".X")
const tagBtn = document.querySelector(".tagBtn");
tagBtn.addEventListener("click", () => {
    const tags = document.querySelector(".tags");
    tags.classList.add("active");
    mobileClearButton.classList.add("active");
    xBtn.classList.add("active");

})

const tagasCounterWidget_Mobile = document.querySelector('.tagResultsCounter.mobile');
tagasCounterWidget_Mobile.addEventListener("click", () => {
    const tags = document.querySelector(".tags");
    tags.classList.add("active");
    mobileClearButton.classList.add("active");
    xBtn.classList.add("active");
})

xBtn.addEventListener("click", () => {
    const tags = document.querySelector(".tags");
    tags.classList.remove("active");
    mobileClearButton.classList.remove("active");
    xBtn.classList.remove("active");
})

document.addEventListener("dataLoaded", ()=>{
    console.log("docs Loaded")
    const Page = document.querySelector('.Page')
    const mobileNavbar = document.querySelector('.mobileNavBar')
    const loadAnimation = document.querySelector('.loadingAnimation')
    Page.style.display = 'grid';
    if (window.innerWidth <= 768) {
        mobileNavbar.style.display = 'flex';
    }
    loadAnimation.style.display = 'none';
});