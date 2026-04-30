const sidebar = document.querySelector(".sidebar")

function UpdateOpacity() {
  const rect = sidebar.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const visible = windowHeight - (rect.top + 928);

  const normalizedVisible = Math.min(
    Math.max(visible / rect.height, 0),
    .7
  );

  sidebar.style.opacity = normalizedVisible;
  console.log(rect.top)

}

window.addEventListener("scroll", UpdateOpacity)
window.addEventListener("resize", UpdateOpacity)

UpdateOpacity()