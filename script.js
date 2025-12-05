const questions = document.querySelectorAll('.question');

questions.forEach(question => {
    question.addEventListener('click', () => {
        const text = question.nextElementSibling;
        const icon = question.querySelector('img');

        // toggle the 'open' class
        text.classList.toggle('open');

        if (text.classList.contains('open')) {
            icon.src = 'assets/images/icon-minus.svg';
        } else {
            icon.src = 'assets/images/icon-plus.svg';
        }
    });
});
