document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Custom Cursor ---
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  
  // Check if pointer device supports hover (typically desktop)
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
  
  if (isDesktop && cursorDot && cursorRing) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update dot position immediately
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });
    
    // Animation loop for ring lerping
    const updateCursorRing = () => {
      // Lerp logic: current = current + (target - current) * factor
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      
      requestAnimationFrame(updateCursorRing);
    };
    
    requestAnimationFrame(updateCursorRing);
  }

  // --- 1b. Active Section Accent Tracker ---
  const sections = document.querySelectorAll('section, .blast-section');
  const accentColors = {
    'section-luffy': 'var(--color-luffy-accent-rgb)',
    'section-zoro': 'var(--color-zoro-accent-rgb)',
    'section-nami': 'var(--color-nami-accent-rgb)',
    'section-usopp': 'var(--color-usopp-accent-rgb)',
    'section-sanji': 'var(--color-sanji-accent-rgb)',
    'section-chopper': 'var(--color-chopper-accent-rgb)',
    'section-robin': 'var(--color-robin-accent-rgb)',
    'section-franky': 'var(--color-franky-accent-rgb)',
    'section-brook': 'var(--color-brook-accent-rgb)',
    'section-jinbe': 'var(--color-jinbe-accent-rgb)',
    'section-blast': 'var(--color-blast-accent-rgb)',
    'section-collage': 'var(--color-crew-accent-rgb)'
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        const colorVar = accentColors[sectionId];
        if (colorVar) {
          document.documentElement.style.setProperty('--color-accent-rgb', colorVar);
        }
      }
    });
  }, {
    threshold: 0.35
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // --- 1c. Custom Cursor Hover Expansion Micro-interactions ---
  const addHoverClass = () => {
    if (cursorRing) cursorRing.classList.add('active-hover');
  };
  const removeHoverClass = () => {
    if (cursorRing) cursorRing.classList.remove('active-hover');
  };

  const updateInteractiveHoverListeners = () => {
    const interactiveElements = document.querySelectorAll('a, button, .logo, .nav-link');
    interactiveElements.forEach(el => {
      el.removeEventListener('mouseenter', addHoverClass);
      el.removeEventListener('mouseleave', removeHoverClass);
      el.addEventListener('mouseenter', addHoverClass);
      el.addEventListener('mouseleave', removeHoverClass);
    });
  };

  updateInteractiveHoverListeners();

  // --- 1d. Interactive 3D Tilt Hover Animation on Poster Frames ---
  const posterFrames = document.querySelectorAll('.poster-frame');
  posterFrames.forEach(frame => {
    frame.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    frame.addEventListener('mouseleave', () => {
      frame.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });

  // --- 2. Intersection Observer for General Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        
        // Prepare GPU composting layer
        el.style.willChange = 'transform, opacity';
        el.classList.add('active');
        
        // Cleanup will-change after transition finishes
        const handleTransitionEnd = () => {
          el.style.willChange = 'auto';
          el.removeEventListener('transitionend', handleTransitionEnd);
        };
        el.addEventListener('transitionend', handleTransitionEnd);
        
        // Stop observing once animated
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.15
  });
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- 3. Cosmic Blast Transition Trigger ---
  const blastSection = document.getElementById('section-blast');
  const blastFlash = document.getElementById('blast-flash');
  
  if (blastSection && blastFlash) {
    const blastObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add active class to section (animates the cosmic blast image)
          entry.target.classList.add('active');
          
          // Trigger the sudden abrupt white/purple flash overlay
          blastFlash.style.willChange = 'opacity';
          blastFlash.style.transition = 'none';
          blastFlash.style.opacity = '1';
          
          // Force a repaint/reflow to apply the styling immediately
          void blastFlash.offsetWidth;
          
          // Smoothly fade out the flash
          blastFlash.style.transition = 'opacity 1000ms cubic-bezier(0.4, 0, 0.2, 1)';
          blastFlash.style.opacity = '0';
          
          // Clean up will-change
          const handleFlashEnd = () => {
            blastFlash.style.willChange = 'auto';
            blastFlash.removeEventListener('transitionend', handleFlashEnd);
          };
          blastFlash.addEventListener('transitionend', handleFlashEnd);
        } else {
          // Remove active class when section is scrolled out
          entry.target.classList.remove('active');
        }
      });
    }, {
      threshold: 0.4
    });
    
    blastObserver.observe(blastSection);
  }

  // --- 4. Fetch dynamic data from the backend API ---
  const fetchCharacterData = async () => {
    try {
      const response = await fetch('/api/characters');
      if (!response.ok) throw new Error('API response status not OK');
      const data = await response.json();
      
      // Update Luffy Section
      if (data.luffy) {
        const luffyTag = document.getElementById('luffy-tag');
        const luffyTitle = document.getElementById('luffy-title');
        const luffyDesc = document.getElementById('luffy-desc');
        if (luffyTag) luffyTag.textContent = data.luffy.tag;
        if (luffyTitle) luffyTitle.textContent = data.luffy.title;
        if (luffyDesc) luffyDesc.textContent = data.luffy.desc;
      }
      
      // Update Zoro Section
      if (data.zoro) {
        const zoroTag = document.getElementById('zoro-tag');
        const zoroTitle = document.getElementById('zoro-title');
        const zoroDesc = document.getElementById('zoro-desc');
        if (zoroTag) zoroTag.textContent = data.zoro.tag;
        if (zoroTitle) zoroTitle.textContent = data.zoro.title;
        if (zoroDesc) zoroDesc.textContent = data.zoro.desc;
      }

      // Update Nami Section
      if (data.nami) {
        const namiTag = document.getElementById('nami-tag');
        const namiTitle = document.getElementById('nami-title');
        const namiDesc = document.getElementById('nami-desc');
        if (namiTag) namiTag.textContent = data.nami.tag;
        if (namiTitle) namiTitle.textContent = data.nami.title;
        if (namiDesc) namiDesc.textContent = data.nami.desc;
      }

      // Update Usopp Section
      if (data.usopp) {
        const usoppTag = document.getElementById('usopp-tag');
        const usoppTitle = document.getElementById('usopp-title');
        const usoppDesc = document.getElementById('usopp-desc');
        if (usoppTag) usoppTag.textContent = data.usopp.tag;
        if (usoppTitle) usoppTitle.textContent = data.usopp.title;
        if (usoppDesc) usoppDesc.textContent = data.usopp.desc;
      }

      // Update Sanji Section
      if (data.sanji) {
        const sanjiTag = document.getElementById('sanji-tag');
        const sanjiTitle = document.getElementById('sanji-title');
        const sanjiDesc = document.getElementById('sanji-desc');
        if (sanjiTag) sanjiTag.textContent = data.sanji.tag;
        if (sanjiTitle) sanjiTitle.textContent = data.sanji.title;
        if (sanjiDesc) sanjiDesc.textContent = data.sanji.desc;
      }

      // Update Chopper Section
      if (data.chopper) {
        const chopperTag = document.getElementById('chopper-tag');
        const chopperTitle = document.getElementById('chopper-title');
        const chopperDesc = document.getElementById('chopper-desc');
        if (chopperTag) chopperTag.textContent = data.chopper.tag;
        if (chopperTitle) chopperTitle.textContent = data.chopper.title;
        if (chopperDesc) chopperDesc.textContent = data.chopper.desc;
      }
      
      // Update Crew Section
      if (data.crew) {
        const crewTag = document.getElementById('crew-tag');
        const collageTitle = document.getElementById('collage-title');
        const crewDesc = document.getElementById('crew-desc');
        if (crewTag) crewTag.textContent = data.crew.tag;
        if (collageTitle) collageTitle.textContent = data.crew.title;
        if (crewDesc) crewDesc.textContent = data.crew.desc;
      }

      // Update Robin Section
      if (data.robin) {
        const robinTag = document.getElementById('robin-tag');
        const robinTitle = document.getElementById('robin-title');
        const robinDesc = document.getElementById('robin-desc');
        if (robinTag) robinTag.textContent = data.robin.tag;
        if (robinTitle) robinTitle.textContent = data.robin.title;
        if (robinDesc) robinDesc.textContent = data.robin.desc;
      }

      // Update Franky Section
      if (data.franky) {
        const frankyTag = document.getElementById('franky-tag');
        const frankyTitle = document.getElementById('franky-title');
        const frankyDesc = document.getElementById('franky-desc');
        if (frankyTag) frankyTag.textContent = data.franky.tag;
        if (frankyTitle) frankyTitle.textContent = data.franky.title;
        if (frankyDesc) frankyDesc.textContent = data.franky.desc;
      }

      // Update Brook Section
      if (data.brook) {
        const brookTag = document.getElementById('brook-tag');
        const brookTitle = document.getElementById('brook-title');
        const brookDesc = document.getElementById('brook-desc');
        if (brookTag) brookTag.textContent = data.brook.tag;
        if (brookTitle) brookTitle.textContent = data.brook.title;
        if (brookDesc) brookDesc.textContent = data.brook.desc;
      }

      // Update Jinbe Section
      if (data.jinbe) {
        const jinbeTag = document.getElementById('jinbe-tag');
        const jinbeTitle = document.getElementById('jinbe-title');
        const jinbeDesc = document.getElementById('jinbe-desc');
        if (jinbeTag) jinbeTag.textContent = data.jinbe.tag;
        if (jinbeTitle) jinbeTitle.textContent = data.jinbe.title;
        if (jinbeDesc) jinbeDesc.textContent = data.jinbe.desc;
      }

      // Re-trigger listeners to account for any new fetched anchors
      updateInteractiveHoverListeners();
    } catch (err) {
      console.warn('Could not load dynamic character data from API. Falling back to static HTML.', err);
    }
  };
  
  fetchCharacterData();
});
