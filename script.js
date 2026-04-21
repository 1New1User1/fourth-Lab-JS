const form = document.getElementById('form');
const list = document.getElementById('list');

let requests = [];

// генерация ID
function generateId() {
    return Date.now();
}

// валидация
function validate(name, email, topic, message) {
    if (!name || !email || !topic || !message) {
        alert("Заполните все поля");
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Некорректный email");
        return false;
    }

    return true;
}

// отрисовка
function render(data) {
    list.innerHTML = "";

    data.forEach(item => {
        const li = document.createElement('li');
        li.className = item.status;

        li.innerHTML = `
            <b>${item.name}</b><br>
            ${item.topic}<br>
            ${item.email}<br>
            <small>${item.message}</small><br>
            <button onclick="markDone(${item.id})">Обработано</button>
        `;

        list.appendChild(li);
    });
}

// добавление
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const topic = form.topic.value.trim();
    const message = form.message.value.trim();

    if (!validate(name, email, topic, message)) return;

    const newRequest = {
        id: generateId(),
        name,
        email,
        topic,
        message,
        status: "new"
    };

    requests.push(newRequest);
    render(requests);

    form.reset();
});

// смена статуса
function markDone(id) {
    requests = requests.map(r => {
        if (r.id === id) r.status = "done";
        return r;
    });
    render(requests);
}

// фильтры
document.getElementById('showAll').onclick = () => render(requests);

document.getElementById('showNew').onclick = () => {
    render(requests.filter(r => r.status === "new"));
};

document.getElementById('showDone').onclick = () => {
    render(requests.filter(r => r.status === "done"));
};

// загрузка JSON (имитация)
document.getElementById('loadJson').onclick = () => {
    const data = [
        {
            id: generateId(),
            name: "Иванов Иван",
            email: "ivan@mail.ru",
            topic: "Справка",
            message: "Нужна справка",
            status: "new"
        },
        {
            id: generateId(),
            name: "Петров Петр",
            email: "petr@mail.ru",
            topic: "Оплата",
            message: "Вопрос по оплате",
            status: "done"
        },        
        {
            id: generateId(),
            name: "Саша Белый",
            email: "Alex@mail.ru",
            topic: "Справка",
            message: "Нужна справка",
            status: "Done"
        },
        {
            id: generateId(),
            name: "Итачи Учиха",
            email: "itachi@mail.ru",
            topic: "Оплата",
            message: "Вопрос по оплате",
            status: "new"
        }
    ];

    requests = requests.concat(data);
    render(requests);
};