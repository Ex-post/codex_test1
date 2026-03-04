document.addEventListener('DOMContentLoaded', function() {
    const switchButtons = document.querySelectorAll('.switch-btn');
    const forms = document.querySelectorAll('.onboarding-form');

    if (switchButtons.length && forms.length) {
        switchButtons.forEach(button => {
            button.addEventListener('click', function() {
                const target = this.getAttribute('data-target');

                switchButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-selected', 'false');
                });

                forms.forEach(form => form.classList.remove('active'));

                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');
                document.getElementById(target)?.classList.add('active');
            });
        });
    }

    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const submitButton = form.querySelector('.onboarding-submit');
            const originalText = submitButton.textContent;

            submitButton.textContent = 'Submitted ✓';
            submitButton.disabled = true;

            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                form.reset();
            }, 1800);
        });
    });
});
