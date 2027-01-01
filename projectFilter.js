const searchBox = document.querySelector('.search-box');
const searchInput = searchBox.querySelector('input');
const projectCard = document.querySelectorAll('.project-listitem');

function filterProjects(){
    const query = searchInput.value.trim().toLowerCase();
    
    projectCard.forEach((card)=>{
        const cardText = card.textContent.toLowerCase();
        if(cardText.includes(query)){
            card.style.display ='';
        }
        else{
            card.style.display = 'none';
        }
    })
}

searchBox.addEventListener('click',(e)=>{
    if(e.target.closest('.search-btn')){
        filterProjects();
        e.preventDefault();
    }
})

searchInput.addEventListener('input',filterProjects);