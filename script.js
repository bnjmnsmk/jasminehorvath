ButtonStates()

function ButtonStates(){
    const filters = document.querySelectorAll('.Filter');
    const divs = document.querySelectorAll('.main div')
    let activeFilters = [];



    filters.forEach(filterButton => {
    filterButton.addEventListener('click', () =>{
        

        
    });
});

function ActivateDivs(divs, color){
    divs.forEach(div => {
        if (div.classList.contains(color)){
            div.style.display = 'block'
        }
        else{
            div.style.display = 'none'
        }
    });
}
function DeActivateDiv(color){
    const divs = document.querySelectorAll('.main div')
}
function 


const color = filterButton.dataset.color;
        if (activeFilters.includes(color)){
            activeFilters = activeFilters.filter(activeFilters => activeFilters !== color);
            console.log(activeFilters + '   pull');
        }
        else{
            activeFilters.push(color);
            console.log(activeFilters + '   push');
        }
        });