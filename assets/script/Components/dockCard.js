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
    <a href="project.html?title=${title}&from=archive">
      <div class="archiveElement">${title}</div>
    </a>

    <style>
      .archiveElement{
        font-size: 1.3rem;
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


      @media screen and (max-width: 768px){
        .archiveElement{
        width: 300px;
        height: 187px;
        font-size: .9rem;

      }
    </style>

    `
  }
}
customElements.define("archive-element", ArchiveElement);

class DisplayTag extends HTMLElement {

  set Tag(value){
    this.tag = value
    this.render()
  }

  constructor(){
    super();
  }

  render(){
    this.innerHTML = `
    <div class="tagContainer">
      <h2>${this.tag}</h2>
    </div>

    <style>
      .tagContainer{
        display: flex;
        align-items: center;
        justify-content: center;
        height: 25px;
        width: 160px;
        border: 2px solid black;
        border-radius: 30px;
        font-size: .7rem;
        text-wrap: nowrap;
      }
      
      .tagContainer h2{
        margin : 0px;
      }
      
    </style>
    `
  }
}
customElements.define("display-tag", DisplayTag);
