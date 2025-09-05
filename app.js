// Sensgrow Website JavaScript - Final Fixed Version

// Application Data
const projectsData = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with payment integration",
        category: "Web Dev",
        technologies: ["React", "Node.js", "MongoDB"]
    },
    {
        id: 2,
        title: "AI Chatbot System",
        description: "Intelligent customer service chatbot with NLP capabilities",
        category: "AI/ML",
        technologies: ["Python", "TensorFlow", "Flask"]
    },
    {
        id: 3,
        title: "Inventory Management API",
        description: "RESTful API for inventory tracking and management",
        category: "Backend",
        technologies: ["Node.js", "Express", "PostgreSQL"]
    },
    {
        id: 4,
        title: "Data Analytics Dashboard",
        description: "Interactive dashboard for business intelligence",
        category: "Web Dev",
        technologies: ["React", "D3.js", "Python"]
    },
    {
        id: 5,
        title: "Mobile App Backend",
        description: "Scalable backend infrastructure for mobile applications",
        category: "Backend",
        technologies: ["Express", "Redis", "AWS"]
    },
    {
        id: 6,
        title: "Predictive Analytics Model",
        description: "Machine learning model for sales forecasting",
        category: "AI/ML",
        technologies: ["Python", "Scikit-learn", "Pandas"]
    }
];

// Chatbot responses system
const chatbotResponses = {
    services: {
        keywords: ["service", "services", "what do you do", "offerings", "solutions"],
        response: "We offer four main services: Web Development for modern websites and applications, Software Solutions for custom business needs, AI/ML Development for intelligent systems, and Business Consulting for strategic technology guidance. Which service interests you most?"
    },
    contact: {
        keywords: ["contact", "reach", "email", "phone", "address", "get in touch"],
        response: "You can reach us through our contact form on this website, or feel free to fill out the form with your details and message. We typically respond within 24 hours!"
    },
    projects: {
        keywords: ["project", "projects", "portfolio", "work", "examples", "case studies"],
        response: "We've completed various projects including e-commerce platforms, AI chatbot systems, inventory management APIs, and data analytics dashboards. Check out our Projects section above to see our full portfolio with filtering options!"
    },
    about: {
        keywords: ["about", "company", "who are you", "background", "history"],
        response: "Sensgrow is a leading technology company focused on empowering businesses through innovative software solutions, web development, and AI-powered applications. We help companies transform digitally and achieve their goals with cutting-edge technology."
    },
    pricing: {
        keywords: ["price", "pricing", "cost", "budget", "quote", "estimate"],
        response: "Our pricing varies based on project scope and requirements. We offer competitive rates for all our services. Please use the contact form to discuss your specific needs, and we'll provide a detailed quote tailored to your project."
    },
    technology: {
        keywords: ["technology", "tech", "stack", "tools", "programming", "languages"],
        response: "We work with modern technologies including React, Node.js, Python, MongoDB, PostgreSQL, TensorFlow, and cloud platforms like AWS. Our team stays updated with the latest tech trends to deliver cutting-edge solutions."
    }
};

// Global application state
let currentTheme = 'light';
let currentFilter = 'all';
let isMenuOpen = false;
let isChatOpen = false;

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    console.log('Starting Sensgrow application initialization...');
    
    // Initialize all systems with error handling
    try {
        initializeThemeSystem();
        initializeNavigation();
        initializeMobileMenu();
        initializeProjects();
        initializeContactForm();
        initializeChatbot();
        initializeAnimations();
        initializeScrollEffects();
        
        console.log('✅ All systems initialized successfully');
    } catch (error) {
        console.error('❌ Error during initialization:', error);
    }
}

// Theme System
function initializeThemeSystem() {
    console.log('🎨 Initializing theme system...');
    
    // Get saved theme
    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('sensgrow-theme') || 'light';
    } catch (e) {
        console.log('LocalStorage not available, using default theme');
    }
    
    currentTheme = savedTheme;
    applyTheme(currentTheme);
    
    // Set up theme toggle button
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Remove any existing listeners
        themeToggle.replaceWith(themeToggle.cloneNode(true));
        const newThemeToggle = document.getElementById('theme-toggle');
        
        newThemeToggle.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            console.log('🎨 Theme toggle clicked');
            toggleTheme();
        });
        
        updateThemeIcon();
        console.log('✅ Theme toggle button initialized');
    } else {
        console.error('❌ Theme toggle button not found');
    }
}

function toggleTheme() {
    console.log('🎨 Toggling theme from', currentTheme);
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    applyTheme(currentTheme);
    updateThemeIcon();
    
    // Save theme preference
    try {
        localStorage.setItem('sensgrow-theme', currentTheme);
    } catch (e) {
        console.log('Could not save theme preference');
    }
    
    console.log('✅ Theme toggled to:', currentTheme);
}

function applyTheme(theme) {
    console.log('🎨 Applying theme:', theme);
    
    const html = document.documentElement;
    const body = document.body;
    
    // Set data attributes
    html.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);
    
    // Apply theme class for immediate effect
    body.className = body.className.replace(/theme-\w+/g, '');
    body.classList.add(`theme-${theme}`);
    
    // Force CSS custom property updates
    if (theme === 'dark') {
        html.style.setProperty('--theme-background', 'var(--color-charcoal-700)');
        html.style.setProperty('--theme-surface', 'var(--color-charcoal-800)');
        html.style.setProperty('--theme-text', 'var(--color-gray-200)');
        html.style.setProperty('--theme-text-secondary', 'rgba(167, 169, 169, 0.7)');
        html.style.setProperty('--theme-primary', 'var(--color-teal-300)');
        html.style.setProperty('--theme-card-bg', 'var(--color-charcoal-800)');
        html.style.setProperty('--theme-border', 'rgba(119, 124, 124, 0.3)');
        
        // Update navbar background for dark mode
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.style.background = 'rgba(31, 33, 33, 0.95)';
        }
    } else {
        html.style.setProperty('--theme-background', 'var(--color-cream-50)');
        html.style.setProperty('--theme-surface', 'var(--color-cream-100)');
        html.style.setProperty('--theme-text', 'var(--color-slate-900)');
        html.style.setProperty('--theme-text-secondary', 'var(--color-slate-500)');
        html.style.setProperty('--theme-primary', '#3B82F6');
        html.style.setProperty('--theme-card-bg', '#ffffff');
        html.style.setProperty('--theme-border', 'rgba(94, 82, 64, 0.2)');
        
        // Update navbar background for light mode
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }
    
    console.log('✅ Theme applied successfully');
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
        console.log('✅ Theme icon updated');
    }
}

// Navigation System
function initializeNavigation() {
    console.log('🧭 Initializing navigation...');
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                console.log('🧭 Navigating to:', targetId);
                scrollToSection(targetId);
            }
            
            if (isMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // Scroll event listener
    window.addEventListener('scroll', debounce(updateActiveNavLink, 10));
    
    console.log('✅ Navigation initialized');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    
    if (section) {
        const offsetTop = section.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        console.log('✅ Scrolled to section:', sectionId);
    } else {
        console.error('❌ Section not found:', sectionId);
    }
}

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    let current = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu System
function initializeMobileMenu() {
    console.log('📱 Initializing mobile menu...');
    
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
        console.log('✅ Mobile menu initialized');
    }
}

function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        isMenuOpen = !isMenuOpen;
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    }
}

// Projects System
function initializeProjects() {
    console.log('📁 Initializing projects...');
    
    renderProjects('all');
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const filter = this.getAttribute('data-filter');
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            renderProjects(filter);
        });
    });
    
    console.log('✅ Projects system initialized');
}

function renderProjects(filter) {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    const filteredProjects = filter === 'all' 
        ? projectsData 
        : projectsData.filter(project => project.category === filter);

    projectsGrid.innerHTML = '';
    
    filteredProjects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card fade-in';
        
        const techTags = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">${techTags}</div>
        `;
        
        projectsGrid.appendChild(card);
    });

    setTimeout(() => {
        projectsGrid.querySelectorAll('.project-card').forEach(card => {
            card.classList.add('visible');
        });
    }, 100);
}

// Contact Form System
function initializeContactForm() {
    console.log('📧 Initializing contact form...');
    
    const form = document.getElementById('contact-form');
    if (!form) {
        console.error('❌ Contact form not found');
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('📧 Form submitted');
        
        if (validateContactForm(form)) {
            submitContactForm(form);
        }
    });
    
    console.log('✅ Contact form initialized');
}

function validateContactForm(form) {
    const formData = new FormData(form);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    
    // Clear previous errors
    form.querySelectorAll('.field-error').forEach(error => error.remove());
    
    let isValid = true;
    
    if (!name || name.length < 2) {
        showFieldError('name', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    if (!email || !isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field?.closest('.form-group');
    
    if (formGroup) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem;';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
        
        field.style.borderColor = '#ef4444';
    }
}

function submitContactForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    submitBtn.classList.add('loading');
    
    console.log('📧 Submitting form...');
    
    // Simulate form submission
    setTimeout(() => {
        console.log('📧 Form submitted successfully');
        
        // Show success message
        showSuccessMessage(form);
        
        // Reset form
        form.reset();
        form.querySelectorAll('.field-error').forEach(error => error.remove());
        form.querySelectorAll('.form-control').forEach(input => {
            input.style.borderColor = '';
        });
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('loading');
        
    }, 2000);
}

function showSuccessMessage(form) {
    // Remove existing success message
    const existing = form.querySelector('.success-message');
    if (existing) {
        existing.remove();
    }
    
    // Create new success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background: #10b981;
        color: white;
        padding: 16px;
        border-radius: 8px;
        margin-bottom: 16px;
        text-align: center;
        font-weight: 500;
        animation: slideInDown 0.3s ease-out;
    `;
    successDiv.textContent = '✅ Thank you! Your message has been sent successfully. We will get back to you soon.';
    
    // Insert at the top of the form
    form.insertBefore(successDiv, form.firstChild);
    
    console.log('✅ Success message displayed');
    
    // Remove after 5 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Chatbot System
function initializeChatbot() {
    console.log('🤖 Initializing chatbot...');
    
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatSend = document.getElementById('chat-send');
    const chatInput = document.getElementById('chat-input');
    
    if (chatToggle) {
        chatToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🤖 Chat toggle clicked');
            toggleChatWindow();
        });
        console.log('✅ Chat toggle initialized');
    } else {
        console.error('❌ Chat toggle not found');
    }
    
    if (chatClose) {
        chatClose.addEventListener('click', function(e) {
            e.preventDefault();
            closeChatWindow();
        });
    }
    
    if (chatSend) {
        chatSend.addEventListener('click', function(e) {
            e.preventDefault();
            sendChatMessage();
        });
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }
    
    // Set initial timestamp
    const initialTime = document.getElementById('initial-time');
    if (initialTime) {
        initialTime.textContent = getCurrentTime();
    }
    
    console.log('✅ Chatbot initialized');
}

function toggleChatWindow() {
    const chatWindow = document.getElementById('chat-window');
    if (!chatWindow) {
        console.error('❌ Chat window not found');
        return;
    }
    
    isChatOpen = !isChatOpen;
    console.log('🤖 Chat window toggled, open:', isChatOpen);
    
    if (isChatOpen) {
        chatWindow.classList.remove('hidden');
        chatWindow.style.display = 'flex';
        
        // Focus input after showing
        setTimeout(() => {
            const chatInput = document.getElementById('chat-input');
            if (chatInput) {
                chatInput.focus();
            }
        }, 100);
    } else {
        closeChatWindow();
    }
}

function closeChatWindow() {
    const chatWindow = document.getElementById('chat-window');
    if (chatWindow) {
        chatWindow.classList.add('hidden');
        chatWindow.style.display = 'none';
        isChatOpen = false;
        console.log('🤖 Chat window closed');
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chat-input');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    console.log('🤖 Sending message:', message);
    
    // Add user message
    addChatMessage('user', message);
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate bot response
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateBotResponse(message);
        addChatMessage('bot', response);
    }, 1000 + Math.random() * 1000);
}

function addChatMessage(type, content) {
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-content">${content}</div>
        <div class="message-time">${getCurrentTime()}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    console.log(`🤖 Added ${type} message`);
}

function generateBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for keyword matches
    for (const [category, data] of Object.entries(chatbotResponses)) {
        if (data.keywords && data.keywords.some(keyword => lowerMessage.includes(keyword))) {
            console.log('🤖 Matched category:', category);
            return data.response;
        }
    }
    
    // Default response
    return "Thank you for your question! I can help you learn about our services, projects, pricing, contact information, or technology stack. What would you like to know more about?";
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = `
        <div style="color: #626c71; font-size: 0.875rem; display: flex; align-items: center; gap: 8px; padding: 8px;">
            Bot is typing
            <div class="typing-dots" style="display: flex; gap: 2px;">
                <span style="width: 4px; height: 4px; background: #626c71; border-radius: 50%; animation: typing 1.4s infinite ease-in-out;"></span>
                <span style="width: 4px; height: 4px; background: #626c71; border-radius: 50%; animation: typing 1.4s infinite ease-in-out; animation-delay: 0.2s;"></span>
                <span style="width: 4px; height: 4px; background: #626c71; border-radius: 50%; animation: typing 1.4s infinite ease-in-out; animation-delay: 0.4s;"></span>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Animation System
function initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .stat, .about-text').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

function initializeScrollEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroIllustration = document.querySelector('.hero-illustration');
        
        if (heroIllustration) {
            heroIllustration.style.transform = `translateY(${scrolled * -0.05}px)`;
        }
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Event Listeners
window.addEventListener('resize', debounce(function() {
    if (window.innerWidth > 768 && isMenuOpen) {
        toggleMobileMenu();
    }
}, 250));

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (isMenuOpen) toggleMobileMenu();
        if (isChatOpen) closeChatWindow();
    }
});

// Make functions globally available
window.scrollToSection = scrollToSection;

console.log('🚀 Sensgrow application ready!');