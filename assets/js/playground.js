// File: assets/js/playground.js
// VERSI PROFESIONAL - TANPA ALERT/CONFIRM, DENGAN NOTIFIKASI

document.addEventListener('DOMContentLoaded', () => {

    // --- PENYESUAIAN BLOK BAWAAN BLOCKLY ---
    Blockly.JavaScript['text_print'] = (block) => `console.log(${Blockly.JavaScript.valueToCode(block, 'TEXT', Blockly.JavaScript.ORDER_NONE) || "''"});\n`;
    Blockly.JavaScript['text_prompt_ext'] = (block) => [`(function() { console.log('Meminta input: ' + ${Blockly.JavaScript.valueToCode(block, 'TEXT', Blockly.JavaScript.ORDER_NONE) || "''"}); return 'jawaban dummy'; })()`, Blockly.JavaScript.ORDER_FUNCTION_CALL];

    // --- INISIALISASI WORKSPACE & TEMA DINAMIS ---
    const workspace = Blockly.inject('blocklyDiv', {
        toolbox: {
            kind: "categoryToolbox",
            contents: [
                {
                    kind: "category",
                    name: "Logika",
                    colour: "#5C81A6",
                    contents: [
                        { kind: "block", type: "controls_if" },
                        { kind: "block", type: "logic_compare" },
                        { kind: "block", type: "logic_operation" },
                        { kind: "block", type: "logic_negate" },
                        { kind: "block", type: "logic_boolean" },
                        { kind: "block", type: "logic_null" },
                        { kind: "block", type: "logic_ternary" }
                    ]
                },
                {
                    kind: "category",
                    name: "Perulangan",
                    colour: "#5BA55B",
                    contents: [
                        { kind: "block", type: "controls_repeat_ext" },
                        { kind: "block", type: "controls_whileUntil" },
                        { kind: "block", type: "controls_for" },
                        { kind: "block", type: "controls_forEach" },
                        { kind: "block", type: "controls_flow_statements" }
                    ]
                },
                {
                    kind: "category",
                    name: "Matematika",
                    colour: "#5C68A6",
                    contents: [
                        { kind: "block", type: "math_number" },
                        { kind: "block", type: "math_arithmetic" },
                        { kind: "block", type: "math_single" },
                        { kind: "block", type: "math_trig" },
                        { kind: "block", type: "math_constant" },
                        { kind: "block", type: "math_number_property" },
                        { kind: "block", type: "math_round" },
                        { kind: "block", type: "math_on_list" },
                        { kind: "block", type: "math_modulo" },
                        { kind: "block", type: "math_constrain" },
                        { kind: "block", type: "math_random_int" },
                        { kind: "block", type: "math_random_float" }
                    ]
                },
                {
                    kind: "category",
                    name: "Teks",
                    colour: "#5BA58C",
                    contents: [
                        { kind: "block", type: "text" },
                        { kind: "block", type: "text_join" },
                        { kind: "block", type: "text_append" },
                        { kind: "block", type: "text_length" },
                        { kind: "block", type: "text_isEmpty" },
                        { kind: "block", type: "text_indexOf" },
                        { kind: "block", type: "text_charAt" },
                        { kind: "block", type: "text_getSubstring" },
                        { kind: "block", type: "text_changeCase" },
                        { kind: "block", type: "text_trim" },
                        { kind: "block", type: "text_print" },
                        { kind: "block", type: "text_prompt_ext" }
                    ]
                },
                {
                    kind: "category",
                    name: "Daftar",
                    colour: "#745CA6",
                    contents: [
                        { kind: "block", type: "lists_create_with" },
                        { kind: "block", type: "lists_repeat" },
                        { kind: "block", type: "lists_length" },
                        { kind: "block", type: "lists_isEmpty" },
                        { kind: "block", type: "lists_indexOf" },
                        { kind: "block", type: "lists_getIndex" },
                        { kind: "block", type: "lists_setIndex" },
                        { kind: "block", type: "lists_getSublist" },
                        { kind: "block", type: "lists_sort" },
                        { kind: "block", type: "lists_split" }
                    ]
                },
                { kind: "sep" },
                {
                    kind: "category",
                    name: "Variabel",
                    custom: "VARIABLE",
                    colour: "#A65C81"
                },
                {
                    kind: "category",
                    name: "Fungsi",
                    custom: "PROCEDURE",
                    colour: "#9A5CA6"
                }
            ]
        },

        // Tema & konfigurasi workspace
        theme: Blockly.Themes.Zelos,
        grid: {
            spacing: 20,
            length: 3,
            colour: "#ccc",
            snap: true
        },
        zoom: {
            controls: true,
            wheel: true,
            startScale: 0.9
        }
    });


    // Logika tema dinamis untuk editor Blockly
    const updateBlocklyTheme = (theme) => {
        const isDark = theme === 'dark';
        workspace.setTheme(isDark ? Blockly.Themes.Dark : Blockly.Themes.Zelos);

        // 🌙 Ubah warna kategori agar kontras di dark mode
        if (isDark) {
            const toolbox = document.querySelector('.blocklyToolboxDiv');
            if (toolbox) {
                toolbox.style.backgroundColor = '#1e293b';
            }
            const labels = document.querySelectorAll('.blocklyTreeLabel');
            labels.forEach(el => el.style.color = '#f8fafc');
        } else {
            const toolbox = document.querySelector('.blocklyToolboxDiv');
            if (toolbox) {
                toolbox.style.backgroundColor = '';
            }
            const labels = document.querySelectorAll('.blocklyTreeLabel');
            labels.forEach(el => el.style.color = '');
        }
    };

    const observer = new MutationObserver((mutations) => mutations.forEach((mutation) => { if (mutation.attributeName === 'data-theme') updateBlocklyTheme(mutation.target.getAttribute('data-theme')); }));
    observer.observe(document.documentElement, { attributes: true });
    updateBlocklyTheme(document.documentElement.getAttribute('data-theme'));

    // --- ELEMEN DOM ---
    const runCodeBtn = document.getElementById('runCodeBtn');
    const outputPanel = document.getElementById('output');
    const saveBtn = document.getElementById('saveBtn');
    const loadBtn = document.getElementById('loadBtn');
    const clearBtn = document.getElementById('clearBtn');
    const exportBtn = document.getElementById('exportBtn');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');

    // ==================================================================
    // ## SISTEM NOTIFIKASI BARU ##
    // ==================================================================
    let notificationTimeout;
    const showNotification = (message, type = 'success') => {
        clearTimeout(notificationTimeout);
        notificationMessage.textContent = message;

        // Reset classes
        notification.className = 'fixed bottom-5 right-5 z-50 p-4 rounded-lg shadow-xl text-white opacity-0 transform translate-y-2 pointer-events-none';

        // Tambah kelas warna berdasarkan tipe
        if (type === 'success') {
            notification.classList.add('bg-green-500');
        } else if (type === 'error') {
            notification.classList.add('bg-red-500');
        } else { // info
            notification.classList.add('bg-blue-500');
        }

        // Tampilkan notifikasi
        notification.classList.remove('opacity-0', 'translate-y-2');

        // Sembunyikan setelah 3 detik
        notificationTimeout = setTimeout(() => {
            notification.classList.add('opacity-0', 'translate-y-2');
        }, 3000);
    };

    // --- FUNGSI-FUNGSI UTAMA (DIUBAH UNTUK MENGGUNAKAN NOTIFIKASI) ---
    const saveWorkspace = () => {
        try {
            localStorage.setItem('beliacode_playground_save', JSON.stringify(Blockly.serialization.workspaces.save(workspace)));
            showNotification('Proyek berhasil disimpan!');
        } catch (e) { console.error(e); showNotification('Gagal menyimpan proyek.', 'error'); }
    };

    const loadWorkspace = () => {
        const savedData = localStorage.getItem('beliacode_playground_save');
        if (!savedData) { showNotification('Tidak ada proyek tersimpan.', 'error'); return; }
        try {
            Blockly.serialization.workspaces.load(JSON.parse(savedData), workspace);
            showNotification('Proyek berhasil dimuat!');
        } catch (e) { console.error(e); showNotification('Gagal memuat proyek.', 'error'); }
    };

    const exportCode = () => {
        const lang = document.getElementById('languageSelect').value;
        try {
            let code = '';
            if (lang === 'js') {
                code = Blockly.JavaScript.workspaceToCode(workspace);
            } else if (lang === 'c') {
                code = Blockly.C.workspaceToCode(workspace);
            }
            navigator.clipboard.writeText(code);
            showNotification(`Kode ${lang.toUpperCase()} berhasil disalin ke clipboard!`, 'info');
        } catch (e) {
            console.error(e);
            showNotification('Gagal menyalin kode.', 'error');
        }
    };

    // ==================================================================
    // ## LOGIKA KONFIRMASI HAPUS BARU ##
    // ==================================================================
    let isConfirmingClear = false;
    let clearConfirmTimeout;
    const clearWorkspace = () => {
        if (!isConfirmingClear) {
            isConfirmingClear = true;
            clearBtn.textContent = 'Yakin? Hapus';
            clearBtn.classList.add('bg-yellow-400', 'text-black');

            clearConfirmTimeout = setTimeout(() => {
                isConfirmingClear = false;
                clearBtn.textContent = 'Hapus';
                clearBtn.classList.remove('bg-yellow-400', 'text-black');
            }, 3000); // Batas waktu konfirmasi 3 detik
        } else {
            clearTimeout(clearConfirmTimeout);
            workspace.clear();
            isConfirmingClear = false;
            clearBtn.textContent = 'Hapus';
            clearBtn.classList.remove('bg-yellow-400', 'text-black');
            showNotification('Papan kerja telah dibersihkan.', 'info');
        }
    };

    // --- FUNGSI RUN CODE & RESIZER (TETAP SAMA) ---
    const runCode = () => { const code = Blockly.JavaScript.workspaceToCode(workspace); outputPanel.textContent = ''; try { const originalLog = console.log; console.log = (message) => { outputPanel.textContent += `> ${message}\n`; }; eval(code); console.log = originalLog; if (outputPanel.textContent.trim() === '') { outputPanel.textContent = '> Kode berhasil dieksekusi tanpa output.'; } } catch (error) { outputPanel.textContent = `> Error: ${error.message}`; } };
    const resizer = document.getElementById('resizer'); const mainContent = document.getElementById('main-content'); const outputArea = document.getElementById('output-area'); let isResizing = false;
    resizer.addEventListener('mousedown', () => { isResizing = true; document.addEventListener('mousemove', handleMouseMove); document.addEventListener('mouseup', stopResize); });
    const handleMouseMove = (e) => { if (!isResizing) return; const mainRect = mainContent.getBoundingClientRect(); let newHeight = mainRect.bottom - e.clientY; if (newHeight < 50) newHeight = 50; if (newHeight > mainRect.height - 100) newHeight = mainRect.height - 100; outputArea.style.height = `${newHeight}px`; Blockly.svgResize(workspace); };
    const stopResize = () => { isResizing = false; document.removeEventListener('mousemove', handleMouseMove); document.removeEventListener('mouseup', stopResize); };
    // --- MUAT BLOK BAWAAN JIKA TIDAK ADA DATA TERSIMPAN ---
    const loadStarterBlocks = () => { if (!localStorage.getItem('beliacode_playground_save')) { const starterJson = { "blocks": { "languageVersion": 0, "blocks": [{ "type": "variables_set", "x": 60, "y": 40, "fields": { "VAR": { "id": "var_pesan" } }, "next": { "block": { "type": "text_print", "inputs": { "TEXT": { "block": { "type": "variables_get", "fields": { "VAR": { "id": "var_pesan" } } } } } } }, "inputs": { "VALUE": { "block": { "type": "text", "fields": { "TEXT": "Halo dari Beliacode!" } } } } }], "variables": [{ "name": "pesan", "id": "var_pesan" }] } }; Blockly.serialization.workspaces.load(starterJson, workspace); } };

    // --- EVENT LISTENERS ---
    saveBtn.addEventListener('click', saveWorkspace);
    loadBtn.addEventListener('click', loadWorkspace);
    clearBtn.addEventListener('click', clearWorkspace);
    exportBtn.addEventListener('click', exportCode);
    runCodeBtn.addEventListener('click', runCode);

    loadStarterBlocks();
    window.addEventListener('resize', () => Blockly.svgResize(workspace), false);
});