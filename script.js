document.addEventListener('DOMContentLoaded', () => {
    // إنشاء بطاقات الخدمات من مصفوفة بيانات واحدة.
    const services = [
        {
            title: 'تدريب شخصي',
            description: 'خطط تدريب فردية تساعدك على تحقيق أهدافك وبناء عادات صحية.',
            icon: 'fa-user-tie',
            image: 'photo-1571019613454-1cb2f99b2d8b',
            alt: 'مدرب يساعد متدربًا في التمرين'
        },
        {
            title: 'حصص جماعية',
            description: 'أجواء مليئة بالطاقة وحصص تناسب مختلف مستويات اللياقة.',
            icon: 'fa-users',
            image: 'photo-1517836357463-d25dfeac3438',
            alt: 'تمارين لياقة بدنية جماعية'
        },
        {
            title: 'صالة ألعاب رياضية',
            description: 'أجهزة حديثة ومساحات مريحة لتتمرن بأمان وفعالية.',
            icon: 'fa-dumbbell',
            image: 'photo-1534438327276-14e5300c3a48',
            alt: 'معدات وأجهزة رياضية في صالة الجيم'
        },
        {
            title: 'تغذية',
            description: 'إرشادات غذائية عملية تدعم تقدمك وتحافظ على توازنك.',
            icon: 'fa-apple-whole',
            image: 'photo-1490645935967-10de6ba17061',
            alt: 'وجبة صحية متوازنة'
        }
    ];

    const servicesGrid = document.querySelector('#services-grid');
    if (servicesGrid) {
        servicesGrid.innerHTML = services.map((service) => `
            <article class="service-card">
                <img class="service-img"
                    src="https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=700&q=80"
                    alt="${service.alt}" loading="lazy">
                <i class="fa-solid ${service.icon}" aria-hidden="true"></i>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            </article>
        `).join('');
    }

    // التنقل بين شرائح العروض باستخدام زري السابق والتالي.
    const slides = Array.from(document.querySelectorAll('.offer-slide'));
    const slideCounter = document.querySelector('.slide-counter');
    let currentSlide = 0;

    const showSlide = (index) => {
        if (!slides.length) return;
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === currentSlide;
            slide.hidden = !isActive;
            slide.classList.toggle('active', isActive);
        });
        if (slideCounter) {
            slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
        }
    };

    document.querySelector('#previous-slide')?.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });
    document.querySelector('#next-slide')?.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });
    showSlide(0);

    // الأسئلة الشائعة: فتح إجابة واحدة في كل مرة.
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach((otherItem) => {
                const isCurrent = otherItem === item;
                otherItem.classList.toggle('active', isCurrent && !item.classList.contains('active'));
                otherItem.querySelector('.faq-question').setAttribute(
                    'aria-expanded',
                    String(isCurrent && !item.classList.contains('active'))
                );
            });
        });
    });

    // تحقق من حقول نموذج التواصل على جهة المستخدم مع رسائل واضحة.
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        const feedback = document.querySelector('#form-feedback');
        const fields = [
            {
                input: document.querySelector('#contact-name'),
                error: document.querySelector('#name-error'),
                validate: (input) => input.value.trim() ? '' : 'يرجى إدخال الاسم.'
            },
            {
                input: document.querySelector('#contact-email'),
                error: document.querySelector('#email-error'),
                validate: (input) => {
                    if (!input.value.trim()) return 'يرجى إدخال البريد الإلكتروني.';
                    return input.validity.valid ? '' : 'يرجى إدخال بريد إلكتروني صحيح.';
                }
            },
            {
                input: document.querySelector('#contact-message'),
                error: document.querySelector('#message-error'),
                validate: (input) => input.value.trim() ? '' : 'يرجى كتابة رسالتك.'
            }
        ];

        const clearFieldError = (field) => {
            field.error.textContent = '';
            field.input.removeAttribute('aria-invalid');
        };

        fields.forEach((field) => {
            field.input.addEventListener('input', () => {
                clearFieldError(field);
                feedback.textContent = '';
                feedback.classList.remove('error');
            });
        });

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            feedback.textContent = '';
            feedback.classList.remove('error');

            let firstInvalidField = null;
            fields.forEach((field) => {
                const errorMessage = field.validate(field.input);
                field.error.textContent = errorMessage;
                field.input.setAttribute('aria-invalid', String(Boolean(errorMessage)));
                if (errorMessage && !firstInvalidField) firstInvalidField = field.input;
            });

            if (firstInvalidField) {
                feedback.textContent = 'يرجى مراجعة الحقول الموضحة وتصحيحها.';
                feedback.classList.add('error');
                firstInvalidField.focus();
                return;
            }

            feedback.textContent = 'تم التحقق من بياناتك بنجاح. هذا نموذج تجريبي ولا يرسل البيانات.';
            contactForm.reset();
            fields.forEach(clearFieldError);
        });
    }

    // إظهار العناصر تدريجيًا عند وصولها إلى الشاشة.
    const revealTargets = document.querySelectorAll(
        '.about-content, .section-heading, .offer-slider, .service-card, .gallery-item, .pricing-card, .trainer-card, .faq-item, .contact-layout'
    );

    if ('IntersectionObserver' in window && revealTargets.length) {
        document.documentElement.classList.add('motion-ready');
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach((target) => {
            target.classList.add('reveal-on-scroll');
            revealObserver.observe(target);
        });
    }
});
