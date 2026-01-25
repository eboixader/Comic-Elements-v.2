import React, { useState } from 'react';
import { elementsData, categoryColors, categoryNames } from './constants';
import { ElementData } from './types';
import { XIcon, BookOpen, Info, Zap, FlaskConical, ClipboardList } from './components/Icons';

const App: React.FC = () => {
    const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
    const [filter, setFilter] = useState<string | null>(null);

    const handleElementClick = (element: ElementData) => {
        setSelectedElement(element);
    };

    const closeOverlay = () => {
        setSelectedElement(null);
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-yellow-400 selection:text-black overflow-x-hidden">
            
            {/* Header */}
            <header className="p-6 md:p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
                <div className="relative z-10 px-2">
                    <h1 className="text-4xl md:text-7xl font-extrabold tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 drop-shadow-sm filter">
                        ELEMENTAL CÓMICS
                    </h1>
                    <p className="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto">
                        Descubre su historia y completa el reto. Haz clic en un elemento
                    </p>
                </div>
            </header>

            {/* Filtros */}
            <div className="flex flex-wrap justify-center gap-2 px-2 md:px-4 mb-8">
                <button 
                    onClick={() => setFilter(null)}
                    className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold transition-all ${!filter ? 'bg-white text-slate-900 scale-105' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                    Todos
                </button>
                {Object.entries(categoryNames).map(([key, name]) => (
                    <button
                        key={key}
                        onClick={() => setFilter(key)}
                        className={`px-2 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-semibold border transition-all 
                            ${filter === key 
                                ? 'bg-slate-700 border-white text-white shadow-lg scale-110' 
                                : 'bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                            }`}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {/* Grid Tabla */}
            <div className="w-full overflow-x-auto pb-12 px-2 md:px-8 custom-scrollbar">
                <div 
                    className="grid gap-1 md:gap-3 mx-auto"
                    style={{ 
                        gridTemplateColumns: 'repeat(18, minmax(40px, 1fr))', /* Columnas más estrechas en móvil */
                        minWidth: '800px', /* Permite que se encoja un poco más */
                        maxWidth: '1600px'
                    }}
                >
                    {elementsData.map((element) => {
                        const isDimmed = filter && filter !== element.category;
                        const baseStyle = categoryColors[element.category] || "bg-slate-700 border-slate-600";
                        
                        return (
                            <div
                                key={element.number}
                                onClick={() => handleElementClick(element)}
                                className={`
                                    relative aspect-square p-1 md:p-2 rounded md:rounded-lg border-2 cursor-pointer transition-all duration-300 group
                                    flex flex-col justify-between
                                    ${baseStyle}
                                    ${isDimmed ? 'opacity-20 scale-95 blur-[1px]' : 'opacity-100 hover:scale-110 hover:z-20 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]'}
                                `}
                                style={{
                                    gridColumn: element.col,
                                    gridRow: element.row
                                }}
                            >
                                <div className="flex justify-between items-start">
                                    <span className="text-[8px] md:text-xs font-mono opacity-80">{element.number}</span>
                                    {element.comicUrl && <BookOpen size={10} className="text-white animate-pulse md:block hidden" />}
                                </div>
                                <div className="text-center font-black text-sm md:text-3xl tracking-tighter group-hover:scale-110 transition-transform">
                                    {element.symbol}
                                </div>
                                <div className="text-[6px] md:text-xs font-medium truncate text-center opacity-90 hidden md:block">
                                    {element.name}
                                </div>
                            </div>
                        );
                    })}
                    
                    {/* Placeholders Lantánidos/Actínidos */}
                    <div className="col-start-3 row-start-6 flex items-center justify-center text-slate-600 font-bold text-xs md:text-lg opacity-50 select-none pointer-events-none border-2 border-dashed border-slate-700 rounded-lg">57-71</div>
                    <div className="col-start-3 row-start-7 flex items-center justify-center text-slate-600 font-bold text-xs md:text-lg opacity-50 select-none pointer-events-none border-2 border-dashed border-slate-700 rounded-lg">89-103</div>
                </div>
            </div>

            {/* Modal */}
            {selectedElement && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4">
                    <div 
                        className="absolute inset-0 bg-slate-900/90 backdrop-blur-md transition-opacity"
                        onClick={closeOverlay}
                    ></div>
                    
                    <div className="relative bg-slate-800 w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] rounded-xl shadow-2xl flex flex-col md:flex-row border border-slate-600 animate-modal overflow-hidden">
                        
                        {/* Info (Izquierda/Arriba) */}
                        <div className={`p-5 md:p-8 md:w-1/3 flex flex-col justify-between relative overflow-y-auto md:overflow-visible shrink-0 ${categoryColors[selectedElement.category]?.replace('text-white', '').split(' ')[0]} bg-opacity-20`}>
                            <div className="absolute -right-6 -bottom-6 text-8xl md:text-9xl font-black opacity-10 select-none text-white pointer-events-none">
                                {selectedElement.number}
                            </div>

                            <div>
                                <button 
                                    onClick={closeOverlay}
                                    className="absolute top-3 left-3 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white transition-colors md:hidden z-20"
                                >
                                    <XIcon size={18} />
                                </button>
                                
                                <div className="mt-8 md:mt-0 inline-block px-2 py-1 md:px-3 rounded-full bg-black/30 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-2 md:mb-4 border border-white/20">
                                    {categoryNames[selectedElement.category]}
                                </div>
                                
                                <h2 className="text-5xl md:text-6xl font-black mb-0 text-white drop-shadow-lg leading-none">{selectedElement.symbol}</h2>
                                <h3 className="text-2xl md:text-3xl font-bold text-white/90 mb-3 md:mb-4">{selectedElement.name}</h3>
                                
                                <div className="bg-black/20 p-3 md:p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                                    <h4 className="flex items-center gap-2 font-bold text-xs md:text-sm uppercase text-white/70 mb-1 md:mb-2">
                                        <Info size={14} /> Sinopsis
                                    </h4>
                                    <p className="text-sm md:text-lg leading-snug text-white font-medium italic">
                                        "{selectedElement.summary}"
                                    </p>
                                </div>
                                
                                {/* Botón de Actividades */}
                                <div className="mt-4">
                                     {selectedElement.activityUrl ? (
                                        <a
                                            href={selectedElement.activityUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-slate-900 font-bold rounded-xl shadow-lg transform hover:scale-[1.02] transition-all text-sm"
                                        >
                                            <ClipboardList size={18} />
                                            Ver Actividades
                                        </a>
                                    ) : (
                                        <button
                                            disabled
                                            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-black/20 text-white/40 font-semibold rounded-xl cursor-not-allowed border border-white/5 text-sm"
                                        >
                                            <ClipboardList size={18} />
                                            Actividades (Pronto)
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="mt-4 md:mt-8 flex flex-row md:flex-col gap-4 md:gap-2 text-xs md:text-sm text-white/60">
                                <div className="flex items-center gap-2 md:gap-3">
                                    <FlaskConical size={16} />
                                    <span>
                                        Estado: {[80, 35].includes(selectedElement.number) ? 'Líquido' : 
                                        ['He','Ne','Ar','Kr','Xe','Rn','Og','H','N','O','F','Cl'].includes(selectedElement.symbol) ? 'Gas' : 'Sólido'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Cómic (Derecha/Abajo) */}
                        <div className="flex-1 bg-white relative flex flex-col h-full overflow-hidden">
                            <button 
                                onClick={closeOverlay}
                                className="absolute top-4 right-4 z-10 p-2 bg-slate-900/10 hover:bg-slate-900/80 hover:text-white rounded-full transition-all hidden md:block text-slate-800"
                            >
                                <XIcon size={24} />
                            </button>

                            <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-100 flex items-center justify-center p-2 md:p-4">
                                {selectedElement.comicUrl ? (
                                    selectedElement.comicUrl.includes('drive.google.com') ? (
                                        <iframe 
                                            src={selectedElement.comicUrl} 
                                            className="w-full h-full min-h-[300px] md:min-h-[500px] border-0 rounded-md shadow-sm bg-white"
                                            allow="autoplay"
                                            title="Visor de Comic"
                                        ></iframe>
                                    ) : (
                                        <img 
                                            src={selectedElement.comicUrl} 
                                            alt={`Comic de ${selectedElement.name}`}
                                            referrerPolicy="no-referrer"
                                            className="w-full h-auto max-w-full shadow-lg rounded-md border-4 border-slate-900"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.onerror = null; 
                                                if (target.parentElement) {
                                                    target.parentElement.innerHTML = `<div class="text-center p-4 text-red-500 font-bold">Error al cargar imagen.</div>`;
                                                }
                                            }}
                                        />
                                    )
                                ) : (
                                    <div className="text-center p-6 md:p-8 max-w-md border-4 border-dashed border-slate-300 rounded-3xl bg-slate-50 mx-4 my-8">
                                        <Zap size={48} className="mx-auto text-yellow-500 mb-4 md:w-16 md:h-16" />
                                        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">¡Cómic en Producción!</h3>
                                        <p className="text-sm md:text-base text-slate-500 mb-4 md:mb-6">
                                            Aún no se ha cargado la viñeta para el <strong>{selectedElement.name}</strong>.
                                        </p>
                                    </div>
                                )}
                            </div>
                            
                            <div className="p-3 bg-white border-t border-gray-200 text-center shrink-0">
                                <p className="text-[10px] md:text-xs text-slate-400 font-bold tracking-widest uppercase">
                                    Elemental Cómics • Vol. 1 • {selectedElement.name}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="text-center py-8 md:py-10 text-slate-500 text-xs md:text-sm border-t border-slate-800 mt-8 md:mt-12 bg-slate-900/50 px-4">
                <div className="max-w-3xl mx-auto flex flex-col gap-2">
                    <p className="font-bold text-slate-300 text-sm md:text-base">
                        © 2026 CSI Flors • Creado por Ernest Boixader
                    </p>
                    <p className="text-slate-400">
                        Todos los cómics han sido creados utilizando la IA de <span className="text-yellow-500 font-semibold">NotebookLM</span>.
                    </p>
                    <p className="text-[10px] md:text-xs text-slate-600 mt-2 leading-relaxed">
                        Esta obra está bajo una licencia <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer" className="hover:text-slate-400 underline">Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional</a>.
                        <br/>Diseñada para potenciar tu creatividad.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;