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
    const coverPicURL = this.getAttribute("data-coverPicURL")

    this.innerHTML = `
    <a href="project.html?title=${encodeURIComponent(title)}&from=Archive">
      <span class="innerText">${title}</span>
      <div class="archiveElement" title='${title}'></div>
    </a>

    
    <style>


      .innerText{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        opacity: 0;
        color: black;
        font-size: 1.3rem;
      }
      .archiveElement[title='${title}']{
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 40px;
        width: 400px;
        height: 225px;
        background-image: url(${coverPicURL});
        background-size: cover ;
        transition: all 0.5s ease;
      }
  
      archive-element{
        position: relative;
        background-color: #B0B0B0;
        border-radius: 40px;
        
      }
      archive-element:hover .archiveElement{
        opacity: .1;
      }
      archive-element:hover span{
        opacity: 1;
      }


      @media screen and (max-width: 768px){
        
      archive-element{
        position: relative;
        background: none;
        border-radius: 40px;
        text-align: center;
      }

      .archiveElement[title='${title}']{
        width: 300px;
        height: 169px;
        text-align: center;

        }

        .archiveElement{
          dis
        }
        .innerText{
          position: static;
          align-self: center;
          transform: translate(0%,0%);
          opacity: 1;
          color: black;
          font-size: .9rem;
        }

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
      display-tag{
      display: flex;
      align-items: center;
      justify-content: center;
      }

      .tagContainer{
        display: flex;
        align-items: center;
        justify-content: center;
        height: 25px;
        width: 160px;
        border: 2px solid black;
        border-radius: 30px;
        text-wrap: nowrap;
      }
      
      .tagContainer h2{
        margin : 0px;
      }
      
      @media screen and (max-width: 768px){
        .tagContainer{
          height: 13px;
          width: -webkit-fill-available;
          letter-spacing: 0px;
        }
        .tagContainer h2{
          font-size: .5rem;
        }
      }    
    </style>
    `
  }
}
customElements.define("display-tag", DisplayTag);
