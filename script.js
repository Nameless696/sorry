document.addEventListener('DOMContentLoaded', function() {
    const revealButton = document.getElementById('revealButton');
    const flowersContainer = document.getElementById('flowersContainer');
    const finalMessage = document.getElementById('finalMessage');
    const flowers = document.querySelectorAll('.flower');
    const hearts = document.querySelectorAll('.heart-emoji');
    
    let hasRevealed = false;
    
    revealButton.addEventListener('click', function() {
        if (hasRevealed) return;
        hasRevealed = true;
        
        // Hide button with fade out
        revealButton.style.transition = 'all 0.5s ease-out';
        revealButton.style.opacity = '0';
        revealButton.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            revealButton.style.display = 'none';
        }, 500);
        
        // Show flowers and hearts with staggered animation
        const allElements = [...flowers, ...hearts];
        allElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('show');
            }, index * 80);
        });
        
        // Show final message
        setTimeout(() => {
            finalMessage.classList.add('show');
        }, allElements.length * 80 + 500);
        
        // Create floating hearts
        createHearts();
    });
    
    function createHearts() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createHeart();
            }, i * 200);
        }
    }
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.fontSize = '30px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.zIndex = '1000';
        heart.style.animation = 'floatUp 4s ease-out forwards';
        heart.style.opacity = '0.8';
        heart.style.pointerEvents = 'none';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
    
    // Add heart float animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.8;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
