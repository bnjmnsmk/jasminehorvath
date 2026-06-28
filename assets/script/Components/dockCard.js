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
    const content = this.innerHTML;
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