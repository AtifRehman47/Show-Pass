let Usrname = document.querySelector('.name');
let email = document.querySelector('.email');
let password = document.querySelector('.password');

let btn = document.querySelector('.btn');
btn.addEventListener('click',(e)=>{
               e.preventDefault() 

           let ul = document.querySelector('.ul');
           let li = document.createElement('li')
           li.innerHTML = `
           <strong>${Usrname.value}</strong>
           <strong>${email.value}</strong>
           <strong>${password.value}</strong>
           `        
           ul.appendChild(li)

                      
})

let eye = document.querySelector('#eye');
           eye.addEventListener('click',()=>{
                    if (password.type === 'password') {
                           password.type = 'text'   
                    } else {
                         password.type = 'password'     
                    }          
           })