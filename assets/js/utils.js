/**
 * v5.5 Utility Engine
 * Premium Features: Theme Engine and Advanced Interactivity.
 */

const v5Utils = {
    /**
     * Draggable Engine: Makes elements draggable while updating callback
     */
    initDraggable: (el, onDrag) => {
        let isDragging = false;
        let startX, startY;
        let initialLeft, initialTop;

        const start = (e) => {
            if (e.button !== 0 && e.type !== 'touchstart') return;
            isDragging = true;
            el.classList.add('dragging');
            
            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
            
            startX = clientX;
            startY = clientY;
            initialLeft = parseInt(el.style.left) || 0;
            initialTop = parseInt(el.style.top) || 0;

            document.addEventListener('mousemove', move);
            document.addEventListener('mouseup', stop);
            document.addEventListener('touchmove', move);
            document.addEventListener('touchend', stop);
        };

        const move = (e) => {
            if (!isDragging) return;
            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
            
            const dx = clientX - startX;
            const dy = clientY - startY;

            el.style.left = `${initialLeft + dx}px`;
            el.style.top = `${initialTop + dy}px`;

            if (onDrag) onDrag(initialLeft + dx + 25, initialTop + dy + 25);
        };

        const stop = () => {
            isDragging = false;
            el.classList.remove('dragging');
            document.removeEventListener('mousemove', move);
            document.removeEventListener('mouseup', stop);
            document.removeEventListener('touchmove', move);
            document.removeEventListener('touchend', stop);
        };

        el.addEventListener('mousedown', start);
        el.addEventListener('touchstart', start);
    },

    /**
     * Theme Engine: Switches between premium visual sets
     */
    setTheme: (themeName) => {
        document.body.classList.remove('arctic', 'matrix');
        if (themeName !== 'neon') {
            document.body.classList.add(themeName);
        }
        localStorage.setItem('dsa-theme', themeName);
        console.log(`Theme switched to: ${themeName}`);
    },

    initPremiumUI: () => {
        // Load saved theme
        const savedTheme = localStorage.getItem('dsa-theme');
        if (savedTheme) v5Utils.setTheme(savedTheme);

        // Add Theme Toggle Only (Removed Command Center)
        const cc = document.createElement('div');
        cc.className = 'command-center';
        cc.style.bottom = '30px';
        cc.innerHTML = `
            <div class="action-chip" onclick="v5Utils.toggleQuickTheme()">
                <span>🎨</span> SWITCH THEME
            </div>
        `;
        document.body.appendChild(cc);
    },

    toggleQuickTheme: () => {
        const themes = ['neon', 'arctic', 'matrix'];
        const current = Array.from(document.body.classList).find(c => themes.includes(c)) || 'neon';
        const next = themes[(themes.indexOf(current) + 1) % themes.length];
        v5Utils.setTheme(next);
    },

    exportJSON: (data, filename) => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }
};

window.v5Utils = v5Utils;
document.addEventListener('DOMContentLoaded', v5Utils.initPremiumUI);
