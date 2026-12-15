const productsContainer = document.querySelector('#products');
const tableBody = document.querySelector('#table-body');
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const notFound = document.querySelector('#not-found');
const cartList = document.querySelector('#cart-list');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const cartEmpty = document.querySelector('#cart-empty');
const form = document.querySelector('#order-form');
const confirmInput = document.querySelector('#confirm');
const orderBtn = document.querySelector('#order-btn');
const message = document.querySelector('#message');

let count = 0;
let total = 0;

// Список товаров
const products =
[
    { name: 'Миска', category: 'Аксессуары', material: 'Керамика', price: 450, image: 'bowl.webp' },
    { name: 'Ошейник', category: 'Аксессуары', material: 'Нейлон', price: 650, image: 'collar.webp' },
    { name: 'Поводок', category: 'Аксессуары', material: 'Нейлон', price: 850, image: 'leash.webp' },
    { name: 'Мяч', category: 'Игрушки', material: 'Резина', price: 350, image: 'ball.webp' },
    { name: 'Игрушка-канат', category: 'Игрушки', material: 'Хлопок', price: 490, image: 'rope.webp' },
    { name: 'Плюшевая игрушка', category: 'Игрушки', material: 'Плюш', price: 590, image: 'toy.webp' },
    { name: 'Лежанка', category: 'Уход и комфорт', material: 'Текстиль', price: 1800, image: 'bed.webp' },
    { name: 'Щётка', category: 'Уход и комфорт', material: 'Пластик', price: 550, image: 'brush.webp' }
];

// Обновление корзины
function updateCart()
{
    cartCount.textContent = count;
    cartTotal.textContent = total;
    cartEmpty.classList.toggle('hidden', count !== 0);

    orderBtn.disabled = count === 0 || !confirmInput.checked;
}

// Добавление и удаление товара из корзины
function addToCart(product)
{
    const item = document.createElement('li');
    item.classList.add('cart-item');

    const text = document.createElement('span');
    text.textContent = product.name + ' — ' + product.price + ' ₽';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', () =>
    {
        item.remove();
        count--;
        total -= product.price;
        updateCart();
    });

    item.append(text, deleteBtn);
    cartList.append(item);

    count++;
    total += product.price;
    updateCart();
}

// Создание кнопки добавления
function createButton(product)
{
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'В корзину';

    button.addEventListener('click', () =>
    {
        addToCart(product);
    });

    return button;
}

// Создание карточки товара
function createCard(product)
{
    const card = document.createElement('article');
    card.classList.add('product');
    card.dataset.name = product.name.toLowerCase();
    card.dataset.category = product.category;

    const image = document.createElement('img');
    image.src = 'assets/images/' + product.image;
    image.alt = product.name + ' для животных';
    image.loading = 'lazy';
    image.width = 440;
    image.height = 440;

    const title = document.createElement('h3');
    title.textContent = product.name;

    const categoryText = document.createElement('p');
    categoryText.classList.add('category');
    categoryText.textContent = product.category;

    const price = document.createElement('p');
    price.classList.add('price');
    price.textContent = product.price + ' ₽';

    card.append(image, title, categoryText, price, createButton(product));
    productsContainer.append(card);
}

// Создание строки таблицы
function createRow(product)
{
    const row = document.createElement('tr');
    const values = [product.name, product.category, product.material, product.price + ' ₽'];

    values.forEach(value =>
    {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
    });

    const action = document.createElement('td');
    action.append(createButton(product));
    row.append(action);
    tableBody.append(row);
}

// Заполнение каталога и таблицы
products.forEach(product =>
{
    createCard(product);
    createRow(product);
});

// Поиск и фильтрация
function filterProducts()
{
    const query = search.value.trim().toLowerCase();
    let visible = 0;

    productsContainer.querySelectorAll('.product').forEach(card =>
    {
        const matchesName = card.dataset.name.includes(query);
        const matchesCategory = category.value === 'all' || card.dataset.category === category.value;

        if (matchesName && matchesCategory)
        {
            card.classList.remove('hidden');
            visible++;
        }
        else
        {
            card.classList.add('hidden');
        }
    });

    notFound.classList.toggle('hidden', visible !== 0);
}

search.addEventListener('input', filterProducts);
category.addEventListener('input', filterProducts);
confirmInput.addEventListener('input', updateCart);

// Вывод сообщения формы
function showMessage(text, success)
{
    message.textContent = text;
    message.classList.toggle('success', success);
    message.classList.toggle('error', !success);
}

// Валидация формы
form.addEventListener('submit', event =>
{
    event.preventDefault();

    const name = document.querySelector('#customer-name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const house = document.querySelector('#house').value;
    const delivery = document.querySelector('#delivery').value;
    const address = document.querySelector('#address').value.trim();

    if (count === 0 || !confirmInput.checked)
    {
        showMessage('Добавь товар и подтверди данные.', false);
    }
    else if (!name || !email || !house || !delivery || !address)
    {
        showMessage('Заполни все поля формы.', false);
    }
    else if (!form.checkValidity())
    {
        showMessage('Проверь email и номер дома (от 1 до 999).', false);
    }
    else
    {
        const payment = form.querySelector('input[name="payment"]:checked').value;
        showMessage('Учебный заказ успешно оформлен! Оплата: ' + payment + '.', true);

        cartList.querySelectorAll('li').forEach(item =>
        {
            item.remove();
        });

        count = 0;
        total = 0;
        form.reset();
        updateCart();
    }
});
