// ===== Лабораторная работа №10. Работа с jQuery =====
// $ — короткое имя функции jQuery. Код внутри ready запускается, когда страница (DOM) построена.
$(document).ready(function () {

    // ---------- ЗАДАНИЕ 1. Селекторы и манипуляции ----------
    const $title = $('#pageTitle');                  // селектор по id, как в CSS
    const $list = $('#todoList');
    const START_TITLE = $title.text();               // запоминаем исходные значения для кнопки «Сбросить»
    const START_LIST = $list.html();

    // Красит пункты: чётные по порядку (2-й, 4-й...) в серый, нечётные (1-й, 3-й...) в белый
    function paintItems() {
        $list.find('li:nth-child(even)').css('background-color', '#d0d0d0');   // :nth-child(even) считает с единицы, как человек
        $list.find('li:nth-child(odd)').css('background-color', '#ffffff');
    }

    $('#updateBtn').on('click', function () {
        $title.text('Список дел обновлён!');                                   // 1) меняем текст заголовка
        paintItems();                                                          // 2) красим чётные и нечётные пункты
        $('<li>').text('Изучить jQuery').hide().appendTo($list).fadeIn(400);   // 3) добавляем новый пункт в конец списка
        paintItems();                                                          // новый пункт тоже получает свой цвет
    });

    $('#resetBtn').on('click', function () {
        $title.text(START_TITLE);
        $list.html(START_LIST);                      // возвращаем исходный список (без цветов и нового пункта)
    });

    // ---------- ЗАДАНИЕ 2. События и формы ----------
    const $name = $('#name');
    const $greeting = $('#greeting');

    // Потеря фокуса: если имя пустое, добавляем красную рамку (класс invalid описан в CSS)
    $name.on('blur', function () {
        $(this).toggleClass('invalid', $(this).val().trim() === '');
    });
    // Как только пользователь начал вводить текст, подсветку убираем
    $name.on('input', function () {
        if ($(this).val().trim() !== '') {
            $(this).removeClass('invalid');
        }
    });

    // Отправка формы: перехватываем событие, чтобы страница не перезагружалась
    $('#helloForm').on('submit', function (event) {
        event.preventDefault();
        const name = $name.val().trim();
        if (name === '') {
            $name.addClass('invalid').focus();
            $greeting.addClass('bad').text('Введите имя').hide().fadeIn(300);
            return;
        }
        // .text() вставляет имя как обычный текст, поэтому HTML-теги из поля не сработают
        $greeting.removeClass('bad').text('Привет, ' + name + '!').hide().fadeIn(400);
    });

    // Дополнение: флажок «показать пароль» меняет тип поля
    $('#showPass').on('change', function () {
        $('#password').attr('type', this.checked ? 'text' : 'password');
    });
});
