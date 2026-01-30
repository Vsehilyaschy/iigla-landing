// const input = document.querySelector('.site-header__input');
// const button = document.querySelector('.button');
// button.addEventListener('click', () => {
//     console.log(input.value); // Получение значения из input при клике
// });

// 1. Список путей к изображениям
const icons = [
    '../img/chat-1.png',
    '../img/chat-2.png'
];

let currentFrame = 0;
const iconElement = document.getElementById('animationIcon');

// 2. Функция смены кадра
function iconAnimation () {
    // Увеличиваем индекс на 1, а % вернет нас в начало, когда массив закончится
    currentFrame = (currentFrame + 1) % icons.length;
    
    // Меняем источник изображения
    iconElement.src = icons[currentFrame];
};

// 3. Запуск интервала (например, каждые 200 миллисекунд)
setInterval(iconAnimation, 1550);

const images = [
    '../img/robot-1.png',
    '../img/robot-2.png',
    '../img/robot-3.png',
];

let current = 0;
const imageElement = document.querySelector('#animationImage');

function imageAnimation () {
    current = (current + 1) % images.length;
    imageElement.src = images[current];
}

setInterval(imageAnimation, 1500);

const frames = [
    '../img/loading-0.png',
    '../img/loading-1.png',
    '../img/loading-2.png',
    '../img/loading-3.png',
    '../img/loading-4.png',
    '../img/loading-5.png',
    '../img/loading-6.png',
    '../img/loading-7.png',
    '../img/loading-8.png',
    '../img/loading-9.png',
    '../img/loading-10.png',
    '../img/loading-11.png',
    '../img/loading-12.png',
    '../img/loading-13.png',
    '../img/loading-14.png',
    '../img/loading-15.png',
    '../img/loading-16.png',
    '../img/loading-17.png',
    '../img/loading-18.png',
    '../img/loading-19.png',
    '../img/loading-20.png',
    '../img/loading-21.png',
    '../img/loading-22.png',
    '../img/loading-23.png',
    '../img/loading-24.png',
    '../img/loading-25.png',
    '../img/loading-26.png',
    '../img/loading-27.png',
    '../img/loading-28.png',
    '../img/loading-29.png',
    '../img/loading-30.png',
    '../img/loading-31.png',
    '../img/loading-32.png',
    '../img/loading-33.png',
    '../img/loading-34.png',
    '../img/loading-35.png',
    '../img/loading-36.png',
    '../img/loading-37.png',
    '../img/loading-38.png',
    '../img/loading-39.png',
    '../img/loading-40.png',
    '../img/loading-41.png',
    '../img/loading-42.png',
    '../img/loading-43.png',
    '../img/loading-44.png',
    '../img/loading-45.png',
    '../img/loading-46.png',
    '../img/loading-47.png',
    '../img/loading-48.png',
]; // Картинки с загрузкой
let counter = 0;
let animationInterval;

const button = document.querySelector('.button');
const resultInput = document.querySelector('#siteInput');

button.addEventListener('click', (event) => {
    event.preventDefault();
    
    const inputValue = resultInput.value.trim();
    // Регулярка с поддержкой кириллицы
    const urlPattern = /^(https?:\/\/)?([\da-zа-яё.-]+)\.([a-zа-яё.]{2,6})([\/\w .-]*)*\/?$/i;

    // Сбрасываем ошибку
    resultInput.classList.remove('input-error');

    if (inputValue === "" || !urlPattern.test(inputValue)) {
        // Добавляем класс — и обводка, и текст появятся сами благодаря CSS
        resultInput.classList.add('input-error');
        resultInput.value = '';
        resultInput.focus();
        return;
    }

    showLoading();
});

// Убираем всё лишнее при вводе
resultInput.addEventListener('input', () => {
    resultInput.classList.remove('input-error');
});


function showLoading () {
    const formContainer = document.getElementById('siteForm');
    const loadingContainer = document.getElementById('loading-container');
    const imgElement = document.getElementById('loader-img');

    // 1. Запускаем анимацию сразу
    animationInterval = setInterval(() => {
        counter = (counter + 1) % frames.length;
        imgElement.src = frames[counter];
    }, 100);

    // 2. Делаем форму прозрачной (плавный переход начнется немедленно)
    formContainer.classList.add('is-hidden'); 
    
    // 3. Показываем лоадер через небольшую задержку (совпадает с длительностью анимации формы)
    setTimeout(() => {
        formContainer.style.display = 'none'
        loadingContainer.style.display = 'block';
        // В реальности здесь будет асинхронный вызов к серверу (fetch/XHR)
    }, 500); // 500 мс = 0.5 секунды

    // 4. Эмуляция завершения загрузки через 3.5 секунды
    setTimeout(() => {
        stopLoading();
    }, 7500);
}

function chatEffect () {
    animationIcon.classList.add('blink-once-effect');

    setTimeout(() => {
        animationIcon.classList.remove('blink-once-effect');
    }, 400);
}

// Показываем финальный контент
function stopLoading() {
    clearInterval(animationInterval);
    document.getElementById('loading-container').style.display = 'none';
    document.getElementById('buttonProblems').style.display = 'block';
    document.getElementById('robotFigure').style.display = 'none';
    document.getElementById('firstTitle').style.display = 'none';
    document.getElementById('secoundTitle').style.display = 'block';
    document.getElementById('fineFigure').style.display = 'block';
}