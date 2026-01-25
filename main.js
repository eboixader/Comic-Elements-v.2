import { elementsData, categoryColors, categoryNames } from './data.js';

// --- Icon Components as strings ---
const Icons = {
    XIcon: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    BookOpen: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    Info: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    Zap: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    FlaskConical: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg>`,
    ClipboardList: (size = 24, className = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`
};

// --- State ---
let state = {
    selectedElement: null,
    filter: null
};

// --- Core Render Logic ---
const root = document.getElementById('root');

function render() {
    // Clear root
    root.innerHTML = '';
    
    // Header
    const header = document.createElement('header');
    header.className = "p-6 md:p-10 text-center relative overflow-hidden";
    header.innerHTML = `
        <div class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div class="relative z-10 px-2">
            <h1 class="text-4xl md:text-7xl font-extrabold tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 drop-shadow-sm filter">
                ELEMENTAL CÓMICS
            </h1>
            <p class="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto">
                Descubre su historia y completa el reto. Haz clic en un elemento
            </p>
        </div>
    `;
    root.appendChild(header);

    // Filters
    const filtersContainer = document.createElement('div');
    filtersContainer.className = "flex flex-wrap justify-center gap-2 px-2 md:px-4 mb-8";
    
    // 'Todos' button
    const allBtn = document.createElement('button');
    const isAll = !state.filter;
    allBtn.className = `px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold transition-all ${isAll ? 'bg-white text-slate-900 scale-105' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`;
    allBtn.textContent = 'Todos';
    allBtn.onclick = () => { state.filter = null; render(); };
    filtersContainer.appendChild(allBtn);

    // Category buttons
    Object.entries(categoryNames).forEach(([key, name]) => {
        const btn = document.createElement('button');
        const isActive = state.filter === key;
        btn.className = `px-2 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-semibold border transition-all ${isActive ? 'bg-slate-700 border-white text-white shadow-lg scale-110' : 'bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'}`;
        btn.textContent = name;
        btn.onclick = () => { state.filter = key; render(); };
        filtersContainer.appendChild(btn);
    });
    root.appendChild(filtersContainer);

    // Grid Container Wrapper (for scrolling)
    const gridWrapper = document.createElement('div');
    gridWrapper.className = "w-full overflow-x-auto pb-12 px-2 md:px-8 custom-scrollbar";
    
    // Grid
    const grid = document.createElement('div');
    grid.className = "grid gap-1 md:gap-3 mx-auto";
    grid.style.cssText = "grid-template-columns: repeat(18, minmax(40px, 1fr)); min-width: 800px; max-width: 1600px;";

    // Grid Items
    elementsData.forEach(element => {
        const isDimmed = state.filter && state.filter !== element.category;
        const baseStyle = categoryColors[element.category] || "bg-slate-700 border-slate-600";
        
        const card = document.createElement('div');
        card.className = `relative aspect-square p-1 md:p-2 rounded md:rounded-lg border-2 cursor-pointer transition-all duration-300 group flex flex-col justify-between ${baseStyle} ${isDimmed ? 'opacity-20 scale-95 blur-[1px]' : 'opacity-100 hover:scale-110 hover:z-20 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]'}`;
        card.style.gridColumn = element.col;
        card.style.gridRow = element.row;
        
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <span class="text-[8px] md:text-xs font-mono opacity-80">${element.number}</span>
                ${element.comicUrl ? `<span class="text-white animate-pulse md:block hidden">${Icons.BookOpen(10)}</span>` : ''}
            </div>
            <div class="text-center font-black text-sm md:text-3xl tracking-tighter group-hover:scale-110 transition-transform">
                ${element.symbol}
            </div>
            <div class="text-[6px] md:text-xs font-medium truncate text-center opacity-90 hidden md:block">
                ${element.name}
            </div>
        `;
        card.onclick = () => { state.selectedElement = element; renderModal(); };
        grid.appendChild(card);
    });

    // Placeholders
    const placeholder1 = document.createElement('div');
    placeholder1.className = "col-start-3 row-start-6 flex items-center justify-center text-slate-600 font-bold text-xs md:text-lg opacity-50 select-none pointer-events-none border-2 border-dashed border-slate-700 rounded-lg";
    placeholder1.textContent = "57-71";
    placeholder1.style.gridColumnStart = "3";
    placeholder1.style.gridRowStart = "6";
    grid.appendChild(placeholder1);

    const placeholder2 = document.createElement('div');
    placeholder2.className = "col-start-3 row-start-7 flex items-center justify-center text-slate-600 font-bold text-xs md:text-lg opacity-50 select-none pointer-events-none border-2 border-dashed border-slate-700 rounded-lg";
    placeholder2.textContent = "89-103";
    placeholder2.style.gridColumnStart = "3";
    placeholder2.style.gridRowStart = "7";
    grid.appendChild(placeholder2);

    gridWrapper.appendChild(grid);
    root.appendChild(gridWrapper);

    // Footer
    const footer = document.createElement('footer');
    footer.className = "text-center py-8 md:py-10 text-slate-500 text-xs md:text-sm border-t border-slate-800 mt-8 md:mt-12 bg-slate-900/50 px-4";
    footer.innerHTML = `
        <div class="max-w-3xl mx-auto flex flex-col gap-2">
            <p class="font-bold text-slate-300 text-sm md:text-base">
                © 2026 CSI Flors • Creado por Ernest Boixader
            </p>
            <p class="text-slate-400">
                Todos los cómics han sido creados utilizando la IA de <span class="text-yellow-500 font-semibold">NotebookLM</span>.
            </p>
            <p class="text-[10px] md:text-xs text-slate-600 mt-2 leading-relaxed">
                Esta obra está bajo una licencia <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer" class="hover:text-slate-400 underline">Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional</a>.
                <br/>Diseñada para potenciar tu creatividad.
            </p>
        </div>
    `;
    root.appendChild(footer);
}

function renderModal() {
    // Check if modal already exists (to update or remove)
    const existingModal = document.getElementById('modal-overlay');
    if (existingModal) existingModal.remove();

    if (!state.selectedElement) return;

    const el = state.selectedElement;
    const categoryColorClass = categoryColors[el.category]?.replace('text-white', '').split(' ')[0] || 'bg-slate-700';

    const modal = document.createElement('div');
    modal.id = 'modal-overlay';
    modal.className = "fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4";
    
    // Inner HTML structure
    modal.innerHTML = `
        <div class="absolute inset-0 bg-slate-900/90 backdrop-blur-md transition-opacity" id="modal-backdrop"></div>
        
        <div class="relative bg-slate-800 w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] rounded-xl shadow-2xl flex flex-col md:flex-row border border-slate-600 animate-modal overflow-hidden">
            
            <!-- Info Side -->
            <div class="p-5 md:p-8 md:w-1/3 flex flex-col justify-between relative overflow-y-auto md:overflow-visible shrink-0 ${categoryColorClass} bg-opacity-20">
                <div class="absolute -right-6 -bottom-6 text-8xl md:text-9xl font-black opacity-10 select-none text-white pointer-events-none">
                    ${el.number}
                </div>

                <div>
                    <button id="modal-close-mobile" class="absolute top-3 left-3 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white transition-colors md:hidden z-20">
                        ${Icons.XIcon(18)}
                    </button>
                    
                    <div class="mt-8 md:mt-0 inline-block px-2 py-1 md:px-3 rounded-full bg-black/30 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 md:mb-4 border border-white/20">
                        ${categoryNames[el.category]}
                    </div>
                    
                    <h2 class="text-5xl md:text-6xl font-black mb-0 text-white drop-shadow-lg leading-none">${el.symbol}</h2>
                    <h3 class="text-2xl md:text-3xl font-bold text-white/90 mb-3 md:mb-4">${el.name}</h3>
                    
                    <div class="bg-black/20 p-3 md:p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                        <h4 class="flex items-center gap-2 font-bold text-xs md:text-sm uppercase text-white/70 mb-1 md:mb-2">
                            ${Icons.Info(14)} Sinopsis
                        </h4>
                        <p class="text-sm md:text-lg leading-snug text-white font-medium italic">
                            "${el.summary}"
                        </p>
                    </div>

                    <!-- Botón Actividades -->
                    <div class="mt-4">
                         ${el.activityUrl ? `
                            <a
                                href="${el.activityUrl}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-slate-900 font-bold rounded-xl shadow-lg transform hover:scale-[1.02] transition-all text-sm"
                            >
                                ${Icons.ClipboardList(18)}
                                Ver Actividades
                            </a>
                        ` : `
                            <button
                                disabled
                                class="flex items-center justify-center gap-2 w-full py-3 px-4 bg-black/20 text-white/40 font-semibold rounded-xl cursor-not-allowed border border-white/5 text-sm"
                            >
                                ${Icons.ClipboardList(18)}
                                Actividades (Pronto)
                            </button>
                        `}
                    </div>
                </div>

                <div class="mt-4 md:mt-8 flex flex-row md:flex-col gap-4 md:gap-2 text-xs md:text-sm text-white/60">
                    <div class="flex items-center gap-2 md:gap-3">
                        ${Icons.FlaskConical(16)}
                        <span>
                            Estado: ${[80, 35].includes(el.number) ? 'Líquido' : 
                            ['He','Ne','Ar','Kr','Xe','Rn','Og','H','N','O','F','Cl'].includes(el.symbol) ? 'Gas' : 'Sólido'}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Content Side (Comic) -->
            <div class="flex-1 bg-white relative flex flex-col h-full overflow-hidden">
                <button id="modal-close-desktop" class="absolute top-4 right-4 z-10 p-2 bg-slate-900/10 hover:bg-slate-900/80 hover:text-white rounded-full transition-all hidden md:block text-slate-800">
                    ${Icons.XIcon(24)}
                </button>

                <div class="flex-1 overflow-y-auto custom-scrollbar bg-gray-100 flex items-center justify-center p-2 md:p-4">
                    ${el.comicUrl ? (
                        el.comicUrl.includes('drive.google.com') ? 
                            `<iframe src="${el.comicUrl}" class="w-full h-full min-h-[300px] md:min-h-[500px] border-0 rounded-md shadow-sm bg-white" allow="autoplay" title="Visor de Comic"></iframe>` 
                            : 
                            `<img src="${el.comicUrl}" alt="Comic de ${el.name}" referrerpolicy="no-referrer" class="w-full h-auto max-w-full shadow-lg rounded-md border-4 border-slate-900">`
                    ) : `
                        <div class="text-center p-6 md:p-8 max-w-md border-4 border-dashed border-slate-300 rounded-3xl bg-slate-50 mx-4 my-8">
                            <div class="mx-auto text-yellow-500 mb-4 flex justify-center">${Icons.Zap(48, "w-12 h-12 md:w-16 md:h-16")}</div>
                            <h3 class="text-xl md:text-2xl font-bold text-slate-800 mb-2">¡Cómic en Producción!</h3>
                            <p class="text-sm md:text-base text-slate-500 mb-4 md:mb-6">
                                Aún no se ha cargado la viñeta para el <strong>${el.name}</strong>.
                            </p>
                        </div>
                    `}
                </div>
                
                <div class="p-3 bg-white border-t border-gray-200 text-center shrink-0">
                    <p class="text-[10px] md:text-xs text-slate-400 font-bold tracking-widest uppercase">
                        Elemental Cómics • Vol. 1 • ${el.name}
                    </p>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Event listeners for closing
    const closeFn = () => { state.selectedElement = null; renderModal(); };
    document.getElementById('modal-backdrop').onclick = closeFn;
    document.getElementById('modal-close-mobile').onclick = closeFn;
    const desktopClose = document.getElementById('modal-close-desktop');
    if (desktopClose) desktopClose.onclick = closeFn;
}

// Initial render
render();