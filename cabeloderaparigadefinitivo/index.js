// ==========================================
// MOBILE NAVIGATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Animate hamburger
            const spans = navToggle.querySelectorAll('span');
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking a link
        const menuLinks = navMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// ==========================================
// SMOOTH SCROLL
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// HEADER SCROLL EFFECT
// ==========================================
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        header.style.padding = '12px 0';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        header.style.padding = '16px 0';
    }
    
    lastScrollTop = scrollTop;
});

// ==========================================
// FORM VALIDATION & SUBMISSION
// ==========================================

// Doar Form
const doarForm = document.getElementById('doarForm');
if (doarForm) {
    doarForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const vacinacao = document.getElementById('vacinacao').checked;
        
        if (!vacinacao) {
            alert('⚠️ A vacinação em dia é obrigatória para doar um animal.');
            return;
        }
        
        // Simular envio
        const formData = {
            idade: document.getElementById('pet-idade').value,
            raca: document.getElementById('pet-raca').value,
            vacinacao: vacinacao,
            descricao: document.getElementById('pet-descricao').value
        };
        
        console.log('Dados do animal para doação:', formData);
        
        // Feedback visual
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '✓ Solicitação Enviada!';
        submitBtn.style.background = '#27AE60';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('✅ Obrigado! Entraremos em contato em até 24 horas para agendar a visita.');
            doarForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Adotar Form
const adotarForm = document.getElementById('adotarForm');
if (adotarForm) {
    adotarForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            nome: document.getElementById('adotante-nome').value,
            cpf: document.getElementById('adotante-cpf').value,
            telefone: document.getElementById('adotante-telefone').value,
            email: document.getElementById('adotante-email').value,
            endereco: document.getElementById('adotante-endereco').value,
            tipoMoradia: document.getElementById('tipo-moradia').value,
            motivo: document.getElementById('motivo-adocao').value
        };
        
        console.log('Dados do adotante:', formData);
        
        // Feedback visual
        const submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '✓ Redirecionando...';
        submitBtn.style.background = '#27AE60';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Salvar dados no localStorage
            localStorage.setItem('adotante_dados', JSON.stringify(formData));
            window.location.href = 'feed.html';
        }, 1500);
    });
}

// ==========================================
// INPUT MASKS
// ==========================================

// CPF Mask
const cpfInput = document.getElementById('adotante-cpf');
if (cpfInput) {
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    });
}

// Telefone Mask
const telefoneInput = document.getElementById('adotante-telefone');
if (telefoneInput) {
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        value = value.replace(/(\d)(\d{4})$/, '$1-$2');
        e.target.value = value;
    });
}

// ==========================================
// COUNTER ANIMATION
// ==========================================
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const isPercentage = element.textContent.includes('%');
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (isPercentage ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (isPercentage ? '%' : '+');
        }
    }, 30);
}

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// ==========================================
// SCROLL TO TOP BUTTON (OPTIONAL)
// ==========================================
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    
    button.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.pointerEvents = 'all';
        } else {
            button.style.opacity = '0';
            button.style.pointerEvents = 'none';
        }
    });
    
    document.body.appendChild(button);
}

// Uncomment to enable scroll to top button
// createScrollToTopButton();

// ==========================================
// CONSOLE MESSAGE
// ==========================================
console.log('%c🐾 Pet Esperança ONG', 'font-size: 24px; font-weight: bold; color: #27AE60;');
console.log('%c❤️ Adote, não compre! Salve uma vida hoje.', 'font-size: 16px; color: #E74C3C;');
console.log('%cVisite nosso site e conheça os pets disponíveis para adoção.', 'font-size: 14px; color: #7f8c8d;');

// ==========================================
// PREVENT DEFAULT LINKS
// ==========================================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
    });
});
