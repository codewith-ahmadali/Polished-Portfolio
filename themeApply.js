const btnBlock = document.querySelector('.theme-btnGroup');
const themeURL = 'theme.json';
const root = document.documentElement;
const storageKey = 'Theme-Storage';
const accentInput= document.getElementById('accent-color');
const primaryInput= document.getElementById('primary-color');
const textInput= document.getElementById('text-color');
const applyColor =document.querySelectorAll('.apply-color');
const colorBtn = document.querySelectorAll('.colorBtn');
const resetBtn = document.querySelector('.reset-btn');
const savedTheme = localStorage.getItem(storageKey);

function applyTheme(obj){
    if(obj.accent)root.style.setProperty('--accent-color',obj.accent);
    if(obj.primary) root.style.setProperty('--primary-color',obj.primary);
    if(obj.mainText) root.style.setProperty('--main-text' , obj.mainText);
    if(obj.secondary) root.style.setProperty('--secondary-color',obj.secondary);
}

function saveTheme(partial){
    const current = JSON.parse(localStorage.getItem(storageKey) || '{}');
    const updated = ({...current , ...partial});
    localStorage.setItem(storageKey,JSON.stringify(updated));
    applyTheme(updated);
}

if(btnBlock){
fetch(themeURL)
.then((response)=>{
    if(!response.ok){
        throw new Error(`Error : ${response.status}`);
    }
    return response.json();
})
.then((data)=>{
    for(const ob of data){
        const btn = document.createElement('button');
        btn.textContent=ob.name;
        btn.className='color-set-btn';
        btn.value=ob.name;
        btn.addEventListener('click',()=>{
            saveTheme(ob);
            accentInput.value=ob.accent;
            primaryInput.value=ob.primary;
            textInput.value=ob.mainText;
        })
        btnBlock.appendChild(btn);
    }
})
}

if (savedTheme) {
  applyTheme(JSON.parse(savedTheme));
}

applyColor.forEach((input)=> {
input.addEventListener('input', (e)=>{
    const prop = e.target.name;
    saveTheme({[prop] : e.target.value});
})});


resetBtn?.addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    root.removeAttribute("style");
    accentInput.value = "#27272A";
    primaryInput.value = "#52525B";
    textInput.value= "#2a2a56";
});

