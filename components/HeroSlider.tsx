
'use client';

import { useState, useEffect } from 'react';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "اكتشفي قوتك في العلوم",
      subtitle: "مع المعلمة هدى",
      description: "رحلة تعليمية ملهمة مصممة خصيصاً لتمكين الفتيات وبناء ثقتهن في الفيزياء والرياضيات",
      cta: "ابدئي رحلتك",
      image: "https://readdy.ai/api/search-image?query=Empowering%20young%20Arab%20girls%20in%20modern%20science%20laboratory%20conducting%20physics%20experiments%20with%20confidence%2C%20inspiring%20STEM%20education%20for%20females%2C%20bright%20educational%20environment%20with%20scientific%20equipment%2C%20coral%20and%20navy%20blue%20color%20scheme%2C%20girls%20discovering%20their%20potential%20in%20science&width=800&height=600&seq=hero1&orientation=landscape"
    },
    {
      title: "من الخوف إلى الشغف",
      subtitle: "تحويل نظرتك للرياضيات",
      description: "10 سنوات من الخبرة في تحويل الرياضيات من كابوس إلى متعة حقيقية للفتيات",
      cta: "اكتشفي المتعة",
      image: "https://readdy.ai/api/search-image?query=Happy%20young%20girls%20solving%20mathematical%20equations%20with%20joy%20and%20confidence%2C%20empowering%20math%20education%20for%20females%2C%20colorful%20learning%20environment%20with%20geometric%20shapes%20and%20numbers%2C%20inspiring%20educational%20atmosphere%2C%20warm%20coral%20and%20beige%20colors&width=800&height=600&seq=hero2&orientation=landscape"
    },
    {
      title: "بناء الثقة والاستقلالية",
      subtitle: "تطوير الذات للفتيات",
      description: "برامج تطوير الذات المصممة لبناء الثقة بالنفس ومهارات التعلم المستقل",
      cta: "طوري نفسك",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20women%20in%20empowerment%20workshop%2C%20self-development%20session%20for%20girls%2C%20leadership%20and%20confidence%20building%2C%20positive%20and%20inspiring%20atmosphere%2C%20modern%20educational%20setting%2C%20coral%20and%20navy%20blue%20theme&width=800&height=600&seq=hero3&orientation=landscape"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(26, 42, 79, 0.7), rgba(247, 165, 165, 0.7)), url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="w-full max-w-4xl text-center md:text-right">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 font-['Cairo'] leading-tight">
                {slide.title}
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#FFDBB6] mb-6 md:mb-8 font-['Cairo']">
                {slide.subtitle}
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 md:mb-12 font-['Cairo'] leading-relaxed max-w-3xl mx-auto md:mx-0">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="bg-[#F7A5A5] text-white px-8 py-4 md:px-10 md:py-5 rounded-full text-lg md:text-xl font-bold hover:bg-white hover:text-[#1A2A4F] transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer">
                  {slide.cta}
                </button>
                <button className="border-2 border-white text-white px-8 py-4 md:px-10 md:py-5 rounded-full text-lg md:text-xl font-bold hover:bg-white hover:text-[#1A2A4F] transition-all font-['Cairo'] whitespace-nowrap cursor-pointer">
                  تعرفي على المعلمة هدى
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
        >
          <i className="ri-arrow-right-line text-xl"></i>
        </button>
      </div>

      <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
        >
          <i className="ri-arrow-left-line text-xl"></i>
        </button>
      </div>
    </section>
  );
}
