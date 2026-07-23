const designPrinciplesButton = document.querySelector(".designPrinciplesSmall")
designPrinciplesButton.addEventListener("click", () =>{
    const popup = document.querySelector(".popup")
    const Page = document.querySelector(".Page")
    const XButton = document.querySelector(".XButton")
    popup.classList.add("active")
    Page.classList.add("pop")
    XButton.classList.add("active")  
})
const XButton = document.querySelector(".XButton")
XButton.addEventListener("click", () => {
    const popup = document.querySelector(".popup")
    const Page = document.querySelector(".Page")
    popup.classList.remove("active")
    Page.classList.remove("pop")
    XButton.classList.remove("active") 
    
})