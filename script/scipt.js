function get_date_time() {
    const dtndTime = new Date();
    document.querySelector("#placeDateAndTime").textContent = dtndTime.toLocaleString();
}

get_date_time();
setInterval(get_date_time, 1000);



(function () {
    'use strict'

    window.addEventListener('load', function () {
        var forms = document.getElementsByClassName('needs-validation')

        Array.prototype.filter.call(forms, function (form) {
            form.addEventListener('submit', function (event) {
                if (form.checkValidity() === false) {
                    event.preventDefault()
                    event.stopPropagation()
                }
                form.classList.add('was-validated')
            }, false)
        })
    }, false)
}())