(function () {
    'use strict';
    var PROMO = { DOG10: 0.1 };
    var BONUS_RATE = 0.05;
    var discount = 0;
    var mode = 'delivery';

    var form = document.getElementById('order-form');
    var status = document.getElementById('cart-status');
    var addressField = document.getElementById('address-field');
    var address = document.getElementById('address');
    var timeLabel = document.getElementById('time-label');
    var deliveryLabel = document.getElementById('delivery-label');
    var deliveryValue = document.getElementById('cart-delivery');

    function fmt(n) { return n.toLocaleString('ru-RU') + '\u00A0₽'; }
    function items() { return Array.prototype.slice.call(document.querySelectorAll('.cart--item')); }
    function setText(id, text) { document.getElementById(id).textContent = text; }

    function update() {
        var sum = 0;
        items().forEach(function (item) {
            var qty = Number(item.querySelector('.cart--count--value').textContent);
            var price = Number(item.dataset.price) * qty;
            item.querySelector('.cart--item--price').textContent = fmt(price);
            sum += price;
        });
        var disc = Math.round(sum * discount);
        var total = sum - disc;
        setText('cart-sum', fmt(sum));
        document.getElementById('discount-row').hidden = disc === 0;
        setText('cart-discount', '−' + fmt(disc));
        setText('cart-total', fmt(total));
        setText('cart-bonus', '+' + Math.floor(total * BONUS_RATE));
        var empty = items().length === 0;
        document.getElementById('cart-empty').hidden = !empty;
        document.getElementById('order-btn').disabled = empty;
    }

    function setMode(next) {
        mode = next;
        document.querySelectorAll('.cart--switch--option').forEach(function (btn) {
            var on = btn.dataset.mode === mode;
            btn.classList.toggle('cart--switch--active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var delivery = mode === 'delivery';
        addressField.hidden = !delivery;
        address.required = delivery;
        timeLabel.textContent = delivery ? 'Время доставки' : 'Время самовывоза';
        deliveryLabel.textContent = delivery ? 'Доставка' : 'Получение';
        deliveryValue.textContent = delivery ? 'Бесплатно' : 'Самовывоз';
        status.textContent = '';
    }

    document.querySelector('.cart--list').addEventListener('click', function (e) {
        var btn = e.target.closest('button');
        if (!btn) { return; }
        var item = btn.closest('.cart--item');
        if (btn.classList.contains('cart--count--button')) {
            var value = item.querySelector('.cart--count--value');
            var qty = Number(value.textContent) + Number(btn.dataset.step);
            value.textContent = Math.max(1, Math.min(99, qty));
        } else if (btn.classList.contains('cart--item--remove')) {
            item.remove();
        }
        status.textContent = '';
        update();
    });

    document.querySelector('.cart--switch').addEventListener('click', function (e) {
        var btn = e.target.closest('.cart--switch--option');
        if (btn) { setMode(btn.dataset.mode); }
    });

    document.getElementById('promo-apply').addEventListener('click', function () {
        var code = document.getElementById('promo').value.trim().toUpperCase();
        if (!code) {
            status.textContent = 'Введите промокод.';
        } else if (PROMO[code]) {
            discount = PROMO[code];
            status.textContent = 'Промокод применён: скидка ' + Math.round(discount * 100) + '%.';
        } else {
            discount = 0;
            status.textContent = 'Такой промокод не найден.';
        }
        update();
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!items().length) { return; }
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        status.textContent = 'Спасибо! Заказ принят, мы скоро свяжемся с вами. (Демо-версия: данные никуда не отправляются.)';
    });

    update();
}());
