const filters = document.querySelectorAll('.filter')
let activeFilters = []

filters.forEach(btn => {
    const colorFilter = btn.dataset.color;
    // const colorItems = document.querySelectorAll(`.item[data-color="${colorFilter}"]`);
    const allItems = document.querySelectorAll(".item")
    btn.addEventListener('click', () => {filterOnClick(allItems, colorFilter)});
});

function filterOnClick(allItems, colorFilter){
    if (activeFilters.includes(colorFilter)){
        activeFilters = activeFilters.filter(c => c !== colorFilter)
        allItems.forEach(item => filterColors(item));
    }
    else{
        activeFilters.push(colorFilter)
        allItems.forEach(item => filterColors(item));
    }
    
    if (activeFilters.length == 0){
        allItems.forEach(item => {item.style.display = "block";});
    }
};
function filterColors(item){
    if (activeFilters.includes(item.dataset.color)){
        item.style.display = "block";
    }
    else{
        item.style.display = "none";
    }
};
