// ========================
// PORTFOLIO AWA DJIBA - SCRIPT
// ========================

// 1. MENU MOBILE (hamburger)
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Animation de l'icône hamburger
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // 2. FERMER LE MENU MOBILE APRÈS CLIC SUR UN LIEN
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle?.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });

    // 3. NAVBAR SCROLL EFFECT (transparence/ombrage)
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. LIENS DE NAVIGATION DOUX (smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 5. DONNÉES DYNAMIQUES DES COMPÉTENCES
    const skillsData = [
        { name: 'Canva', value: 95 },
        { name: 'CapCut', value: 90 },
        { name: 'TikTok', value: 90 },
        { name: 'HTML', value: 85 },
        { name: 'CSS', value: 80 },
        { name: 'IA Générative', value: 85 }
    ];

    function getProgressColor(value) {
        if (value >= 90) {
            return 'linear-gradient(90deg, #7CFC00, #1E7A1E)';
        }
        if (value >= 75) {
            return 'linear-gradient(90deg, #F0E130, #C19A00)';
        }
        if (value >= 60) {
            return 'linear-gradient(90deg, #FFB347, #FF7F50)';
        }
        return 'linear-gradient(90deg, #FF6B6B, #C0392B)';
    }

    function renderSkills() {
        const skillsContainer = document.getElementById('skillsContainer');
        if (!skillsContainer) return;

        skillsContainer.innerHTML = skillsData.map(skill => {
            const progressColor = getProgressColor(skill.value);
            return `
                <div class="skill" style="--progress-width: ${skill.value}%; --progress-color: ${progressColor};">
                    <div class="skill-title">
                        <p>${skill.name}</p>
                        <span class="skill-value">${skill.value}%</span>
                    </div>
                    <div class="progress">
                        <div class="progress-bar"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderSkills();

    const skillsSection = document.getElementById('skills');
    const skills = document.querySelectorAll('.skill');
    const progressBars = document.querySelectorAll('.progress-bar');

    function animateProgressBars() {
        skills.forEach(skill => {
            const skillTop = skill.getBoundingClientRect().top;
            const screenPosition = window.innerHeight - 100;
            if (skillTop < screenPosition) {
                skill.classList.add('active');
            }
        });
    }

    // Initialiser les progress bars à leur valeur
    progressBars.forEach((bar, index) => {
        bar.style.width = skillsData[index].value + '%';
    });

    window.addEventListener('scroll', animateProgressBars);
    animateProgressBars(); // Vérifier au chargement

    // Si on veut déclencher dès l'arrivée de la section compétences
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skills.forEach(skill => skill.classList.add('active'));
                    observer.disconnect();
                }
            });
        }, { threshold: 0.25 });
        observer.observe(skillsSection);
    }

    // 6. FONCTION DE NOTIFICATION PERSONNALISÉE
    function showNotification(message, type = 'success') {
        // Supprimer une notification existante si présente
        const existingNotif = document.querySelector('.custom-notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        // Créer la notification
        const notification = document.createElement('div');
        notification.className = `custom-notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Supprimer après 3 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // 7. EFFET DE RÉVÉLATION AU SCROLL (fade-in) - TOUTES LES SECTIONS
    const revealElements = document.querySelectorAll(
        '.service-category, .service-card, .project-card, .about-card, .skill, .section-title'
    );
    
    function revealOnScroll() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Ajouter les styles de notification et de navigation mobile
    const style = document.createElement('style');
    style.textContent = `
        .custom-notification {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: white;
            padding: 15px 25px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            border-left: 4px solid;
        }
        .custom-notification.success {
            border-left-color: #00b894;
        }
        .custom-notification.success i {
            color: #00b894;
        }
        .custom-notification.error {
            border-left-color: #d63031;
        }
        .custom-notification.error i {
            color: #d63031;
        }
        .custom-notification.show {
            transform: translateX(0);
        }
        header.scrolled {
            background: rgba(0,0,0,0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }
        .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #0a0a0a;
            padding: 20px;
            gap: 15px;
            text-align: center;
            z-index: 100;
        }
        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
            .menu-toggle {
                display: block;
            }
        }
        @media (min-width: 769px) {
            .menu-toggle {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Appliquer reveal au scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    
    // 8. CHANGEMENT DYNAMIQUE DE L'ANNÉE DANS LE FOOTER
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `© ${currentYear} - Tous droits réservés`;
    }
    
    // 9. EFFET DE TAPIS SOURIS SUR LE HERO (optionnel - effet de brillance)
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', function(e) {
            const { clientX, clientY } = e;
            const { left, top, width, height } = hero.getBoundingClientRect();
            const x = (clientX - left) / width;
            const y = (clientY - top) / height;
            
            hero.style.setProperty('--mouse-x', x);
            hero.style.setProperty('--mouse-y', y);
        });
    }

    // 10. GESTION DU CHAT / COMMENTAIRES
    const chatForm = document.getElementById('chatForm');
    const chatNameInput = document.getElementById('chatName');
    const chatMessageInput = document.getElementById('chatMessage');
    const messagesDisplay = document.getElementById('messagesDisplay');
    const charCount = document.querySelector('.char-count');
    
    // Charger les messages depuis localStorage
    function loadMessages() {
        const storedMessages = localStorage.getItem('chatMessages');
        const messages = storedMessages ? JSON.parse(storedMessages) : [];
        displayMessages(messages);
    }
    
    // Afficher les messages
    function displayMessages(messages) {
        messagesDisplay.innerHTML = '';
        
        if (messages.length === 0) {
            messagesDisplay.innerHTML = `
                <div class="welcome-message">
                    <i class="fas fa-comments"></i>
                    <p>Aucun commentaire pour le moment. Soyez le premier à commenter ! 💬</p>
                </div>
            `;
        } else {
            messages.forEach((msg, index) => {
                const messageEl = document.createElement('div');
                messageEl.className = 'chat-message';
                messageEl.innerHTML = `
                    <div class="chat-message-header">
                        <span class="chat-message-name"><i class="fas fa-user-circle" style="margin-right: 8px;"></i>${msg.name}</span>
                        <span class="chat-message-time">${msg.time}</span>
                    </div>
                    <div class="chat-message-text">${msg.text}</div>
                `;
                messagesDisplay.appendChild(messageEl);
            });
            // Scroll vers le dernier message
            messagesDisplay.scrollTop = messagesDisplay.scrollHeight;
        }
    }
    
    // Ajouter un message
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = chatNameInput.value.trim();
            const text = chatMessageInput.value.trim();
            
            // Validation
            if (!name) {
                showNotification('Veuillez entrer votre nom', 'error');
                return;
            }
            
            if (!text) {
                showNotification('Veuillez écrire un commentaire', 'error');
                return;
            }
            
            // Créer le message
            const now = new Date();
            const time = now.toLocaleTimeString('fr-FR', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false
            });
            
            const message = {
                name: name,
                text: text,
                time: time
            };
            
            // Récupérer les messages existants
            let messages = [];
            const storedMessages = localStorage.getItem('chatMessages');
            if (storedMessages) {
                messages = JSON.parse(storedMessages);
            }
            
            // Ajouter le nouveau message
            messages.push(message);
            
            // Limiter à 50 derniers messages
            if (messages.length > 50) {
                messages = messages.slice(-50);
            }
            
            // Sauvegarder dans localStorage
            localStorage.setItem('chatMessages', JSON.stringify(messages));
            
            // Afficher les messages
            displayMessages(messages);
            
            // Réinitialiser le formulaire
            chatForm.reset();
            charCount.textContent = '0/500';
            
            // Notification de succès
            showNotification('Commentaire publié ! ', 'success');
        });
        
        // Compteur de caractères
        if (chatMessageInput) {
            chatMessageInput.addEventListener('input', function() {
                const length = this.value.length;
                charCount.textContent = `${length}/500`;
            });
        }
    }
    
    // Charger les messages au démarrage
    loadMessages();
});