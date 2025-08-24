 const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');

    hamburger.addEventListener('click', () => {
      menu.classList.toggle('active');
    });


document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
      duration: 750, // speed
      easing: 'ease-in-out',
      once: false, // <- har baar scroll par trigger hoga
      offset: 50   // kitna scroll hone ke baad trigger hoga
    });
  });
