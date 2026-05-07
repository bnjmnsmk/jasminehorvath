const sidebar = document.querySelector(".sidebar")

function UpdateOpacity() {
  const rect = sidebar.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const visible =  - rect.top;

  const normalizedVisible = Math.min(
    Math.max(visible / rect.height, 0),
    .7
  );

  sidebar.style.opacity = normalizedVisible;
  console.log(`Rect top:${rect.top} , Windowheight:${windowHeight} ,  Visible: ${visible}` )


}

window.addEventListener("scroll", UpdateOpacity)
window.addEventListener("resize", UpdateOpacity)

UpdateOpacity()