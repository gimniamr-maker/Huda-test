
'use client';

export default function SuccessStories() {
  const stories = [
    {
      id: 1,
      name: "سارة أحمد",
      age: "17 سنة",
      course: "فيزياء بثقة",
      story: "كنت أخاف من الفيزياء وأعتقد أنها مادة صعبة جداً. لكن مع المعلمة هدى، اكتشفت أن الفيزياء عالم مليء بالمتعة والإبداع. الآن أحلم بأن أصبح عالمة فيزياء!",
      achievement: "حصلت على المركز الأول في مسابقة الفيزياء المدرسية",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20Arab%20girl%20student%20holding%20physics%20award%20trophy%2C%20celebrating%20academic%20achievement%20in%20science%2C%20inspiring%20success%20story%2C%20bright%20educational%20environment%2C%20coral%20and%20navy%20blue%20color%20scheme&width=300&height=300&seq=success-sara&orientation=squarish"
    },
    {
      id: 2,
      name: "فاطمة محمد",
      age: "16 سنة",
      course: "رياضيات بحب",
      story: "الرياضيات كانت كابوسي الأكبر. بفضل طريقة التدريس المميزة للمعلمة هدى، تحولت الأرقام من عدو إلى صديق. أصبحت أحب حل المسائل الرياضية!",
      achievement: "تحسنت درجاتي من 60% إلى 95% في الرياضيات",
      image: "https://readdy.ai/api/search-image?query=Happy%20young%20Arab%20girl%20solving%20mathematical%20equations%20with%20confidence%2C%20celebrating%20math%20success%2C%20inspiring%20educational%20achievement%2C%20bright%20classroom%20setting%2C%20warm%20coral%20and%20beige%20colors&width=300&height=300&seq=success-fatima&orientation=squarish"
    },
    {
      id: 3,
      name: "نور علي",
      age: "18 سنة",
      course: "قوة الثقة",
      story: "كنت فتاة خجولة لا أثق بقدراتي. برنامج تطوير الذات مع المعلمة هدى غير حياتي تماماً. أصبحت أكثر ثقة وقدرة على التعبير عن أفكاري.",
      achievement: "أصبحت رئيسة مجلس الطلاب في مدرستي",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20Arab%20woman%20presenting%20to%20audience%2C%20leadership%20and%20self-confidence%20development%2C%20empowering%20success%20story%2C%20professional%20presentation%20setting%2C%20navy%20blue%20and%20coral%20theme&width=300&height=300&seq=success-noor&orientation=squarish"
    }
  ];

  return (
    <section className="py-20 bg-[#FFF2EF]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2A4F] mb-6 font-['Cairo']">
            قصص نجاح ملهمة
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Cairo'] leading-relaxed">
            تعرفي على قصص الفتيات اللواتي حققن نجاحات مميزة وتغيرت حياتهن مع أكاديمية هدى
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-center mb-6">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover object-top"
                />
                <h3 className="text-xl font-bold text-[#1A2A4F] mb-2 font-['Cairo']">
                  {story.name}
                </h3>
                <p className="text-gray-600 font-['Cairo']">{story.age}</p>
                <div className="bg-[#F7A5A5] text-white px-3 py-1 rounded-full text-sm font-semibold font-['Cairo'] inline-block mt-2">
                  {story.course}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center mb-3">
                  <i className="ri-quote-left text-3xl text-[#F7A5A5] ml-2"></i>
                </div>
                <p className="text-gray-600 font-['Cairo'] leading-relaxed italic">
                  {story.story}
                </p>
              </div>

              <div className="bg-[#FFF2EF] rounded-2xl p-4">
                <div className="flex items-center mb-2">
                  <i className="ri-trophy-line text-[#F7A5A5] ml-2"></i>
                  <span className="font-semibold text-[#1A2A4F] font-['Cairo']">إنجازها:</span>
                </div>
                <p className="text-gray-600 font-['Cairo']">{story.achievement}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1A2A4F] to-[#F7A5A5] rounded-3xl p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Cairo']">
            كوني القصة التالية!
          </h3>
          <p className="text-xl text-white/90 mb-8 font-['Cairo'] max-w-2xl mx-auto">
            انضمي إلى مئات الفتيات اللواتي حققن أحلامهن وبنين ثقتهن مع أكاديمية هدى
          </p>
          <button className="bg-white text-[#1A2A4F] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 font-['Cairo'] whitespace-nowrap cursor-pointer">
            ابدئي قصة نجاحك
          </button>
        </div>
      </div>
    </section>
  );
}
