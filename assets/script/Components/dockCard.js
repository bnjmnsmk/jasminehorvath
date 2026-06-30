class DockCard extends HTMLElement {
  connectedCallback() {
    const content = this.innerHTML;

    this.innerHTML = `    
          <div class="effect"></div>
          <div class="tint"></div>
          <div class="shine"></div>
          <div class="text">${content}</div>                
    `;
  }
}

customElements.define("dock-card", DockCard);


class DockCardTag extends HTMLElement {

  constructor(){
    super();
  }
 
  connectedCallback() {
    const tagName = this.getAttribute("data-tagName")
    this.innerHTML = `    
          <div class="effect"></div>
          <div class="tint tagTint"></div>
          <div class="shine"></div>
          <div class="text">
            <h6 class="tagName">${tagName}</h6>
          </div>           
    `;
  }
}
customElements.define("dock-card-tag", DockCardTag);

class ArchiveElement extends HTMLElement {
  constructor(){
    super();
  }
  connectedCallback(){
    const year = this.getAttribute("data-year")
    const title = this.getAttribute("data-title")

    this.innerHTML = `
    <a href="">
      <div class="archiveElement">${title}</div>
    </a>

    <style>
      .archiveElement{
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 40px;
        background-color: #B0B0B0;
        width: 400px;
        height: 250px;
      }
      a:hover{

      }
    </style>

    `
  }
}
customElements.define("archive-element", ArchiveElement);