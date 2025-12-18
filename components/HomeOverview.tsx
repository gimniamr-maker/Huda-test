
'use client';

export default function HomeOverview() {
  const features = [
    {
      icon: "ri-microscope-line",
      title: "تعليم الفيزياء بثقة",
      description: "اكتشفي جمال الفيزياء مع المعلمة هدى وتعلمي كيف تحبين العلوم"
    },
    {
      icon: "ri-calculator-line",
      title: "الرياضيات بمتعة",
      description: "تحويل الرياضيات من كابوس إلى متعة حقيقية للفتيات"
    },
    {
      icon: "ri-heart-pulse-line",
      title: "تطوير الذات",
      description: "بناء الثقة بالنفس ومهارات التعلم المستقل للفتيات"
    },
    {
      icon: "ri-team-line",
      title: "مجتمع داعم",
      description: "انضمي لمجتمع من الفتيات المتميزات والطموحات"
    }
  ];

  const stats = [
    { number: "10+", label: "سنوات خبرة" },
    { number: "500+", label: "طالبة متميزة" },
    { number: "15+", label: "دورة تدريبية" },
    { number: "95%", label: "معدل النجاح" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2A4F] mb-6 font-['Cairo']">
            أكاديمية هدى لتمكين الفتيات
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Cairo'] leading-relaxed">
            منصة تعليمية متخصصة في إلهام الفتيات وبناء ثقتهن في العلوم والرياضيات مع المعلمة هدى
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-[#FFF2EF] rounded-3xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-[#F7A5A5] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className={`${feature.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A2A4F] mb-4 font-['Cairo']">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-['Cairo'] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1A2A4F] to-[#F7A5A5] rounded-3xl p-12 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-['Cairo']">
                  {stat.number}
                </div>
                <div className="text-white/90 font-['Cairo']">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1A2A4F] mb-6 font-['Cairo']">
              رسالة المعلمة هدى
            </h3>
            <p className="text-lg text-gray-600 mb-6 font-['Cairo'] leading-relaxed">
              "أؤمن بأن كل فتاة تحمل في داخلها عالمة مبدعة. مهمتي هي إلهامكن لاكتشاف هذه القوة وبناء الثقة في قدراتكن العلمية."
            </p>
            <p className="text-lg text-gray-600 mb-8 font-['Cairo'] leading-relaxed">
              "من خلال 10 سنوات من التدريس، تعلمت أن الفتيات يحتجن لبيئة داعمة ومحفزة لتزهر مواهبهن في العلوم والرياضيات."
            </p>
            <button className="bg-[#F7A5A5] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#1A2A4F] transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer">
              تعرفي على المعلمة هدى
            </button>
          </div>
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=Inspiring%20female%20teacher%20Huda%20with%20young%20girls%20in%20modern%20science%20classroom%2C%20empowering%20STEM%20education%20environment%2C%20teacher%20mentoring%20female%20students%2C%20warm%20and%20supportive%20educational%20atmosphere%2C%20coral%20and%20navy%20blue%20color%20scheme&width=600&height=500&seq=teacher-message&orientation=landscape"
              alt="المعلمة هدى مع الطالبات"
              className="rounded-3xl shadow-2xl object-cover object-top w-full h-96"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#1A2A4F] to-[#FFDBB6] rounded-3xl opacity-80"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
