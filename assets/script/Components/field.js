export class gridField{ 
    /**
     * 
     * @param {number} row 
     * @param {number} rowSpan 
     * @param {number} column 
     * @param {number} columnSpan
     * @param {string} classname 
     */        

    constructor({row, column, classname, rowSpan = 1, columnSpan = 1} = {}){
        this.row = row
        this.rowSpan = rowSpan

        this.column = column
        this.columnSpan = columnSpan
        
        this.classname = classname

        this.container = document.querySelector(`.${this.classname}`);

        this.place()
    }

    
    place (){
        this.container.style.gridRow = `${this.row} / span ${this.rowSpan}`;
        this.container.style.gridColumn = `${this.column} / span ${this.columnSpan}`;
    }


}

export class sidebar extends gridField{
    /**
     * 
     * @param {*} row  the row position in grid
     * @param {*} column the column position in grid
     * @param {*} NumOfRows the number of rows in of the sidebar (so the height)
     */

     constructor({row = 1, column = 1, NumOfRows = 3, classname , columnSpan = 1, rowSpan = 1} = {}){
        super({row, column, classname, rowSpan , columnSpan});
        this.NumOfRows = NumOfRows;
    }
    


    setHeight(){
        this.container.style.display = `grid`
        this.container.style.gridTemplateRows = `repeat(${this.NumOfRows}, 100vh)`
    }
}
