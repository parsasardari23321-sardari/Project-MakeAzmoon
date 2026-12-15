document.addEventListener('DOMContentLoaded', () => {

    const authForm = document.getElementById('authForm');

    if (!authForm) return;

    authForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        if (!authForm.reportValidity()) return;

        const phone = authForm.querySelector('[name="phone"]').value;
        const password = authForm.querySelector('[name="password"]').value;

        // اطلاعات انتخاب‌شده در پنجره بازشو
        const role = document.querySelector('.role-option.selected')?.dataset.role;

        // تشخیص حالت ورود یا ثبت‌نام
        const mode = document.getElementById('authSubmit').textContent.trim() === 'ورود'
            ? 'login'
            : 'register';
            const submitButton = document.getElementById('authSubmit');

        submitButton.disabled = true;
        submitButton.textContent = 'لطفاً صبر کنید...';

        try {

            const response = await fetch('/auth/api/', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken')
                },

                body: JSON.stringify({
                    phone: phone,
                    password: password,
                    role: role,
                    mode: mode
                })
            });

            const result = await response.json();

            if (result.success) {

                if (window.showNotice) {
                    window.showNotice(result.message);
                }

                document.getElementById('authModal').classList.remove('show');
                authForm.reset();

                if (!result.pending) {
                    // فعلاً در همین صفحه می‌مانیم.
                    // مقصد پنل‌ها را در مرحله بعد تنظیم می‌کنیم.
                }

            } else {

                if (window.showNotice) {
                    window.showNotice(result.message);
                }

            }

        } catch (error) {

            console.error(error);

            if (window.showNotice) {
                window.showNotice('ارتباط با سرور برقرار نشد.');
            }

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = mode === 'login' ? 'ورود' : 'ثبت‌نام';

        }

    });

});

function getCookie(name) {

    const cookies = document.cookie.split(';');

    for (let cookie of cookies) {

        cookie = cookie.trim();

        if (cookie.startsWith(name + '=')) {
            return decodeURIComponent(cookie.substring(name.length + 1));
        }

    }

    return null;
}

document.addEventListener('click', function (event) {
    const feature = event.target.closest('[data-requires-auth]');

    if (!feature) return;

    event.preventDefault();
    event.stopPropagation();

    alert('برای مشاهده این بخش باید وارد سامانه شوید');

    if (typeof window.openAuth === 'function') {
        window.openAuth();
    }
}, true);