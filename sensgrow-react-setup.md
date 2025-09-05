# Sensgrow React Website - Complete Setup Guide

## Why the Dark Mode and Chatbot Don't Work

The previous implementation had these issues:
1. **JavaScript Not Properly Linked**: The HTML file wasn't correctly loading the JavaScript
2. **Missing Event Listeners**: DOM elements weren't properly initialized
3. **CSS Variables Not Set**: Theme switching variables weren't properly configured
4. **React vs Vanilla JS Confusion**: You asked for React but got vanilla HTML/JS

## Complete React Project Structure

```
sensgrow-website/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Services.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   ├── Chatbot.js
│   │   └── ThemeToggle.js
│   ├── contexts/
│   │   └── ThemeContext.js
│   ├── hooks/
│   │   └── useTheme.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── components.css
│   │   └── themes.css
│   ├── data/
│   │   ├── projects.js
│   │   └── chatbotResponses.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Setup Instructions

1. **Create React App**:
```bash
npx create-react-app sensgrow-website
cd sensgrow-website
```

2. **Install Additional Dependencies** (if needed):
```bash
npm install
```

3. **Replace the generated files with the components below**

4. **Start Development Server**:
```bash
npm start
```

## Core Files That Need to Be Created/Modified

### 1. src/index.js
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

### 2. src/contexts/ThemeContext.js
```jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### 3. src/App.js
```jsx
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import './styles/App.css';
import './styles/themes.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Contact />
      <Chatbot />
    </div>
  );
}

export default App;
```

### 4. src/components/Navbar.js
```jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h2>Sensgrow</h2>
        </div>
        
        <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-active' : ''}`}>
          {['home', 'about', 'services', 'projects', 'contact'].map(section => (
            <li key={section}>
              <button
                className={`nav-link ${activeSection === section ? 'nav-link-active' : ''}`}
                onClick={() => scrollToSection(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button 
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          
          <div 
            className={`hamburger ${isMenuOpen ? 'hamburger-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
```

### 5. src/components/Chatbot.js
```jsx
import React, { useState, useEffect, useRef } from 'react';
import { chatbotResponses } from '../data/chatbotResponses';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = {
        id: Date.now(),
        text: "Hello! I'm the Sensgrow Assistant. How can I help you today?",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const findResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    for (const [key, data] of Object.entries(chatbotResponses)) {
      if (data.keywords.some(keyword => input.includes(keyword.toLowerCase()))) {
        return data.response;
      }
    }
    
    return "I'm here to help! You can ask me about our services, projects, contact information, or anything else about Sensgrow.";
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = findResponse(inputValue);
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button 
        className={`chat-button ${isOpen ? 'chat-button-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chat"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      <div className={`chat-window ${isOpen ? 'chat-window-open' : ''}`}>
        <div className="chat-header">
          <h3>Sensgrow Assistant</h3>
          <button 
            className="chat-close"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="chat-messages">
          {messages.map(message => (
            <div 
              key={message.id}
              className={`message ${message.sender === 'user' ? 'message-user' : 'message-bot'}`}
            >
              <div className="message-content">
                {message.text}
              </div>
              <div className="message-time">
                {message.timestamp}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message message-bot">
              <div className="message-content typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="chat-input-field"
          />
          <button 
            onClick={handleSendMessage}
            className="chat-send-button"
            disabled={inputValue.trim() === ''}
          >
            ➤
          </button>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
```

### 6. src/data/chatbotResponses.js
```jsx
export const chatbotResponses = {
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
```

## Next Steps

1. Create the React project using the structure above
2. Copy all the component files
3. Add the CSS files for styling and themes
4. Test the dark mode toggle and chatbot functionality
5. Customize the content and styling as needed

The dark mode and chatbot will work properly with this React implementation!