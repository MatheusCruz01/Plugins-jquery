$(document).ready(function () {

    // Slick carousel
    $('#carousel').slick({
        autoplay: true,
        arrows: false
    });

    // Masks
    $('#phone').mask('(00) 00000-0000', {
        placeholder: '(DD) 12345-6789'
    });

    $('#cpf').mask('000.000.000-00', {
        placeholder: '123.456.789-00'
    });

    $('#zip').mask('00000-000', {
        placeholder: '01234-567'
    });

    // Form validation
    $('#register-form').validate({
        rules: {
            name: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            phone: {
                required: true
            },
            address: {
                required: true
            },
            zip: {
                required: true
            },
            cpf: {
                required: true
            }
        },
        submitHandler: function (form) {
            alert('Your request has been sent for review. Congratulations on your purchase!');
            form.reset();
        },
        invalidHandler: function () {
            alert('Please fill in all required fields to proceed with the purchase.');
        }
    });

});
