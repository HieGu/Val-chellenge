        // Функция для сохранения выбранного колеса в sessionStorage и перехода на страницу колеса
        function navigateToWheel(wheelType) {
            // Сохраняем выбранный тип колеса
            sessionStorage.setItem('selectedWheel', wheelType);
            // Переходим на страницу с колесом
            window.location.href = 'wheel.html';
        }

        // Добавляем обработчики на все кнопки
        const buttons = document.querySelectorAll('.enter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const wheelType = btn.getAttribute('data-wheel');
                navigateToWheel(wheelType);
            });
        });

        // Также добавляем обработчик на всю карточку (клик по карточке тоже ведет)
        const cards = document.querySelectorAll('.wheel-card-main');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Если клик не по кнопке
                if (e.target.tagName !== 'BUTTON' && !e.target.classList?.contains('enter-btn')) {
                    const btn = card.querySelector('.enter-btn');
                    if (btn) {
                        const wheelType = btn.getAttribute('data-wheel');
                        navigateToWheel(wheelType);
                    }
                }
            });
        });

        // Анимация появления
        document.querySelectorAll('.wheel-card-main').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.animation = `fadeInUp 0.5s ease forwards`;
            card.style.animationDelay = `${0.1 + index * 0.08}s`;
        });
