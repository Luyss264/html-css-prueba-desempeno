const button = document.getElementById('burger-menu');
const navbar = document.getElementById('navbar');

button.addEventListener('click', () =>{
    navbar.classList.toggle('navbar-opened')
});