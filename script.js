let player; // Variável global para o YouTube Player

function showVideo() {
    const giftBox = document.querySelector('.gift-box');
    
    // Primeiro cria as partículas antes de esconder o presente
    createParticles(giftBox);
    
    // Aguarda um pouquinho para as partículas começarem a aparecer
    setTimeout(() => {
        // Oculta a caixa de presente com animação
        giftBox.style.transform = 'scale(0)';
        giftBox.style.opacity = '0';
        
        setTimeout(() => {
            giftBox.style.display = 'none';
            
            // Exibe o vídeo
            const videoContainer = document.getElementById('video-container');
            videoContainer.style.display = 'flex';
            
            // Inicializa o YouTube Player após mostrar o container
            initializePlayer();
        }, 500);
    }, 200);
}

function initializePlayer() {
    // Cria o player do YouTube
    player = new YT.Player('birthday-video', {
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    // O vídeo está pronto - pode autoplay se configurado no src
    event.target.playVideo();
}

function onPlayerStateChange(event) {
    // Quando o vídeo termina (estado 0 = YT.PlayerState.ENDED)
    if (event.data === YT.PlayerState.ENDED) {
        const nextScreenBtn = document.getElementById('next-screen-btn');
        nextScreenBtn.style.display = 'block'; // Torna o botão visível
    }
}

function goToNextScreen() {
    window.location.href = "next-page.html";  // Substitua com a URL da próxima página
}

function createParticles(giftBox) {
    const rect = giftBox.getBoundingClientRect();
    const particlesCount = 50;
    
    // Posição da parte inferior do presente (centro-bottom)
    const centerX = rect.left + rect.width / 2;
    const bottomY = rect.top + rect.height;
    
    // Cores variadas para as partículas
    const colors = ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#98FB98', '#DDA0DD', '#F0E68C'];
    
    for (let i = 0; i < particlesCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Cor aleatória para cada partícula
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.backgroundColor = randomColor;
        
        // Tamanho variado para as partículas
        const size = Math.random() * 8 + 4; // Entre 4px e 12px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posição inicial: parte inferior do presente com pequena variação
        const startX = centerX + (Math.random() - 0.5) * rect.width * 0.8;
        const startY = bottomY + (Math.random() - 0.5) * 20;
        
        particle.style.left = `${startX}px`;
        particle.style.top = `${startY}px`;
        
        // Movimento das partículas - espalha em leque para cima e lados
        const angle = (Math.random() - 0.5) * Math.PI; // Ângulo entre -90° e +90°
        const force = Math.random() * 150 + 100; // Força entre 100 e 250
        const x = Math.cos(angle) * force;
        const y = Math.sin(angle) * force - Math.random() * 100; // Sempre para cima
        
        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);
        
        // Rotação aleatória
        const rotation = Math.random() * 720; // 0 a 720 graus
        particle.style.setProperty('--rotation', `${rotation}deg`);
        
        // Adiciona a partícula ao corpo do documento
        document.body.appendChild(particle);
        
        // Remove a partícula após a animação
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 2000);
    }
}