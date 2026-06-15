class ArchiveIndex extends HTMLElement {



    connectedCallback(){

        const year = this.getAttribute("year");
        const indexPicture = this.getAttribute("indexPicture");

        this.innerHTML = `
        <div data-year=${year}></div>
        <div>
            
        </div>
        `
    }
}