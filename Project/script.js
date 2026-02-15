//Feature to access individual page 

const allElem = document.querySelectorAll('.elem');
const fullElemPage = document.querySelectorAll('.fullElem');
const fullElemPageBackBtn = document.querySelectorAll(".fullElem .back")

allElem.forEach(function (elem){
    elem.addEventListener('click',()=>{
        const page = fullElemPage[elem.id];

        // Bydefault display == none after click it change to block
        if(page.style.display === 'block'){
            page.style.display = 'none'
        }else{
            page.style.display = 'block'
        }
    })
    
})

fullElemPageBackBtn.forEach(function (back){
    back.addEventListener('click',()=>{
        fullElemPage[back.id].style.display = 'none'
    })
})