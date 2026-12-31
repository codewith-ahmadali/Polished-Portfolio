const iconBtn = document.querySelector(".dropdown-icon");
const navLinks = document.querySelector(".nav-links");

iconBtn.addEventListener("click",function(){
    navLinks.classList.toggle("show");
    if(navLinks.classList.contains(show)){
        
    }
    const isOpen=navLinks.classList.contains("show");
    iconBtn.setAttribute("aria-expanded",isOpen);
});