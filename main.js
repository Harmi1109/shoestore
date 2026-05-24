gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// Magnetic cursor effect
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

// Mouse tracking for smooth parallax
let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;
const lerp = 0.08; // Smooth interpolation factor

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  gsap.to(cursor, {
    x: mouseX,
    y: mouseY,
    duration: 0.6,
    ease: 'power2.out'
  });
});

// Ultra smooth cursor animation
gsap.ticker.add(() => {
  currentX += (mouseX - currentX) * lerp;
  currentY += (mouseY - currentY) * lerp;
});

// Enhanced ScrollSmoother with buttery smooth momentum
ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.5,
  effects: true,
  smoothTouch: 0.1,
  normalizeScroll: true,
  ignoreMobileResize: true
});

let isShortHeight = window.screen.height < 1050;

ScrollTrigger.matchMedia({
  "(min-width: 991px)": function () {
    
    // Smooth mouse parallax on headphone
    const headphone = document.querySelector('#headphone');
    
    gsap.ticker.add(() => {
      if (headphone) {
        const rect = headphone.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (currentX - centerX) * 0.015;
        const deltaY = (currentY - centerY) * 0.015;
        
        gsap.to(headphone, {
          rotationY: deltaX,
          rotationX: -deltaY,
          duration: 1,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      }
    });

    // Headphone animations with smooth scale effects
    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section2',
        start: 'top bottom',
        end: 'center center',
        scrub: 1.5,
        onUpdate: (self) => {
          gsap.to('#headphone', {
            scale: 1 + (self.progress * 0.05),
            duration: 0.8,
            ease: 'power1.out'
          });
        }
      },
      y: '85vh',
      x: '18vw',
      width: '32vw',
      rotate: 90,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section3',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 1.5,
      },
      y: '218vh',
      x: '0',
      width: '35vw',
      rotate: 35,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section4',
        start: 'top bottom',
        end: 'center center',
        scrub: 1.5,
      },
      y: '308vh',
      width: '42vw',
      rotate: 0,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section5',
        start: 'top bottom',
        end: 'center bottom',
        scrub: 1.5,
      },
      y: isShortHeight ? '360vh' : '344vh',
      width: '28vw',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section5',
        start: 'center bottom',
        end: 'bottom bottom',
        scrub: 1.5,
      },
      y: isShortHeight ? '432vh' : '419vh',
      width: '300px',
      ease: 'power1.inOut',
      immediateRender: false
    });

    // Smooth content animations
    gsap.from('#section2 .content-wrapper', {
      scrollTrigger: {
        trigger: '#section2',
        start: '-50% bottom',
        end: 'center center',
        scrub: 1.5,
      },
      y: '140%',
      opacity: 0,
      ease: 'power1.out',
    });

    // Smooth magnetic heading effect
    const section3Heading = document.querySelector('#section3 .heading');
    if (section3Heading) {
      section3Heading.addEventListener('mouseenter', () => {
        gsap.to(section3Heading, {
          scale: 1.03,
          duration: 0.6,
          ease: 'power1.out'
        });
      });
      
      section3Heading.addEventListener('mouseleave', () => {
        gsap.to(section3Heading, {
          scale: 1,
          duration: 0.6,
          ease: 'power1.out'
        });
      });
    }

    gsap.from('#section3 .heading', {
      scrollTrigger: {
        trigger: '#section3',
        start: 'top bottom',
        end: 'center bottom',
        scrub: 1.5,
      },
      y: '140%',
      opacity: 0,
      ease: 'power1.out',
    });

    // Smooth image reveal
    gsap.from('#section4 img', {
      scrollTrigger: {
        trigger: '#section4',
        start: 'top bottom',
        end: 'center center',
        scrub: 1.5,
      },
      width: 0,
      opacity: 0,
      ease: 'power1.inOut',
    });

    // Subtle floating animation
    gsap.to('#section4 img', {
      y: '+=15',
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Smooth parallax layers
    gsap.utils.toArray('#section6 .content-wrapper').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: '#section6',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.5,
        },
        y: `${40 + (i * 15)}%`,
        opacity: 0,
        ease: 'power1.out',
      });
    });

    // Smooth hero text animation
    let split = SplitText.create('#section1 .heading', {
      type: 'chars, words, lines',
      mask: 'lines'
    });

    gsap.from(split.chars, {
      yPercent: () => gsap.utils.random(-100, 100),
      rotation: () => gsap.utils.random(-20, 20),
      scale: 0,
      autoAlpha: 0,
      ease: 'power2.out',
      stagger: {
        amount: 0.8,
        from: 'center',
        ease: 'power1.inOut'
      },
      duration: 1.2
    });

    // Smooth headphone entrance
    gsap.from('#headphone', {
      opacity: 0,
      scale: 0,
      duration: 1.2,
      delay: 0.8,
      ease: 'power2.out'
    });

    // Smooth hover interaction
    if (headphone) {
      headphone.addEventListener('mouseenter', () => {
        gsap.to(headphone, {
          scale: '+=0.03',
          duration: 0.6,
          ease: 'power1.out'
        });
        cursor.classList.add('cursor-hover');
      });
      
      headphone.addEventListener('mouseleave', () => {
        gsap.to(headphone, {
          scale: '-=0.03',
          duration: 0.6,
          ease: 'power1.out'
        });
        cursor.classList.remove('cursor-hover');
      });
    }

    // Smooth scroll velocity effect
    ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const direction = velocity > 0 ? 1 : -1;
        
        gsap.to('#headphone', {
          skewY: Math.min(Math.abs(velocity) / 200, 3) * direction,
          duration: 0.8,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      }
    });
  }
});

// Add custom cursor styles dynamically
const style = document.createElement('style');
style.textContent = `
  .custom-cursor {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: difference;
    transition: width 0.3s, height 0.3s;
  }
  
  .custom-cursor.cursor-hover {
    width: 50px;
    height: 50px;
    background: rgba(255, 107, 107, 0.2);
  }
  
  * {
    cursor: none;
  }
`;
document.head.appendChild(style);