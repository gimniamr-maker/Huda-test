
'use client';

import { useState } from 'react';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'جميع الدورات' },
    { id: 'physics', name: 'الفيزياء' },
    { id: 'math', name: 'الرياضيات' },
    { id: 'development', name: 'تطوير الذات' },
    { id: 'skills', name: 'المهارات الحياتية' }
  ];

  const courses = [
    {
      id: 1,
      title: "فيزياء بثقة: اكتشفي عالم العلوم",
      description: "رحلة ممتعة لاكتشاف أسرار الفيزياء مع المعلمة هدى، مصممة خصيصاً لبناء ثقة الفتيات في العلوم",
      category: "physics",
      duration: "12 أسبوع",
      level: "جميع المستويات",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20girls%20conducting%20exciting%20physics%20experiments%20with%20light%20rays%20and%20scientific%20equipment%2C%20empowering%20STEM%20education%20for%20females%2C%20modern%20laboratory%20setting%20with%20inspiring%20atmosphere%2C%20coral%20and%20navy%20blue%20color%20scheme%2C%20girls%20discovering%20science%20with%20joy&width=400&height=300&seq=physics-girls&orientation=landscape"
    },
    {
      id: 2,
      title: "رياضيات بحب: من الخوف إلى الشغف",
      description: "تحويل نظرة الفتيات للرياضيات من مادة صعبة إلى عالم مليء بالمتعة والإبداع",
      category: "math",
      duration: "10 أسابيع",
      level: "جميع المستويات",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Happy%20young%20girls%20solving%20colorful%20mathematical%20equations%20together%2C%20empowering%20math%20education%20for%20females%2C%20interactive%20learning%20environment%20with%20geometric%20shapes%20and%20numbers%2C%20confident%20female%20students%20enjoying%20mathematics%2C%20warm%20coral%20and%20navy%20colors&width=400&height=300&seq=math-girls&orientation=landscape"
    },
    {
      id: 3,
      title: "قوة الثقة: بناء الشخصية القوية",
      description: "برنامج تطوير الذات المصمم خصيصاً للفتيات لبناء الثقة بالنفس والقيادة",
      category: "development",
      duration: "8 أسابيع",
      level: "جميع المستويات",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20women%20in%20empowerment%20workshop%2C%20self-development%20session%20for%20girls%2C%20leadership%20training%2C%20positive%20body%20language%20and%20inspiring%20atmosphere%2C%20modern%20educational%20setting%2C%20coral%20and%20navy%20blue%20theme%2C%20female%20empowerment%20concept&width=400&height=300&seq=confidence-girls&orientation=landscape"
    },
    {
      id: 4,
      title: "عالمة المستقبل: مهارات البحث والاستطلاع",
      description: "تطوير مهارات التفكير العلمي والبحث لدى الفتيات لإعدادهن لمستقبل مشرق في العلوم",
      category: "skills",
      duration: "6 أسابيع",
      level: "متوسط",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Young%20female%20scientists%20conducting%20research%20with%20microscopes%20and%20scientific%20tools%2C%20future%20women%20in%20STEM%2C%20inspiring%20laboratory%20environment%2C%20girls%20exploring%20scientific%20discovery%2C%20professional%20educational%20setting%2C%20coral%20and%20navy%20color%20palette&width=400&height=300&seq=research-girls&orientation=landscape"
    },
    {
      id: 5,
      title: "التعلم المستقل: كوني معلمة نفسك",
      description: "تطوير مهارات التعلم الذاتي والتحفيز الداخلي لتصبحي قادرة على التعلم مدى الحياة",
      category: "development",
      duration: "4 أسابيع",
      level: "جميع المستويات",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Independent%20young%20woman%20studying%20with%20books%20and%20digital%20resources%2C%20self-directed%20learning%20concept%2C%20empowering%20educational%20environment%2C%20confident%20female%20learner%2C%20modern%20study%20space%20with%20motivational%20atmosphere%2C%20coral%20and%20beige%20colors&width=400&height=300&seq=independent-learning&orientation=landscape"
    },
    {
      id: 6,
      title: "ريادة الأعمال للفتيات: حلمك مشروعك",
      description: "إلهام الفتيات لتحويل أفكارهن العلمية إلى مشاريع ريادية مبتكرة",
      category: "skills",
      duration: "8 أسابيع",
      level: "متقدم",
      price: "20,000 ريال",
      image: "https://readdy.ai/api/search-image?query=Young%20female%20entrepreneurs%20presenting%20innovative%20projects%2C%20girls%20in%20business%20development%20workshop%2C%20empowering%20entrepreneurship%20education%2C%20confident%20presentations%20and%20teamwork%2C%20modern%20business%20environment%2C%20coral%20and%20navy%20blue%20theme&width=400&height=300&seq=entrepreneurship-girls&orientation=landscape"
    }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section id="services" className="py-16 md:py-20 bg-[#FFF2EF]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A2A4F] mb-4 md:mb-6 font-['Cairo']">
            دورات الأكاديمية
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-['Cairo'] leading-relaxed px-4">
            برامج تعليمية مصممة خصيصاً لتمكين الفتيات وإلهامهن لحب العلوم والرياضيات
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12 px-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-3 py-2 md:px-6 md:py-3 rounded-full font-semibold transition-all font-['Cairo'] whitespace-nowrap cursor-pointer text-sm md:text-base ${
                activeCategory === category.id
                  ? 'bg-[#F7A5A5] text-white'
                  : 'bg-white text-[#1A2A4F] hover:bg-[#F7A5A5] hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 md:h-48 object-cover object-top"
                />
                <div className="absolute top-4 right-4 bg-[#F7A5A5] text-white px-3 py-1 rounded-full text-sm font-semibold font-['Cairo']">
                  {course.level}
                </div>
              </div>
              
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-[#1A2A4F] mb-3 font-['Cairo'] leading-tight">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 font-['Cairo'] leading-relaxed text-sm md:text-base">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-reverse space-x-2">
                    <i className="ri-time-line text-[#F7A5A5]"></i>
                    <span className="text-sm text-gray-600 font-['Cairo']">{course.duration}</span>
                  </div>
                  <div className="text-lg font-bold text-[#1A2A4F] font-['Cairo']">
                    {course.price}
                  </div>
                </div>
                
                <button className="w-full bg-[#1A2A4F] text-white py-3 rounded-full font-semibold hover:bg-[#F7A5A5] transition-all font-['Cairo'] whitespace-nowrap cursor-pointer">
                  ابدئي رحلتك
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <button className="bg-[#F7A5A5] text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-semibold hover:bg-[#1A2A4F] transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer">
            استكشفي جميع الدورات
          </button>
        </div>
      </div>
    </section>
  );
}
