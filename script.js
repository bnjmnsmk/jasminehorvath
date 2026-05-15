// const containerMain = document.querySelector(".containerMain")
// const sidebar = document.querySelector(".sidebar")

function UpdateOpacity() {
  const containerMain = document.querySelector(".containerMain")
  const sidebar = document.querySelector(".sidebar");
  const rect = containerMain.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const visible =  windowHeight - rect.top * 1.7 ;

  const normalizedVisible = Math.min(
    Math.max(visible / rect.height, 0),
    .6
  );

  sidebar.style.opacity = normalizedVisible;
  console.log(`Rect top:${rect.top} , Windowheight:${windowHeight} ,  Visible: ${visible} , Opacity:${normalizedVisible}` );
}

function HoverPosition(title){
  title.style.transform = "translateX(0) rotate(0deg)";
}
function BasePosition(title, titleHeight){
  title.style.transform = `rotate(-90deg) translateX(-${titleHeight / 2}px)` ;
}
function BasePosition_SHOWREEL(title, containerHeight, titleHeight){
  title.style.transform = `rotate(-90deg) translateX(-${(containerHeight - titleHeight) / 2}px)`
}
function HoverPosition_SHOWREEL(title, containerHeight, titleHeight){
  title.style.transform = `translateY(${0}px) rotate(0deg) `;
}

const containers = document.querySelectorAll(".workContainer");
const title_SHOWREEL = document.querySelector(".title.SHOWREEL");

function InitializePosition(containers){
  containers.forEach(container => {
  const title = container.querySelector(".title");
  const titleHeight = title.offsetWidth;
  const containerHeight = container.offsetHeight;

  
  
  title.style.transform = `rotate(-90deg) translateX(-${titleHeight / 2}px)`
  title_SHOWREEL.style.transform = `rotate(-90deg) translateX(-${(containerHeight - titleHeight)  / 2}px)`
});
};


function AddHoverEvent(container){

  containers.forEach(container => {
    const title = container.querySelector(".title");
    const titleHeight = title.offsetWidth;
    const containerHeight = container.offsetHeight;

    title.style.transition = "transform .5s ease";


    container.addEventListener("mouseenter",() => {
      if (!container.classList.contains("SHOWREEL")){
        HoverPosition(title);
      }
      else{
        HoverPosition_SHOWREEL(title, containerHeight, titleHeight);
      }
    });

    container.addEventListener("mouseleave",() => {
      if (!container.classList.contains("SHOWREEL")){
      BasePosition(title, titleHeight);
      }
      else{
      BasePosition_SHOWREEL(title, containerHeight, titleHeight);
      }
    });
  });
}



InitializePosition(containers);
AddHoverEvent(containers);
UpdateOpacity();
window.addEventListener("scroll", UpdateOpacity);
window.addEventListener("resize", UpdateOpacity);