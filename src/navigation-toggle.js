const mobileHamburgerMenu = document.querySelector('.mobile__menu--btn');
const mobileHamburgerClose = document.querySelector('.mobile__close--btn');
const navContainer = document.querySelector('.nav__container');

const toggleMenu = () => {
    const isOpen = navContainer.classList.toggle('nav__container--open');

    mobileHamburgerMenu.classList.toggle('mobile__menu--btn--hide');
    mobileHamburgerClose.classList.toggle('mobile__close--btn--show');

    mobileHamburgerClose.hidden = !isOpen;
    mobileHamburgerMenu.hidden = isOpen;
}

mobileHamburgerMenu.addEventListener('click', toggleMenu);
mobileHamburgerClose.addEventListener('click', toggleMenu);