
(() => {
    const links = [
        ['/', 'خانه', 'home'],
        ['/features/', 'امکانات', 'features'],
        ['/how-it-works/', 'نحوه کار', 'how'],
        ['/pricing/', 'قیمت‌گذاری', 'pricing'],
        ['/faq/', 'سوالات متداول', 'faq']
    ];

    const active = location.pathname.split('/').pop() || 'index.html';

    class SiteHeader extends HTMLElement {
        connectedCallback() {
            this.innerHTML = `<header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">♟</span><span>آزمون‌ساز آنلاین</span></a><button class="menu-toggle" aria-label="باز کردن منو" aria-expanded="false">☰</button><nav class="nav-links" aria-label="منوی اصلی">${links.map(([href, label]) => `<a href="${href}" class="${active === href ? 'active' : ''}" ${active === href ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav><button class="btn btn-primary btn-small header-auth" data-open-auth>ورود / ثبت‌نام</button></div></header>`;

            const b = this.querySelector('.menu-toggle');
            const n = this.querySelector('.nav-links');

            b.addEventListener('click', () => {
                let o = n.classList.toggle('open');
                b.setAttribute('aria-expanded', o);
                b.textContent = o ? '×' : '☰';
            });

            this.querySelector('[data-open-auth]').addEventListener('click', () => window.openAuth());
        }
    }

    customElements.define('site-header', SiteHeader);

    class SiteFooter extends HTMLElement {
        connectedCallback() {
            this.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark">♟</span><span>آزمون‌ساز آنلاین</span></a><p>ابزاری ساده برای طراحی آزمون‌های آموزشی، مدیریت پرسش‌ها و آماده‌سازی ارزیابی‌های باکیفیت.</p></div><div><h3>دسترسی سریع</h3><div class="footer-links"><a href="features.html">امکانات</a><a href="how-it-works.html">نحوه کار</a><a href="pricing.html">قیمت‌گذاری</a><a href="faq.html">سوالات متداول</a></div></div><div><h3>شروع کنید</h3><div class="footer-links"><a href="auth.html">ورود و ثبت‌نام</a><a href="faq.html#contact">پشتیبانی و راهنما</a></div><p>نسخه نمایشی رابط کاربری — بدون سرویس احراز هویت یا هوش مصنوعی متصل.</p></div></div><div class="footer-bottom"><span>© آزمون‌ساز آنلاین · نسخه نمایشی</span><span>ساخته‌شده برای آموزش بهتر</span></div></div></footer>`;
        }
    }

    customElements.define('site-footer', SiteFooter);

    document.addEventListener('DOMContentLoaded', () => {

        document.body.insertAdjacentHTML('beforeend', `
            <div class="modal-backdrop" id="authModal" role="dialog" aria-modal="true" aria-labelledby="authTitle">
                <div class="modal">
                    <button class="modal-close" aria-label="بستن">×</button>
                    <h2 id="authTitle">به آزمون‌ساز خوش آمدید</h2>
                    <p class="modal-intro">نقش خود را انتخاب کنید. این نسخه نمایشی اطلاعات را به سرور ارسال نمی‌کند.</p>
                    <div class="role-options">
                        <button class="role-option selected" data-role="معلم">👩‍🏫 معلم</button>
                        <button class="role-option" data-role="مدیر مدرسه">🏫 مدیر مدرسه</button>
                        <button class="role-option" data-role="دانش‌آموز">🎓 دانش‌آموز</button>
                    </div>
                    <form id="authForm">
                        <div class="form-field">
                            <label for="authPhone">شماره همراه</label>
                            <input id="authPhone" name="phone" type="tel" inputmode="tel" placeholder="مثلاً ۰۹۱۲۱۲۳۴۵۶۷" required pattern="[0-9۰-۹+() -]{8,16}" autocomplete="tel">
                        </div>
                        <div class="form-field">
                            <label for="authPass">رمز عبور</label>
                            <input id="authPass" name="password" type="password" minlength="6" placeholder="حداقل ۶ نویسه" required autocomplete="current-password">
                        </div>
                        <button class="btn btn-primary" type="submit" style="width:100%" id="authSubmit">ورود</button>
                    </form>
                    <p class="auth-switch">
                        <span id="authSwitchText">حساب کاربری ندارید؟</span>
                        <button class="text-button" id="authMode">ثبت‌نام</button>
                    </p>
                    <p style="font-size:11px;color:#8292a5;text-align:center">ورود آزمایشی است؛ حساب یا داده‌ای ذخیره نمی‌شود.</p>
                </div>
            </div>

            <div class="notice" role="status" aria-live="polite"></div>

            <button class="chat-launch" aria-label="گفت‌وگو با راهنمای سایت" aria-expanded="false">✦</button>

            <section class="chat-panel" aria-label="راهنمای سایت">
                <div class="chat-head">
                    <strong>راهنمای آزمون‌ساز</strong>
                    <button aria-label="بستن راهنما">×</button>
                </div>
                <div class="chat-body">
                    <div class="chat-bubble">سلام! من راهنمای نمایشی سایت هستم. برای آشنایی با امکانات یا قیمت‌ها یکی از گزینه‌ها را انتخاب کنید.</div>
                    <div class="chat-quick">
                        <button data-chat="features">امکانات سایت</button>
                        <button data-chat="pricing">قیمت‌ها</button>
                        <button data-chat="how-it-works">نحوه کار</button>
                    </div>
                </div>
                <form class="chat-input">
                    <input aria-label="پیام شما" placeholder="سوال خود را بنویسید…">
                    <button type="submit">ارسال</button>
                </form>
            </section>
        `);

        const modal = document.getElementById('authModal');
        const notice = document.querySelector('.notice');

        let timer;
        let mode = 'login';
        let role = 'معلم';

        window.showNotice = (msg) => {
            notice.textContent = msg;
            notice.classList.add('show');
            clearTimeout(timer);
            timer = setTimeout(() => notice.classList.remove('show'), 3800);
        };

        window.openAuth = () => {
            modal.classList.add('show');
            document.getElementById('authPhone').focus();
        };

        const close = () => modal.classList.remove('show');

        modal.querySelector('.modal-close').onclick = close;

        modal.addEventListener('click', e => {
            if (e.target === modal) close();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                close();
                document.querySelector('.chat-panel').classList.remove('open');
            }
        });

        modal.querySelectorAll('.role-option').forEach(x => {
            x.onclick = () => {
                role = x.dataset.role;
                modal.querySelectorAll('.role-option').forEach(y => {
                    y.classList.toggle('selected', y === x);
                });
            };
        });

        document.getElementById('authMode').onclick = () => {
            mode = mode === 'login' ? 'register' : 'login';

            document.getElementById('authSubmit').textContent =
                mode === 'login' ? 'ورود' : 'ساخت حساب نمایشی';

            document.getElementById('authTitle').textContent =
                mode === 'login' ? 'به آزمون‌ساز خوش آمدید' : 'ثبت‌نام در آزمون‌ساز';

            document.getElementById('authSwitchText').textContent =
                mode === 'login' ? 'حساب کاربری ندارید؟' : 'قبلاً ثبت‌نام کرده‌اید؟';

            document.getElementById('authMode').textContent =
                mode === 'login' ? 'ثبت‌نام' : 'ورود';
        };

        document.getElementById('authForm').addEventListener('submit', e => {
            e.preventDefault();

            if (!e.currentTarget.reportValidity()) return;

            showNotice(`${mode === 'login' ? 'ورود' : 'ثبت‌نام'} نمایشی برای نقش «${role}» انجام شد؛ سامانهٔ واقعی متصل نیست.`);

            close();
            e.currentTarget.reset();
        });

        document.querySelectorAll('[data-open-auth]').forEach(b => {
            b.onclick = window.openAuth;
        });

        const launch = document.querySelector('.chat-launch');
        const panel = document.querySelector('.chat-panel');

        launch.onclick = () => {
            let open = panel.classList.toggle('open');
            launch.setAttribute('aria-expanded', open);
        };

        panel.querySelector('.chat-head button').onclick = () => {
            panel.classList.remove('open');
            launch.setAttribute('aria-expanded', 'false');
        };

        // مسیریابی اصلاح‌شده سه دکمه چت‌بات
        const chatPages = {
            'features': '/features/',
            'pricing': '/pricing/',
            'how-it-works': '/how-it-works/'
        };

        panel.querySelectorAll('[data-chat]').forEach(b => {
            b.onclick = () => {
                const page = b.dataset.chat;
                const destination = chatPages[page];

                if (destination) {
                    window.location.assign(destination);
                }
            };
        });

        panel.querySelector('.chat-input').onsubmit = e => {
            e.preventDefault();

            const input = e.currentTarget.querySelector('input');
            const text = input.value.trim();

            if (!text) return;

            const bubble = document.createElement('div');
            bubble.className = 'chat-bubble';

            bubble.textContent = 'پیام شما دریافت شد. این راهنمای نمایشی پاسخ هوشمند یا پشتیبانی زنده ندارد؛ برای راهنمایی از صفحات امکانات، نحوه کار و سوالات متداول استفاده کنید.';

            panel.querySelector('.chat-body').append(bubble);
            input.value = '';
        };

        document.querySelectorAll('.close-testimonial').forEach(b => {
            b.onclick = () => b.closest('.testimonial').remove();
        });

    });
})();
