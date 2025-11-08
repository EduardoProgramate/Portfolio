// ===== DADOS DOS PROJETOS =====
const projects = [
    {
        id: 1,
        titulo: 'Portfólio Interativo',
        descricao: 'Site pessoal com design moderno e animações em JavaScript.',
        detalhes: 'Portfólio profissional desenvolvido com HTML5, CSS3 e JavaScript puro. Inclui modo claro/escuro, animações de partículas, formulário de contato com validações e design totalmente responsivo.',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API']
    },
    {
        id: 2,
        titulo: 'Sistema de Cadastro',
        descricao: 'Sistema CRUD completo com banco de dados MySQL.',
        detalhes: 'Aplicação web para gerenciamento de cadastros com interface intuitiva. Desenvolvido com JavaScript no frontend e MySQL para persistência de dados.',
        tecnologias: ['JavaScript', 'MySQL', 'HTML', 'CSS']
    },
    {
        id: 3,
        titulo: 'Landing Page Responsiva',
        descricao: 'Página de apresentação moderna e totalmente responsiva.',
        detalhes: 'Landing page desenvolvida com foco em conversão, usando técnicas modernas de CSS e JavaScript para criar uma experiência envolvente em todos os dispositivos.',
        tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design']
    }
];

// ===== EFEITO 1: ANIMAÇÃO DE PARTÍCULAS NO FUNDO =====
function initParticles() {
    const canvas = document.getElementById('background-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 120;
    
    // Função para criar partícula de qualquer lado
    function createParticle() {
        const side = Math.floor(Math.random() * 4); // 0=topo, 1=direita, 2=baixo, 3=esquerda
        let x, y, speedX, speedY;
        
        switch(side) {
            case 0: // Topo
                x = Math.random() * canvas.width;
                y = -10;
                speedX = (Math.random() - 0.5) * 0.8;
                speedY = Math.random() * 0.5 + 0.3;
                break;
            case 1: // Direita
                x = canvas.width + 10;
                y = Math.random() * canvas.height;
                speedX = -(Math.random() * 0.5 + 0.3);
                speedY = (Math.random() - 0.5) * 0.8;
                break;
            case 2: // Baixo
                x = Math.random() * canvas.width;
                y = canvas.height + 10;
                speedX = (Math.random() - 0.5) * 0.8;
                speedY = -(Math.random() * 0.5 + 0.3);
                break;
            case 3: // Esquerda
                x = -10;
                y = Math.random() * canvas.height;
                speedX = Math.random() * 0.5 + 0.3;
                speedY = (Math.random() - 0.5) * 0.8;
                break;
        }
        
        return {
            x: x,
            y: y,
            size: Math.random() * 3 + 1,
            speedX: speedX,
            speedY: speedY,
            opacity: Math.random() * 0.5 + 0.3
        };
    }
    
    // Criar partículas iniciais
    for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
    }
    
    let gradientOffset = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Gradiente animado de fundo
        gradientOffset += 0.5;
        const gradient = ctx.createLinearGradient(
            Math.sin(gradientOffset * 0.001) * canvas.width,
            0,
            Math.cos(gradientOffset * 0.001) * canvas.width,
            canvas.height
        );
        
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            gradient.addColorStop(0, 'rgba(16, 185, 129, 0.03)');
            gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.03)');
            gradient.addColorStop(1, 'rgba(16, 185, 129, 0.03)');
        } else {
            gradient.addColorStop(0, 'rgba(5, 150, 105, 0.03)');
            gradient.addColorStop(0.5, 'rgba(8, 145, 178, 0.03)');
            gradient.addColorStop(1, 'rgba(5, 150, 105, 0.03)');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Desenhar linhas conectando partículas próximas
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const color = isDark ? '16, 185, 129' : '5, 150, 105';
                    ctx.strokeStyle = `rgba(${color}, ${0.15 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        // Desenhar e atualizar partículas
        particles.forEach((particle, index) => {
            const color = isDark ? '16, 185, 129' : '5, 150, 105';
            
            // Glow effect
            const glowGradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 3
            );
            glowGradient.addColorStop(0, `rgba(${color}, ${particle.opacity})`);
            glowGradient.addColorStop(1, `rgba(${color}, 0)`);
            
            ctx.fillStyle = glowGradient;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Partícula sólida
            ctx.fillStyle = `rgba(${color}, ${particle.opacity})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Atualizar posição
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Recriar partícula quando sair da tela
            if (particle.x < -20 || particle.x > canvas.width + 20 || 
                particle.y < -20 || particle.y > canvas.height + 20) {
                particles[index] = createParticle();
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Redimensionar canvas
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===== EFEITO 2: FADE-IN AO SCROLL (ANIMATE ON SCROLL) =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.fade-in').forEach((el) => {
        observer.observe(el);
    });
}

// ===== MODO CLARO/ESCURO =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // Carregar tema salvo
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    
    // Alternar tema
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
}

// ===== RENDERIZAR PROJETOS =====
function renderProjects() {
    const projectGrid = document.getElementById('projectGrid');
    
    projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        
        projectCard.innerHTML = `
            <div class="project-number">0${project.id}</div>
            <h3>${project.titulo}</h3>
            <p>${project.descricao}</p>
            <div class="project-tags">
                ${project.tecnologias.slice(0, 3).map(tech => 
                    `<span class="tag">${tech}</span>`
                ).join('')}
            </div>
            <button class="project-link" data-project-id="${project.id}">
                Ver detalhes →
            </button>
        `;
        
        projectGrid.appendChild(projectCard);
    });
    
    // Adicionar event listeners para os botões
    document.querySelectorAll('.project-link').forEach(button => {
        button.addEventListener('click', (e) => {
            const projectId = parseInt(e.target.getAttribute('data-project-id'));
            openModal(projectId);
        });
    });
}

// ===== MODAL =====
function initModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

function openModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    
    modalTitle.textContent = project.titulo;
    modalDescription.textContent = project.detalhes;
    modalTags.innerHTML = project.tecnologias.map(tech => 
        `<span class="tag">${tech}</span>`
    ).join('');
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== FORMULÁRIO DE CONTATO =====
function initContactForm() {
    const form = document.getElementById('contactForm');
    const telefoneInput = document.getElementById('telefone');
    
    // Máscara de telefone
    telefoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
            value = value.replace(/(\d)(\d{4})$/, '$1-$2');
        }
        
        e.target.value = value;
    });
    
    // Enviar formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;
        
        if (!nome || !telefone || !email || !mensagem) {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        if (!email.includes('@')) {
            alert('Por favor, insira um email válido!');
            return;
        }
        
        alert('Mensagem enviada com sucesso! Em breve entrarei em contato.');
        form.reset();
    });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initThemeToggle();
    renderProjects();
    initModal();
    initContactForm();
});