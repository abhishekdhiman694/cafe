// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis()

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Coffee Cup Animation
const cup = document.querySelector('.coffee-cup-container');

gsap.set(cup, { xPercent: -50, yPercent: -50 });

const cupTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
    }
});

cupTimeline
    .to(cup, { top: "40%", left: "80%", rotation: -15, scale: 0.7 }, "start")
    .to(cup, { top: "60%", left: "15%", rotation: 20, scale: 0.9 }, "middle")
    .to(cup, { top: "85%", left: "75%", rotation: -10, scale: 0.8 }, "end");

// Magnetic Buttons
const btns = document.querySelectorAll('.cta-btn');
btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// Section reveal animations
const sections = document.querySelectorAll('.info-section');

sections.forEach(section => {
    const text = section.querySelector('.info-text');
    const media = section.querySelector('.info-media');

    gsap.from(text, {
        scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "top 20%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(media, {
        scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "top 20%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: 50,
        duration: 1,
        ease: "power2.out"
    });
});

// Hero text and video parallax
gsap.to('.hero-content', {
    scrollTrigger: {
        trigger: '.hero',
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: 200,
    opacity: 0
});

gsap.to('.hero-video', {
    scrollTrigger: {
        trigger: '.hero',
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    scale: 1.2,
    y: 100
});
