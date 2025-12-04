let bars_icon = document.querySelector('.bars-icon');
let burger_menu = document.querySelector('.burger-menu-block');
let close_icon = document.querySelector('.burger-close-icon i');
let to_top = document.querySelector('.to-top');
let slider_container = document.querySelector('.slider-container');
let review_one = document.querySelector('.review-one');
let review_two = document.querySelector('.review-two');
let review_three = document.querySelector('.review-three');

bars_icon.onclick = () => burger_menu.classList.add('openBurgerMenu');
close_icon.onclick = () => burger_menu.classList.remove('openBurgerMenu');

review_one.onclick = () => {
    slider_container.style.left = 0;
    review_one.checked = true;
}

review_two.onclick = () => {
    slider_container.style.left = '-100%';
    review_two.checked = true;
}

review_three.onclick = () => {
    slider_container.style.left = '-200%'
    review_three.checked = true;
}

window.onscroll = () => scrollY > 500 ? to_top.setAttribute('style', 'opacity: 1; visibility: visible; bottom: 5%') : to_top.setAttribute('style', 'opacity: 0; visibility: hidden; bottom: 0');

to_top.onclick = () => document.body.scrollIntoView({behavior : 'smooth'});