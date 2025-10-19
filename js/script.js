// التحقق من تحميل المستند
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل القائمة المتجاوبة
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // تفعيل تأثيرات الحركة عند التمرير
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-delay-1, .fade-in-delay-2, .fade-in-delay-3');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };
    
    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // تفعيل عند تحميل الصفحة
    
    // التحقق من نموذج البحث عن طريق
    const routeForm = document.getElementById('route-form');
    if (routeForm) {
        routeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fromInput = document.getElementById('from-location');
            const toInput = document.getElementById('to-location');
            
            if (fromInput.value.trim() === '' || toInput.value.trim() === '') {
                alert('يرجى تحديد نقطة البداية والنهاية');
                return;
            }
            
            // في حالة التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
            // لكن في هذا المثال، سننتقل إلى صفحة النتائج
            window.location.href = 'route-details.html';
        });
    }
    
    // التحقق من نموذج إضافة طريق جديد
    const addRouteForm = document.getElementById('add-route-form');
    if (addRouteForm) {
        addRouteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const routeName = document.getElementById('route-name');
            const transportType = document.getElementById('transport-type');
            const fare = document.getElementById('fare');
            
            if (routeName.value.trim() === '' || fare.value.trim() === '') {
                alert('يرجى ملء جميع الحقول المطلوبة');
                return;
            }
            
            // إظهار رسالة النجاح
            const successMessage = document.querySelector('.success-message');
            successMessage.classList.add('show');
            
            // إعادة تعيين النموذج
            addRouteForm.reset();
            
            // إخفاء رسالة النجاح بعد 3 ثوانٍ
            setTimeout(function() {
                successMessage.classList.remove('show');
            }, 3000);
        });
    }
    
    // تفعيل زر الوضع الليلي
    const darkModeBtn = document.getElementById('dark-mode-btn');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            // تغيير نص الزر
            if (document.body.classList.contains('dark-mode')) {
                darkModeBtn.textContent = 'تفعيل الوضع النهاري ☀️';
            } else {
                darkModeBtn.textContent = 'تفعيل الوضع الليلي 🌙';
            }
        });
    }
    
    // تفعيل زر استخدام الموقع الحالي
    const locationBtn = document.querySelector('.location-btn');
    if (locationBtn) {
        locationBtn.addEventListener('click', function() {
            const fromInput = document.getElementById('from-location');
            fromInput.value = 'موقعك الحالي';
        });
    }
    
    // تفعيل زر إضافة تقييم
    const addRatingBtn = document.getElementById('add-rating-btn');
    if (addRatingBtn) {
        addRatingBtn.addEventListener('click', function() {
            const ratingForm = document.getElementById('rating-form');
            ratingForm.classList.toggle('hidden');
        });
    }
    
    // تفعيل زر مشاركة الطريق
    const shareRouteBtn = document.getElementById('share-route-btn');
    if (shareRouteBtn) {
        shareRouteBtn.addEventListener('click', function() {
            alert('تم نسخ رابط الطريق إلى الحافظة');
        });
    }
});