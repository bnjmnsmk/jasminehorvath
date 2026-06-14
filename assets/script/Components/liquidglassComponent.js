class DockCard extends HTMLElement {
  connectedCallback() {
    const content = this.innerHTML;

    this.innerHTML = `
      
        
          <div class="effect"></div>
          <div class="tint"></div>
          <div class="shine"></div>
          <div class="text">
            ${content}
          </div>
        
      
      
    `;
  }
}

customElements.define("dock-card", DockCard);