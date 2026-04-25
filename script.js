/**
 * Damini Mehta Portfolio Script
 * Features: Typing Effect, Scroll Animations, Anti-gravity Particles
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. TYPING EFFECT
    // =========================================
    const typingText = document.getElementById('typing-text');
    const professions = [
        "Data Science Enthusiast",
        "Web Developer",
        "System Automation Learner",
        "Problem Solver"
    ];
    
    let charIndex = 0;
    let professionIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentProfession = professions[professionIndex];
        
        if (isDeleting) {
            typingText.textContent = currentProfession.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingText.textContent = currentProfession.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentProfession.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();

    // =========================================
    // 2. STICKY NAVBAR & SCROLL TOP
    // =========================================
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
            scrollTopBtn.style.display = 'flex';
        } else {
            navbar.classList.remove('sticky');
            scrollTopBtn.style.display = 'none';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =========================================
    // 3. MOBILE MENU TOGGLE
    // =========================================
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuBtn.classList.toggle('toggle');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.classList.remove('toggle');
        });
    });

    // =========================================
    // 4. REVEAL ON SCROLL (Intersection Observer)
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // =========================================
    // 5. ANTI-GRAVITY BACKGROUND PARTICLES
    // =========================================
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 20;

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 5px and 20px
        const size = Math.random() * 15 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random horizontal position
        particle.style.left = `${Math.random() * 100}vw`;
        
        // Random animation duration between 10s and 25s
        const duration = Math.random() * 15 + 10;
        particle.style.animationDuration = `${duration}s`;
        
        // Random delay
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        // Random opacity
        particle.style.opacity = Math.random() * 0.2 + 0.05;

        particlesContainer.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
            createParticle();
        }, (duration + 5) * 1000);
    }

    for (let i = 0; i < particleCount; i++) {
        setTimeout(createParticle, i * 500);
    }

    // =========================================
    // 6. FORM SUBMISSION (Mockup)
    // =========================================
    // =========================================
    // 7. DYNAMIC PROJECTS & FILTERING
    // =========================================
    const projects = [
        {
            id: 'ai-summ',
            title: 'AI IntelliSum',
            tagline: 'Advanced AI Text Summarizer',
            category: 'ai',
            tags: ['AI', 'NLP', 'JavaScript'],
            desc: 'A robust text summarization tool that uses keyword frequency analysis and natural language processing techniques to condense long articles into concise summaries.',
            features: [
                'Automated keyword extraction',
                'Custom summary length control',
                'Real-time processing',
                'Copy to clipboard functionality',
                'History of recent summaries'
            ],
            stack: ['HTML5', 'CSS3 (Glassmorphism)', 'Vanilla JS', 'Regex NLP'],
            github: 'https://github.com/Techdamini/AI-IntelliSum',
            live: '#',
            demoType: 'ai-summ'
        },
        {
            id: 'electro-store',
            title: 'ElectroStore Pro',
            tagline: 'Premium eCommerce Experience',
            category: 'web',
            tags: ['Web', 'eCommerce', 'UX'],
            desc: 'A high-performance electronics marketplace featuring a dynamic shopping cart, product filtering, and a sleek glassmorphism UI designed for maximum conversion.',
            features: [
                'Interactive shopping cart system',
                'Category-based product filtering',
                'Real-time total calculations',
                'Product quick view modal',
                'Responsive grid layout'
            ],
            stack: ['JavaScript ES6', 'CSS Variables', 'LocalStorage', 'Flexbox/Grid'],
            github: 'https://github.com/Techdamini/ElectroStore',
            live: '#',
            demoType: 'electro-store'
        },
        {
            id: 'zen-task',
            title: 'ZenTask Manager',
            tagline: 'Productivity Simplified',
            category: 'apps',
            tags: ['Apps', 'Tool', 'Productivity'],
            desc: 'A professional task management application with priority leveling, status tracking, and persistent storage using browser capabilities.',
            features: [
                'Task CRUD operations',
                'Priority & Status tagging',
                'Local data persistence',
                'Drag & Drop organization feel',
                'Productivity analytics'
            ],
            stack: ['JavaScript', 'LocalStorage API', 'Animate.css', 'SVG Icons'],
            github: 'https://github.com/Techdamini/ZenTask',
            live: '#',
            demoType: 'zen-task'
        },
        {
            id: 'sky-pulse',
            title: 'SkyPulse Weather',
            tagline: 'Real-time Atmospheric Insights',
            category: 'apps',
            tags: ['Apps', 'API', 'Data'],
            desc: 'A sophisticated weather dashboard providing real-time data, 5-day forecasts, and dynamic background changes based on weather conditions.',
            features: [
                'City search functionality',
                'Detailed weather metrics (Humidity, UV, etc.)',
                'Interactive 5-day forecast',
                'Dynamic UI themes',
                'Unit conversion (C/F)'
            ],
            stack: ['OpenWeather API (Mocked)', 'Chart.js', 'Moment.js', 'CSS Gradients'],
            github: 'https://github.com/Techdamini/SkyPulse',
            live: '#',
            demoType: 'sky-pulse'
        },
        {
            id: 'finance-flow',
            title: 'FinanceFlow Tracker',
            tagline: 'Visual Expense Management',
            category: 'apps',
            tags: ['Apps', 'Charts', 'Finance'],
            desc: 'A personal finance tool that helps users track expenses, visualize spending habits through interactive charts, and manage monthly budgets.',
            features: [
                'Income/Expense logging',
                'Visual spending charts',
                'Budget goal tracking',
                'Transaction history',
                'Data export capability'
            ],
            stack: ['JavaScript', 'Chart.js Library', 'LocalStorage', 'CSS3 Animations'],
            github: 'https://github.com/Techdamini/FinanceFlow',
            live: '#',
            demoType: 'finance-flow'
        },
        {
            id: 'nova-saas',
            title: 'NovaSaaS Platform',
            tagline: 'Modern Enterprise Solution',
            category: 'web',
            tags: ['Web', 'SaaS', 'UI'],
            desc: 'A high-end SaaS landing page featuring complex scroll-triggered animations, interactive pricing plans, and a premium aesthetic.',
            features: [
                'Smooth scroll interactions',
                'Interactive pricing toggles',
                'Glassmorphism components',
                'Animated feature sections',
                'High-conversion CTA sections'
            ],
            stack: ['AOS Library Style', 'CSS Keyframes', 'Intersect Observer', 'SVG'],
            github: 'https://github.com/Techdamini/NovaSaaS',
            live: '#',
            demoType: 'nova-saas'
        }
    ];

    const projectGrid = document.querySelector('.projects-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProjects(category = 'all') {
        projectGrid.innerHTML = '';
        const filtered = category === 'all' ? projects : projects.filter(p => p.category === category);

        filtered.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card reveal active';
            card.setAttribute('data-id', project.id);
            
            // Generate visual placeholder or image
            let bgGradient = 'linear-gradient(45deg, #191919, #2b2b2b)';
            let icon = 'fa-rocket';
            
            if(project.category === 'ai') { bgGradient = 'linear-gradient(45deg, #bc13fe, #00f7ff)'; icon = 'fa-robot'; }
            if(project.category === 'web') { bgGradient = 'linear-gradient(45deg, #3b82f6, #1d4ed8)'; icon = 'fa-globe'; }
            if(project.category === 'apps') { bgGradient = 'linear-gradient(45deg, #10b981, #059669)'; icon = 'fa-mobile-alt'; }

            card.innerHTML = `
                <div class="project-img">
                    <div class="img-overlay">
                        <div class="project-links">
                            <button class="view-project-btn" onclick="openProjectModal('${project.id}')">
                                <i class="fas fa-eye"></i> View Full Demo
                            </button>
                        </div>
                    </div>
                    <div class="placeholder-img" style="background: ${bgGradient}">
                        <i class="fas ${icon}"></i>
                    </div>
                </div>
                <div class="project-info">
                    <span class="tags">${project.tags.join(' • ')}</span>
                    <h3>${project.title}</h3>
                    <p>${project.tagline}</p>
                </div>
            `;
            projectGrid.appendChild(card);
        });
    }

    // Initial Render
    renderProjects();

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });

    // =========================================
    // 8. MODAL & DEMO LOGIC
    // =========================================
    window.openProjectModal = function(id) {
        const project = projects.find(p => p.id === id);
        if(!project) return;

        const modal = document.getElementById('project-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalTagline = document.getElementById('modal-tagline');
        const modalDesc = document.getElementById('modal-tab-content');
        const githubLink = document.getElementById('modal-github');
        const liveLink = document.getElementById('modal-live');

        modalTitle.textContent = project.title;
        modalTagline.textContent = project.tagline;
        githubLink.href = project.github;
        liveLink.href = project.live;

        // Default tab: Description
        showTab('desc', project);

        // Tab Switching
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.onclick = () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                showTab(btn.dataset.tab, project);
            };
            if(btn.dataset.tab === 'desc') btn.classList.add('active');
            else btn.classList.remove('active');
        });

        // Demo Injection
        injectDemo(project.demoType);

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    function showTab(type, project) {
        const container = document.getElementById('modal-tab-content');
        if(type === 'desc') {
            container.innerHTML = `<p>${project.desc}</p>`;
        } else if(type === 'features') {
            container.innerHTML = `<ul>${project.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}</ul>`;
        } else if(type === 'stack') {
            container.innerHTML = `<div class="tech-stack-modal">${project.stack.map(s => `<span>${s}</span>`).join('')}</div>`;
        }
    }

    const closeModal = document.querySelector('.close-modal');
    if(closeModal) {
        closeModal.onclick = () => {
            document.getElementById('project-modal').style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    window.onclick = (event) => {
        const modal = document.getElementById('project-modal');
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // =========================================
    // 9. FUNCTIONAL DEMO INJECTORS
    // =========================================
    function injectDemo(type) {
        const container = document.getElementById('demo-container');
        container.innerHTML = ''; // Clear

        switch(type) {
            case 'ai-summ':
                container.innerHTML = `
                    <div class="demo-ai">
                        <h4>AI Text Summarizer</h4>
                        <textarea id="ai-input" placeholder="Paste your long text here..."></textarea>
                        <button class="btn btn-primary" onclick="runAiDemo()">Summarize Now</button>
                        <div id="ai-output" class="ai-output">Summary will appear here...</div>
                    </div>
                `;
                break;
            case 'electro-store':
                container.innerHTML = `
                    <div class="demo-store">
                        <div class="store-header">
                            <h4>ElectroStore Hub</h4>
                            <div class="cart-icon"><i class="fas fa-shopping-cart"></i> <span id="cart-count">0</span></div>
                        </div>
                        <div class="product-item">
                            <div class="prod-img"></div>
                            <div class="prod-info">
                                <h5>Premium Headphone</h5>
                                <p>$299.00</p>
                                <button onclick="addToCartDemo(299)">Add to Cart</button>
                            </div>
                        </div>
                        <div id="cart-msg" class="cart-msg"></div>
                    </div>
                `;
                break;
            case 'zen-task':
                container.innerHTML = `
                    <div class="demo-tasks">
                        <h4>Task Flow</h4>
                        <div class="task-input">
                            <input type="text" id="task-val" placeholder="New task...">
                            <button onclick="addTaskDemo()">Add</button>
                        </div>
                        <ul id="task-list-demo"></ul>
                    </div>
                `;
                break;
            case 'sky-pulse':
                container.innerHTML = `
                    <div class="demo-weather">
                        <div class="weather-card-demo">
                            <h4>London, UK</h4>
                            <div class="temp-demo">18°C</div>
                            <p>Partly Cloudy</p>
                            <div class="weather-details">
                                <span><i class="fas fa-droplet"></i> 65%</span>
                                <span><i class="fas fa-wind"></i> 12km/h</span>
                            </div>
                        </div>
                    </div>
                `;
                break;
            case 'finance-flow':
                container.innerHTML = `
                    <div class="demo-finance">
                        <h4>Expense Analytics</h4>
                        <div class="balance-display">
                            <span>Balance: $4,250</span>
                        </div>
                        <div class="chart-mock">
                            <div class="bar" style="height: 40%"></div>
                            <div class="bar" style="height: 70%"></div>
                            <div class="bar" style="height: 50%"></div>
                            <div class="bar active" style="height: 90%"></div>
                        </div>
                        <p style="font-size: 10px; opacity: 0.7; text-align: center;">Simulated visual data</p>
                    </div>
                `;
                break;
            case 'nova-saas':
                container.innerHTML = `
                    <div class="demo-saas">
                        <h4>Nova Platform Preview</h4>
                        <div class="pricing-card">
                            <h6>Pro Plan</h6>
                            <p class="price">$49<span>/mo</span></p>
                            <ul style="text-align: left; font-size: 12px;">
                                <li><i class="fas fa-check"></i> Unlimited Nodes</li>
                                <li><i class="fas fa-check"></i> AI Integration</li>
                            </ul>
                            <button class="btn btn-primary" style="padding: 10px; width: 100%;">Get Started</button>
                        </div>
                    </div>
                `;
                break;
        }
    }

    // =========================================
    // 10. DEMO FUNCTIONS (REAL LOGIC)
    // =========================================
    window.runAiDemo = function() {
        const input = document.getElementById('ai-input').value;
        const output = document.getElementById('ai-output');
        if(!input) { output.innerHTML = "Please enter some text first."; return; }
        
        output.innerHTML = "Processing with AI...";
        setTimeout(() => {
            const summary = input.split(' ').slice(0, 15).join(' ') + "... [Summarized for efficiency]";
            output.innerHTML = `<strong>Summary:</strong> <br> ${summary}`;
        }, 1000);
    };

    let cartCount = 0;
    window.addToCartDemo = function(price) {
        cartCount++;
        document.getElementById('cart-count').textContent = cartCount;
        const msg = document.getElementById('cart-msg');
        msg.textContent = `Product added! Total: $${cartCount * price}`;
        msg.style.opacity = '1';
        setTimeout(() => msg.style.opacity = '0', 2000);
    };

    window.addTaskDemo = function() {
        const inp = document.getElementById('task-val');
        if(!inp.value) return;
        const li = document.createElement('li');
        li.innerHTML = `${inp.value} <i class="fas fa-trash" onclick="this.parentElement.remove()"></i>`;
        document.getElementById('task-list-demo').appendChild(li);
        inp.value = '';
    };

});
