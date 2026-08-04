import { sidebar, gridField } from "./Components/field.js";

const contact = new gridField({row: 2, column: 1, columnSpan: 2, classname: "contact"});
const main = new gridField({row : 1, column : 1, columnSpan : 2, classname : "main", })


const sideBar = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 2, classname : "sidebar"});

const sidebarHover = new gridField({row : 1, column : 1, columnSpan : 1, rowSpan : 1, classname : "sidebarHover"});

const sidebarPortfolio = new gridField({row : 1, column : 1, classname : "sidebarWrap"});

const sidebarContact = new gridField({row : 2, column : 1, classname : "sidebarContact"});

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

async function loadProjectData(){

    const params = new URLSearchParams(window.location.search);
    const title = params.get("title");
    console.log(title)

    fetch("https://jasminehorvath-backendapi.onrender.com/archive")
        .then(res => res.json())
        .then(projects =>{
            document.dispatchEvent(new Event("dataLoaded"));

            const selectedProject = projects.find(
                project => project.title === title
            )  
        updateElements(selectedProject)
        
        });
        
    
}

function updateElements(selectedProject){

    document.title = `${selectedProject.title} - Jasmine Horváth`

    const elements ={
        title : document.querySelector(".projectTitle"),
        year : document.querySelector(".projectYear"),
        subTitle : document.querySelector(".projectSubtitle"),
        contributors : document.querySelector(".projectContributors"),
        tags : document.querySelector(".projectTags"),
        description : document.querySelector(".projectDescription"),
        descriptionMobile : document.querySelector(".projectDescriptionMobile"),
        toolsAndTechniques : document.querySelector('.tnt'),
        tntT : document.querySelector('.tntT'),
        pdfButton : document.querySelector(".pdfButton"),
        pdfButtonWrapper : document.querySelector(".pdfButtonWrapper"),

        sidebarArchive : document.querySelector(".sidebarArchive"),
        navText : document.querySelector(".navText")
    }
    
    

    elements.title.textContent = selectedProject.title
    elements.year.textContent = selectedProject.yearString || selectedProject.year
    elements.subTitle.innerHTML = selectedProject.subTitle
    elements.description.innerHTML = selectedProject.description
    elements.descriptionMobile.innerHTML = selectedProject.description


    if(selectedProject.toolsAndTechniques?.length){
        elements.toolsAndTechniques.textContent = `${selectedProject.toolsAndTechniques.join(', ')}`
        console.log(selectedProject.toolsAndTechniques)
    }
    else{
        elements.tntT.style.display = "none";
        console.log("none")
    }

    if (selectedProject.contributor.length === 0){
        if (selectedProject.contributorSpecial != null)
            elements.contributors.innerHTML = selectedProject.contributorSpecial
        else
            elements.contributors.style.display = "none"
    } else{
        elements.contributors.textContent = `Contributors: ${selectedProject.contributor.join(', ')}`
    }

    if(selectedProject.pdfName){
        elements.pdfButtonWrapper.style.display = 'flex';
        elements.pdfButton.style.display = 'flex';
        elements.pdfButton.textContent = "Convergence - Art Journal";
        elements.pdfButton.onclick = () => {
            window.open(
                `archive/${selectedProject.folderName}/${selectedProject.pdfName}`,
                "_blank"
            );
        };
    };



    selectedProject.tags.forEach(tag => {

        // console.log(tag)
        const displayTag = document.createElement("display-tag");
        displayTag.Tag = tag;

        elements.tags.appendChild(displayTag);
    });

    const media = []
    selectedProject.fileNames.forEach(filename => {
        media.push(`archive/${selectedProject.folderName}/${filename}`)
    })
    loadGallery(media)

    const params = new URLSearchParams(window.location.search);
    const navigateBack = document.querySelector(".navigateBack");
    const navigateBackMobile = document.querySelector(".navigateBackMobile");
    if (params.get("from") === 'Archive'){
        navigateBack.textContent = '<< Back to Archive'
        navigateBackMobile.textContent = '<< Back to Archive'
        elements.sidebarArchive.textContent = 'Archive'
        elements.navText.textContent = 'Archive'

    }
    else{
        navigateBack.textContent = '<< Back to Portfolio'
        navigateBackMobile.textContent = '<< Back to Portfolio'
        elements.sidebarArchive.textContent = 'Portfolio'
        elements.navText.textContent = 'Portfolio'
    }
}

function loadGallery(media){

    const activeImage = document.querySelector(".activeImage")
    const activeVideo = activeImage.querySelector("video")
    const activeImg = activeImage.querySelector("img")

    if (media[0].includes(".mp4")){
        activeVideo.setAttribute("src", media[0])
        activeVideo.style.display = "block"
        activeImg.style.display = "none"

    }
    else{
        activeImg.setAttribute("src", media[0])
        activeImg.style.display = "block"
        activeVideo.style.display = "none"
    }

    const thumbnails = document.querySelector(".thumbnails")
    media.forEach((filename, index) => {
        const image = document.createElement("img")
        const video = document.createElement("video")

        if (filename.includes(".mp4") || filename.includes(".mov")){
            video.setAttribute("src", filename)
            thumbnails.appendChild(video);

            if (index === 0)
                video.classList.add("active")

            video.addEventListener("click", ()=>{
                thumbnails.querySelectorAll("img").forEach(img =>{img.classList.remove("active")})
                thumbnails.querySelectorAll("video").forEach(vid =>{vid.classList.remove("active")})
                video.classList.add("active")
                
                activeVideo.pause()
                
                activeVideo.setAttribute("src", filename)
                activeVideo.style.display = "block"
                activeImg.style.display = "none"
            })
        }
        else{
            image.setAttribute("src", filename)
            thumbnails.appendChild(image);
            image.draggable = false;
            image.loading = "lazy"

            if (filename === 0)
                image.classList.add("active")

            image.addEventListener("click", ()=>{
                thumbnails.querySelectorAll("img").forEach(img =>{img.classList.remove("active")})
                thumbnails.querySelectorAll("video").forEach(vid =>{vid.classList.remove("active")})
                image.classList.add("active")

                activeVideo.pause()
                
                activeImg.setAttribute("src", filename)
                activeImg.style.display = "block"
                activeVideo.style.display = "none"
            })
        }
        


    })
}

const activeImage = document.querySelector(".activeImage")
const activeImg = activeImage.querySelector("img")
const activeImagePopup = document.querySelector(".activeImagePopup")
const activeImagePopupImg = activeImagePopup.querySelector("img")
const xButton = activeImagePopup.querySelector('span')


activeImg.addEventListener('click', () => {
    activeImagePopup.classList.add('poped')
    activeImagePopupImg.setAttribute('src', activeImg.getAttribute('src'));
    console.log(activeImagePopupImg.getAttribute('src'));
})
xButton.addEventListener('click', () => {
    activeImagePopup.classList.remove('poped')
})

const STATICMEDIA = [
    "archive/csont_es_bor/csont_es_bor_1.mp4",
    "archive/reflectorium/reflectorium_1.mp4",
    "archive/reflectorium/reflectorium_2.png",
    "archive/reflectorium/reflectorium_3.png",
    "archive/reflectorium/reflectorium_4_cover.png",
    "archive/reflectorium/reflectorium_5.png",
    "archive/reflectorium/reflectorium_6.png",
    "archive/reflectorium/reflectorium_7.png",
    "archive/reflectorium/reflectorium_8.png",
    "archive/reflectorium/reflectorium_9.png",
]

const leftButton = document.querySelector(".leftButton")
const rightButton = document.querySelector(".rightButton")
const thumbnails = document.querySelector(".thumbnails")


function updateButtons() {
    // Disable left button at the start
    leftButton.disabled = thumbnails.scrollLeft <= 0;

    // Disable right button at the end
    rightButton.disabled =
        thumbnails.scrollLeft + thumbnails.clientWidth >= thumbnails.scrollWidth - 1;
}

leftButton.addEventListener("click", () => {
    thumbnails.scrollBy({
        left: -400,
        behavior: "smooth"
    });
});

rightButton.addEventListener("click", () => {
    thumbnails.scrollBy({
        left: 400,
        behavior: "smooth"
    });
});

thumbnails.addEventListener("scroll", updateButtons);
loadProjectData();


