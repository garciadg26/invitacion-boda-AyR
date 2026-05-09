
$(document).ready(function(){

    
    var loaderwrapper = document.querySelector('.wrapper');

    let wpx = window.innerWidth;

    if(wpx < 920){
        loaderwrapper.style.display = "none";
    }
    if(loaderwrapper){
        loaderwrapper.style.transition = "opacity 0.3s ease";
        loaderwrapper.style.opacity = "0";
        setTimeout(function (){
            loaderwrapper.style.display = "none";
        }, 300);


        animaScroll();
        anima();
        animaSlider();

    }
    


});

function animaScroll(){
    const myText = new SplitType('.separar');
    let tl = gsap.timeline({repeat: -1, repeatDelay: .2});
        tl.to(".separar .char", {x: 0, duration: 1, opacity: 1, stagger: .05, ease: 'power4.inOut'});
        tl.to(".separar .char", {x: -200, duration: .5, opacity: 1, stagger: .08, ease: 'power3.in', delay: 3});
        tl.to(".separar .char", {x: 200, duration: .2, opacity: 0, stagger: .05, ease: 'power4.inOut', delay: 0});
}

function anima(){

    const heroTXT = document.querySelector('.hero__txt');
    const heroDATE = document.querySelector('.hero__date');
    // PROGRAMA
    const footerBTN = document.querySelector('.footer__btn');

    gsap.registerPlugin(ScrollTrigger);

    // HERO - SLIDER (end works)
    gsap.to('.slider-container', {
        scrollTrigger: {
            trigger: '.slider-container',
            start: "top-=20px top", //Item / viewport
            end: "center center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        scale: .7,
        duration: 2,
        ease: 'power4.inOut'
    });

    // HERO LOGO - ESCALA (only start works)
    gsap.to('.hero__logo', {
        scrollTrigger: {
            trigger: '.section__hero',
            start: "top-=90px top", //Item / viewport
            end: "top center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        scale: .7,
        y: 0,
        duration: 2,
        ease: 'power4.inOut'
    });


    // HERO - DATOS INVITACIÓN TEXT (end works)
    ScrollTrigger.create({
        trigger: '.section__hero',
        start: 'top-=90px top',
        end: "bottom center-=25%",
        // markers: true, // Marcadores
        onToggle: (self) => {
            if(self.isActive){
                if(heroTXT.classList.contains('isActive')){
                    heroTXT.classList.replace('isActive', 'active');
                }
                heroTXT.classList.add('active');
            }
            if(!self.isActive){
                heroTXT.classList.replace('active', 'isActive');
            }
        }
    });

    // HERO - FECHA (end works)
    ScrollTrigger.create({
        trigger: '.section__hero',
        start: 'top-=90px top',
        end: "bottom center-=25%",
        // markers: true, // Marcadores
        onToggle: (self) => {
            if(self.isActive){
                if(heroDATE.classList.contains('isActive')){
                    heroDATE.classList.replace('isActive', 'active');
                }
                heroDATE.classList.add('active');
            }
            if(!self.isActive){
                heroDATE.classList.replace('active', 'isActive');
            }
        }
    });

    ///////////////////////
    // PROGRAMA - ACTIVE
        ScrollTrigger.create({
        trigger: '.movil',
        start: 'top+=1000px center',
        end: "bottom center",
        // markers: true, // Marcadores
        onToggle: (self) => {
            if(self.isActive){
                if(footerBTN.classList.contains('isActive')){
                    footerBTN.classList.replace('isActive', 'active');
                }
                footerBTN.classList.add('active');
            }
            if(!self.isActive){
                footerBTN.classList.replace('active', 'isActive');
            }
        }
    });
    // CEREMONIA
    gsap.to('.footer__btn--item--ceremonia', {
        scrollTrigger: {
            trigger: '.section__programa',
            start: "center center", //Item / viewport
            end: "center center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 2,
        ease: 'power4.inOut'
    });

    // RECEPCIÓN
    gsap.to('.footer__btn--item--recepcion', {
        scrollTrigger: {
            trigger: '.section__programa',
            start: "center center", //Item / viewport
            end: "center center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 2,
        ease: 'power4.inOut'
    });
    // CENA
    gsap.to('.footer__btn--item--cena', {
        scrollTrigger: {
            trigger: '.section__programa',
            start: "center center", //Item / viewport
            end: "center center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 2,
        ease: 'power4.inOut'
    });
    // PARTY
    gsap.to('.footer__btn--item--party', {
        scrollTrigger: {
            trigger: '.section__programa',
            start: "center center", //Item / viewport
            end: "center center", //Item
            // markers: true, // Marcadores
            scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 2,
        ease: 'power4.inOut'
    });


}

function animaSlider(){
    // Configuración del slider
        const slider = document.querySelector('.slider');
        const slides = document.querySelectorAll('.slide');
        const indicators = document.querySelectorAll('.indicator');
        
        // Duplicar slides para crear un efecto verdaderamente infinito
        // Primero, crear copias de todos los slides originales
        const slidesArray = Array.from(slides);
        
        // Añadir suficientes copias para asegurar que no haya saltos visibles
        // Añadimos dos juegos completos de copias (uno al principio y otro al final)
        slidesArray.forEach(slide => {
            // Clonar para el final
            const cloneEnd = slide.cloneNode(true);
            slider.appendChild(cloneEnd);
            
            // Clonar para el principio
            const cloneStart = slide.cloneNode(true);
            slider.insertBefore(cloneStart, slider.firstChild);
        });
        
        // Variables para la animación continua
        const slideWidth = slides[0].offsetWidth;
        const totalRealSlides = slides.length;
        const totalSlides = slider.children.length;
        let currentPosition = totalRealSlides * slideWidth; // Comenzar en el primer set de slides originales
        let animationId;
        let lastTimestamp = null;
        
        // Velocidad de la animación (píxeles por segundo)
        const speed = 50; // Ajusta este valor para controlar la velocidad
        
        // Colocar el slider en la posición inicial
        slider.style.transform = `translateX(-${currentPosition}px)`;
        
        // Función para actualizar los indicadores basado en la posición actual
        function updateIndicators() {
            // Normalizar la posición para obtener el índice del slide actual
            // Teniendo en cuenta que tenemos copias al principio y al final
            const effectivePosition = currentPosition - totalRealSlides * slideWidth;
            const normalizedPosition = ((effectivePosition % (totalRealSlides * slideWidth)) + totalRealSlides * slideWidth) % (totalRealSlides * slideWidth);
            const currentSlideIndex = Math.floor(normalizedPosition / slideWidth) % totalRealSlides;
            
            indicators.forEach((indicator, index) => {
                if (index === currentSlideIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        // Función para la animación continua
        function animateSlider(timestamp) {
            if (!lastTimestamp) {
                lastTimestamp = timestamp;
            }
            
            // Calcular el tiempo transcurrido desde el último frame
            const elapsed = timestamp - lastTimestamp;
            lastTimestamp = timestamp;
            
            // Avanzar la posición basado en la velocidad y tiempo transcurrido
            currentPosition += (speed * elapsed) / 1000;
            
            // Crear efecto infinito sin saltos
            // Si avanzamos demasiado, volver al medio
            if (currentPosition >= (totalRealSlides * 2) * slideWidth) {
                // Reposicionar en el medio sin animación visible
                currentPosition = totalRealSlides * slideWidth;
                slider.style.transition = 'none';
                slider.style.transform = `translateX(-${currentPosition}px)`;
                
                // Forzar un reflow para que el navegador aplique el cambio inmediatamente
                void slider.offsetWidth;
                
                // Restaurar la transición suave para futuros movimientos
                slider.style.transition = '';
            }
            // Si retrocedemos demasiado, volver al medio
            else if (currentPosition <= 0) {
                // Reposicionar en el medio sin animación visible
                currentPosition = totalRealSlides * slideWidth;
                slider.style.transition = 'none';
                slider.style.transform = `translateX(-${currentPosition}px)`;
                
                // Forzar un reflow
                void slider.offsetWidth;
                
                // Restaurar la transición suave
                slider.style.transition = '';
            }
            else {
                // Movimiento normal
                slider.style.transform = `translateX(-${currentPosition}px)`;
            }
            
            // Actualizar indicadores
            updateIndicators();
            
            // Continuar la animación
            animationId = requestAnimationFrame(animateSlider);
        }
        
        // Event listeners para los indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                // Detener la animación actual
                cancelAnimationFrame(animationId);
                
                // Ir a la posición del slide seleccionado
                // Añadimos el offset para que apunte al set original de slides
                currentPosition = (index + totalRealSlides) * slideWidth;
                slider.style.transition = 'transform 0.5s ease';
                slider.style.transform = `translateX(-${currentPosition}px)`;
                
                // Actualizar indicadores
                updateIndicators();
                
                // Reiniciar la animación después de la transición
                setTimeout(() => {
                    slider.style.transition = '';
                    lastTimestamp = null;
                    animationId = requestAnimationFrame(animateSlider);
                }, 500);
            });
        });
        
        // Event listener para reajustar el tamaño cuando cambia la ventana
        window.addEventListener('resize', () => {
            const newSlideWidth = slides[0].offsetWidth;
            const scaleFactor = newSlideWidth / slideWidth;
            
            // Ajustar posición actual para mantener la posición relativa
            currentPosition = currentPosition * scaleFactor;
            
            // Actualizar valor de ancho
            slideWidth = newSlideWidth;
            
            // Actualizar posición del slider sin transición
            slider.style.transition = 'none';
            slider.style.transform = `translateX(-${currentPosition}px)`;
            
            // Forzar reflow
            void slider.offsetWidth;
            
            // Restaurar transición
            slider.style.transition = '';
        });
        
        // Iniciar la animación
        animationId = requestAnimationFrame(animateSlider);
}
