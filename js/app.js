// Configuration
const FRAME_COUNT = 240;
const IMAGE_SCALE = 0.85; // 0.82-0.90 sweet spot
const FRAME_SPEED = 2.0; // 1.8-2.2

// DOM Elements
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const canvasWrap = document.querySelector(".canvas-wrap");
const scrollContainer = document.getElementById("scroll-container");
const heroSection = document.querySelector(".hero-standalone");
const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loader-bar");
const loaderPercent = document.getElementById("loader-percent");
const navLinks = document.querySelector(".nav-links");

const frames = [];
let currentFrame = -1;
let bgColor = "#fff8f2";

// 1. Lenis Smooth Scroll (MANDATORY)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Resize Canvas
function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  if (currentFrame >= 0) {
    drawFrame(currentFrame);
  }
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Sample edge color to match padded cover mode
function sampleBgColor(img) {
  // We can hardcode it to match the theme background for this specific project
  return "#fff8f2"; 
}

// 2. Canvas Renderer - Padded Cover Mode
function drawFrame(index) {
  const img = frames[index];
  if (!img) return;
  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  
  const scale = Math.max(cw / iw, ch / ih) * IMAGE_SCALE;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) / 2;
  const dy = (ch - dh) / 2;
  
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(img, dx, dy, dw, dh);
}

// 3. Preloader
function preloadFrames() {
  let loadedCount = 0;
  
  // Create image objects
  for (let i = 1; i <= FRAME_COUNT; i++) {
    const img = new Image();
    const frameNum = i.toString().padStart(4, '0');
    
    img.onload = () => {
      loadedCount++;
      const percent = Math.floor((loadedCount / FRAME_COUNT) * 100);
      loaderBar.style.width = percent + "%";
      loaderPercent.textContent = percent + "%";
      
      // Hide loader when all frames are ready
      if (loadedCount === FRAME_COUNT) {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.8,
          onComplete: () => {
            loader.style.display = "none";
            // Draw first frame
            drawFrame(0);
          }
        });
      }
    };
    
    // In a real app we'd load first 10, then the rest. 
    // Since it's local, we just load them.
    img.src = `frames/frame_${frameNum}.webp`;
    frames.push(img);
  }
}

// 4. Scroll-to-Frame Binding & Hero Reveal
function initScrollAnimations() {
  // Frame Sequence
  ScrollTrigger.create({
    trigger: scrollContainer,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      const accelerated = Math.min(self.progress * FRAME_SPEED, 1);
      const index = Math.min(Math.floor(accelerated * FRAME_COUNT), FRAME_COUNT - 1);
      if (index !== currentFrame) {
        currentFrame = index;
        requestAnimationFrame(() => drawFrame(currentFrame));
      }
    }
  });

  // Hero Transition / Circle Wipe
  ScrollTrigger.create({
    trigger: scrollContainer,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      const p = self.progress;
      // Fade out hero content quickly
      const heroOpacity = Math.max(0, 1 - p * 15);
      heroSection.style.opacity = heroOpacity;
      if (navLinks) {
        navLinks.style.opacity = heroOpacity;
        navLinks.style.pointerEvents = heroOpacity > 0.1 ? 'auto' : 'none';
      }
      
      // Expand circle clip-path
      const wipeProgress = Math.min(1, Math.max(0, (p - 0.01) / 0.06));
      const radius = wipeProgress * 75; // up to 75% viewport
      canvasWrap.style.clipPath = `circle(${radius}% at 50% 50%)`;
    }
  });
}

// 5. Section Animation System
function setupSectionAnimations() {
  document.querySelectorAll(".scroll-section").forEach(section => {
    const type = section.dataset.animation;
    const persist = section.dataset.persist === "true";
    const enter = parseFloat(section.dataset.enter) / 100;
    const leave = parseFloat(section.dataset.leave) / 100;
    
    const sectionInner = section.querySelector(".section-inner");
    const children = section.querySelectorAll(
      ".section-label, .section-heading, .section-body, .cta-button, .stat, .input-group"
    );

    const tl = gsap.timeline({ paused: true });
    
    // Ensure section is hidden initially
    gsap.set(section, { autoAlpha: 0 }); // handles opacity and visibility (pointer-events)

    switch (type) {
      case "fade-up":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(children, { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.4");
        break;
      case "slide-left":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { x: -80, opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(children, { x: -20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.4");
        break;
      case "slide-right":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { x: 80, opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(children, { x: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.4");
        break;
      case "split-screen":
        const splitLeft = section.querySelector(".split-left");
        const splitRight = section.querySelector(".split-right");
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(splitLeft, { x: -80, opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(splitRight, { x: 80, opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(children, { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.4");
        break;
      case "scale-up":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { scale: 0.85, opacity: 0, duration: 1.0, ease: "power2.out" }, "<")
          .from(children, { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.6");
        break;
      case "stagger-up":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { opacity: 0, duration: 0.8, ease: "power3.out" }, "<")
          .from(children, { y: 60, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" }, "-=0.6");
        break;
      case "clip-reveal":
        tl.to(section, { autoAlpha: 1, duration: 0.1 })
          .from(sectionInner, { opacity: 0, duration: 0.6 }, "<")
          .from(children, { clipPath: "inset(100% 0 0 0)", opacity: 0, stagger: 0.15, duration: 1.2, ease: "power4.inOut" }, "-=0.4");
        break;
    }

    // Connect to scroll
    ScrollTrigger.create({
      trigger: scrollContainer,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        
        // Play animation when entering range
        if (p >= enter && p <= leave) {
          if (tl.progress() === 0) tl.play();
        } 
        // Reverse if scrolling back before enter
        else if (p < enter) {
          if (tl.progress() > 0) tl.reverse();
        }
        // Reverse if scrolling past leave (unless persist is true)
        else if (p > leave && !persist) {
          if (tl.progress() === 1) tl.reverse();
        }
      }
    });
  });
}

// 6. Counter Animations
function initCounters() {
  document.querySelectorAll(".stat-number").forEach(el => {
    const target = parseFloat(el.dataset.value);
    const decimals = parseInt(el.dataset.decimals || "0");
    
    gsap.from(el, {
      textContent: 0,
      duration: 2,
      ease: "power1.out",
      snap: { textContent: decimals === 0 ? 1 : 0.01 },
      scrollTrigger: { 
        trigger: scrollContainer,
        start: () => {
          // calculate when to trigger based on section enter data
          const section = el.closest(".scroll-section");
          if(section) {
             const enter = parseFloat(section.dataset.enter);
             return `${enter}% top`; // rough approximation
          }
          return "top center";
        },
        toggleActions: "play none none reverse"
      }
    });
  });
}

// 7. Horizontal Text Marquee
function initMarquee() {
  document.querySelectorAll(".marquee-wrap").forEach(el => {
    const speed = parseFloat(el.dataset.scrollSpeed) || -25;
    gsap.to(el.querySelector(".marquee-text"), {
      xPercent: speed,
      ease: "none",
      scrollTrigger: { 
        trigger: scrollContainer, 
        start: "top top", 
        end: "bottom bottom", 
        scrub: true 
      }
    });
  });
}

// 8. Dark Overlay for Stats
function initDarkOverlay() {
  const overlay = document.getElementById("dark-overlay");
  // Our stats section is from 50 to 65
  const enter = 0.50;
  const leave = 0.65;
  const fadeRange = 0.04;
  
  ScrollTrigger.create({
    trigger: scrollContainer,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      const p = self.progress;
      let opacity = 0;
      if (p >= enter - fadeRange && p <= enter) {
        opacity = (p - (enter - fadeRange)) / fadeRange;
      }
      else if (p > enter && p < leave) {
        opacity = 0.9;
      }
      else if (p >= leave && p <= leave + fadeRange) {
        opacity = 0.9 * (1 - (p - leave) / fadeRange);
      }
      overlay.style.opacity = opacity;
    }
  });
}

// Initialize Everything
document.addEventListener("DOMContentLoaded", () => {
  preloadFrames();
  initScrollAnimations();
  setupSectionAnimations();
  initCounters();
  initMarquee();
  initDarkOverlay();
});
