// File: assets/js/mental.js
// Penjelasan: Script ini mengelola seluruh logika kuis interaktif "Deteksi Mental Kids".
// Mulai dari menampilkan pertanyaan, menyimpan jawaban, hingga menampilkan hasil.

document.addEventListener('DOMContentLoaded', () => {
    // --- Data Kuis ---
    const questions = [
        { q: "🎯 Saat belajar hal baru, kamu lebih suka...?", options: ["Melihat gambar atau video", "Mendengarkan penjelasan guru", "Mencoba langsung (praktek)"], key: "gaya_belajar" },
        { q: "🧩 Kalau ada waktu luang, kamu paling suka...?", options: ["Menggambar atau mewarnai", "Menyanyi atau mendengarkan musik", "Menyusun balok atau LEGO"], key: "minat_utama" },
        { q: "🤔 Saat menghadapi teka-teki sulit, apa yang kamu lakukan?", options: ["Mencari petunjuk gambar", "Meminta teman menceritakan jawabannya", "Terus mencoba-coba sampai berhasil"], key: "tingkat_kesabaran" },
        { q: "🌈 Dunia impianmu isinya lebih banyak...?", options: ["Warna-warni dan pemandangan indah", "Suara musik dan tawa riang", "Petualangan seru dan tantangan"], key: "preferensi_imajinasi" }
    ];

    // --- Variabel & Elemen DOM ---
    let currentQuestionIndex = 0;
    const userAnswers = {};

    const quizContainer = document.getElementById('quiz-container');
    const resultContainer = document.getElementById('result-container');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const progressBar = document.getElementById('progress-bar');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const retryBtn = document.getElementById('retry-btn');
    const resultText = document.getElementById('result-text');
    const resultJson = document.getElementById('result-json');
    const questionArea = document.getElementById('question-area');

    // --- Fungsi Utama ---

    function showQuestion(index) {
        // Animasi keluar
        questionArea.classList.add('opacity-0', 'transform', '-translate-y-3');

        setTimeout(() => {
            const question = questions[index];
            questionText.textContent = question.q;
            optionsContainer.innerHTML = ''; // Kosongkan opsi sebelumnya

            // Buat tombol untuk setiap opsi
            question.options.forEach(option => {
                const button = document.createElement('button');
                button.textContent = option;
                button.className = "w-full p-4 rounded-lg text-left transition-all duration-200 border-2";
                
                // Cek apakah opsi ini sudah dipilih sebelumnya
                if (userAnswers[question.key] === option) {
                    button.classList.add('bg-cyan-500', 'border-cyan-500', 'text-white', 'font-semibold');
                } else {
                    button.classList.add('bg-white/50', 'dark:bg-slate-700/50', 'border-transparent', 'hover:border-cyan-400', 'hover:bg-white/80');
                }
                
                button.onclick = () => selectAnswer(question.key, option);
                optionsContainer.appendChild(button);
            });

            updateNavigation();
            updateProgressBar();
            
            // Animasi masuk
            questionArea.classList.remove('opacity-0', '-translate-y-3');
        }, 300); // Sesuaikan durasi dengan transisi CSS
    }

    function selectAnswer(key, value) {
        userAnswers[key] = value;
        // Tampilkan ulang pertanyaan agar style tombol terpilih ter-update
        showQuestion(currentQuestionIndex); 
    }

    function updateNavigation() {
        // Atur visibilitas tombol prev/next
        prevBtn.disabled = currentQuestionIndex === 0;
        
        if (currentQuestionIndex === questions.length - 1) {
            nextBtn.textContent = 'Selesai ✨';
        } else {
            nextBtn.textContent = 'Berikutnya';
        }
    }

    function updateProgressBar() {
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function showResults() {
        quizContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');

        // Tampilkan hasil dalam format JSON
        resultJson.textContent = JSON.stringify(userAnswers, null, 2);

        // Analisis dummy sederhana
        let analysis = "Kamu punya cara belajar yang hebat!";
        if (userAnswers.gaya_belajar === "Melihat gambar atau video") {
            analysis = "Kamu adalah tipe pembelajar Visual! 🎨 Kamu suka belajar dengan melihat gambar, warna, dan diagram.";
        } else if (userAnswers.gaya_belajar === "Mendengarkan penjelasan guru") {
            analysis = "Kamu adalah tipe pembelajar Auditori! 🎧 Kamu mudah mengerti dengan mendengarkan cerita dan penjelasan.";
        } else if (userAnswers.gaya_belajar === "Mencoba langsung (praktek)") {
            analysis = "Kamu adalah tipe pembelajar Kinestetik! 🏃‍♂️ Kamu paling semangat belajar sambil bergerak dan mencoba langsung.";
        }
        resultText.textContent = analysis;
    }

    function resetQuiz() {
        currentQuestionIndex = 0;
        Object.keys(userAnswers).forEach(key => delete userAnswers[key]);
        resultContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');
        showQuestion(currentQuestionIndex);
    }
    
    // --- Event Listeners ---
    nextBtn.addEventListener('click', () => {
        // Cek apakah sudah menjawab sebelum lanjut
        if (!userAnswers[questions[currentQuestionIndex].key]) {
            alert("Pilih satu jawaban dulu ya!");
            return;
        }

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            showQuestion(currentQuestionIndex);
        } else {
            showResults();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            showQuestion(currentQuestionIndex);
        }
    });

    retryBtn.addEventListener('click', resetQuiz);

    // --- Mulai Kuis ---
    showQuestion(currentQuestionIndex);
});