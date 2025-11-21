$(document).ready(function () {
    function updateItemCount() {
        const count = $('#fruit-list li').length;
        $('#item-count').text('Total items: ' + count);
    }

    function logOperation(message) {
        $('#operations-log').append('<li>' + message + '</li>');
    }

    $('#change-color').click(function () {
        $('#fruit-list li').css('color', 'blue');
        logOperation('Changed all list items text color to blue');
    });

    $('#add-mango').click(function () {
        const mangoExists = $('#fruit-list li').filter(function () {
            return $(this).text() === 'Mango';
        }).length > 0;

        if (!mangoExists) {
            $('#fruit-list').append('<li>Mango</li>');

            updateItemCount();

            logOperation('Added "Mango" to the list');
        } else {
            logOperation('Mango already exists in the list');
        }
    });

    $('#highlight-first-last').click(function () {
        const firstItem = $('#fruit-list li').first();
        const lastItem = $('#fruit-list li').last();

        firstItem.css({
            'background-color': '#ffeb3b',
            'font-weight': 'bold'
        });

        lastItem.css({
            'background-color': '#ff9800',
            'font-weight': 'bold',
            'color': 'white'
        });

        logOperation('Highlighted first item (yellow) and last item (orange)');
    });

    $('#reset').click(function () {
        $('#fruit-list li').css({
            'color': '',
            'background-color': '',
            'font-weight': ''
        });

        $('#fruit-list li').filter(function () {
            return $(this).text() === 'Mango';
        }).remove();

        updateItemCount();

        $('#operations-log').html('<li>Reset to initial state</li>');

        logOperation('List reset to original state');
    });


    $('#fruit-list').on('mouseenter', 'li', function () {
        $(this).css({
            'transform': 'scale(1.05)',
            'cursor': 'pointer'
        });
    });

    $('#fruit-list').on('mouseleave', 'li', function () {
        $(this).css('transform', 'scale(1)');
    });

    $('#fruit-list').on('click', 'li', function () {
        $(this).toggleClass('strike');

        if ($(this).css('text-decoration').includes('line-through')) {
            $(this).css('text-decoration', 'none');
        } else {
            $(this).css('text-decoration', 'line-through');
        }
    });
});