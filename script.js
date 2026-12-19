// Data - Prioritized: Work → Productivity → Social
let categories = ['work', 'productivity', 'social'];

let apps = [
    // Work (Priority 1) - Calendar next to Gmail
    { id: 1, name: 'Gmail', url: 'https://gmail.com', category: 'work', theme: 'red', icon: 'icons/gmail.svg' },
    { id: 3, name: 'Calendar', url: 'https://calendar.google.com', category: 'work', theme: 'blue', icon: 'icons/calendar.svg' },
    { id: 2, name: 'LinkedIn', url: 'https://linkedin.com', category: 'work', theme: 'blue', icon: 'icons/linkedin.svg' },
    { id: 4, name: 'GitHub', url: 'https://github.com', category: 'work', theme: 'slate', icon: 'icons/github.svg' },

    // Productivity (Priority 2) - Added GeminiChat and AI Studio after KimiChat
    { id: 5, name: 'ChatGPT', url: 'https://chatgpt.com', category: 'productivity', theme: 'green', icon: 'icons/chatgpt.svg' },
    { id: 16, name: 'Claude AI', url: 'https://claude.ai/', category: 'productivity', theme: 'orange', icon: 'icons/claude.svg' },
    { id: 6, name: 'DeepSeek', url: 'https://chat.deepseek.com', category: 'productivity', theme: 'blue', icon: 'icons/deepseek.svg' },
    { id: 7, name: 'KimiChat', url: 'https://www.kimi.ai/', category: 'productivity', theme: 'purple', icon: 'icons/kimi.svg' },
    { id: 14, name: 'GeminiChat', url: 'https://gemini.google.com', category: 'productivity', theme: 'amber', icon: 'icons/gemini.svg' },
    { id: 15, name: 'AI Studio', url: 'https://aistudio.google.com', category: 'productivity', theme: 'cyan', icon: 'icons/aistudio.svg' },
    { id: 17, name: 'Grok Chat', url: 'https://grok.com/', category: 'productivity', theme: 'slate', icon: 'icons/grok.svg' },
    { id: 18, name: 'Stitch UI Designer', url: 'http://stitch.withgoogle.com/', category: 'productivity', theme: 'indigo', icon: 'icons/stitch.svg' },
    { id: 19, name: 'Flow AI Video', url: 'https://flow.google.com/', category: 'productivity', theme: 'teal', icon: 'icons/flow.svg' },
    { id: 21, name: 'Flight Focus', url: 'https://flight-focus-07bfb91dc0.vercel.app/', category: 'productivity', theme: 'cyan', icon: 'icons/flight-focus.svg', description: 'Focus for the length of one calm flight.' },
    { id: 8, name: 'Vercel', url: 'https://vercel.com', category: 'productivity', theme: 'slate', icon: 'icons/vercel.svg' },
    { id: 9, name: 'Hostinger', url: 'https://hostinger.com', category: 'productivity', theme: 'purple', icon: 'icons/hostinger.svg' },

    // Social (Priority 3)
    { id: 20, name: 'WhatsApp', url: 'https://web.whatsapp.com/', category: 'social', theme: 'green', icon: 'icons/whatsapp.svg' },
    { id: 10, name: 'YouTube', url: 'https://youtube.com', category: 'social', theme: 'rose', icon: 'icons/youtube.svg' },
    { id: 11, name: 'Twitter', url: 'https://x.com', category: 'social', theme: 'slate', icon: 'icons/twitter.svg' },
    { id: 12, name: 'Facebook', url: 'https://facebook.com', category: 'social', theme: 'blue', icon: 'icons/facebook.svg' },
    { id: 13, name: 'SocialBlade', url: 'https://socialblade.com', category: 'social', theme: 'red', icon: 'icons/socialblade.svg' }
];

let currentFilter = 'all';
let selectedTheme = 'blue';
let draggedElement = null;
let isDraggingTile = false;
let calDate = new Date();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initClock();
    initCalendar();
    renderCategories();
    renderTiles();
    updateStats();
    setupEventListeners();
    selectTheme('blue');
    initDailyMotionBackground();
});

// Clock Functions
function initClock() {
    const clockFace = document.querySelector('.clock-face');

    for (let i = 0; i < 12; i++) {
        const mark = document.createElement('div');
        mark.className = 'clock-mark';
        mark.style.transform = `rotate(${i * 30}deg)`;
        if (i % 3 === 0) {
            mark.style.height = '11px';
            mark.style.background = '#64748b';
        }
        clockFace.appendChild(mark);
    }

    const numbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    numbers.forEach((num, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const radius = 64;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const number = document.createElement('div');
        number.className = 'clock-number';
        number.textContent = num;
        number.style.transform = `translate(${x}px, ${y}px)`;
        clockFace.appendChild(number);
    });

    updateClock();
    setInterval(updateClock, 1000);
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourDeg = (hours % 12) * 30 + minutes * 0.5;
    const minuteDeg = minutes * 6;
    const secondDeg = seconds * 6;

    document.getElementById('hour-hand').style.transform = `rotate(${hourDeg}deg)`;
    document.getElementById('minute-hand').style.transform = `rotate(${minuteDeg}deg)`;
    document.getElementById('second-hand').style.transform = `rotate(${secondDeg}deg)`;

    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    document.getElementById('digital-time').textContent = timeStr;

    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    document.getElementById('digital-date').textContent = dateStr;

    const hour = now.getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17) greeting = 'Good Evening';
    document.getElementById('greeting-text').textContent = `${greeting}, let's be productive`;
}

// Calendar Functions
function initCalendar() {
    renderCalendar();
}

function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('cal-month-year').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();

    const grid = document.getElementById('mini-cal-grid');
    grid.innerHTML = '';

    const headers = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    headers.forEach(h => {
        const div = document.createElement('div');
        div.className = 'cal-day-header';
        div.textContent = h;
        grid.appendChild(div);
    });

    const today = new Date();

    for (let i = firstDay - 1; i >= 0; i--) {
        const div = document.createElement('div');
        div.className = 'cal-day other-month';
        div.textContent = daysInPrev - i;
        grid.appendChild(div);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const div = document.createElement('div');
        div.className = 'cal-day';
        div.textContent = d;

        if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            div.classList.add('today');
        }

        grid.appendChild(div);
    }

    const remaining = (7 - ((firstDay + daysInMonth) % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
        const div = document.createElement('div');
        div.className = 'cal-day other-month';
        div.textContent = d;
        grid.appendChild(div);
    }

    document.getElementById('cal-today-date').textContent = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function changeMonth(delta) {
    calDate.setMonth(calDate.getMonth() + delta);
    renderCalendar();
}

function resetCalendar() {
    calDate = new Date();
    renderCalendar();
}

// Categories Functions
function renderCategories() {
    const container = document.getElementById('filters-container');
    const allCount = apps.length;

    container.innerHTML = `
        <button class="filter-pill ${currentFilter === 'all' ? 'active' : ''}" data-filter="all" onclick="setFilter('all')">
            <span>All Apps</span>
            <span class="filter-count">${allCount}</span>
        </button>
    `;

    categories.forEach(cat => {
        const count = apps.filter(a => a.category === cat).length;
        const btn = document.createElement('button');
        btn.className = `filter-pill ${currentFilter === cat ? 'active' : ''}`;
        btn.dataset.filter = cat;
        btn.innerHTML = `
            <span>${capitalize(cat)}</span>
            <span class="filter-count">${count}</span>
            <span class="delete-cat" onclick="deleteCategory('${cat}', event)" title="Delete category">
                <i class="fas fa-times"></i>
            </span>
        `;
        btn.onclick = (e) => {
            if (!e.target.closest('.delete-cat')) {
                setFilter(cat);
            }
        };
        container.appendChild(btn);
    });

    const select = document.getElementById('app-category');
    if (select) {
        select.innerHTML = categories.map(cat =>
            `<option value="${cat}">${capitalize(cat)}</option>`
        ).join('');
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function setFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll('#filters-container .filter-pill').forEach(p => p.classList.remove('active'));
    document.querySelector(`#filters-container [data-filter="${filter}"]`)?.classList.add('active');
    renderTiles();
}

function addCategory(e) {
    e.preventDefault();
    const input = document.getElementById('new-category');
    const name = input.value.trim().toLowerCase();

    if (!name) return;
    if (categories.includes(name)) {
        alert('Category already exists!');
        return;
    }

    categories.push(name);
    input.value = '';
    renderCategories();
    renderCategoriesList();
}

function deleteCategory(cat, e) {
    e.stopPropagation();
    if (confirm(`Delete category "${capitalize(cat)}"?`)) {
        categories = categories.filter(c => c !== cat);
        if (currentFilter === cat) {
            currentFilter = 'all';
        }
        renderCategories();
        renderCategoriesList();
        renderTiles();
        updateStats();
    }
}

function renderCategoriesList() {
    const list = document.getElementById('categories-list');
    list.innerHTML = categories.map(cat => `
        <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
            <span class="font-medium text-slate-700">${capitalize(cat)}</span>
            <button onclick="deleteCategory('${cat}', event)" class="w-8 h-8 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-500 transition-colors flex items-center justify-center">
                <i class="fas fa-trash-alt text-xs"></i>
            </button>
        </div>
    `).join('');
}

// Tiles Functions
function renderTiles() {
    const grid = document.getElementById('tiles-grid');
    const emptyState = document.getElementById('empty-state');
    const searchTerm = document.getElementById('search-input').value.toLowerCase();

    grid.innerHTML = '';

    let filtered = apps;

    if (currentFilter !== 'all') {
        filtered = filtered.filter(a => a.category === currentFilter);
    }

    if (searchTerm) {
        filtered = filtered.filter(a => a.name.toLowerCase().includes(searchTerm));
    }

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        filtered.forEach((app, index) => {
            const tile = createTile(app, index);
            grid.appendChild(tile);
        });
    }

    updateStats();
}

function getDomainLabel(urlStr) {
    try {
        const u = new URL(urlStr);
        return u.hostname.replace(/^www\./, '');
    } catch (e) {
        return 'Open app';
    }
}

function renderAppIcon(app) {
    const icon = app.icon || 'auto';
    const isImagePath = icon === 'auto' ||
        icon.startsWith('icons/') ||
        icon.startsWith('http://') ||
        icon.startsWith('https://') ||
        /\.(svg|png|jpg|jpeg|webp|ico)$/i.test(icon);

    if (isImagePath) {
        const src = icon === 'auto'
            ? `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(app.url)}`
            : icon;
        return `<img src="${src}" alt="${app.name} icon" class="tile-icon-img" loading="lazy" onerror="this.outerHTML='🌐'">`;
    }
    return icon;
}

function createTile(app, index) {
    const tile = document.createElement('a');
    tile.className = `tile theme-${app.theme}`;
    tile.href = app.url;
    tile.target = '_blank';
    tile.rel = 'noopener noreferrer';
    tile.draggable = true;
    tile.dataset.id = app.id;

    const domain = getDomainLabel(app.url);
    const subtitle = app.description || domain;
    const iconMarkup = renderAppIcon(app);
    if (app.description) {
        tile.title = app.description;
    }

    tile.innerHTML = `
        <div class="tile-actions">
            <button type="button" class="tile-btn edit" onclick="editApp(${app.id}, event)" title="Edit">
                <i class="fas fa-pencil-alt"></i>
            </button>
            <button type="button" class="tile-btn" onclick="deleteApp(${app.id}, event)" title="Delete">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
        
        <div class="tile-header">
            <div class="tile-icon">${iconMarkup}</div>
            <div class="min-w-0">
                <div class="tile-title truncate">${app.name}</div>
                <div class="tile-category">${app.category}</div>
            </div>
        </div>
        
        <div class="tile-footer">
            <span class="tile-domain" title="${subtitle}">${subtitle}</span>
            <span class="tile-open-badge">
                <i class="fas fa-arrow-up-right-from-square"></i>
            </span>
        </div>
    `;

    tile.addEventListener('click', (e) => {
        if (isDraggingTile || e.target.closest('.tile-actions')) {
            e.preventDefault();
        }
    });

    tile.addEventListener('dragstart', handleDragStart);
    tile.addEventListener('dragend', handleDragEnd);
    tile.addEventListener('dragover', handleDragOver);
    tile.addEventListener('drop', handleDrop);
    tile.addEventListener('dragenter', handleDragEnter);
    tile.addEventListener('dragleave', handleDragLeave);

    return tile;
}

// Drag and Drop
function handleDragStart(e) {
    isDraggingTile = true;
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(this.dataset.id || ''));
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    document.querySelectorAll('.tile').forEach(t => {
        t.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2');
    });
    setTimeout(() => {
        isDraggingTile = false;
    }, 50);
}

function handleDragOver(e) {
    if (e.preventDefault) e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    if (this !== draggedElement) {
        this.classList.add('ring-2', 'ring-indigo-500', 'ring-offset-2');
    }
}

function handleDragLeave(e) {
    this.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2');
}

function handleDrop(e) {
    if (e.stopPropagation) e.stopPropagation();

    if (draggedElement !== this) {
        const draggedId = parseInt(draggedElement.dataset.id);
        const targetId = parseInt(this.dataset.id);

        const draggedIndex = apps.findIndex(a => a.id === draggedId);
        const targetIndex = apps.findIndex(a => a.id === targetId);

        [apps[draggedIndex], apps[targetIndex]] = [apps[targetIndex], apps[draggedIndex]];

        renderTiles();
    }
    return false;
}

// CRUD Operations
function selectTheme(theme) {
    selectedTheme = theme;
    document.querySelectorAll('.theme-btn').forEach(btn => {
        const icon = btn.querySelector('.check-icon');
        if (btn.dataset.theme === theme) {
            btn.classList.add('ring-indigo-500', 'scale-105');
            icon.classList.remove('opacity-0');
        } else {
            btn.classList.remove('ring-indigo-500', 'scale-105');
            icon.classList.add('opacity-0');
        }
    });
}

function openModal(editMode = false) {
    const modal = document.getElementById('modal');
    modal.classList.add('active');

    if (!editMode) {
        document.getElementById('modal-title').textContent = 'Add New App';
        document.getElementById('app-form').reset();
        document.getElementById('edit-id').value = '';
        selectTheme('blue');
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
}

function openCategoryModal() {
    const modal = document.getElementById('category-modal');
    modal.classList.add('active');
    renderCategoriesList();
}

function closeCategoryModal() {
    const modal = document.getElementById('category-modal');
    modal.classList.remove('active');
}

function editApp(id, event) {
    event.preventDefault();
    event.stopPropagation();
    const app = apps.find(a => a.id === id);
    if (!app) return;

    document.getElementById('edit-id').value = id;
    document.getElementById('app-name').value = app.name;
    document.getElementById('app-url').value = app.url;
    document.getElementById('app-category').value = app.category;
    const iconSelect = document.getElementById('app-icon');
    const hasOption = Array.from(iconSelect.options).some(opt => opt.value === app.icon);
    iconSelect.value = hasOption ? app.icon : 'auto';

    selectTheme(app.theme);

    document.getElementById('modal-title').textContent = 'Edit App';
    openModal(true);
}

function deleteApp(id, event) {
    event.preventDefault();
    event.stopPropagation();
    if (confirm('Delete this app?')) {
        apps = apps.filter(a => a.id !== id);
        renderCategories();
        renderTiles();
    }
}

function updateStats() {
    document.getElementById('total-apps').textContent = apps.length;
}

// Event Listeners
function setupEventListeners() {
    document.getElementById('search-input').addEventListener('input', renderTiles);

    document.getElementById('app-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('edit-id').value;
        const data = {
            name: document.getElementById('app-name').value,
            url: document.getElementById('app-url').value,
            category: document.getElementById('app-category').value,
            icon: document.getElementById('app-icon').value,
            theme: selectedTheme
        };

        if (id) {
            const index = apps.findIndex(a => a.id == id);
            if (data.icon === 'auto' && apps[index].icon && apps[index].icon.startsWith('icons/') && apps[index].url === data.url) {
                data.icon = apps[index].icon;
            }
            apps[index] = { ...apps[index], ...data };
        } else {
            data.id = Date.now();
            apps.push(data);
        }

        closeModal();
        renderCategories();
        renderTiles();
    });

    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modal')) {
            closeModal();
        }
    });

    document.getElementById('category-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('category-modal')) {
            closeCategoryModal();
        }
    });

    const galleryModal = document.getElementById('motionbg-gallery-modal');
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                closeMotionBgGallery();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCategoryModal();
            closeMotionBgGallery();
            const panel = document.getElementById('motionbg-panel');
            if (panel) panel.classList.add('hidden');
        }
        if (e.key === '/' && document.activeElement.id !== 'search-input') {
            e.preventDefault();
            document.getElementById('search-input').focus();
        }
    });
}

// ============================================================
// MOTIONBGS.COM INTEGRATION & DAILY RANDOM BACKGROUND MANAGER
// Website: https://motionbgs.com/
// ============================================================

const MotionBG = {
    STORAGE_DATE_KEY: 'motionbgs_daily_date',
    STORAGE_BG_KEY: 'motionbgs_current_bg',
    STORAGE_HISTORY_KEY: 'motionbgs_bg_history',
    STORAGE_PAUSED_KEY: 'motionbgs_video_paused',
    STORAGE_DIM_KEY: 'motionbgs_overlay_dim',
    STORAGE_CATEGORY_KEY: 'motionbgs_pref_category',
    STORAGE_ENABLED_KEY: 'motionbgs_enabled',

    current: null,
    isPaused: false,
    isEnabled: true,
    elements: {},

    // Fallback wallpaper directly streamed from motionbgs.com
    fallbackWallpaper: {
        id: "2978",
        title: "Minecraft Sunset",
        slug: "minecraft-sunset",
        pageUrl: "https://motionbgs.com/minecraft-sunset",
        video: "https://motionbgs.com/media/2978/minecraft-sunset.960x540.mp4",
        poster: "https://motionbgs.com/i/c/960x540/media/2978/minecraft-sunset.jpg",
        category: "nature"
    },

    getTodayDate() {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },

    init() {
        this.cacheElements();
        this.initControls();

        const today = this.getTodayDate();
        const storedDate = localStorage.getItem(this.STORAGE_DATE_KEY);
        const storedBg = localStorage.getItem(this.STORAGE_BG_KEY);
        const rawStoredDim = localStorage.getItem(this.STORAGE_DIM_KEY);
        const storedDim = (rawStoredDim === null || rawStoredDim === '42') ? '0' : rawStoredDim;
        this.isPaused = localStorage.getItem(this.STORAGE_PAUSED_KEY) === 'true';

        const storedEnabled = localStorage.getItem(this.STORAGE_ENABLED_KEY);
        this.isEnabled = storedEnabled === null ? true : storedEnabled === 'true';

        this.setDimmer(parseInt(storedDim, 10));
        this.setEnabled(this.isEnabled, false);

        // 1. Daily Once Only logic:
        // If a background has ALREADY been chosen today, keep and apply it without rerolling!
        if (storedDate === today && storedBg) {
            try {
                const bg = JSON.parse(storedBg);
                this.apply(bg, false);
            } catch (err) {
                console.warn('Failed parsing stored daily background, re-rolling:', err);
                this.setDailyRandom(true);
            }
        } else {
            // New day or first time visit -> Pick daily random background once!
            this.setDailyRandom(false);
        }

        // 2. Watch for midnight rollover
        this.startDayWatcher();
    },

    cacheElements() {
        this.elements = {
            container: document.getElementById('motionbg-container'),
            video: document.getElementById('motionbg-video'),
            poster: document.getElementById('motionbg-poster'),
            overlay: document.getElementById('motionbg-overlay'),
            widget: document.getElementById('motionbg-widget'),
            pillToggle: document.getElementById('motionbg-pill-toggle'),
            pillIconBox: document.getElementById('motionbg-pill-icon-box'),
            panel: document.getElementById('motionbg-panel'),
            panelClose: document.getElementById('motionbg-panel-close'),
            panelDot: document.getElementById('motionbg-panel-dot'),
            panelEnableBtn: document.getElementById('motionbg-panel-enable'),
            headerTag: document.getElementById('header-bg-name'),
            headerTagPill: document.getElementById('header-bg-tag'),
            headerDot: document.getElementById('header-bg-dot'),
            headerToggleBtn: document.getElementById('header-bg-toggle'),
            headerToggleIcon: document.getElementById('header-bg-toggle-icon'),
            headerToggleLabel: document.getElementById('header-bg-toggle-label'),
            badge: document.getElementById('motionbg-badge'),
            title: document.getElementById('motionbg-title'),
            category: document.getElementById('motionbg-category'),
            playIndicator: document.getElementById('motionbg-play-indicator'),
            quickEnable: document.getElementById('motionbg-quick-enable'),
            quickShuffle: document.getElementById('motionbg-quick-shuffle'),
            previewImg: document.getElementById('motionbg-preview-img'),
            previewTitle: document.getElementById('motionbg-preview-title'),
            previewCat: document.getElementById('motionbg-preview-cat'),
            previewLink: document.getElementById('motionbg-preview-link'),
            dailyDateText: document.getElementById('motionbg-daily-date'),
            btnRandom: document.getElementById('motionbg-btn-random'),
            btnTogglePlay: document.getElementById('motionbg-btn-toggle-play'),
            toggleIcon: document.getElementById('motionbg-toggle-icon'),
            toggleText: document.getElementById('motionbg-toggle-text'),
            dimmerSlider: document.getElementById('motionbg-dimmer-slider'),
            dimmerValue: document.getElementById('motionbg-dimmer-value'),
            btnGallery: document.getElementById('motionbg-btn-gallery'),
            categoryPills: document.getElementById('motionbg-category-pills'),
            catCount: document.getElementById('motionbg-cat-count'),
            customForm: document.getElementById('motionbg-custom-form'),
            customInput: document.getElementById('motionbg-custom-input'),
            galleryModal: document.getElementById('motionbg-gallery-modal'),
            galleryGrid: document.getElementById('motionbg-gallery-grid'),
            gallerySearch: document.getElementById('motionbg-search-input'),
            galleryCats: document.getElementById('motionbg-modal-cats')
        };
    },

    getCatalog() {
        if (typeof MOTION_WALLPAPERS !== 'undefined' && Array.isArray(MOTION_WALLPAPERS) && MOTION_WALLPAPERS.length > 0) {
            return MOTION_WALLPAPERS;
        }
        return [this.fallbackWallpaper];
    },

    /**
     * Toggle background enabled/disabled state.
     * When disabled, hides motion wallpaper and shows default white background.
     */
    toggleEnabled() {
        this.setEnabled(!this.isEnabled, true);
    },

    setEnabled(enabled, persist = true) {
        this.isEnabled = Boolean(enabled);
        if (persist) {
            localStorage.setItem(this.STORAGE_ENABLED_KEY, String(this.isEnabled));
        }

        document.body.classList.toggle('bg-disabled', !this.isEnabled);

        const { video } = this.elements;
        if (video) {
            if (!this.isEnabled) {
                video.pause();
            } else if (!this.isPaused) {
                video.play().catch(() => {});
            }
        }

        this.updateEnabledStateUI();
    },

    updateEnabledStateUI() {
        const {
            headerToggleBtn, headerToggleIcon, headerDot, headerTag,
            quickEnable, panelEnableBtn, panelDot, badge, title, pillIconBox
        } = this.elements;

        if (headerToggleBtn) {
            headerToggleBtn.classList.toggle('is-off', !this.isEnabled);
            headerToggleBtn.setAttribute('aria-pressed', String(this.isEnabled));
        }
        if (headerToggleIcon) {
            headerToggleIcon.className = this.isEnabled
                ? 'fas fa-panorama text-indigo-600 text-sm'
                : 'fas fa-border-none text-slate-400 text-sm';
        }
        if (headerDot) {
            headerDot.className = this.isEnabled
                ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
                : 'w-2 h-2 rounded-full bg-slate-400';
        }
        if (headerTag) {
            headerTag.textContent = this.isEnabled
                ? (this.current ? this.current.title : 'MotionBG')
                : 'White Background';
        }
        if (quickEnable) {
            quickEnable.className = this.isEnabled
                ? 'w-7 h-7 rounded-lg hover:bg-slate-100/80 flex items-center justify-center text-emerald-600 hover:text-indigo-600 transition-colors'
                : 'w-7 h-7 rounded-lg hover:bg-slate-100/80 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors';
            quickEnable.title = this.isEnabled ? 'Disable Background (Show White)' : 'Enable Motion Background';
        }
        if (panelEnableBtn) {
            panelEnableBtn.textContent = this.isEnabled ? 'Enabled' : 'Disabled';
            panelEnableBtn.className = this.isEnabled
                ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors'
                : 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 transition-colors';
        }
        if (panelDot) {
            panelDot.className = this.isEnabled
                ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
                : 'w-2 h-2 rounded-full bg-slate-400';
        }
        if (badge) {
            badge.textContent = this.isEnabled ? 'Daily Once' : 'Off';
            badge.className = this.isEnabled
                ? 'text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100/80 px-1.5 py-0.5 rounded-md'
                : 'text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded-md';
        }
        if (pillIconBox) {
            pillIconBox.className = this.isEnabled
                ? 'w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs shadow-md shadow-indigo-500/25 group-hover:rotate-12 transition-transform'
                : 'w-8 h-8 rounded-xl bg-slate-200 flex items-center justify-center text-slate-500 text-xs transition-transform';
        }
        if (title && this.current) {
            title.textContent = this.isEnabled ? this.current.title : 'Default White Theme';
        }
        this.updatePlayStateUI();
    },

    /**
     * Changes or maintains the background daily once only.
     * @param {boolean} force - If true, manually overrides and picks a new random background today.
     */
    setDailyRandom(force = false) {
        const today = this.getTodayDate();
        const storedDate = localStorage.getItem(this.STORAGE_DATE_KEY);
        const storedBg = localStorage.getItem(this.STORAGE_BG_KEY);

        if (!force && storedDate === today && storedBg) {
            try {
                this.apply(JSON.parse(storedBg), false);
                return;
            } catch (e) { }
        }

        const catalog = this.getCatalog();
        const prefCat = localStorage.getItem(this.STORAGE_CATEGORY_KEY) || 'all';

        let pool = (prefCat !== 'all')
            ? catalog.filter(w => w.category === prefCat)
            : catalog;
        if (pool.length === 0) pool = catalog;

        let history = [];
        try {
            history = JSON.parse(localStorage.getItem(this.STORAGE_HISTORY_KEY) || '[]');
        } catch (e) {
            history = [];
        }

        let candidates = pool.filter(w => !history.includes(w.id));
        if (candidates.length === 0) {
            history = [];
            candidates = pool;
        }

        const chosen = candidates[Math.floor(Math.random() * candidates.length)];

        localStorage.setItem(this.STORAGE_DATE_KEY, today);
        localStorage.setItem(this.STORAGE_BG_KEY, JSON.stringify(chosen));

        const updatedHistory = [chosen.id, ...history.filter(id => id !== chosen.id)].slice(0, 30);
        localStorage.setItem(this.STORAGE_HISTORY_KEY, JSON.stringify(updatedHistory));

        this.apply(chosen, true);
    },

    apply(wallpaper, isNew = false) {
        if (!wallpaper || !wallpaper.video) {
            wallpaper = this.fallbackWallpaper;
        }

        this.current = wallpaper;
        const { video, poster } = this.elements;

        if (poster && wallpaper.poster) {
            poster.style.backgroundImage = `url('${wallpaper.poster}')`;
            poster.style.opacity = '1';
        }

        if (video) {
            video.classList.remove('is-active');
            video.src = wallpaper.video;
            video.poster = wallpaper.poster || '';
            video.load();

            const onCanPlay = () => {
                video.classList.add('is-active');
                if (this.isPaused || !this.isEnabled) {
                    video.pause();
                } else {
                    const playPromise = video.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(err => {
                            console.warn('[MotionBG] Autoplay blocked, poster active:', err);
                        });
                    }
                }
                video.removeEventListener('canplay', onCanPlay);
            };

            video.addEventListener('canplay', onCanPlay);
        }

        this.updateUI(wallpaper, isNew);
    },

    updateUI(wallpaper, isNew) {
        const {
            headerTag, title, category, previewImg, previewTitle,
            previewCat, previewLink, dailyDateText
        } = this.elements;

        if (headerTag) headerTag.textContent = this.isEnabled ? wallpaper.title : 'White Background';
        if (title) title.textContent = this.isEnabled ? wallpaper.title : 'Default White Theme';
        if (category) category.textContent = wallpaper.category || 'MotionBG';

        if (previewImg) previewImg.src = wallpaper.poster;
        if (previewTitle) previewTitle.textContent = wallpaper.title;
        if (previewCat) previewCat.textContent = wallpaper.category || 'MotionBG';
        if (previewLink) previewLink.href = wallpaper.pageUrl || 'https://motionbgs.com';

        if (dailyDateText) {
            const todayStr = new Date().toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
            dailyDateText.textContent = `Today: ${todayStr}`;
        }

        this.updateEnabledStateUI();
    },

    setDimmer(val) {
        val = Math.max(0, Math.min(80, isNaN(val) ? 0 : val));
        document.documentElement.style.setProperty('--overlay-dim', (val / 100).toFixed(2));
        if (this.elements.dimmerSlider) this.elements.dimmerSlider.value = val;
        if (this.elements.dimmerValue) this.elements.dimmerValue.textContent = `${val}%`;
        localStorage.setItem(this.STORAGE_DIM_KEY, val);
    },

    togglePlay() {
        if (!this.isEnabled) {
            this.setEnabled(true, true);
            this.isPaused = false;
            localStorage.setItem(this.STORAGE_PAUSED_KEY, 'false');
            this.updatePlayStateUI();
            return;
        }
        this.isPaused = !this.isPaused;
        localStorage.setItem(this.STORAGE_PAUSED_KEY, this.isPaused);
        const { video } = this.elements;
        if (video) {
            if (this.isPaused) {
                video.pause();
            } else {
                video.play().catch(() => { });
            }
        }
        this.updatePlayStateUI();
    },

    updatePlayStateUI() {
        const { playIndicator, toggleIcon, toggleText } = this.elements;
        if (!this.isEnabled) {
            if (playIndicator) playIndicator.className = 'fas fa-eye-slash text-[10px]';
            if (toggleIcon) toggleIcon.className = 'fas fa-play text-xs';
            if (toggleText) toggleText.textContent = 'Enable & Play';
            return;
        }
        if (this.isPaused) {
            if (playIndicator) playIndicator.className = 'fas fa-pause text-[10px]';
            if (toggleIcon) toggleIcon.className = 'fas fa-play text-xs';
            if (toggleText) toggleText.textContent = 'Resume Motion';
        } else {
            if (playIndicator) playIndicator.className = 'fas fa-play text-[10px]';
            if (toggleIcon) toggleIcon.className = 'fas fa-pause text-xs';
            if (toggleText) toggleText.textContent = 'Pause Motion';
        }
    },

    startDayWatcher() {
        setInterval(() => this.checkDayRollover(), 5 * 60 * 1000);

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.checkDayRollover();
            }
        });
    },

    checkDayRollover() {
        const today = this.getTodayDate();
        const storedDate = localStorage.getItem(this.STORAGE_DATE_KEY);
        if (storedDate && storedDate !== today) {
            console.log('[MotionBG] Midnight passed! Rotating to new daily background...');
            this.setDailyRandom(false);
        }
    },

    initControls() {
        const {
            pillToggle, panel, panelClose, quickEnable, quickShuffle, btnRandom,
            btnTogglePlay, dimmerSlider, btnGallery, customForm, customInput,
            headerToggleBtn, panelEnableBtn
        } = this.elements;

        // Header Toggle Button
        if (headerToggleBtn) {
            headerToggleBtn.addEventListener('click', () => this.toggleEnabled());
        }

        // Quick Enable/Disable on pill
        if (quickEnable) {
            quickEnable.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleEnabled();
            });
        }

        // Enable/Disable button inside popover panel
        if (panelEnableBtn) {
            panelEnableBtn.addEventListener('click', () => this.toggleEnabled());
        }

        // Toggle panel
        if (pillToggle) {
            pillToggle.addEventListener('click', (e) => {
                if (e.target.closest('#motionbg-quick-shuffle') || e.target.closest('#motionbg-quick-enable')) return;
                panel.classList.toggle('hidden');
            });
        }

        if (panelClose) {
            panelClose.addEventListener('click', () => panel.classList.add('hidden'));
        }

        // Quick shuffle on pill
        if (quickShuffle) {
            quickShuffle.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!this.isEnabled) this.setEnabled(true, true);
                this.setDailyRandom(true);
            });
        }

        // Shuffle in panel
        if (btnRandom) {
            btnRandom.addEventListener('click', () => {
                if (!this.isEnabled) this.setEnabled(true, true);
                this.setDailyRandom(true);
            });
        }

        // Toggle play/pause
        if (btnTogglePlay) {
            btnTogglePlay.addEventListener('click', () => this.togglePlay());
        }

        // Dimmer slider
        if (dimmerSlider) {
            dimmerSlider.addEventListener('input', (e) => {
                this.setDimmer(parseInt(e.target.value, 10));
            });
        }

        // Open gallery
        if (btnGallery) {
            btnGallery.addEventListener('click', () => {
                panel.classList.add('hidden');
                openMotionBgGallery();
            });
        }

        // Custom URL form
        if (customForm) {
            customForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const val = (customInput.value || '').trim();
                if (!val) return;
                if (!this.isEnabled) this.setEnabled(true, true);
                this.loadCustomInput(val);
                customInput.value = '';
            });
        }

        // Render category filter pills in panel
        this.renderCategoryPills();

        // Close panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#motionbg-widget') && panel && !panel.classList.contains('hidden')) {
                panel.classList.add('hidden');
            }
        });
    },

    renderCategoryPills() {
        const container = this.elements.categoryPills;
        if (!container) return;

        const catalog = this.getCatalog();
        const categories = ['all', ...new Set(catalog.map(w => w.category).filter(Boolean))];
        const currentPref = localStorage.getItem(this.STORAGE_CATEGORY_KEY) || 'all';

        if (this.elements.catCount) {
            this.elements.catCount.textContent = `${catalog.length} Wallpapers`;
        }

        container.innerHTML = categories.map(cat => {
            const isActive = cat === currentPref;
            return `
                <button type="button" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all capitalize ${isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }" data-motionbg-cat="${cat}">
                    ${cat}
                </button>
            `;
        }).join('');

        container.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.motionbgCat;
                localStorage.setItem(this.STORAGE_CATEGORY_KEY, cat);
                if (!this.isEnabled) this.setEnabled(true, true);
                this.renderCategoryPills();
                this.setDailyRandom(true);
            });
        });
    },

    loadCustomInput(input) {
        const catalog = this.getCatalog();
        const clean = input.toLowerCase().replace('https://motionbgs.com/', '').replace('/', '').trim();

        let found = catalog.find(w =>
            w.slug.toLowerCase() === clean ||
            w.id === clean ||
            w.title.toLowerCase().includes(clean)
        );

        if (found) {
            localStorage.setItem(this.STORAGE_DATE_KEY, this.getTodayDate());
            localStorage.setItem(this.STORAGE_BG_KEY, JSON.stringify(found));
            this.apply(found, true);
            return;
        }

        if (input.endsWith('.mp4')) {
            const customBg = {
                id: 'custom-' + Date.now(),
                title: 'Custom MotionBG',
                slug: 'custom',
                pageUrl: 'https://motionbgs.com',
                video: input,
                poster: input.replace(/\.960x540\.mp4$/, '.jpg').replace(/\.mp4$/, '.jpg'),
                category: 'custom'
            };
            localStorage.setItem(this.STORAGE_DATE_KEY, this.getTodayDate());
            localStorage.setItem(this.STORAGE_BG_KEY, JSON.stringify(customBg));
            this.apply(customBg, true);
            return;
        }

        alert('Wallpaper not found in offline catalog. You can paste any direct motionbgs video link (.mp4) or browse the Gallery.');
    }
};

// Global public functions
function initDailyMotionBackground() {
    MotionBG.init();
}

function setDailyRandomBackground(force = true) {
    MotionBG.setDailyRandom(force);
}

// Gallery Modal Functions
function openMotionBgGallery() {
    const modal = document.getElementById('motionbg-gallery-modal');
    if (!modal) return;
    modal.classList.add('active');
    renderMotionBgGallery();
}

function closeMotionBgGallery() {
    const modal = document.getElementById('motionbg-gallery-modal');
    if (modal) modal.classList.remove('active');
}

let galleryFilter = 'all';

function renderMotionBgGallery() {
    const catalog = MotionBG.getCatalog();
    const categories = ['all', ...new Set(catalog.map(w => w.category).filter(Boolean))];

    const catsContainer = document.getElementById('motionbg-modal-cats');
    if (catsContainer) {
        catsContainer.innerHTML = categories.map(cat => `
            <button class="filter-pill capitalize text-xs py-1 px-3 ${cat === galleryFilter ? 'active' : ''}"
                    onclick="filterMotionBgGallery('${cat}')">
                ${cat}
            </button>
        `).join('');
    }

    filterMotionBgGallery(galleryFilter);

    const searchInput = document.getElementById('motionbg-search-input');
    if (searchInput && !searchInput.dataset.listening) {
        searchInput.dataset.listening = 'true';
        searchInput.addEventListener('input', () => {
            filterMotionBgGallery(galleryFilter, searchInput.value);
        });
    }
}

function filterMotionBgGallery(category, query = '') {
    galleryFilter = category;
    const catalog = MotionBG.getCatalog();
    const grid = document.getElementById('motionbg-gallery-grid');
    if (!grid) return;

    document.querySelectorAll('#motionbg-modal-cats .filter-pill').forEach(btn => {
        if (btn.textContent.trim().toLowerCase() === category.toLowerCase()) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    query = (query || (document.getElementById('motionbg-search-input')?.value || '')).toLowerCase().trim();

    const filtered = catalog.filter(w => {
        const matchCat = (category === 'all' || w.category === category);
        const matchQuery = !query || w.title.toLowerCase().includes(query) || w.slug.toLowerCase().includes(query);
        return matchCat && matchQuery;
    });

    const currentId = MotionBG.current ? MotionBG.current.id : null;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center text-slate-400">
                <i class="fas fa-ghost text-3xl mb-2 opacity-50"></i>
                <p class="text-sm font-medium">No motion wallpapers match your search</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(w => {
        const isCurrent = w.id === currentId;
        return `
            <div class="motionbg-card ${isCurrent ? 'is-selected' : ''}" onclick="selectMotionBgWallpaper('${w.id}')">
                <img src="${w.poster}" alt="${w.title}" class="w-full h-full object-cover" loading="lazy">
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-2.5 text-white">
                    <span class="text-[9px] uppercase font-bold text-indigo-300">${w.category}</span>
                    <h5 class="text-xs font-bold truncate">${w.title}</h5>
                </div>
                ${isCurrent ? '<span class="absolute top-2 right-2 bg-indigo-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">Active</span>' : ''}
            </div>
        `;
    }).join('');
}

function selectMotionBgWallpaper(id) {
    const catalog = MotionBG.getCatalog();
    const wallpaper = catalog.find(w => w.id === id);
    if (!wallpaper) return;

    if (!MotionBG.isEnabled) MotionBG.setEnabled(true, true);
    localStorage.setItem(MotionBG.STORAGE_DATE_KEY, MotionBG.getTodayDate());
    localStorage.setItem(MotionBG.STORAGE_BG_KEY, JSON.stringify(wallpaper));
    MotionBG.apply(wallpaper, true);
    closeMotionBgGallery();
}

window.MotionBG = MotionBG;
window.initDailyMotionBackground = initDailyMotionBackground;
window.setDailyRandomBackground = setDailyRandomBackground;
window.openMotionBgGallery = openMotionBgGallery;
window.closeMotionBgGallery = closeMotionBgGallery;
window.filterMotionBgGallery = filterMotionBgGallery;
window.selectMotionBgWallpaper = selectMotionBgWallpaper;
