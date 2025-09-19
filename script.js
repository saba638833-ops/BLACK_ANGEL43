document.addEventListener('DOMContentLoaded', () => {
    
    const customCursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', e => {
        customCursor.style.left = `${e.clientX}px`;
        customCursor.style.top = `${e.clientY}px`;
    });

    const clickableElements = document.querySelectorAll('a, button, .menu-toggle, .close-menu');
    clickableElements.forEach(element => {
        element.addEventListener('mouseenter', () => customCursor.classList.add('hover'));
        element.addEventListener('mouseleave', () => customCursor.classList.remove('hover'));
    });
    
    const header = document.getElementById('header');
    const heroSection = document.querySelector('.hero-section');

    const stickyHeader = () => {
        const heroHeight = heroSection.offsetHeight;
        if (window.scrollY > heroHeight - 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', stickyHeader);
    
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            parallaxBg.style.transform = `translateY(${scrollPosition * 0.25}px)`;
        });
    }
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(element => {
        observer.observe(element);
    });
    
    const skillBars = document.querySelectorAll('.progress-bar');
    const skillsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progressText = bar.nextElementSibling;
                const progressValue = bar.dataset.progress;

                bar.style.width = `${progressValue}%`;
                
                let count = 0;
                const interval = setInterval(() => {
                    if (count >= progressValue) {
                        clearInterval(interval);
                        return;
                    }
                    count++;
                    progressText.innerText = `${count}%`;
                    progressText.style.opacity = '1';
                }, 20);

                observer.unobserve(entry.target);
            }
        });
    }, skillsObserverOptions);

    skillBars.forEach(bar => {
        skillsObserver.observe(bar);
    });
    
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const popupNavContainer = document.getElementById('popup-nav-container');

    menuToggle.addEventListener('click', () => {
        popupNavContainer.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        popupNavContainer.classList.remove('open');
        document.body.style.overflow = '';
    });
    
    popupNavContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            popupNavContainer.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
});
