class EntertainmentHub {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupSearch();
        this.animateOnLoad();
    }

    setupEventListeners() {
        // Navigation buttons
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleCategoryFilter(e.target.dataset.category);
                this.setActiveNav(e.target);
            });
        });

        // Link cards hover effects
        const linkCards = document.querySelectorAll('.link-card');
        linkCards.forEach(card => {
            card.addEventListener('mouseenter', this.handleCardHover);
            card.addEventListener('mouseleave', this.handleCardLeave);
        });
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
    }

    handleCategoryFilter(category) {
        const sections = document.querySelectorAll('.category-section');
        
        sections.forEach(section => {
            if (category === 'all' || section.dataset.category === category) {
                section.classList.remove('hidden');
                // Add animation class
                section.classList.add('fade-in-up');
                setTimeout(() => {
                    section.classList.remove('fade-in-up');
                }, 600);
            } else {
                section.classList.add('hidden');
            }
        });
    }

    setActiveNav(activeBtn) {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    handleSearch(query) {
        const linkCards = document.querySelectorAll('.link-card');
        const sections = document.querySelectorAll('.category-section');
        
        if (!query.trim()) {
            // Show all cards and sections
            linkCards.forEach(card => {
                card.style.display = 'block';
            });
            sections.forEach(section => {
                section.style.display = 'block';
            });
            return;
        }

        const lowerQuery = query.toLowerCase();
        
        sections.forEach(section => {
            const cards = section.querySelectorAll('.link-card');
            let hasVisibleCards = false;
            
            cards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const description = card.querySelector('.card-description').textContent.toLowerCase();
                
                if (title.includes(lowerQuery) || description.includes(lowerQuery)) {
                    card.style.display = 'block';
                    hasVisibleCards = true;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Hide section if no cards are visible
            section.style.display = hasVisibleCards ? 'block' : 'none';
        });
    }

    handleCardHover(e) {
        const card = e.currentTarget;
        const status = card.querySelector('.card-status');
        
        // Add glowing effect to status indicator
        status.style.textShadow = '0 0 10px currentColor';
        status.style.transform = 'scale(1.2)';
        status.style.transition = 'all 0.3s ease';
    }

    handleCardLeave(e) {
        const card = e.currentTarget;
        const status = card.querySelector('.card-status');
        
        // Remove glowing effect
        status.style.textShadow = 'none';
        status.style.transform = 'scale(1)';
    }

    animateOnLoad() {
        // Animate category sections on page load
        const sections = document.querySelectorAll('.category-section');
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.classList.add('fade-in-up');
                setTimeout(() => {
                    section.classList.remove('fade-in-up');
                }, 600);
            }, index * 200);
        });

        // Add typing effect to logo
        this.typeWriter();
    }

    typeWriter() {
        const logoText = document.querySelector('.logo-text');
        const text = 'NEXUS';
        let i = 0;
        
        logoText.textContent = '';
        
        function typeChar() {
            if (i < text.length) {
                logoText.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, 150);
            }
        }
        
        typeChar();
    }

    // Utility method to add more platforms dynamically
    addPlatform(category, platformData) {
        const section = document.querySelector(`[data-category="${category}"]`);
        if (!section) return;
        
        const linksGrid = section.querySelector('.links-grid');
        const linkCard = this.createLinkCard(platformData);
        
        linksGrid.appendChild(linkCard);
        
        // Add event listeners to new card
        linkCard.addEventListener('mouseenter', this.handleCardHover);
        linkCard.addEventListener('mouseleave', this.handleCardLeave);
    }

    createLinkCard(data) {
        const card = document.createElement('a');
        card.href = data.url;
        card.target = '_blank';
        card.className = 'link-card';
        
        card.innerHTML = `
            <div class="card-header">
                <span class="card-title">${data.title}</span>
                <span class="card-status">●</span>
            </div>
            <p class="card-description">${data.description}</p>
        `;
        
        return card;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const hub = new EntertainmentHub();
    
    // Add some Easter eggs
    let konamiCode = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated
                document.body.style.filter = 'invert(1)';
                setTimeout(() => {
                    document.body.style.filter = 'none';
                }, 2000);
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add random glitch effect occasionally
    setInterval(() => {
        if (Math.random() < 0.05) { // 5% chance every interval
            const cards = document.querySelectorAll('.link-card');
            const randomCard = cards[Math.floor(Math.random() * cards.length)];
            
            randomCard.style.transform = 'translateX(2px)';
            setTimeout(() => {
                randomCard.style.transform = 'translateX(-2px)';
                setTimeout(() => {
                    randomCard.style.transform = 'translateX(0)';
                }, 50);
            }, 50);
        }
    }, 3000);
});

// Add some console art for developers
console.log(`
███╗   ██╗███████╗██╗  ██╗██╗   ██╗███████╗
████╗  ██║██╔════╝╚██╗██╔╝██║   ██║██╔════╝
██╔██╗ ██║█████╗   ╚███╔╝ ██║   ██║███████╗
██║╚██╗██║██╔══╝   ██╔██╗ ██║   ██║╚════██║
██║ ╚████║███████╗██╔╝ ██╗╚██████╔╝███████║
╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝

Welcome to NEXUS Entertainment Hub!
Built with pure HTML, CSS, and JavaScript.
`);