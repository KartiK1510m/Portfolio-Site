class Portfolio{
    constructor(){
        this.currentPage = 'home';
        this.init();
    }

    init(){
        this.bindEvents();
        this.initTheme();
        this.initScrollReveal();
    }

    bindEvents() {
        document.querySelectorAll('.nav-icon[data-page]').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchPage(e.target.closest('.nav-icon').dataset.page));
        });

        document.querySelector('.theme-toggle').addEventListener('click', () => this.toggleTheme());


        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => this.openProject(card));
        });
        
        const projectModal = document.getElementById('projectModal');
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal || e.target.closest('.project-close, .project-link')) this.closeProjectModal();
        });

        document.querySelectorAll('.certificate-item[data-cert]').forEach(cert => {
            cert.addEventListener('click', () => this.openCertificate(cert.dataset.cert));
        });


        this.initCertFilters();
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        document.getElementById('certificateModal').addEventListener('click', (e) => {
            if(e.target.id === 'certificateModal') this.closeModal();
        });

        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }


    initCertFilters(){
    const buttons = document.querySelectorAll('.cert-filter');
    const certs = document.querySelectorAll('.certificate-item');
    const matches = (cert, filter) => filter === 'all' || cert.dataset.category === filter;

    buttons.forEach(button => {
        const filter = button.dataset.filter;
        const count = [...certs].filter(cert => matches(cert, filter)).length;
        button.textContent += ` (${count})`;

        button.addEventListener('click', () => {
            buttons.forEach(b => {
                b.classList.toggle('active', b === button);
                b.setAttribute('aria-pressed', b === button);
            });
            certs.forEach(cert => {
                cert.hidden = !matches(cert, filter);
                if (!cert.hidden) cert.classList.add('reveal', 'active');
            });
        });
    });
}



    switchPage(pageId){
        if (pageId === this.currentPage) return;

        document.querySelectorAll('.nav-icon').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

        document.querySelectorAll('.page-container').forEach(page => {
            page.classList.remove('active');
        });

        if (pageId === 'about'){
            this.showPage('about');
            setTimeout(() => {
                this.showPage('skills');

                setTimeout(() => {
                    const aboutSection = document.getElementById('about');
                    if (aboutSection) {
                        aboutSection.scrollIntoView({ behavior:'smooth', block:'start'});
                    }
                }, 100);
            }, 300);
        } else{
            window.scrollTo({top:0, behavior:'smooth'});
            setTimeout(() => this.showPage(pageId), 100);
        }

        this.currentPage = pageId;
        this.announcePageChange(pageId);
    }

    showPage(pageId) {
        const page = document.getElementById(pageId);
        if (page) {
            page.classList.add('active');
            this.triggerScrollReveal(page);
        }
    }

    toggleTheme(){
        const body = document.body;
        const themeIcon = document.querySelector('.theme-toggle i');

        if (body.hasAttribute('data-theme')){
            body.removeAttribute('data-theme');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark')
        } else{
            body.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
    }

    initTheme(){
        const savedTheme = localStorage.getItem('theme');
        const themeIcon = document.querySelector('.theme-toggle i');

        if (savedTheme === 'light') {
            document.body.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-sun';
        }
    }



    openProject(card) {
    const options = [
        ['github', 'GitHub Repo', 'fab fa-github'],
        ['store', 'Chrome Web Store', 'fab fa-chrome'],
        ['live', 'Live Site', 'fas fa-globe']
    ];
    const links = document.getElementById('projectLinks');
    links.innerHTML = '';

    options.forEach(([key, label, icon]) => {
        const url = card.dataset[key];
        if (!url) return;
        const link = document.createElement('a');
        link.className = 'project-link';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.innerHTML = `<i class="${icon}"></i> ${label}`;
        links.appendChild(link);
    });

    if (!links.children.length) {
        this.showNotification('Project demo coming soon!');
        return;
    }
    document.getElementById('projectModalTitle').textContent = card.querySelector('.project-title').textContent;
    document.getElementById('projectModal').style.display = 'block';
}

closeProjectModal() {
    document.getElementById('projectModal').style.display = 'none';
}


    openCertificate(certData) {
        const modal = document.getElementById('certificateModal');
        const modalImage = document.getElementById('modalImage');

        modalImage.src = certData;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            modal.style.opacity = '1';
            modalImage.style.transform = 'scale(1)';
        }, 10);
    }

    closeModal() {
        const modal = document.getElementById('certificateModal');
        const modalImage = document.getElementById('modalImage');

        modal.style.opacity = '0';
        modalImage.style.transform = 'scale(0.8)';

        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }

    initScrollReveal(){
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry =>{
                if(entry.isIntersecting) {
                    entry.target.classList.add('reveal', 'active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.loading, .skill-card, .project-card, .certificate-item').forEach(el => {
            observer.observe(el);
        });
    }

    triggerScrollReveal(container){
        container.querySelectorAll('.loading, .skill-card, .project-card, .certificate-item').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('reveal', 'active');
            }, index * 100);
        });
    }


    handleKeyboard(e) {
        if (e.key === 'Escape') {
            this.closeModal();
            this.closeProjectModal();
        }

        if (e.key >= '1' && e.key <= '5' && !e.ctrlKey && !e.altKey) {
            const pages = ['home', 'about', 'projects', 'certificates', 'contact'];
            const pageIndex = parseInt(e.key) - 1;
            if (pages[pageIndex]) {
                this.switchPage(pages[pageIndex]);
            }
        }
        
        if (e.key.toLowerCase() === 't' && !e.ctrlKey &&!e.altKey) {
            this.toggleTheme();
        }
    }



    announcePageChange(pageName) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.cssText = 'position:absolute; left:-10000px; width:1px; height:1px; overflow:hidden';

        const pageNames = {
            home: 'Home',
            about: 'About',
            projects: 'Projects',
            certificates: 'Certificates',
            contact: 'Contact'
        };


        announcement.textContent = `Navigated to ${pageNames[pageName] || pageName} page`;
        document.body.appendChild(announcement);

        setTimeout(() => document.body.removeChild(announcement), 1000);
    }


    showNotification(message)  {
        const notification = document.createElement('div');
        notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        `;

        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => notification.style.transform = 'translateX(0)', 100);
        setTimeout(() => notification.style.transform = 'translateX(100%)', 3000);
        setTimeout(() => document.body.removeChild(notification), 3500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});

document.addEventListener('visibilitychange', () => {
    if(document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});



