const dropdown = document.querySelector('div.dropdown__value');
const dropdownList = document.querySelector('ul.dropdown__list');


const toggleDropdown = () => {
    dropdownList.classList.toggle('dropdown__list_active');
};


dropdown.addEventListener('click', toggleDropdown);


dropdownList.addEventListener('click', (event) => {
    const target = event.target.closest('.dropdown__item');
    if (target) {
        event.preventDefault();
        const linkText = target.querySelector('.dropdown__link').textContent.trim();
        dropdown.textContent = linkText;
        dropdownList.classList.remove('dropdown__list_active');
    }
});


document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target) && dropdownList.classList.contains('dropdown__list_active')) {
        dropdownList.classList.remove('dropdown__list_active');
    }
});
