// Data - Prioritized: Work → Productivity → Social
let categories = ['work', 'productivity', 'social'];

let apps = [
    // Work (Priority 1)
    { id: 1, name: 'Gmail', url: 'https://gmail.com', category: 'work', theme: 'red', icon: '📧' },
    { id: 2, name: 'LinkedIn', url: 'https://linkedin.com', category: 'work', theme: 'blue', icon: '💼' },
    { id: 3, name: 'Calendar', url: 'https://calendar.google.com', category: 'work', theme: 'blue', icon: '📅' },
    { id: 4, name: 'GitHub', url: 'https://github.com', category: 'work', theme: 'slate', icon: '💻' },

    // Productivity (Priority 2) - Added GeminiChat and AI Studio after KimiChat
    { id: 5, name: 'ChatGPT', url: 'https://chatgpt.com', category: 'productivity', theme: 'green', icon: '🤖' },
    { id: 16, name: 'Claude AI', url: 'https://claude.ai/', category: 'productivity', theme: 'orange', icon: '🎭' },
    { id: 6, name: 'DeepSeek', url: 'https://chat.deepseek.com', category: 'productivity', theme: 'blue', icon: '🧠' },
    { id: 7, name: 'KimiChat', url: 'https://www.kimi.ai/', category: 'productivity', theme: 'purple', icon: '💬' },
    { id: 14, name: 'GeminiChat', url: 'https://gemini.google.com', category: 'productivity', theme: 'amber', icon: '✨' },
    { id: 15, name: 'AI Studio', url: 'https://aistudio.google.com', category: 'productivity', theme: 'cyan', icon: '🎨' },
    { id: 17, name: 'Grok Chat', url: 'https://grok.com/', category: 'productivity', theme: 'slate', icon: '🚀' },
    { id: 18, name: 'Stitch UI Designer', url: 'http://stitch.withgoogle.com/', category: 'productivity', theme: 'indigo', icon: '🧵' },
    { id: 19, name: 'Flow AI Video', url: 'https://flow.google.com/', category: 'productivity', theme: 'teal', icon: '🎬' },
    { id: 8, name: 'Vercel', url: 'https://vercel.com', category: 'productivity', theme: 'slate', icon: '▲' },
    { id: 9, name: 'Hostinger', url: 'https://hostinger.com', category: 'productivity', theme: 'purple', icon: '🌐' },

    // Social (Priority 3)
    { id: 10, name: 'YouTube', url: 'https://youtube.com', category: 'social', theme: 'rose', icon: '▶️' },
    { id: 11, name: 'Twitter', url: 'https://x.com', category: 'social', theme: 'slate', icon: '🐦' },
    { id: 12, name: 'Facebook', url: 'https://facebook.com', category: 'social', theme: 'blue', icon: '👥' },
    { id: 13, name: 'SocialBlade', url: 'https://socialblade.com', category: 'social', theme: 'red', icon: '📊' }
];

let currentFilter = 'all';
let selectedTheme = 'blue';
let draggedElement = null;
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
});

// Clock Functions
function initClock() {
    const clockFace = document.querySelector('.clock-face');

    for (let i = 0; i < 12; i++) {
        const mark = document.createElement('div');
        mark.className = 'clock-mark';
        mark.style.transform = `rotate(${i * 30}deg)`;
        if (i % 3 === 0) {
            mark.style.height = '12px';
            mark.style.background = '#64748b';
        }
        clockFace.appendChild(mark);
    }

    const numbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    numbers.forEach((num, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const radius = 70;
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
    container.innerHTML = '<button class="filter-pill active" data-filter="all">All Apps</button>';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'filter-pill';
        btn.dataset.filter = cat;
        btn.innerHTML = `
                    ${capitalize(cat)}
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
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    document.querySelector(`[data-filter="${filter}"]`)?.classList.add('active');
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

function createTile(app, index) {
    const div = document.createElement('div');
    div.className = `tile theme-${app.theme}`;
    div.draggable = true;
    div.dataset.id = app.id;

    div.innerHTML = `
                <div class="tile-actions">
                    <button class="tile-btn edit" onclick="editApp(${app.id}, event)" title="Edit">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button class="tile-btn" onclick="deleteApp(${app.id}, event)" title="Delete">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
                
                <div class="tile-header">
                    <div class="tile-icon">${app.icon}</div>
                    <div>
                        <div class="tile-title">${app.name}</div>
                        <div class="tile-category">${app.category}</div>
                    </div>
                </div>
                
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-current/10">
                    <span class="text-xs font-medium opacity-60">Click to open</span>
                    <i class="fas fa-external-link-alt text-xs opacity-40"></i>
                </div>
            `;

    div.onclick = (e) => {
        if (!e.target.closest('.tile-actions')) {
            window.open(app.url, '_blank');
        }
    };

    div.addEventListener('dragstart', handleDragStart);
    div.addEventListener('dragend', handleDragEnd);
    div.addEventListener('dragover', handleDragOver);
    div.addEventListener('drop', handleDrop);
    div.addEventListener('dragenter', handleDragEnter);
    div.addEventListener('dragleave', handleDragLeave);

    return div;
}

// Drag and Drop
function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    document.querySelectorAll('.tile').forEach(t => {
        t.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2');
    });
}

function handleDragOver(e) {
    if (e.preventDefault) e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    if (this !== draggedElement) {
        this.classList.add('ring-2', 'ring-blue-500', 'ring-offset-2');
    }
}

function handleDragLeave(e) {
    this.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2');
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
            btn.classList.add('ring-blue-500', 'scale-105');
            icon.classList.remove('opacity-0');
        } else {
            btn.classList.remove('ring-blue-500', 'scale-105');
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
    event.stopPropagation();
    const app = apps.find(a => a.id === id);
    if (!app) return;

    document.getElementById('edit-id').value = id;
    document.getElementById('app-name').value = app.name;
    document.getElementById('app-url').value = app.url;
    document.getElementById('app-category').value = app.category;
    document.getElementById('app-icon').value = app.icon;

    selectTheme(app.theme);

    document.getElementById('modal-title').textContent = 'Edit App';
    openModal(true);
}

function deleteApp(id, event) {
    event.stopPropagation();
    if (confirm('Delete this app?')) {
        apps = apps.filter(a => a.id !== id);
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
            apps[index] = { ...apps[index], ...data };
        } else {
            data.id = Date.now();
            apps.push(data);
        }

        closeModal();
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

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCategoryModal();
        }
        if (e.key === '/' && document.activeElement.id !== 'search-input') {
            e.preventDefault();
            document.getElementById('search-input').focus();
        }
    });
}