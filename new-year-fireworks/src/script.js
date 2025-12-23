// Countdown to Christmas
const nextChristmasDate = (currentTime) => {
  let xmasDate = new Date(currentTime.getFullYear(), 11, 25, 0, 0, 0); // December 25
  if (currentTime.getTime() > xmasDate.getTime()) {
    xmasDate = new Date(currentTime.getFullYear() + 1, 11, 25, 0, 0, 0);
  }
  return xmasDate;
};

document.addEventListener("DOMContentLoaded", () => {
  // Show loading screen and simulate loading
  simulateLoading();
  
  // Setup countdown to Christmas
  let nextChristmas = nextChristmasDate(new Date()).getTime() / 1000;

  // Set up FlipDown
  let flipdown = new FlipDown(nextChristmas)
    .start()
    .ifEnded(() => {
      console.log("Merry Christmas! 🎄🎅");
      triggerChristmasCelebration();
    });

  // Setup greeting card controls
  setupGreetingCard();
  
  // Setup memory modal
  setupMemoryModal();
  
  // Setup present click handlers
  setupPresentClicks();
});

// Loading screen simulation
function simulateLoading() {
  const loadingScreen = document.getElementById('loadingScreen');
  const progressBar = document.getElementById('progressBar');
  
  // Simulate loading progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      // Wait a bit then hide loading screen
      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        
        // Create entrance particle effect
        createEntranceParticles();
        
        // Remove loading screen from DOM after animation
        setTimeout(() => {
          loadingScreen.remove();
        }, 800);
      }, 500);
    }
    progressBar.style.width = progress + '%';
  }, 150);
}

// Create magical entrance particles
function createEntranceParticles() {
  const particleCount = 50;
  const colors = ['#ff0000', '#00ff00', '#ffd700', '#ffffff', '#ff69b4'];
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 30 + 10;
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 2 + 1;
    
    particle.style.cssText = `
      position: fixed;
      left: ${startX}px;
      top: ${startY}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      box-shadow: 0 0 ${size}px ${color};
      animation: particle-burst ${duration}s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }
  
  // Add CSS for particle animation if not exists
  if (!document.getElementById('particle-style')) {
    const style = document.createElement('style');
    style.id = 'particle-style';
    style.textContent = `
      @keyframes particle-burst {
        0% {
          transform: scale(0) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: scale(3) rotate(720deg);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

function triggerChristmasCelebration() {
  // Create a massive Christmas celebration effect
  const celebration = document.createElement('div');
  celebration.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 5rem;
    z-index: 1000;
    text-align: center;
    animation: celebration-pop 2s ease-out;
  `;
  celebration.innerHTML = '🎄 MERRY CHRISTMAS! 🎅<br>🎁🎉🎊🌟';
  document.body.appendChild(celebration);

  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes celebration-pop {
      0% {
        transform: translate(-50%, -50%) scale(0);
        opacity: 0;
      }
      50% {
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 1;
      }
      100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // Remove after animation
  setTimeout(() => {
    celebration.style.animation = 'celebration-pop 2s ease-out reverse';
    setTimeout(() => celebration.remove(), 2000);
  }, 5000);
}

// Greeting Card Functions
function openGreetingCard() {
  const overlay = document.getElementById('greetingCardOverlay');
  if (overlay) {
    overlay.classList.add('active');
  }
}

function closeGreetingCard() {
  const overlay = document.getElementById('greetingCardOverlay');
  const card = document.getElementById('greetingCard');
  if (overlay && card) {
    card.style.animation = 'card-close 0.5s ease-out forwards';
    setTimeout(() => {
      overlay.classList.remove('active');
      card.style.animation = '';
    }, 500);
  }
}

function setupGreetingCard() {
  const closeBtn = document.getElementById('cardClose');
  const overlay = document.getElementById('greetingCardOverlay');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeGreetingCard);
  }
  
  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        closeGreetingCard();
      }
    });
  }
}

// Memory Modal Functions
function openMemoryModal() {
  const overlay = document.getElementById('memoryOverlay');
  if (overlay) {
    overlay.classList.add('active');
  }
}

function closeMemoryModal() {
  const overlay = document.getElementById('memoryOverlay');
  const modal = document.getElementById('memoryModal');
  if (overlay && modal) {
    modal.style.animation = 'modal-close 0.5s ease-out forwards';
    setTimeout(() => {
      overlay.classList.remove('active');
      modal.style.animation = '';
    }, 500);
  }
}

function setupMemoryModal() {
  const closeBtn = document.getElementById('memoryClose');
  const overlay = document.getElementById('memoryOverlay');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMemoryModal);
  }
  
  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        closeMemoryModal();
      }
    });
  }
}

function setupPresentClicks() {
  const presents = document.querySelectorAll('.present');
  
  // First present (red box) opens memory modal
  if (presents[0]) {
    presents[0].style.cursor = 'pointer';
    presents[0].addEventListener('click', function() {
      openMemoryModal();
    });
  }
  
  // Other presents open greeting card
  presents.forEach((present, index) => {
    if (index > 0) {
      present.style.cursor = 'pointer';
      present.addEventListener('click', function() {
        openGreetingCard();
      });
    }
  });
}
