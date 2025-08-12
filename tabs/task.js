// Получаем все элементы вкладок и содержимого
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab__content');

// Функция для переключения вкладок
function switchTab(index) {
    const activeTab = document.querySelector('.tab_active');
    const activeContent = document.querySelector('.tab__content_active');

    // Удаляем активные классы
    if (activeTab) activeTab.classList.remove('tab_active');
    if (activeContent) activeContent.classList.remove('tab__content_active');

    // Добавляем активный класс к текущей вкладке и содержимому
    tabs[index].classList.add('tab_active');
    contents[index].classList.add('tab__content_active');
}

// Регистрация обработчиков событий на вкладках
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => switchTab(index));
});
