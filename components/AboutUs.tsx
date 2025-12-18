
'use client';

export default function AboutUs() {
  const values = [
    {
      title: "التمكين",
      description: "نؤمن بقدرة كل فتاة على تحقيق التميز في العلوم والرياضيات"
    },
    {
      title: "الثقة",
      description: "نبني الثقة بالنفس لدى الطالبات من خلال التعلم التفاعلي"
    },
    {
      title: "الإلهام",
      description: "نلهم الفتيات لحب التعلم واكتشاف شغفهن في العلوم"
    },
    {
      title: "الاستقلالية",
      description: "نطور مهارات التعلم الذاتي والتحفيز الداخلي"
    }
  ];

  const achievements = [
    "10 سنوات من الخبرة في تدريس الفيزياء والرياضيات",
    "تخصص في تطوير الذات وبناء الثقة للفتيات",
    "منهجية تعليمية مبتكرة مصممة خصيصاً للطالبات",
    "مئات الطالبات اللواتي حققن التميز في العلوم",
    "برامج تفاعلية تحفز حب التعلم والاستطلاع",
    "دعم مستمر لبناء مهارات التعلم المستقل"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A2A4F] mb-8 font-['Cairo']">
              المعلمة هدى
            </h2>
            <p className="text-lg text-gray-600 mb-6 font-['Cairo'] leading-relaxed">
              مرحباً بكن في أكاديمية هدى، المنصة التعليمية المتخصصة في تمكين الفتيات وإلهامهن لحب العلوم والرياضيات. أنا المعلمة هدى، وأحمل خبرة 10 سنوات في تدريس الفيزياء والرياضيات وتطوير الذات.
            </p>
            <p className="text-lg text-gray-600 mb-6 font-['Cairo'] leading-relaxed">
              رسالتي هي إلهام كل فتاة لتكتشف قدراتها الحقيقية في العلوم، وبناء ثقتها بنفسها، وتطوير مهارات التعلم المستقل التي ستصاحبها مدى الحياة.
            </p>
            <p className="text-lg text-gray-600 mb-8 font-['Cairo'] leading-relaxed">
              أؤمن بأن كل فتاة تحمل في داخلها عالمة مبدعة تحتاج فقط للإلهام والتوجيه المناسب لتزهر وتتألق.
            </p>
            <button className="bg-[#F7A5A5] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#1A2A4F] transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer">
              ابدئي رحلتك معنا
            </button>
          </div>
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=Inspiring%20female%20teacher%20Huda%20in%20modern%20classroom%20teaching%20physics%20and%20mathematics%20to%20young%20girls%2C%20empowering%20educational%20environment%2C%20STEM%20education%20for%20girls%2C%20warm%20and%20supportive%20atmosphere%2C%20coral%20and%20navy%20blue%20color%20scheme%2C%20confident%20female%20educator%20with%20students&width=600&height=500&seq=teacher-huda&orientation=landscape"
              alt="المعلمة هدى"
              className="rounded-3xl shadow-2xl object-cover object-top w-full h-96"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#F7A5A5] to-[#FFDBB6] rounded-3xl opacity-80"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="bg-[#FFF2EF] rounded-3xl p-8">
            <div className="w-16 h-16 bg-[#F7A5A5] rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-eye-line text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold text-[#1A2A4F] mb-4 font-['Cairo']">رؤيتي</h3>
            <p className="text-gray-600 font-['Cairo'] leading-relaxed">
              أن أكون مصدر إلهام لكل فتاة لتحب العلوم والرياضيات، وأن أساهم في بناء جيل من النساء المتمكنات علمياً والواثقات من قدراتهن على تغيير العالم.
            </p>
          </div>

          <div className="bg-[#FFF2EF] rounded-3xl p-8">
            <div className="w-16 h-16 bg-[#1A2A4F] rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-target-line text-2xl text-white"></i>
            </div>
            <h3 className="text-2xl font-bold text-[#1A2A4F] mb-4 font-['Cairo']">مهمتي</h3>
            <p className="text-gray-600 font-['Cairo'] leading-relaxed">
              تقديم تعليم متميز ومحفز للفتيات في الفيزياء والرياضيات، مع التركيز على بناء الثقة بالنفس وتطوير مهارات التعلم المستقل والتحفيز الذاتي.
            </p>
          </div>

          <div className="bg-[#FFF2EF] rounded-3xl p-8">
            <div className="w-16 h-16 bg-[#FFDBB6] rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-heart-line text-2xl text-[#1A2A4F]"></i>
            </div>
            <h3 className="text-2xl font-bold text-[#1A2A4F] mb-4 font-['Cairo']">قيمي</h3>
            <div className="space-y-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-reverse space-x-3">
                  <div className="w-2 h-2 bg-[#F7A5A5] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-[#1A2A4F] font-['Cairo']">{value.title}:</span>
                    <span className="text-gray-600 font-['Cairo']"> {value.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#1A2A4F] to-[#F7A5A5] rounded-3xl p-12">
          <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 font-['Cairo']">
            لماذا تختارين أكاديمية هدى؟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-reverse space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-check-line text-white"></i>
                </div>
                <span className="text-white font-['Cairo']">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
