// Elementos do DOM
const openButton = document.getElementById('open-button');
const backButton = document.getElementById('back-button');
const openingPage = document.getElementById('opening-page');
const mainPage = document.getElementById('main-page');
const confettiContainer = document.getElementById('confetti-container');

// Event Listeners
openButton.addEventListener('click', openMainPage);
backButton.addEventListener('click', goBackToOpening);

// Função para abrir a página principal
function openMainPage() {
    // Animar saída da página de abertura
    openingPage.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    setTimeout(() => {
        openingPage.classList.add('hidden');
        mainPage.classList.remove('hidden');
        
        // Criar confetes
        createConfetti();
        
        // Scroll para o topo
        window.scrollTo(0, 0);
        
        // Reproduzir som (opcional - remova se não desejar)
        playSound();
    }, 600);
}

// Função para voltar à página de abertura
function goBackToOpening() {
    mainPage.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    setTimeout(() => {
        mainPage.classList.add('hidden');
        openingPage.classList.remove('hidden');
        openingPage.style.animation = 'fadeInDown 0.8s ease-out';
        
        // Scroll para o topo
        window.scrollTo(0, 0);
    }, 600);
}

// Função para criar confetes
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Posição aleatória
        const randomX = Math.random() * window.innerWidth;
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 2 + Math.random() * 2;
        
        confetti.style.left = randomX + 'px';
        confetti.style.background = getRandomColor();
        confetti.style.animation = `fall ${randomDuration}s linear ${randomDelay}s forwards`;
        
        confettiContainer.appendChild(confetti);
    }
    
    // Remover confetes após a animação
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

// Função para obter cor aleatória (tons de rosa e vermelho)
function getRandomColor() {
    const colors = [
        '#ff69b4',   // Hot Pink
        '#ff1493',   // Deep Pink
        '#ffa0d2',   // Light Pink
        '#ff6b9d',   // Coral Pink
        '#ffd700',   // Gold
        '#ff69b4',   // Hot Pink
        '#c71585',   // Medium Violet Red
        '#ff00ff'    // Magenta
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Função para reproduzir um som suave
function playSound() {
    // Criar um som suave com Web Audio API (sem necessidade de arquivo)
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Melodia suave
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Áudio não disponível');
    }
}

// Adicionar animação de fade-out ao CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Adicionar efeitos de hover nas fotos
const photoItems = document.querySelectorAll('.photo-container');
photoItems.forEach(photo => {
    photo.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    photo.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Clique na foto para ampliar
    photo.addEventListener('click', function() {
        enlargePhoto(this);
    });
});

// Função para ampliar foto ao clicar
function enlargePhoto(photoElement) {
    const img = photoElement.querySelector('.photo-item');
    
    // Criar modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    // Criar imagem ampliada
    const enlargedImg = document.createElement('img');
    enlargedImg.src = img.src;
    enlargedImg.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 15px;
        box-shadow: 0 0 50px rgba(255, 105, 180, 0.5);
        animation: scaleIn 0.4s ease-out;
    `;
    
    modal.appendChild(enlargedImg);
    document.body.appendChild(modal);
    
    // Fechar ao clicar
    modal.addEventListener('click', function() {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.parentNode) {
            modal.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (modal.parentNode) {
                    document.body.removeChild(modal);
                }
            }, 300);
        }
    });
}

// Animar números ao descer a página
window.addEventListener('scroll', function() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    // Adicionar efeito de parallax suave nas seções
    const sections = document.querySelectorAll('.section-title');
    sections.forEach((section, index) => {
        const sectionOffset = section.getBoundingClientRect().top;
        if (sectionOffset < window.innerHeight) {
            section.style.opacity = '1';
            section.style.transform = 'scale(1)';
        }
    });
});

// Função para copiar mensagem (opcional)
function copyDeclaration() {
    const declaration = document.querySelector('.declaration-box').innerText;
    navigator.clipboard.writeText(declaration).then(() => {
        alert('Declaração copiada com sucesso! ❤️');
    });
}

// Adicionar efeito de digitação na declaração
function typeWriter() {
    const textElements = document.querySelectorAll('.declaration-text');
    textElements.forEach((element, index) => {
        const originalText = element.innerText;
        element.innerText = '';
        
        let currentIndex = 0;
        const typeInterval = setInterval(() => {
            if (currentIndex < originalText.length) {
                element.innerText += originalText[currentIndex];
                currentIndex++;
            } else {
                clearInterval(typeInterval);
            }
        }, 20 + Math.random() * 30);
    });
}

// Inicializar efeitos quando a página principal for exibida
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (!mainPage.classList.contains('hidden')) {
            // Página principal está visível
            // Pode adicionar inicializações aqui
        }
    });
});

observer.observe(mainPage, { attributes: true, attributeFilter: ['class'] });

// Tornar a música responsiva
const musicPlayer = document.getElementById('music-player');
if (musicPlayer) {
    musicPlayer.addEventListener('play', function() {
        console.log('Música iniciada 🎵');
    });
    
    musicPlayer.addEventListener('pause', function() {
        console.log('Música pausada');
    });
}

// Easter egg: Konami Code (↑ ↑ ↓ ↓ ← → ← →)
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        triggerEasterEgg();
    }
});

// Easter egg: Chuva de corações
function triggerEasterEgg() {
    if (mainPage.classList.contains('hidden')) {
        return;
    }
    
    console.log('Easter egg ativado! 💕');
    
    for (let i = 0; i < 100; i++) {
        const heart = document.createElement('div');
        heart.style.cssText = `
            position: fixed;
            left: ${Math.random() * window.innerWidth}px;
            top: -50px;
            font-size: ${20 + Math.random() * 30}px;
            animation: fall ${3 + Math.random() * 2}s linear forwards;
            pointer-events: none;
            z-index: 999;
        `;
        heart.innerText = '❤️';
        document.body.appendChild(heart);
    }
    
    setTimeout(() => {
        const hearts = document.querySelectorAll('div[style*="position: fixed"]');
        hearts.forEach(h => {
            if (h.innerText === '❤️') {
                h.remove();
            }
        });
    }, 6000);
}

// Suavidade no scroll
document.documentElement.style.scrollBehavior = 'smooth';

// Log de boas-vindas
console.log('%c🎉 Bem-vindo ao site de Dia dos Namorados! 🎉', 'color: #ff69b4; font-size: 16px; font-weight: bold;');
console.log('%cFeito com ❤️ de amor', 'color: #ff1493; font-size: 14px; font-style: italic;');

// Prevenção de salvamento de imagens (opcional)
document.querySelectorAll('.photo-item').forEach(img => {
    img.addEventListener('contextmenu', function(e) {
        // Descomente para desabilitar clique direito nas fotos
        // e.preventDefault();
    });
});
