'use client';

import Link from 'next/link';

export default function Footer() {
  const quickLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'من نحن', href: '#about' },
    { name: 'الدورات', href: '#services' },
    { name: 'المدونة', href: '#blog' },
    { name: 'تواصل معنا', href: '#contact' }
  ];

  const courses = [
    'متعة الرياضيات',
    'الفيزياء بوضوح',
    'تعلم الإنجليزية ببساطة ومتعة',
    'مهارات حياتية',
    'حكايات ممتعة للأطفال',
    'فنون القراءة السريعة'
  ];

  const socialLinks = [
    { icon: 'ri-facebook-fill', href: '#', name: 'Facebook' },
    { icon: 'ri-twitter-fill', href: '#', name: 'Twitter' },
    { icon: 'ri-instagram-line', href: '#', name: 'Instagram' },
    { icon: 'ri-linkedin-fill', href: '#', name: 'LinkedIn' },
    { icon: 'ri-youtube-fill', href: '#', name: 'YouTube' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A2A4F] text-white" dir="rtl">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-reverse space-x-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src="https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/9e488eae19d1f142b50430f7b6238b62.png" 
                  alt="أكاديمية هدى" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold font-['Cairo']">أكاديمية هدى</h3>
                <p className="text-[#F7A5A5] text-sm font-['Cairo']">التعلم بحب، والتميّز هدفنا</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 font-['Cairo'] leading-relaxed">
              نحن نؤمن بأن التعلم بحب هو الطريق الأمثل لتحقيق التميز والنجاح. انضم إلينا واكتشف عالماً جديداً من المعرفة والإبداع.
            </p>
            <div className="flex space-x-reverse space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F7A5A5] transition-all cursor-pointer"
                  aria-label={social.name}
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-['Cairo']">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-[#F7A5A5] transition-colors font-['Cairo'] cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-['Cairo']">دوراتنا الشائعة</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-gray-300 hover:text-[#F7A5A5] transition-colors font-['Cairo'] cursor-pointer"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-['Cairo']">معلومات التواصل</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-reverse space-x-3">
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-map-pin-line text-[#F7A5A5]"></i>
                </div>
                <div>
                  <p className="text-gray-300 font-['Cairo']">اليمن</p>
                </div>
              </div>
              <div className="flex items-center space-x-reverse space-x-3">
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-[#F7A5A5]"></i>
                </div>
                <p className="text-gray-300 font-['Cairo']">772022499</p>
              </div>
              <div className="flex items-center space-x-reverse space-x-3">
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  <i className="ri-mail-line text-[#F7A5A5]"></i>
                </div>
                <p className="text-gray-300 font-['Cairo']">info@hudacademy.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm font-['Cairo'] mb-4 md:mb-0">
              © 2025 أكاديمية هدى. جميع الحقوق محفوظة.
            </p>
            <div className="flex space-x-reverse space-x-6">
              <button className="text-gray-300 hover:text-[#F7A5A5] transition-colors text-sm font-['Cairo'] cursor-pointer">
                سياسة الخصوصية
              </button>
              <button className="text-gray-300 hover:text-[#F7A5A5] transition-colors text-sm font-['Cairo'] cursor-pointer">
                شروط الاستخدام
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
