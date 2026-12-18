document.addEventListener('DOMContentLoaded', () => {
    // --- 2.1. Маніпуляція елементами DOM ---
    // Знаходимо всі картки або кнопки з класом .btn і трохи змінюємо їм стиль
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach((btn) => {
        btn.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.25)';
    });

    const mainEl = document.querySelector('main');
    if (mainEl) {
        const infoParagraph = document.createElement('p');
        infoParagraph.textContent = 'Дякуємо, що користуєтесь освітньою платформою StudyFlow!';
        infoParagraph.style.textAlign = 'center';
        infoParagraph.style.fontSize = '0.9rem';
        mainEl.append(infoParagraph);
    }

    const footer = document.querySelector('footer');
    if (footer) {
        const dateEl = document.createElement('p');
        const today = new Date().toLocaleDateString('uk-UA', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        dateEl.textContent = `Сьогодні: ${today}`;
        footer.append(dateEl);
    }

    const toggleMoreBtn = document.getElementById('toggle-more-btn');
    const moreContent = document.getElementById('more-content');
    if (toggleMoreBtn && moreContent) {
        toggleMoreBtn.addEventListener('click', () => {
            const isHidden = moreContent.classList.toggle('hidden');
            toggleMoreBtn.textContent = isHidden ? 'Показати більше' : 'Приховати';
        });
    }

    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('studyflow-theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = '☀️ Тема';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            themeToggle.textContent = isDark ? '☀️ Тема' : '🌙 Тема';
            localStorage.setItem('studyflow-theme', isDark ? 'dark' : 'light');
        });
    }

    const navLinks = document.querySelectorAll('header nav a');
    navLinks.forEach((link) => {
        link.addEventListener('mouseenter', () => link.classList.add('js-hover'));
        link.addEventListener('mouseleave', () => link.classList.remove('js-hover'));
    });

    let currentFontSize = 16;
    document.addEventListener('keydown', (event) => {
        // Не змінюємо шрифт, якщо користувач вводить текст у форму
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;

        if (event.key === 'ArrowUp' && currentFontSize < 24) {
            currentFontSize += 1;
            document.body.style.fontSize = `${currentFontSize}px`;
        } else if (event.key === 'ArrowDown' && currentFontSize > 12) {
            currentFontSize -= 1;
            document.body.style.fontSize = `${currentFontSize}px`;
        }
    });

    const forms = document.querySelectorAll('form');
    forms.forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Забороняємо стандартну відправку

            let isValid = true;
            const successBox = form.querySelector('.success-msg');
            if (successBox) successBox.textContent = '';

            const nameInput = form.querySelector('input[type="text"]');
            if (nameInput) {
                const errorSpan = nameInput.nextElementSibling;
                if (nameInput.value.trim().length < 3) {
                    nameInput.classList.add('input-error');
                    if (errorSpan) {
                        errorSpan.textContent = "Ім'я має містити щонайменше 3 символи.";
                        errorSpan.classList.add('visible');
                    }
                    isValid = false;
                } else {
                    nameInput.classList.remove('input-error');
                    if (errorSpan) errorSpan.classList.remove('visible');
                }
            }

            const emailInput = form.querySelector('input[type="email"]');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput) {
                const errorSpan = emailInput.nextElementSibling;
                if (!emailPattern.test(emailInput.value.trim())) {
                    emailInput.classList.add('input-error');
                    if (errorSpan) {
                        errorSpan.textContent = 'Введіть коректний email (наприклад, user@mail.com).';
                        errorSpan.classList.add('visible');
                    }
                    isValid = false;
                } else {
                    emailInput.classList.remove('input-error');
                    if (errorSpan) errorSpan.classList.remove('visible');
                }
            }

            const messageInput = form.querySelector('textarea[required]');
            if (messageInput) {
                const errorSpan = messageInput.nextElementSibling;
                if (messageInput.value.trim().length < 10) {
                    messageInput.classList.add('input-error');
                    if (errorSpan) {
                        errorSpan.textContent = 'Повідомлення має містити щонайменше 10 символів.';
                        errorSpan.classList.add('visible');
                    }
                    isValid = false;
                } else {
                    messageInput.classList.remove('input-error');
                    if (errorSpan) errorSpan.classList.remove('visible');
                }
            }

            if (isValid) {
                const formData = new FormData(form);
                console.log('Дані форми:', Object.fromEntries(formData.entries()));

                // Бонус: зберігаємо ім'я користувача в LocalStorage
                if (nameInput) {
                    localStorage.setItem('studyflow-user-name', nameInput.value.trim());
                }

                form.reset();
                if (successBox) {
                    successBox.textContent = 'Форма успішно надіслана!';
                }
            }
        });
    });
});