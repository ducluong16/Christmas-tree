// Countdown to Christmas
const nextChristmasDate = (currentTime) => {
  let xmasDate = new Date(currentTime.getFullYear(), 11, 25, 0, 0, 0); // December 25
  if (currentTime.getTime() > xmasDate.getTime()) {
    xmasDate = new Date(currentTime.getFullYear() + 1, 11, 25, 0, 0, 0);
  }
  return xmasDate;
};

document.addEventListener("DOMContentLoaded", () => {
  // Setup countdown to Christmas
  let nextChristmas = nextChristmasDate(new Date()).getTime() / 1000;

  // Set up FlipDown
  let flipdown = new FlipDown(nextChristmas)
    .start()
    .ifEnded(() => {
      console.log("Merry Christmas! 🎄🎅");
      triggerChristmasCelebration();
    });

  // Add jingle bells sound effect on click (optional)
  let clickCount = 0;
  document.addEventListener('click', () => {
    clickCount++;
    if (clickCount % 5 === 0) {
      console.log("🔔 Jingle Bells! 🔔");
    }
  });
});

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
