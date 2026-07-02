/*======================================================
                SCROLL SUAVE
======================================================*/

const links = document.querySelectorAll('nav a');

links.forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({
            behavior: "smooth"
        });

    });

});

/*======================================================
                CARRUSEL
======================================================*/

const track = document.querySelector(".track");

track.addEventListener("mouseenter", () => {

    track.style.animationPlayState = "paused";

});

track.addEventListener("mouseleave", () => {

    track.style.animationPlayState = "running";

});

/*======================================================
            EFECTO HOVER PROYECTOS
======================================================*/

const imagenes = document.querySelectorAll(".track img");

imagenes.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.12)";
        img.style.zIndex = "20";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";
        img.style.zIndex = "1";

    });

});