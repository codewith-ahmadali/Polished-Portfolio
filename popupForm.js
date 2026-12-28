const actionBtn = document.querySelectorAll('.action');
const closeBtn = document.querySelector('.form-close');
const modal = document.querySelector('.hire-form');

actionBtn.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        modal.showModal();
    })
})

closeBtn.addEventListener('click',()=>{
    modal.close();
})

modal.addEventListener('click',(e)=>{
    if(e.target === modal)
    {
        modal.close();
    }
})
