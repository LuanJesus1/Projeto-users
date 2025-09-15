const btnRegistrar = document.getElementById("registrar");
const btnLogin = document.getElementById("login");

const city = document.getElementById("container-city");
const florest = document.getElementById("container-florest");

btnRegistrar.addEventListener("click", () => {
  city.classList.remove("active");
  florest.classList.add("active");
});

btnLogin.addEventListener("click", () => {
  florest.classList.remove("active");
  city.classList.add("active");
});

/* Mensagem de login e registro */

const mensagemErro = document.querySelector('#mensagemErro');
const btnOkErro = document.querySelector('#btnOkErro');

const mensagemErroRegistro = document.querySelector('#mensagemErroRegistro');
const btnOkErroRegistro = document.querySelector('#btnOkErroRegistro');

/* Mensagem de login */
const btnLoginMensagem = document.querySelector('#btnLogin'); 
const mensagemLogin = document.querySelector('#mensagemLogin');
const btnOk = document.querySelector('#btnOk');

btnLoginMensagem.addEventListener('click', (e) => {
  e.preventDefault(); 
  const emailLogin = document.querySelector('#container-city input[type="email"]');
  const senhaLogin = document.querySelector('#container-city input[type="password"]');

  if (emailLogin.value.trim() === '' || senhaLogin.value.trim() === '') {
    mensagemErro.classList.add('active');
    return; 
  }

  
  mensagemLogin.classList.add('active');
});


btnOk.addEventListener('click', () => {
  mensagemLogin.classList.remove('active');
});

btnOkErro.addEventListener('click', () => {
  mensagemErro.classList.remove('active');
});




/* Mensagem de registro */

const btnRegistrarMensagem = document.querySelector('#btnRegistrar'); 
const mensagemRegistro = document.querySelector('#mensagemRegistro');
const btnOkRegistro = document.querySelector('#btnOkRegistro');

btnRegistrarMensagem.addEventListener('click', (e) => {
  e.preventDefault(); 


const nomeRegistro = document.querySelector('#container-florest input[type="text"]');
 const emailRegistro = document.querySelector('#container-florest input[type="email"]');
  const senhaRegistro = document.querySelector('#container-florest input[type="password"]');

  if (nomeRegistro.value.trim() ==='' || emailRegistro.value.trim() === '' || senhaRegistro.value.trim() === '') {
    mensagemErroRegistro.classList.add('active');
    return; 
  }

  
  mensagemRegistro.classList.add('active');
});


btnOkRegistro.addEventListener('click', () => {
  mensagemRegistro.classList.remove('active');
});

btnOkErroRegistro.addEventListener('click', () => {
  mensagemErroRegistro.classList.remove('active');
});











