(function () {
    'use strict';
    var form = document.getElementById('feedback-form');
    var status = document.getElementById('fb-status');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        var name = document.getElementById('fb-name').value.trim();
        status.textContent = 'Спасибо, ' + name + '! Сообщение получено. (Демо-версия: данные никуда не отправляются.)';
        form.reset();
    });
}());
