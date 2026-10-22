(() => {
    'use strict';

    const VALID_LANGS = ['en', 'id'];
    const DEFAULT_LANG = 'en';

    const TRANSLATIONS = {
        en: {
            meta: {
                title: 'Portofolio Ilham',
                description: 'Portfolio of Ilham – a student at Universitas Teknologi Digital Indonesia exploring Artificial Intelligence, Machine Learning, and software development.',
                project2Title: 'Real-Time Face Detection – Portofolio Ilham',
                project3Title: 'Image Classification Model – Portofolio Ilham',
                project4Title: 'AI Legal/Medical Assistant (RAG) – Portofolio Ilham',
                project5Title: 'Calendar – Portofolio Ilham'
            },
            nav: {
                brandAria: 'Ilham, back to home',
                home: 'Home',
                about: 'About',
                services: 'Services',
                projects: 'Projects',
                contact: 'Contact',
                cta: "Let's Talk",
                menuOpenAria: 'Open navigation menu',
                menuCloseAria: 'Close navigation menu',
                langSelectorAria: 'Language selector'
            },
            hero: {
                tag: '// 01 — home',
                status: 'Open to work',
                greeting: '👋 Hello there!',
                titlePrefix: "I'm ",
                typewriterPrefix: "I'm a ",
                description: "I'm Ilham, a passionate learner who is currently exploring the world of Artificial Intelligence. I enjoy understanding how systems work from the basic concepts to how AI can help solve real-world problems. Right now, I'm focusing on deepening my knowledge of AI, programming, and modern software development. My goal is to keep learning, experimenting, and building useful projects while improving little by little every day.",
                hireBtn: 'Hire Me',
                cvBtn: 'Download CV',
                cvToast: 'CV download will be available soon!',
                badgeMindset: 'Growth Mindset',
                badgeAi: 'AI Enthusiast',
                badgeLearner: 'Fast Learner',
                photoAlt: 'Profile photo of Ilham',
                socialLinkedinAria: 'LinkedIn profile',
                socialGithubAria: 'GitHub profile',
                socialInstagramAria: 'Instagram profile'
            },
            professions: [
                'Exploring Backend Tech',
                'Aspiring AI Engineer',
                'Never Stop Learning '
            ],
            about: {
                tag: '// 02 — about',
                title: 'About Me',
                p1: "I'm Ilham, a software development enthusiast based in Indonesia who is currently learning and exploring the world of Artificial Intelligence. My journey in tech has been shaped by curiosity especially about how systems work, from the fundamentals to real-world applications.",
                p2: "I'm actively developing my skills in programming, AI, and modern software development. I enjoy building projects that help me understand concepts more deeply while improving step by step through hands-on practice.",
                p3: 'Outside of coding and learning AI, I usually spend my time exploring new ideas, experimenting with small projects, or discovering technologies that can expand my knowledge and creativity.',
                educationTitle: 'Education',
                educationValue: 'Universitas Teknologi Digital Indonesia',
                locationTitle: 'Location',
                locationValue: 'Banguntapan, Bantul, Yogyakarta',
                cvBtn: 'Download CV',
                imgAlt: 'About Ilham'
            },
            services: {
                tag: '// 03 — services',
                title: 'What I Do',
                s1Title: 'AI & Machine Learning Learning Path',
                s1Desc: 'I am currently learning and practicing fundamental AI and Machine Learning concepts, including supervised learning, deep learning basics, and model training.',
                s1F1: 'Python for AI',
                s1F2: 'Model Training',
                s1F3: 'Hands-on Projects',
                s2Title: 'Software Development',
                s2Desc: 'I build small to medium projects to improve my understanding of algorithms, data structures, and real-world development workflows using languages I am studying.',
                s2F1: 'Java & C',
                s2F2: 'Problem Solving',
                s2F3: 'Clean Code Practice',
                s3Title: 'Web Development (Learning)',
                s3Desc: 'I develop simple websites and web-based applications to strengthen my understanding of frontend and backend fundamentals.',
                s3F1: 'HTML, CSS, JS',
                s3F2: 'Responsive Layouts',
                s3F3: 'Modern UI Practice',
                s4Title: 'AI Mini Projects',
                s4Desc: 'I enjoy experimenting with small AI-based projects such as text classification, basic computer vision, and simple neural network implementations.',
                s4F1: 'ML Models',
                s4F2: 'Computer Vision',
                s4F3: 'Experimentation',
                s5Title: 'Continuous Learning',
                s5Desc: 'I regularly explore new technologies, tools, and frameworks to expand my skills and stay updated with the fast-moving tech world.',
                s5F1: 'Self-Learning',
                s5F2: 'Documentation',
                s5F3: 'Growth Mindset'
            },
            projects: {
                tag: '// 04 — projects',
                title: 'Featured Projects',
                p1Title: 'Food Recipe Website',
                p1Desc: 'A modern and responsive food recipe website built to help users explore various dishes. Features include navigable categories, detailed recipe pages, and a clean UI for easy browsing.',
                p1Alt: 'Food Recipe Website preview',
                p1LiveAria: 'Open Food Recipe Website live demo',
                p1CodeAria: 'Open Food Recipe Website source code on GitHub',
                p2Title: 'Deteksi Wajah',
                p2Desc: 'Computer Vision application to detect faces in real-time with 70% accuracy using digital image processing algorithms.',
                p2Alt: 'Deteksi Wajah preview',
                p2PageAria: 'Open Deteksi Wajah project page',
                p2CodeAria: 'Open Deteksi Wajah source code on GitHub',
                p3Title: 'Image Classification',
                p3Desc: 'A Deep Learning model capable of automatically classifying objects in images with 80% accuracy using CNN architecture.',
                p3Alt: 'Image Classification preview',
                p3PageAria: 'Open Image Classification project page',
                p3CodeAria: 'Open Image Classification source code on GitHub',
                p4Title: 'RAG Document Assistant',
                p4Desc: 'An advanced AI chatbot capable of analyzing PDF documents and answering user. Built using Retrieval-Augmented Generation (RAG) architecture to provide real-time source citations.',
                p4Alt: 'RAG Document Assistant preview',
                p4PageAria: 'Open RAG Document Assistant project page',
                p5Title: 'Calendar',
                p5Desc: 'An interactive calendar application for daily note management built with a Python backend.',
                p5Alt: 'Calendar preview',
                p5PageAria: 'Open Calendar project page',
                p6Title: 'Simple Sentiment Analysis',
                p6Desc: 'An application that applies Natural Language Processing (NLP) techniques to classify user text or reviews into positive, negative sentiment categories.',
                p6Alt: 'Simple Sentiment Analysis preview',
                p6CodeAria: 'Open Simple Sentiment Analysis source code on GitHub'
            },
            contact: {
                tag: '// 05 — contact',
                title: 'Get In Touch',
                emailTitle: 'Email',
                emailAction: 'Send Email',
                waTitle: 'WhatsApp',
                waAction: 'Send Message',
                waAria: 'Send a WhatsApp message to Ilham',
                linkedinTitle: 'LinkedIn',
                linkedinAction: 'Visit Profile',
                linkedinAria: "Visit Ilham's LinkedIn profile",
                githubTitle: 'GitHub',
                githubAction: 'Visit Profile',
                githubAria: "Visit Ilham's GitHub profile",
                instagramTitle: 'Instagram',
                instagramAction: 'Visit Profile',
                instagramAria: "Visit Ilham's Instagram profile"
            },
            detail: {
                backHome: 'Back to Home',
                backHomeAria: 'Back to home',
                cta: "Let's Talk",
                projectNavAria: 'Project navigation',
                videoFallback: 'Your browser does not support video.',
                viewSource: 'View Source (GitHub)',
                project2Tag: '// project 02',
                project2Title: 'Real-Time Face Detection',
                project2Desc: 'A Computer Vision-based face detection system capable of recognizing and tracking human faces in real-time from video feeds. Built using Python and OpenCV, with algorithms optimized for detecting various facial expressions and angles across diverse lighting conditions.',
                project2VideoAria: 'Real-Time Face Detection demo video',
                project2Alt1: 'Real-Time Face Detection screenshot 1',
                project2Alt2: 'Real-Time Face Detection screenshot 2',
                project3Tag: '// project 03',
                project3Title: 'Image Classification Model',
                project3Desc: 'A machine learning project to recognize and classify objects in digital images into various categories. This model was trained using a CNN (Convolutional Neural Network) architecture to extract complex visual features and achieve optimal accuracy on a test dataset.',
                project3VideoAria: 'Image Classification Model demo video',
                project3Alt1: 'Image Classification Model screenshot 1',
                project3Alt2: 'Image Classification Model screenshot 2',
                project4Tag: '// project 04',
                project4Title: 'AI Legal/Medical Assistant (RAG)',
                project4Desc: 'An intelligent chatbot that can answer specific questions based on PDF documents (such as laws or medical journals). Uses RAG (Retrieval-Augmented Generation) techniques with Llama 3 and ChromaDB to provide accurate answers with page citations, without hallucinations.',
                project4VideoAria: 'AI Legal/Medical Assistant (RAG) demo video',
                project4Alt1: 'AI Legal/Medical Assistant screenshot 1',
                project4Alt2: 'AI Legal/Medical Assistant screenshot 2',
                project5Tag: '// project 05',
                project5Title: 'Calendar',
                project5Desc: 'A web-based agenda management application built using Python (Flask). Allows users to select dates and dynamically add daily notes. Note data is saved and displayed in the "Today\'s Notes" section for easy schedule tracking.',
                project5VideoAria: 'Calendar demo video',
                project5Alt1: 'Calendar screenshot 1',
                project5Alt2: 'Calendar screenshot 2'
            }
        },
        id: {
            meta: {
                title: 'Portofolio Ilham',
                description: 'Portofolio Ilham – mahasiswa Universitas Teknologi Digital Indonesia yang mendalami Artificial Intelligence, Machine Learning, dan pengembangan perangkat lunak.',
                project2Title: 'Real-Time Face Detection – Portofolio Ilham',
                project3Title: 'Image Classification Model – Portofolio Ilham',
                project4Title: 'AI Legal/Medical Assistant (RAG) – Portofolio Ilham',
                project5Title: 'Calendar – Portofolio Ilham'
            },
            nav: {
                brandAria: 'Ilham, kembali ke beranda',
                home: 'Beranda',
                about: 'Tentang',
                services: 'Layanan',
                projects: 'Proyek',
                contact: 'Kontak',
                cta: 'Hubungi Saya',
                menuOpenAria: 'Buka menu navigasi',
                menuCloseAria: 'Tutup menu navigasi',
                langSelectorAria: 'Pilihan bahasa'
            },
            hero: {
                tag: '// 01 — beranda',
                status: 'Terbuka untuk kerja',
                greeting: '👋 Halo semua!',
                titlePrefix: 'Saya ',
                typewriterPrefix: 'Saya seorang ',
                description: 'Saya Ilham, seorang pembelajar yang bersemangat mendalami dunia Artificial Intelligence. Saya senang memahami cara kerja sistem, mulai dari konsep dasar hingga bagaimana AI dapat membantu memecahkan masalah nyata. Saat ini, saya berfokus memperdalam pengetahuan di bidang AI, pemrograman, dan pengembangan perangkat lunak modern. Tujuan saya adalah terus belajar, bereksperimen, dan membangun proyek yang bermanfaat sambil terus berkembang setiap hari.',
                hireBtn: 'Rekrut Saya',
                cvBtn: 'Unduh CV',
                cvToast: 'Unduhan CV akan segera hadir!',
                badgeMindset: 'Pola Pikir Tumbuh',
                badgeAi: 'Antusias AI',
                badgeLearner: 'Cepat Belajar',
                photoAlt: 'Foto profil Ilham',
                socialLinkedinAria: 'Profil LinkedIn',
                socialGithubAria: 'Profil GitHub',
                socialInstagramAria: 'Profil Instagram'
            },
            professions: [
                'Penggiat Backend Tech',
                'Calon AI Engineer',
                'Pembelajar Tanpa Henti '
            ],
            about: {
                tag: '// 02 — tentang',
                title: 'Tentang Saya',
                p1: 'Saya adalah Ilham, seorang pencinta pengembangan perangkat lunak yang berbasis di Indonesia dan saat ini sedang belajar serta mendalami dunia Artificial Intelligence. Perjalanan saya di dunia teknologi dibentuk oleh rasa ingin tahu, terutama tentang cara kerja sistem, mulai dari fundamental hingga penerapan di dunia nyata.',
                p2: 'Saya secara aktif mengembangkan keterampilan saya dalam pemrograman, AI, dan pengembangan perangkat lunak modern. Saya senang membangun proyek yang membantu saya memahami konsep secara lebih mendalam sekaligus terus membaik secara bertahap melalui praktik langsung.',
                p3: 'Di luar Ngoding dan belajar AI, saya biasanya habiskan waktu untuk menjelajahi gagasan baru, bereksperimen dengan proyek kecil, atau menemukan teknologi yang dapat memperluas pengetahuan dan kreativitas saya.',
                educationTitle: 'Pendidikan',
                educationValue: 'Universitas Teknologi Digital Indonesia',
                locationTitle: 'Lokasi',
                locationValue: 'Banguntapan, Bantul, Yogyakarta',
                cvBtn: 'Unduh CV',
                imgAlt: 'Tentang Ilham'
            },
            services: {
                tag: '// 03 — layanan',
                title: 'Yang Saya Kerjakan',
                s1Title: 'Jalur Belajar AI & Machine Learning',
                s1Desc: 'Saat ini saya sedang mempelajari dan mempraktikkan konsep dasar AI dan Machine Learning, meliputi supervised learning, dasar-dasar deep learning, serta pelatihan model.',
                s1F1: 'Python untuk AI',
                s1F2: 'Pelatihan Model',
                s1F3: 'Proyek Praktik Langsung',
                s2Title: 'Pengembangan Perangkat Lunak',
                s2Desc: 'Saya membangun proyek kecil hingga menengah untuk meningkatkan pemahaman saya tentang algoritma, struktur data, dan alur kerja pengembangan nyata menggunakan bahasa pemrograman yang sedang saya pelajari.',
                s2F1: 'Java & C',
                s2F2: 'Pemecahan Masalah',
                s2F3: 'Latihan Clean Code',
                s3Title: 'Pengembangan Web (Sedang Dipelajari)',
                s3Desc: 'Saya mengembangkan situs web sederhana dan aplikasi berbasis web untuk memperkuat pemahaman saya terhadap fundamentals frontend dan backend.',
                s3F1: 'HTML, CSS, JS',
                s3F2: 'Layout Responsif',
                s3F3: 'Latihan UI Modern',
                s4Title: 'Proyek Mini AI',
                s4Desc: 'Saya senang bereksperimen dengan proyek kecil berbasis AI seperti klasifikasi teks, computer vision dasar, dan implementasi neural network sederhana.',
                s4F1: 'Model ML',
                s4F2: 'Computer Vision',
                s4F3: 'Eksperimen',
                s5Title: 'Pembelajaran Berkelanjutan',
                s5Desc: 'Saya secara rutin menjelajahi teknologi, perangkat, dan framework baru untuk memperluas keterampilan serta tetap mutlak dengan perkembangan dunia teknologi yang cepat.',
                s5F1: 'Belajar Mandiri',
                s5F2: 'Dokumentasi',
                s5F3: 'Pola Pikir Tumbuh'
            },
            projects: {
                tag: '// 04 — proyek',
                title: 'Proyek Pilihan',
                p1Title: 'Food Recipe Website',
                p1Desc: 'Website resep makanan modern dan responsif yang dibangun untuk membantu pengguna menjelajahi berbagai hidangan. Fitur mencakup kategori yang mudah dinavigasi, halaman resep lengkap, serta UI bersih untuk penelusuran yang nyaman.',
                p1Alt: 'Pratinjau Food Recipe Website',
                p1LiveAria: 'Buka demo langsung Food Recipe Website',
                p1CodeAria: 'Buka kode sumber Food Recipe Website di GitHub',
                p2Title: 'Deteksi Wajah',
                p2Desc: 'Aplikasi Computer Vision untuk mendeteksi wajah secara real-time dengan akurasi 70% menggunakan algoritma pemrosesan citra digital.',
                p2Alt: 'Pratinjau Deteksi Wajah',
                p2PageAria: 'Buka halaman proyek Deteksi Wajah',
                p2CodeAria: 'Buka kode sumber Deteksi Wajah di GitHub',
                p3Title: 'Image Classification',
                p3Desc: 'Model Deep Learning yang mampu mengklasifikasikan objek dalam citra secara otomatis dengan akurasi 80% menggunakan arsitektur CNN.',
                p3Alt: 'Pratinjau Image Classification',
                p3PageAria: 'Buka halaman proyek Image Classification',
                p3CodeAria: 'Buka kode sumber Image Classification di GitHub',
                p4Title: 'RAG Document Assistant',
                p4Desc: 'Chatbot AI canggih yang mampu menganalisis dokumen PDF dan menjawab pertanyaan pengguna. Dibangun menggunakan arsitektur Retrieval-Augmented Generation (RAG) untuk memberikan rujukan sumber secara real-time.',
                p4Alt: 'Pratinjau RAG Document Assistant',
                p4PageAria: 'Buka halaman proyek RAG Document Assistant',
                p5Title: 'Calendar',
                p5Desc: 'Aplikasi kalender interaktif untuk pengelolaan catatan harian yang dibangun dengan backend Python.',
                p5Alt: 'Pratinjau Calendar',
                p5PageAria: 'Buka halaman proyek Calendar',
                p6Title: 'Simple Sentiment Analysis',
                p6Desc: 'Aplikasi yang menerapkan teknik Natural Language Processing (NLP) untuk mengklasifikasikan teks atau ulasan pengguna ke dalam kategori sentimen positif dan negatif.',
                p6Alt: 'Pratinjau Simple Sentiment Analysis',
                p6CodeAria: 'Buka kode sumber Simple Sentiment Analysis di GitHub'
            },
            contact: {
                tag: '// 05 — kontak',
                title: 'Hubungi Saya',
                emailTitle: 'Email',
                emailAction: 'Kirim Email',
                waTitle: 'WhatsApp',
                waAction: 'Kirim Pesan',
                waAria: 'Kirim pesan WhatsApp ke Ilham',
                linkedinTitle: 'LinkedIn',
                linkedinAction: 'Lihat Profil',
                linkedinAria: 'Kunjungi profil LinkedIn Ilham',
                githubTitle: 'GitHub',
                githubAction: 'Lihat Profil',
                githubAria: 'Kunjungi profil GitHub Ilham',
                instagramTitle: 'Instagram',
                instagramAction: 'Lihat Profil',
                instagramAria: 'Kunjungi profil Instagram Ilham'
            },
            detail: {
                backHome: 'Kembali ke Beranda',
                backHomeAria: 'Kembali ke beranda',
                cta: 'Hubungi Saya',
                projectNavAria: 'Navigasi proyek',
                videoFallback: 'Browser Anda tidak mendukung video.',
                viewSource: 'Lihat Kode Sumber (GitHub)',
                project2Tag: '// proyek 02',
                project2Title: 'Real-Time Face Detection',
                project2Desc: 'Sistem deteksi wajah berbasis Computer Vision yang mampu mengenali dan melacak wajah manusia secara real-time dari video feed. Proyek ini dibangun menggunakan Python dan OpenCV, dengan algoritma yang dioptimalkan untuk mendeteksi berbagai ekspresi dan sudut wajah dalam berbagai kondisi pencahayaan.',
                project2VideoAria: 'Video demo Real-Time Face Detection',
                project2Alt1: 'Tangkapan layar Real-Time Face Detection 1',
                project2Alt2: 'Tangkapan layar Real-Time Face Detection 2',
                project3Tag: '// proyek 03',
                project3Title: 'Image Classification Model',
                project3Desc: 'Sebuah proyek machine learning untuk mengenali dan mengklasifikasikan objek dalam citra digital ke berbagai kategori. Model ini dilatih menggunakan arsitektur CNN (Convolutional Neural Network) untuk mengekstraksi fitur visual yang kompleks dan mencapai akurasi optimal pada dataset pengujian.',
                project3VideoAria: 'Video demo Image Classification Model',
                project3Alt1: 'Tangkapan layar Image Classification Model 1',
                project3Alt2: 'Tangkapan layar Image Classification Model 2',
                project4Tag: '// proyek 04',
                project4Title: 'AI Legal/Medical Assistant (RAG)',
                project4Desc: 'Chatbot cerdas yang dapat menjawab pertanyaan spesifik berdasarkan dokumen PDF (seperti undang-undang atau jurnal medis). Menggunakan teknik RAG (Retrieval-Augmented Generation) dengan Llama 3 dan ChromaDB untuk memberikan jawaban akurat beserta kutipan halaman, tanpa halusinasi.',
                project4VideoAria: 'Video demo AI Legal/Medical Assistant (RAG)',
                project4Alt1: 'Tangkapan layar AI Legal/Medical Assistant 1',
                project4Alt2: 'Tangkapan layar AI Legal/Medical Assistant 2',
                project5Tag: '// proyek 05',
                project5Title: 'Calendar',
                project5Desc: 'Aplikasi manajemen agenda berbasis web yang dibangun menggunakan Python (Flask). Memungkinkan pengguna memilih tanggal dan menambahkan catatan harian secara dinamis. Data catatan disimpan dan ditampilkan pada bagian "Today\'s Notes" untuk memudahkan pelacakan jadwal.',
                project5VideoAria: 'Video demo Calendar',
                project5Alt1: 'Tangkapan layar Calendar 1',
                project5Alt2: 'Tangkapan layar Calendar 2'
            }
        }
    };

    function getStoredLang() {
        try {
            const raw = localStorage.getItem('lang');
            return VALID_LANGS.includes(raw) ? raw : null;
        } catch (e) {
            return null;
        }
    }

    function getSystemLang() {
        return (typeof navigator !== 'undefined' && navigator.language && navigator.language.toLowerCase().startsWith('id'))
            ? 'id'
            : DEFAULT_LANG;
    }

    function getCurrentLang() {
        const attr = document.documentElement.getAttribute('lang');
        return VALID_LANGS.includes(attr) ? attr : (getStoredLang() || getSystemLang());
    }

    function getNestedValue(obj, keyPath) {
        if (!obj || typeof obj !== 'object') return undefined;

        const keys = keyPath.split('.');
        let current = obj;

        for (const key of keys) {
            if (current == null || typeof current !== 'object') return undefined;
            current = current[key];
        }

        return current;
    }

    function t(keyPath, lang = getCurrentLang()) {
        const primary = getNestedValue(TRANSLATIONS[lang], keyPath);
        if (typeof primary === 'string') return primary;

        const fallback = getNestedValue(TRANSLATIONS[DEFAULT_LANG], keyPath);
        if (typeof fallback === 'string') return fallback;

        return keyPath;
    }

    function getDetailMetaKey() {
        const path = window.location.pathname;

        if (path.includes('project2')) return 'meta.project2Title';
        if (path.includes('project3')) return 'meta.project3Title';
        if (path.includes('project4')) return 'meta.project4Title';
        if (path.includes('project5')) return 'meta.project5Title';

        return 'meta.title';
    }

    function updateDOM(lang) {
        document.documentElement.setAttribute('lang', lang);

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (!key) return;

            const translated = t(key, lang);
            if (typeof translated === 'string' && translated !== key) {
                el.textContent = translated;
            }
        });

        document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
            const spec = el.getAttribute('data-i18n-attr');
            if (!spec) return;

            spec.split(',').forEach((pair) => {
                const parts = pair.split(':');
                if (parts.length < 2) return;

                const attrName = parts[0].trim();
                const keyPath = parts[1].trim();
                const translated = t(keyPath, lang);

                if (typeof translated === 'string' && translated !== keyPath) {
                    el.setAttribute(attrName, translated);
                }
            });
        });

        document.querySelectorAll('[data-lang]').forEach((btn) => {
            const isActive = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        const titleKey = getDetailMetaKey();
        const pageTitle = t(titleKey, lang);
        if (pageTitle && pageTitle !== titleKey) {
            document.title = pageTitle;
        }

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            const desc = t('meta.description', lang);
            if (desc && desc !== 'meta.description') {
                metaDesc.setAttribute('content', desc);
            }
        }
    }

    function setLanguage(lang, persist = true) {
        if (!VALID_LANGS.includes(lang)) return;

        if (persist) {
            try {
                localStorage.setItem('lang', lang);
            } catch (e) {}
        }

        updateDOM(lang);
        window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    }

    function getProfessions(lang = getCurrentLang()) {
        const list = TRANSLATIONS[lang]?.professions || TRANSLATIONS[DEFAULT_LANG].professions;
        return Array.isArray(list) ? [...list] : [];
    }

    function getTypewriterPrefix(lang = getCurrentLang()) {
        const prefix = t('hero.typewriterPrefix', lang);
        return prefix && prefix !== 'hero.typewriterPrefix' ? prefix : "I'm a ";
    }

    function init() {
        const currentLang = getStoredLang() || getSystemLang();
        setLanguage(currentLang, false);

        document.querySelectorAll('[data-lang]').forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.preventDefault();
                const chosen = btn.getAttribute('data-lang');
                if (chosen) setLanguage(chosen, true);
            });
        });
    }

    window.i18n = {
        t,
        setLanguage,
        getLanguage: getCurrentLang,
        getProfessions,
        getTypewriterPrefix,
        init
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
