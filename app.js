// ========================================
// DATA DESA
// ========================================
const desaData = [
    { 
        nama: "Desa Kedungwringin", 
        kepala: "Parminah", 
        rt: 47, 
        rw: 8,
        petaFile: "petadesakdw.html"
    },
    { 
        nama: "Desa Kedungwuluh Kidul",  
        kepala: " Warsikin", 
        rt: 10, 
        rw: 2,
        petaFile: "petakedungwuluh.html"
    },
    { 
        nama: "Desa Pegalongan", 
        kepala: "SuKasmidi, S.Pd.", 
        rt: 14, 
        rw: 3,
        petaFile: "petapegalongan.html"
    },
    { 
        nama: "Desa Karanganyar", 
        kepala: "Ahmad Syaikhu, S.Pd", 
        rt: 13, 
        rw: 3,
        petaFile: "petakaranganyar.html"
    }
];

const allDesa = [
    "Desa Patikraja", 
    "Desa Kedungwuluh Lor", 
    "Desa Kedungwuluh Kidul", 
    "Desa Sidabowa",
    "Desa Sawangan Wetan", 
    "Desa Kedungwringin", 
    "Desa Notog", 
    "Desa Wlahar Kulon",
    "Desa Karanganyar", 
    "Desa Pegalongan", 
    "Desa Sokawera Kidul", 
    "Desa Kendungrandu",
    "Desa Karangendep"
];

// Desa yang bisa diklik (memiliki data lengkap)
const clickableDesa = ["Desa Kedungwringin", "Desa Karanganyar", "Desa Kedungwuluh Kidul", "Desa Pegalongan"];

// ========================================
// EFEK MENGETIK (UNTUK BERANDA)
// ========================================
function initTypingEffect() {
    const element = document.getElementById("typing-text");
    if (!element) return; // aman kalau bukan di beranda

    const text = "Selamat Datang di Kecamatan Patikraja";
    const speed = 80;
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ========================================
// FUNGSI ACCORDION
// ========================================
function initAccordion() {
    const accordionButton = document.getElementById('accordion-button');
    const accordionContent = document.getElementById('accordion-content');
    const accordionIcon = document.getElementById('accordion-icon');
    
    if (accordionButton && accordionContent && accordionIcon) {
        accordionButton.addEventListener('click', function() {
            // Toggle class 'show' untuk animation
            accordionContent.classList.toggle('show');
            
            // Rotate icon
            if (accordionContent.classList.contains('show')) {
                accordionIcon.style.transform = 'rotate(180deg)';
            } else {
                accordionIcon.style.transform = 'rotate(0deg)';
            }
        });
    }
}

// ========================================
// FUNGSI UNTUK HALAMAN BERANDA (index.html)
// ========================================
function initBerandaPage() {
    const desaListContainer = document.getElementById('desa-list');
    
    if (desaListContainer) {
        const desaHTML = allDesa.map((desa, index) => {
            const isClickable = clickableDesa.includes(desa);
            const cursorClass = isClickable ? 'cursor-pointer hover:scale-105 hover:shadow-lg' : '';
            const dataAttr = isClickable ? `data-desa="${desa}"` : '';
            
            return `
            <div class="glass-card rounded-lg p-4 card-hover fade-in-up flex items-center ${cursorClass}" 
                 style="animation-delay: ${0.1 * (index + 1)}s;"
                 ${dataAttr}>
                <svg class="w-6 h-6 text-purple-600 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span class="text-gray-700 font-medium">${desa}</span>
                ${isClickable ? '<svg class="w-5 h-5 text-purple-500 ml-auto" fill="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>' : ''}
            </div>
            `;
        }).join('');
        
        desaListContainer.innerHTML = desaHTML;
        
        // Add click event listeners untuk desa yang bisa diklik
        const clickableCards = desaListContainer.querySelectorAll('[data-desa]');
        clickableCards.forEach(card => {
            card.addEventListener('click', function() {
                const desaName = this.getAttribute('data-desa');
                // Simpan nama desa ke localStorage
                localStorage.setItem('selectedDesa', desaName);
                // Redirect ke halaman desa
                window.location.href = 'desa.html';
            });
        });
    }

    // 🔥 panggil efek mengetik
    initTypingEffect();
}

// ========================================
// FUNGSI UNTUK HALAMAN PETA DESA (desa.html)
// ========================================
function initDesaPage() {
    const selector = document.getElementById('desa-selector');
    const desaContent = document.getElementById('desa-content');
    
    if (selector) {
        // Populate dropdown dengan data desa
        desaData.forEach((desa, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = desa.nama;
            selector.appendChild(option);
        });
        
        // Cek apakah ada desa yang dipilih dari localStorage
        const selectedDesaName = localStorage.getItem('selectedDesa');
        
        if (selectedDesaName) {
            // Cari index desa berdasarkan nama
            const desaIndex = desaData.findIndex(d => d.nama === selectedDesaName);
            
            if (desaIndex !== -1) {
                selector.value = desaIndex;
                showDesaDetail(desaIndex);
                // Hapus dari localStorage setelah digunakan
                localStorage.removeItem('selectedDesa');
            }
        }
        
        // Event listener untuk perubahan pilihan desa
        selector.addEventListener('change', function(e) {
            const index = e.target.value;
            
            if (index === '') {
                desaContent.classList.add('hidden');
                hideMap();
                // Reset accordion jika desa dikosongkan
                const accordionContent = document.getElementById('accordion-content');
                const accordionIcon = document.getElementById('accordion-icon');
                if (accordionContent) {
                    accordionContent.classList.remove('show');
                }
                if (accordionIcon) {
                    accordionIcon.style.transform = 'rotate(0deg)';
                }
            } else {
                showDesaDetail(index);
            }
        });
        
        // Initialize accordion
        initAccordion();
    }
}

// Fungsi helper untuk menampilkan detail desa
function showDesaDetail(index) {
    const desaContent = document.getElementById('desa-content');
    const desa = desaData[index];
    
    // Update informasi desa
    document.getElementById('selected-desa-name').textContent = desa.nama;
    document.getElementById('map-desa-name').textContent = desa.nama;
    document.getElementById('info-luas').textContent = desa.luas;
    document.getElementById('info-kepala').textContent = desa.kepala;
    document.getElementById('info-rt').textContent = desa.rt;
    document.getElementById('info-rw').textContent = desa.rw;
    
    // Load peta di iframe
    loadMap(desa.petaFile);
    
    // Tampilkan konten desa
    desaContent.classList.remove('hidden');
    
    // Reset accordion ke posisi tertutup
    const accordionContent = document.getElementById('accordion-content');
    const accordionIcon = document.getElementById('accordion-icon');
    if (accordionContent) {
        accordionContent.classList.remove('show');
    }
    if (accordionIcon) {
        accordionIcon.style.transform = 'rotate(0deg)';
    }
    
    // Scroll ke konten desa dengan smooth animation
    setTimeout(() => {
        desaContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Fungsi untuk memuat peta di iframe
function loadMap(petaFile) {
    const mapIframe = document.getElementById('map-iframe');
    const mapPlaceholder = document.getElementById('map-placeholder');
    
    if (mapIframe && mapPlaceholder) {
        // Set src iframe
        mapIframe.src = petaFile;
        
        // Tampilkan iframe, sembunyikan placeholder
        mapIframe.classList.remove('hidden');
        mapPlaceholder.classList.add('hidden');
    }
}

// Fungsi untuk menyembunyikan peta
function hideMap() {
    const mapIframe = document.getElementById('map-iframe');
    const mapPlaceholder = document.getElementById('map-placeholder');
    
    if (mapIframe && mapPlaceholder) {
        // Sembunyikan iframe, tampilkan placeholder
        mapIframe.classList.add('hidden');
        mapIframe.src = ''; // Clear iframe src
        mapPlaceholder.classList.remove('hidden');
    }
}

// ========================================
// INISIALISASI SAAT DOKUMEN DIMUAT
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        initBerandaPage();
    } else if (currentPage === 'desa.html') {
        initDesaPage();
    }
});
