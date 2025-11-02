// Duck Gallery - Interactive JavaScript

// API Configuration
const API_PROXY = 'api.php';
let currentDuckType = 'jpg';

// State Management
const state = {
    modals: {},
    draggedModal: null,
    offset: { x: 0, y: 0 },
    galleryData: null
};

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    initializeModals();
    initializeNavigation();
    initializeRandomDuck();
    initializeGallery();
    initializeHTTPDucks();
});

// Modal Management
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        // Center modal on screen
        positionModalCenter(modal);
        
        // Make modal draggable
        makeModalDraggable(modal);
        
        // Store in state
        state.modals[modal.id] = modal;
    });
    
    // Close button handlers
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = btn.getAttribute('data-close');
            closeModal(modalId);
        });
    });
}

function positionModalCenter(modal) {
    const rect = modal.getBoundingClientRect();
    const x = (window.innerWidth - 400) / 2;
    const y = Math.max(50, (window.innerHeight - rect.height) / 3);
    
    modal.style.left = x + 'px';
    modal.style.top = y + 'px';
}

function makeModalDraggable(modal) {
    const header = modal.querySelector('.modal-header');
    let isDragging = false;
    let currentX, currentY, initialX, initialY;
    
    header.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);
    
    function dragStart(e) {
        if (e.target.classList.contains('close-btn') || e.target.closest('.close-btn')) {
            return;
        }
        
        isDragging = true;
        modal.style.zIndex = getHighestZIndex() + 1;
        
        initialX = e.clientX - (parseFloat(modal.style.left) || 0);
        initialY = e.clientY - (parseFloat(modal.style.top) || 0);
        
        header.style.cursor = 'grabbing';
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        
        modal.style.left = currentX + 'px';
        modal.style.top = currentY + 'px';
    }
    
    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        header.style.cursor = 'move';
    }
}

function getHighestZIndex() {
    const modals = document.querySelectorAll('.modal');
    let highest = 1000;
    
    modals.forEach(modal => {
        const z = parseInt(window.getComputedStyle(modal).zIndex) || 1000;
        if (z > highest) highest = z;
    });
    
    return highest;
}

function openModal(modalId) {
    const modal = state.modals[modalId];
    if (modal) {
        modal.classList.add('active');
        modal.style.zIndex = getHighestZIndex() + 1;
    }
}

function closeModal(modalId) {
    const modal = state.modals[modalId];
    if (modal) {
        modal.classList.remove('active');
    }
}

// Navigation
function initializeNavigation() {
    const navCards = document.querySelectorAll('.nav-card');
    
    navCards.forEach(card => {
        card.addEventListener('click', () => {
            const modalName = card.getAttribute('data-modal');
            openModal(modalName + '-modal');
        });
    });
}

// Random Duck Feature
function initializeRandomDuck() {
    const newDuckBtn = document.getElementById('new-duck-btn');
    const toggleTypeBtn = document.getElementById('toggle-type-btn');
    
    if (newDuckBtn) {
        newDuckBtn.addEventListener('click', loadRandomDuck);
    }
    
    if (toggleTypeBtn) {
        toggleTypeBtn.addEventListener('click', () => {
            currentDuckType = currentDuckType === 'jpg' ? 'gif' : 'jpg';
            toggleTypeBtn.textContent = currentDuckType === 'jpg' ? 'Switch to GIF' : 'Switch to JPG';
            loadRandomDuck();
        });
    }
    
    // Load initial duck
    loadRandomDuck();
}

async function loadRandomDuck() {
    const img = document.getElementById('random-duck-img');
    const info = document.getElementById('duck-info');
    const spinner = document.querySelector('#random-duck-modal .loading-spinner');
    
    if (!img) return;
    
    img.classList.remove('loaded');
    if (spinner) spinner.style.display = 'block';
    
    try {
        const response = await fetch(`${API_PROXY}?action=random&type=${currentDuckType}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Preload image
        const tempImg = new Image();
        tempImg.onload = () => {
            img.src = data.url;
            img.classList.add('loaded');
            if (spinner) spinner.style.display = 'none';
            if (info) info.textContent = data.message || 'Enjoy this random duck!';
        };
        tempImg.onerror = () => {
            if (info) info.textContent = 'Image failed to load. Try again!';
            if (spinner) spinner.style.display = 'none';
        };
        tempImg.src = data.url;
        
    } catch (error) {
        console.error('Error loading duck:', error);
        if (info) info.textContent = 'Oops! Could not load duck. Try again!';
        if (spinner) spinner.style.display = 'none';
    }
}

// Gallery Feature
async function initializeGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const type = btn.getAttribute('data-type');
            loadGallery(type);
        });
    });
    
    // Load gallery data
    try {
        const response = await fetch(`${API_PROXY}?action=list`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        state.galleryData = await response.json();
        
        // Load initial JPG gallery
        loadGallery('jpg');
        
        // Load GIFs gallery
        loadGIFsGallery();
        
    } catch (error) {
        console.error('Error loading gallery list:', error);
        
        // Show user-facing error message
        const galleryGrid = document.getElementById('gallery-grid');
        const gifsGrid = document.getElementById('gifs-grid');
        
        if (galleryGrid) {
            galleryGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--accent-orange);">Oops! Could not load gallery. Please try refreshing the page.</p>';
        }
        
        if (gifsGrid) {
            gifsGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--accent-orange);">Oops! Could not load GIFs. Please try refreshing the page.</p>';
        }
    }
}

function loadGallery(type) {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    
    if (!state.galleryData) {
        grid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--accent-orange);">Gallery data not available. Please refresh the page.</p>';
        return;
    }
    
    const items = type === 'jpg' ? state.galleryData.images : state.galleryData.gifs;
    
    grid.innerHTML = '';
    
    // Limit to first 20 items for performance
    const displayItems = items.slice(0, 20);
    
    displayItems.forEach((filename, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${index * 0.05}s`;
        
        const img = document.createElement('img');
        const extension = type === 'jpg' ? 'jpg' : 'gif';
        img.src = `https://random-d.uk/api/${filename}`;
        img.alt = `Duck ${filename}`;
        img.loading = 'lazy';
        
        item.appendChild(img);
        
        // Click to view full size
        item.addEventListener('click', () => {
            window.open(img.src, '_blank');
        });
        
        grid.appendChild(item);
    });
}

function loadGIFsGallery() {
    const grid = document.getElementById('gifs-grid');
    if (!grid || !state.galleryData) return;
    
    const gifs = state.galleryData.gifs;
    
    grid.innerHTML = '';
    
    // Limit to first 12 GIFs for performance
    const displayGifs = gifs.slice(0, 12);
    
    displayGifs.forEach((filename, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${index * 0.05}s`;
        
        const img = document.createElement('img');
        img.src = `https://random-d.uk/api/${filename}`;
        img.alt = `Duck GIF ${filename}`;
        img.loading = 'lazy';
        
        item.appendChild(img);
        
        // Click to view full size
        item.addEventListener('click', () => {
            window.open(img.src, '_blank');
        });
        
        grid.appendChild(item);
    });
}

// HTTP Status Ducks
function initializeHTTPDucks() {
    const httpBtns = document.querySelectorAll('.http-btn');
    const httpImg = document.getElementById('http-duck-img');
    
    httpBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.getAttribute('data-code');
            loadHTTPDuck(code);
        });
    });
}

function loadHTTPDuck(code) {
    const httpImg = document.getElementById('http-duck-img');
    if (!httpImg) return;
    
    httpImg.classList.remove('loaded');
    
    const url = `https://random-d.uk/api/http/${code}`;
    
    const tempImg = new Image();
    tempImg.onload = () => {
        httpImg.src = url;
        httpImg.classList.add('loaded');
    };
    tempImg.src = url;
}

// Utility Functions
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading-spinner">Loading...</div>';
    }
}

// Add smooth scrolling for modal content
document.addEventListener('DOMContentLoaded', () => {
    const modalContents = document.querySelectorAll('.modal-content');
    
    modalContents.forEach(content => {
        content.style.scrollBehavior = 'smooth';
    });
});

// Easter egg: Konami code for random duck rain
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiPattern)) {
        createDuckRain();
        konamiCode = [];
    }
});

function createDuckRain() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const duck = document.createElement('div');
            duck.textContent = '🦆';
            duck.style.position = 'fixed';
            duck.style.fontSize = '3rem';
            duck.style.left = Math.random() * window.innerWidth + 'px';
            duck.style.top = '-50px';
            duck.style.zIndex = '9999';
            duck.style.pointerEvents = 'none';
            duck.style.animation = 'duckFall 3s linear forwards';
            
            document.body.appendChild(duck);
            
            setTimeout(() => duck.remove(), 3000);
        }, i * 100);
    }
}

// Add duck fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes duckFall {
        to {
            transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
