const questions = [
    {
        question: "Jika panah ini berputar 90° searah jarum jam, kemana arahnya? (Bayangkan panah menunjuk ke atas).",
        options: ["Utara", "Timur", "Selatan", "Barat"],
        answer: "Timur"
    },
    {
        question: "Perhatikan pola berikut: Persegi, Lingkaran, Persegi, Lingkaran, ...? Apa bentuk selanjutnya?",
        options: ["Persegi", "Segitiga", "Lingkaran", "Bintang"],
        answer: "Persegi"
    },
    {
        question: "Jika 'TERBANG' berlawanan dengan 'JATUH', maka 'BERSINAR' berlawanan dengan...?",
        options: ["GELAP", "TERANG", "REDUP", "KILAU"],
        answer: "REDUP"
    },
    {
        question: "Manakah yang tidak sesuai dengan kelompoknya? (Bayangkan ada 4 gambar: apel, pisang, jeruk, kentang).",
        options: ["Apel", "Kentang", "Jeruk", "Pisang"],
        answer: "Kentang"
    },
    {
        question: "Jika sebuah cermin memantulkan 'b', manakah yang terlihat di cermin?",
        options: ["b", "d", "p", "q"],
        answer: "d"
    },
    {
        question: "Lengkapi deret berikut: Matahari, Bulan, Bintang, ...?",
        options: ["Langit", "Planet", "Malam", "Siang"],
        answer: "Planet"
    },
    {
        question: "Saya adalah benda yang bisa diisi, tapi saya tidak punya mulut. Apakah saya?",
        options: ["Gelas", "Ember", "Botol", "Toples"],
        answer: "Botol"
    },
    {
        question: "Manakah yang merupakan antonim dari 'fleksibel'?",
        options: ["Elastis", "Kaku", "Lentur", "Lemas"],
        answer: "Kaku"
    },
    {
        question: "Lengkapi deret berikut: 'A', 'C', 'E', 'G', ...?",
        options: ["H", "I", "J", "K"],
        answer: "I"
    },
    {
        question: "Pilihlah bentuk yang sesuai untuk melengkapi pola ini. (Bayangkan pola: segitiga ke atas, segitiga ke bawah, segitiga ke atas, ...)",
        options: ["Segitiga ke atas", "Segitiga ke bawah", "Lingkaran", "Persegi"],
        answer: "Segitiga ke bawah"
    },
    {
        question: "Jika 'PANJANG' adalah 'PENDEK', maka 'CERAH' adalah...?",
        options: ["GELAP", "TERANG", "MALAM", "SIANG"],
        answer: "GELAP"
    },
    {
        question: "Saya memiliki gunung dan sungai, tapi tidak ada air. Saya memiliki kota dan negara, tapi tidak ada bangunan. Apakah saya?",
        options: ["Peta", "Buku", "Dunia", "Lukisan"],
        answer: "Peta"
    },
    {
        question: "Jika Anda berbicara, saya pecah. Apakah saya?",
        options: ["Janji", "Gelas", "Rahasia", "Keheningan"],
        answer: "Keheningan"
    },
    {
        question: "Pilihlah analogi yang paling sesuai: 'Sepatu' adalah 'Kaki', seperti 'Topi' adalah...?",
        options: ["Tangan", "Mata", "Kepala", "Leher"],
        answer: "Kepala"
    },
    {
        question: "Manakah yang merupakan superordinat dari 'merah', 'biru', dan 'hijau'?",
        options: ["Warna", "Cahaya", "Pelangi", "Kuning"],
        answer: "Warna"
    },
    {
        question: "Pilihlah gambar yang tidak sesuai. (Bayangkan 4 gambar: kotak yang diarsir sebagian, kotak yang diarsir penuh, lingkaran yang diarsir sebagian, dan segitiga yang diarsir sebagian).",
        options: ["Kotak yang diarsir sebagian", "Lingkaran yang diarsir sebagian", "Segitiga yang diarsir sebagian", "Kotak yang diarsir penuh"],
        answer: "Kotak yang diarsir penuh"
    },
    {
        question: "Jika 'dingin' adalah 'hangat', maka 'basah' adalah...?",
        options: ["Hujan", "Kering", "Air", "Lembap"],
        answer: "Kering"
    },
    {
        question: "Saya punya leher tapi tidak punya kepala. Saya punya tubuh tapi tidak punya tangan. Apakah saya?",
        options: ["Baju", "Botol", "Kemeja", "Gelas"],
        answer: "Baju"
    },
    {
        question: "Lengkapi deret berikut: Januari, Maret, Mei, ...?",
        options: ["Juni", "Juli", "September", "November"],
        answer: "Juli"
    },
    {
        question: "Sebuah kereta api listrik bergerak ke utara. Angin bertiup dari timur. Ke arah mana asap kereta api akan pergi?",
        options: ["Barat", "Timur", "Utara", "Tidak ada asap"],
        answer: "Tidak ada asap"
    }
];

const essayQuestions = [
    {
        question: "Bayangkan Anda berada di sebuah ruangan gelap gulita. Di tangan Anda ada korek api, lilin, dan lampu minyak. Apa yang akan Anda nyalakan pertama kali dan mengapa?",
        answer: "Korek api. Karena Anda membutuhkan korek api untuk menyalakan lilin atau lampu minyak."
    },
    {
        question: "Jika Anda memiliki 10 pasang kaus kaki berwarna putih, dan 10 pasang kaus kaki berwarna hitam, berapa kaus kaki yang harus Anda ambil secara acak di dalam kegelapan untuk mendapatkan sepasang kaus kaki dengan warna yang sama?",
        answer: "Tiga kaus kaki. Kaus kaki pertama dan kedua bisa jadi berbeda warna. Kaus kaki ketiga pasti akan cocok dengan salah satu dari dua kaus kaki yang sudah diambil."
    },
    {
        question: "Seorang pembunuh dihukum mati. Dia memiliki tiga ruangan untuk dipilih: Ruangan pertama penuh dengan api yang berkobar. Ruangan kedua penuh dengan pembunuh lain yang menunggu dengan pistol. Ruangan ketiga berisi tiga singa yang belum makan selama tiga tahun. Ruangan mana yang paling aman untuk dipilih?",
        answer: "Ruangan ketiga. Singa-singa yang tidak makan selama tiga tahun pasti sudah mati."
    },
    {
        question: "Ada tiga kotak. Satu berisi apel, satu berisi jeruk, dan satu berisi campuran apel dan jeruk. Semua kotak diberi label yang salah. Berapa kotak yang harus Anda buka, dan apa yang harus Anda lakukan untuk melabeli semua kotak dengan benar?",
        answer: "Buka satu kotak yang berlabel 'campuran'. Jika Anda menemukan apel di dalamnya, maka kotak itu berisi apel. Kotak yang berlabel 'apel' pasti berisi jeruk, dan kotak yang berlabel 'jeruk' pasti berisi campuran."
    },
    {
        question: "Sebutkan 3 kata yang memiliki arti berlawanan dengan kata 'panjang' dan jelaskan mengapa.",
        answer: "Pendek, singkat, dan sempit. Karena 'pendek' adalah lawan dari panjang (untuk objek), 'singkat' adalah lawan dari panjang (untuk waktu atau narasi), dan 'sempit' adalah lawan dari panjang (untuk ruang atau dimensi)."
    },
    {
        question: "Jika 5 + 5 = 10 dan 6 + 6 = 12, maka bagaimana Anda bisa membuat 11 dari angka 5 dan 6?",
        answer: "Jawaban yang paling logis adalah 5 + 6 = 11. Pertanyaan ini menguji apakah Anda akan mencari pola yang rumit padahal jawabannya sederhana."
    },
    {
        question: "Jelaskan perbedaan antara penalaran deduktif dan induktif dengan contoh singkat.",
        answer: "Penalaran deduktif bergerak dari umum ke spesifik. Contoh: 'Semua manusia fana. Socrates adalah manusia. Maka, Socrates fana.' Penalaran induktif bergerak dari spesifik ke umum. Contoh: 'Kucing pertama yang saya lihat berwarna hitam. Kucing kedua juga. Maka, semua kucing berwarna hitam.'"
    },
    {
        question: "Anda memiliki satu botol air dan satu botol berisi racun. Keduanya tidak berbau dan tidak berwarna. Jika Anda minum racun, Anda akan mati. Jika Anda mencampurkan keduanya dan meminumnya, Anda juga akan mati. Namun, jika Anda mencampurkan air ke dalam racun dan meminumnya, Anda akan selamat. Mengapa?",
        answer: "Ini adalah teka-teki. Racun yang dimaksud adalah racun es. Ketika air ditambahkan, es tersebut mencair, dan air yang tidak beracun dapat diminum."
    },
    {
        question: "Sebuah kereta api listrik bergerak ke selatan. Angin bertiup kencang dari timur laut. Ke arah mana asap kereta api akan pergi?",
        answer: "Tidak ada asap. Kereta api listrik tidak menghasilkan asap."
    },
    {
        question: "Ada seorang penjual yang menjual buah-buahan di pasar. Dia menimbang buah dengan timbangan. Dia hanya punya dua buah pemberat, yaitu 1 kg dan 5 kg. Bagaimana dia bisa menimbang 2 kg, 3 kg, 4 kg, dan 6 kg menggunakan hanya dua pemberat ini?",
        answer: "2 kg: Letakkan pemberat 5 kg di satu sisi, dan pemberat 1 kg bersama dengan buah di sisi lain. Buah yang ditimbang akan seberat 4 kg. 3 kg: Letakkan pemberat 5 kg di satu sisi, dan pemberat 1 kg bersama dengan buah di sisi lain. Buah yang ditimbang akan seberat 4 kg. 4 kg: Letakkan pemberat 5 kg di satu sisi, dan pemberat 1 kg bersama dengan buah di sisi lain. Buah yang ditimbang akan seberat 4 kg. 6 kg: Letakkan kedua pemberat (1 kg dan 5 kg) di satu sisi. Total berat 6 kg akan ditimbang."
    }
];

let currentQuestionIndex = 0;
let currentEssayIndex = 0;
let score = 0;
let selectedOption = null;
let essayAnswers = {};

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results-container');
const scoreSpan = document.getElementById('score');
const percentageSpan = document.getElementById('percentage');
const essayContainer = document.getElementById('essay-container');
const essayQuestionText = document.getElementById('essay-question-text');
const essayAnswerArea = document.getElementById('essay-answer-area');
const essayTextarea = document.getElementById('essay-textarea');
const submitEssayButton = document.getElementById('submit-essay-button');
const correctAnswerBox = document.getElementById('correct-answer-box');
const correctAnswerText = document.getElementById('correct-answer-text');
const nextEssayButton = document.getElementById('next-essay-button');
const finalResultsContainer = document.getElementById('final-results-container');
const restartFinalButton = document.getElementById('restart-final-button');
const dateSpan = document.getElementById('date');
const timeSpan = document.getElementById('time');

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('id-ID', options);
    const timeString = now.toLocaleTimeString('id-ID');
    dateSpan.textContent = dateString;
    timeSpan.textContent = timeString;
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        optionsContainer.appendChild(button);
        
        button.addEventListener('click', () => selectOption(button, option));
    });
}

function resetState() {
    while(optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
    nextButton.style.display = 'none';
    selectedOption = null;
}

function selectOption(button, option) {
    if (selectedOption) {
        return;
    }
    
    selectedOption = option;
    const options = document.querySelectorAll('.option-button');
    options.forEach(opt => {
        if (opt === button) {
            opt.classList.add('selected');
        }
    });

    checkAnswer();
}

function checkAnswer() {
    const currentQuestion = questions[currentQuestionIndex];
    const options = document.querySelectorAll('.option-button');

    options.forEach(opt => {
        if (opt.textContent === currentQuestion.answer) {
            opt.classList.add('correct');
        }
        if (opt.textContent === selectedOption && opt.textContent !== currentQuestion.answer) {
            opt.classList.add('incorrect');
        }
    });
    
    if (selectedOption === currentQuestion.answer) {
        score++;
    }
    
    nextButton.style.display = 'block';
}

function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    scoreSpan.textContent = score;

    const totalQuestions = questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    percentageSpan.textContent = `${percentage}%`;

    const continueButton = document.createElement('button');
    continueButton.textContent = 'Lanjut ke Soal Esai';
    continueButton.classList.add('button');
    resultsContainer.appendChild(continueButton);

    continueButton.addEventListener('click', () => {
        resultsContainer.style.display = 'none';
        showEssayQuestion();
    });
}

function showEssayQuestion() {
    if (currentEssayIndex < essayQuestions.length) {
        essayContainer.style.display = 'block';
        essayAnswerArea.style.display = 'block';
        correctAnswerBox.style.display = 'none';
        
        const currentEssayQuestion = essayQuestions[currentEssayIndex];
        essayQuestionText.textContent = `${currentEssayIndex + 1}. ${currentEssayQuestion.question}`;
        essayTextarea.value = '';
    } else {
        downloadEssayAnswers();
        essayContainer.style.display = 'none';
        finalResultsContainer.style.display = 'block';
    }
}

submitEssayButton.addEventListener('click', () => {
    const currentEssayQuestion = essayQuestions[currentEssayIndex];
    const userAnswer = essayTextarea.value;
    
    essayAnswers[currentEssayQuestion.question] = {
        userAnswer: userAnswer,
        correctAnswer: currentEssayQuestion.answer
    };

    correctAnswerText.textContent = currentEssayQuestion.answer;
    
    essayAnswerArea.style.display = 'none';
    correctAnswerBox.style.display = 'block';
});

nextEssayButton.addEventListener('click', () => {
    currentEssayIndex++;
    if (currentEssayIndex < essayQuestions.length) {
        showEssayQuestion();
    } else {
        downloadEssayAnswers();
        essayContainer.style.display = 'none';
        finalResultsContainer.style.display = 'block';
    }
});

function downloadEssayAnswers() {
    let textContent = "Jawaban Tes IQ Esai:\n\n";

    for (const question in essayAnswers) {
        textContent += `Pertanyaan: ${question}\n`;
        textContent += `Jawaban Anda: ${essayAnswers[question].userAnswer}\n`;
        textContent += `Jawaban Benar: ${essayAnswers[question].correctAnswer}\n\n`;
    }

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jawaban_esai_tes_iq.txt';
    a.style.display = 'none';

    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartFinalButton.addEventListener('click', () => {
    currentQuestionIndex = 0;
    currentEssayIndex = 0;
    score = 0;
    essayAnswers = {};
    finalResultsContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    showQuestion();
});

updateDateTime();
setInterval(updateDateTime, 1000);
showQuestion();