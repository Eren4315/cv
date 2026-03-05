// Özgeçmiş Verileri
const cvData = {
    skills: [
        { name: 'C#', icon: 'fab fa-windows' },
        { name: 'Java', icon: 'fab fa-java' },
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'SQL', icon: 'fas fa-database' },
        { name: 'Analitik Düşünme', icon: 'fas fa-brain' },
        { name: 'Problem Çözme', icon: 'fas fa-puzzle-piece' },
        { name: 'HTML/CSS', icon: 'fab fa-html5' },
        { name: 'JavaScript', icon: 'fab fa-js' }
    ],
    experience: [
        {
            title: 'Stajyer',
            company: 'SGK',
            date: 'Eylül 2023 - Haziran 2024',
            tasks: [
                'Evrak düzenleme ve dosyalama işlemlerine destek verdim.',
                'Gelen başvuruların kayıt altına alınmasına yardımcı oldum.',
                'Ofis içi yazışma ve belge takibi süreçlerinde görev aldım.',
                'Temel bilgisayar ve veri giriş işlemlerini gerçekleştirdim.'
            ]
        }
    ],
    education: [
        {
            title: 'Bilgisayar Programcılığı (Ön Lisans)',
            institution: 'Dumlupınar Üniversitesi - Kütahya',
            date: 'Eylül 2025 - Haziran 2027',
            details: [
                'Yazılım ve programlama üzerine araştırmalar',
                'Basit yazılım projeleri geliştirme',
                'Teknoloji ve yazılım etkinliklerine katılım',
                'Algoritma ve programlama pratiği yapma 💻'
            ]
        },
        {
            title: 'Bilgisayar Bölümü Mezunu',
            institution: 'Atatürk Mesleki ve Teknik Anadolu Lisesi',
            date: '2020 - 2024',
            details: [
                'Bilgisayar alanında temel donanım ve yazılım bilgileri, ofis programları kullanımı, bilgisayar kurulumu ve teknik destek konularında eğitim alınmıştır.'
            ]
        }
    ]
};

// DOM Yükleme İşlemleri
document.addEventListener('DOMContentLoaded', () => {
    renderExperience();
    renderEducation();
    renderSkills();
    initInteractions();
});

function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    cvData.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item';

        const tasksHtml = exp.tasks.map(t => `<li>${t}</li>`).join('');

        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
                <span class="timeline-date"><i class="far fa-calendar-alt"></i> ${exp.date}</span>
                <h3 class="timeline-title">${exp.title}</h3>
                <h4 class="timeline-company">${exp.company}</h4>
                <ul class="timeline-desc">
                    ${tasksHtml}
                </ul>
            </div>
        `;
        timeline.appendChild(item);
    });
}

function renderEducation() {
    const timeline = document.getElementById('education-timeline');
    if (!timeline) return;

    cvData.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item';

        const detailsHtml = edu.details.map(d => `<li>${d}</li>`).join('');

        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content glass-card">
                <span class="timeline-date"><i class="far fa-calendar-alt"></i> ${edu.date}</span>
                <h3 class="timeline-title">${edu.title}</h3>
                <h4 class="timeline-company">${edu.institution}</h4>
                <ul class="timeline-desc">
                    ${detailsHtml}
                </ul>
            </div>
        `;
        timeline.appendChild(item);
    });
}

// Tema ve Scroll Efektleri
function initInteractions() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme, themeToggle);
    }

    themeToggle.addEventListener('click', () => {
        let targetTheme = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        if (targetTheme === 'dark') body.removeAttribute('data-theme');
        else body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', targetTheme);
        updateThemeIcon(targetTheme, themeToggle);
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    fadeElements.forEach(el => fadeObserver.observe(el));

    setTimeout(() => {
        const hero = document.querySelector('.hero');
        if (hero) hero.classList.add('visible');
    }, 100);
}

function updateThemeIcon(theme, toggleBtn) {
    if (!toggleBtn) return;
    const icon = toggleBtn.querySelector('i');
    if (!icon) return;
    icon.classList.replace(theme === 'light' ? 'fa-moon' : 'fa-sun', theme === 'light' ? 'fa-sun' : 'fa-moon');
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    cvData.skills.forEach((skill, index) => {
        const pill = document.createElement('div');
        pill.className = 'skill-pill fade-in';
        pill.style.transitionDelay = `${index * 50}ms`;
        pill.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
        container.appendChild(pill);
    });
}
