(function(){
        const AUTOPLAY_MS = 3000;
        const ENABLE_AUTOPLAY = true;
        const carousel = document.querySelector('#carousel-1');
        if(!carousel) return;

        const track = carousel.querySelector('[data-carousel-track]');
        const slides = Array.from(carousel.querySelectorAll('.carousel__slide'));
        const prevBtn = carousel.querySelector('[data-carousel-prev]');
        const nextBtn = carousel.querySelector('[data-carousel-next]');
        const dotsWrap = carousel.querySelector('[data-carousel-dots]');

        let current = 0;
        let autoplayTimer = null;

        slides.forEach((_, i) => {
            const btn = document.createElement('button');
            btn.className = 'carousel__dot';
            btn.setAttribute('aria-label', `Ir para slide ${i+1}`);
            btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
            btn.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(btn);
        });
        const dots = Array.from(dotsWrap.children);

        function update(){
            const percent = -100 * current;
            track.style.transform = `translateX(${percent}%)`;
            dots.forEach((d, i) => d.setAttribute('aria-pressed', i === current ? 'true' : 'false'));
        }

        function goTo(index){
            if(index < 0) index = slides.length - 1;
            if(index >= slides.length) index = 0;
            current = index;
            update();
            resetAutoplay();
        }

        prevBtn.addEventListener('click', () => goTo(current - 1));
        nextBtn.addEventListener('click', () => goTo(current + 1));

        carousel.addEventListener('keydown', (e) => {
            if(e.key === 'ArrowLeft') goTo(current - 1);
            if(e.key === 'ArrowRight') goTo(current + 1);
        });

        function startAutoplay(){
            if(!ENABLE_AUTOPLAY) return;
            stopAutoplay();
            autoplayTimer = setInterval(() => goTo(current + 1), AUTOPLAY_MS);
        }
        function stopAutoplay(){ if(autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; } }
        function resetAutoplay(){ stopAutoplay(); startAutoplay(); }

        carousel.addEventListener('mouseenter', stopAutoplay);
        carousel.addEventListener('mouseleave', startAutoplay);
        carousel.addEventListener('focusin', stopAutoplay);
        carousel.addEventListener('focusout', startAutoplay);

        let startX = 0;
        let dx = 0;
        const THRESHOLD = 40;
        track.addEventListener('touchstart', (e) => {
            stopAutoplay();
            startX = e.touches[0].clientX;
        }, {passive:true});
        track.addEventListener('touchmove', (e) => {
            dx = e.touches[0].clientX - startX;
        }, {passive:true});
        track.addEventListener('touchend', () => {
            if(Math.abs(dx) > THRESHOLD){
            if(dx < 0) goTo(current + 1); else goTo(current - 1);
            }
            dx = 0;
            startAutoplay();
        });

        carousel.setAttribute('tabindex', '0');

        update();
        startAutoplay();

        window._carousel1 = { goTo, next: () => goTo(current + 1), prev: () => goTo(current - 1) };
        })();