export function UpdateOpacity() {
  const containerMain = document.querySelector(".containerMain");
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

UpdateOpacity();
window.addEventListener("scroll", UpdateOpacity);
window.addEventListener("resize", UpdateOpacity);