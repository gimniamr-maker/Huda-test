'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: "ri-map-pin-line",
      title: "العنوان",
      details: ["اليمن"]
    },
    {
      icon: "ri-phone-line",
      title: "الهاتف",
      details: ["772022499"]
    },
    {
      icon: "ri-mail-line",
      title: "البريد الإلكتروني",
      details: ["info@hudacademy.com"]
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-20 bg-[#FFF2EF]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#1A2A4F] mb-4 md:mb-6 font-['Cairo']">
            تواصل معنا
          </h2>
          <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto font-['Cairo'] leading-relaxed px-4">
            نحن هنا لمساعدتك في بدء رحلتك التعليمية. تواصل معنا للحصول على المزيد من المعلومات
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div>
            <h3 className="text-lg md:text-2xl font-bold text-[#1A2A4F] mb-6 md:mb-8 font-['Cairo'] text-center md:text-right">
              معلومات التواصل
            </h3>
            
            <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-reverse space-x-3 md:space-x-4 justify-center md:justify-start">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F7A5A5] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className={`${info.icon} text-white text-lg md:text-xl`}></i>
                  </div>
                  <div className="text-center md:text-right">
                    <h4 className="font-semibold text-[#1A2A4F] mb-1 md:mb-2 font-['Cairo'] text-sm md:text-base">{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 font-['Cairo'] text-sm md:text-base">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-lg">
              <h4 className="text-base md:text-xl font-bold text-[#1A2A4F] mb-4 md:mb-6 font-['Cairo'] text-center md:text-right">
                موقعنا في اليمن
              </h4>
              <div className="aspect-video rounded-xl md:rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.123456789!2d44.2066!3d15.3694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDIyJzA5LjgiTiA0NMKwMTInMjMuOCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقع أكاديمية هدى في اليمن"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-lg">
            <h3 className="text-lg md:text-2xl font-bold text-[#1A2A4F] mb-6 md:mb-8 font-['Cairo'] text-center md:text-right">
              أرسل لنا رسالة
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-[#1A2A4F] font-semibold mb-2 font-['Cairo'] text-sm md:text-base text-center md:text-right">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F7A5A5] font-['Cairo'] text-sm text-center md:text-right"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-[#1A2A4F] font-semibold mb-2 font-['Cairo'] text-sm md:text-base text-center md:text-right">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F7A5A5] font-['Cairo'] text-sm text-center md:text-right"
                    placeholder="أدخل بريدك الإلكتروني"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-[#1A2A4F] font-semibold mb-2 font-['Cairo'] text-sm md:text-base text-center md:text-right">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F7A5A5] font-['Cairo'] text-sm text-center md:text-right"
                    placeholder="أدخل رقم هاتفك"
                  />
                </div>
                <div>
                  <label className="block text-[#1A2A4F] font-semibold mb-2 font-['Cairo'] text-sm md:text-base text-center md:text-right">
                    الموضوع
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F7A5A5] font-['Cairo'] text-sm pr-8 text-center md:text-right"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="courses">الاستفسار عن الدورات</option>
                    <option value="registration">التسجيل</option>
                    <option value="support">الدعم الفني</option>
                    <option value="partnership">الشراكة</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#1A2A4F] font-semibold mb-2 font-['Cairo'] text-sm md:text-base text-center md:text-right">
                  الرسالة *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  maxLength={500}
                  className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F7A5A5] font-['Cairo'] text-sm resize-none text-center md:text-right"
                  placeholder="اكتب رسالتك هنا (الحد الأقصى 500 حرف)"
                ></textarea>
                <div className="text-center md:text-left mt-1">
                  <span className="text-xs md:text-sm text-gray-500 font-['Cairo']">
                    {formData.message.length}/500
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F7A5A5] text-white py-3 md:py-4 rounded-xl font-semibold hover:bg-[#1A2A4F] transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer text-sm md:text-base"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
