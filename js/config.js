/* ===================================
   Al-Yoshua Telecom - Configuration
   =================================== */

/**
 * تكوين معلومات المتجر
 *
 * هذا الملف يحتوي على جميع المعلومات القابلة للتعديل الخاصة بالمتجر.
 * قم بتحديث القيم أدناه بمعلومات متجرك الفعلية.
 *
 * ملاحظة: احتفظ بالقيم الفارغة '' حتى تصبح المعلومات متاحة.
 */

const SHOP_CONFIG = {
    // معلومات الاتصال
    contact: {
        // رقم الواتساب (بدون + أو 00، مثال: 966501234567)
        whatsapp: '',

        // اسم حساب الإنستغرام (بدون @)
        instagram: '',

        // عنوان المتجر الكامل
        address: '',

        // ساعات العمل
        workingHours: ''
    },

    // روابط وسائل التواصل الاجتماعي
    social: {
        // رابط خرائط جوجل للموقع
        googleMapsUrl: '',

        // إحداثيات الموقع (اختياري - للاستخدام المستقبلي)
        location: {
            latitude: '',
            longitude: ''
        }
    },

    // الرسائل الافتراضية
    messages: {
        // رسالة واتساب افتراضية
        whatsappDefault: 'مرحباً، أود الاستفسار عن خدماتكم',

        // نصوص العناصر المؤقتة
        placeholders: {
            whatsapp: 'سيتم إضافة الرقم قريباً',
            instagram: 'سيتم إضافة الحساب قريباً',
            address: 'سيتم إضافة العنوان قريباً',
            workingHours: 'سيتم إضافة ساعات العمل قريباً',
            map: 'سيتم إضافة خريطة الموقع قريباً'
        }
    }
};

/**
 * دالة للحصول على رابط واتساب
 */
function getWhatsAppLink() {
    if (SHOP_CONFIG.contact.whatsapp) {
        const message = encodeURIComponent(SHOP_CONFIG.messages.whatsappDefault);
        return `https://wa.me/${SHOP_CONFIG.contact.whatsapp}?text=${message}`;
    }
    return '#';
}

/**
 * دالة للحصول على رابط إنستغرام
 */
function getInstagramLink() {
    if (SHOP_CONFIG.contact.instagram) {
        return `https://instagram.com/${SHOP_CONFIG.contact.instagram}`;
    }
    return '#';
}

/**
 * دالة للحصول على رابط خرائط جوجل
 */
function getGoogleMapsLink() {
    return SHOP_CONFIG.social.googleMapsUrl || '#';
}

/**
 * دالة لعرض النص أو النص المؤقت
 */
function getDisplayText(value, placeholderKey) {
    return value || SHOP_CONFIG.messages.placeholders[placeholderKey];
}

/**
 * دالة للتحقق من توفر المعلومة
 */
function isAvailable(value) {
    return value && value.trim() !== '';
}
