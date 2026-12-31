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

const budgetDisplay = document.querySelector('.budget-display');
const budgetInput = document.getElementById('budget');

budgetInput.addEventListener('input',()=>{
    budgetDisplay.textContent = budgetInput.value;
})

const validationRules = {
    fullName : (value)=>{
        if(!value) return 'Name is required.';
        if(value.length < 3) return 'Less then 3 characters.';
        if(!/^[a-zA-Z\s]+$/.test(value)) return 'Only Alphabatic Character.';
        return '';
    },
    email : (value)=>{
        if(!value) return 'Email is required.';
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return 'Incorrect Email.';
        return '';
    },
    service :(value)=>{
        if(!value) return 'Task need to be select.';
        return '';
    },
    timePeriod :(value)=>{
        if(!value) return 'Days need to be set.';
        if(1 > Number(value) || Number(value) > 120) return "Days must be b/w 1 to 120.";
        return '';
    }
}


function validateForm(input){
    const parentBox = input.closest('.box');
    const errorBox = parentBox.querySelector('.error-message');
    const role = validationRules[input.name];

    if(!role) return true;

    const errorMessage = role(input.value.trim());

    if(errorMessage){
        parentBox.classList.add('is-inValid');
        parentBox.classList.remove('is-valid');
        errorBox.textContent = errorMessage;
        return false;
    }
    else{
        parentBox.classList.add('is-valid');
        parentBox.classList.remove('is-inValid');
        errorBox.textContent = '';
        return true;
    }
}

const inputs = document.querySelectorAll('.box input');
const selects = document.querySelectorAll('.box select');

inputs.forEach((input) => {

    if(input.type==='number'){
        input.addEventListener('change',()=>{
        validateForm(input);
    })  
    }
    input.addEventListener('blur',()=>{
        validateForm(input);
    })
    input.addEventListener('input',()=>{
        const parentBox = input.closest('.box');
        if(parentBox.classList.contains('is-inValid')){
            validateForm(input);
        }
    })
});

selects.forEach((select)=>{
    select.addEventListener('change',()=>{
        validateForm(select);
    })
})


const form = document.querySelector('.service-order-form');
const formBtn = document.querySelector('.form-button');
const inquiryMsg = document.querySelector('.inquiry-message');
const storeKey = 'formValues';
const reset = document.querySelector('.form-reset');

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const inputResult = Array.from(inputs).map((input)=>{
        return validateForm(input);
    }).every(Boolean);
    
    const selectResult = Array.from(selects).map((select)=> {
        return validateForm(select);
    }).every(Boolean);

    if(!(inputResult && selectResult)){
        inquiryMsg.textContent = 'Incomplete or Incorrect form.';
        return '';
    }

    formBtn.textContent = 'Submited';
    reset.classList.add('show');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    localStorage.setItem(storeKey,JSON.stringify(data));


    const storeValues = JSON.parse(localStorage.getItem(storeKey));
    inquiryMsg.textContent = 'Form submit successfully.';
    formBtn.disabled= true;
    inquiryMsg.style.color= '#205e0b';
})

reset.addEventListener('click',()=>{
            form.reset();
            formBtn.disabled = false;
            formBtn.textContent ='Send';
            reset.classList.remove('show');
            inquiryMsg.textContent='';
            inquiryMsg.removeAttribute('style');
            document.querySelectorAll('.box').forEach((box)=>{
                box.classList.remove('is-valid','is-inValid')
            })            
        })