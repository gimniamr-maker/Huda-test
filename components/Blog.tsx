
'use client';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "قصة نجاح: من خوف الفيزياء إلى حب العلوم",
      excerpt: "تعرفي على قصة سارة التي تحولت من طالبة تخاف الفيزياء إلى عاشقة للعلوم، وكيف غيرت أكاديمية هدى نظرتها للتعلم.",
      date: "15 يناير 2025",
      category: "قصص نجاح",
      image: "https://readdy.ai/api/search-image?query=Successful%20young%20Arab%20woman%20scientist%20in%20laboratory%20celebrating%20achievement%2C%20inspiring%20female%20STEM%20success%20story%2C%20confident%20expression%20with%20scientific%20equipment%2C%20empowering%20educational%20journey%2C%20coral%20and%20navy%20color%20scheme&width=400&height=250&seq=success1&orientation=landscape",
      readTime: "5 دقائق"
    },
    {
      id: 2,
      title: "كيف تبنين الثقة بنفسك في الرياضيات؟",
      excerpt: "نصائح عملية من المعلمة هدى لتطوير الثقة بالنفس وتحويل الرياضيات من كابوس إلى متعة حقيقية.",
      date: "12 يناير 2025",
      category: "نصائح تعليمية",
      image: "https://readdy.ai/api/search-image?query=Confident%20young%20girl%20solving%20mathematical%20problems%20with%20joy%2C%20empowering%20math%20education%20for%20females%2C%20positive%20learning%20environment%20with%20colorful%20equations%2C%20inspiring%20educational%20moment%2C%20warm%20coral%20and%20beige%20colors&width=400&height=250&seq=confidence-math&orientation=landscape",
      readTime: "7 دقائق"
    },
    {
      id: 3,
      title: "النساء في العلوم: رائدات غيرن العالم",
      excerpt: "تعرفي على قصص ملهمة لعالمات عربيات وعالميات تركن بصمة في عالم العلوم والتكنولوجيا.",
      date: "8 يناير 2025",
      category: "إلهام",
      image: "https://readdy.ai/api/search-image?query=Inspiring%20female%20scientists%20and%20researchers%20from%20different%20eras%2C%20women%20pioneers%20in%20STEM%20fields%2C%20diverse%20group%20of%20successful%20women%20in%20science%2C%20empowering%20representation%2C%20professional%20scientific%20environment%2C%20navy%20blue%20and%20coral%20theme&width=400&height=250&seq=women-science&orientation=landscape",
      readTime: "6 دقائق"
    },
    {
      id: 4,
      title: "التعلم المستقل: مفتاح النجاح للفتيات",
      excerpt: "اكتشفي كيف تطورين مهارات التعلم الذاتي والتحفيز الداخلي لتحققي أهدافك التعليمية والمهنية.",
      date: "5 يناير 2025",
      category: "تطوير الذات",
      image: "https://readdy.ai/api/search-image?query=Independent%20young%20woman%20studying%20with%20determination%2C%20self-directed%20learning%20concept%2C%20empowering%20educational%20environment%20with%20books%20and%20digital%20resources%2C%20confident%20female%20learner%2C%20motivational%20study%20space%2C%20coral%20and%20beige%20colors&width=400&height=250&seq=independent-study&orientation=landscape",
      readTime: "8 دقائق"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2A4F] mb-6 font-['Cairo']">
            قصص الإلهام والنجاح
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-['Cairo'] leading-relaxed">
            اكتشفي قصص ملهمة ونصائح قيمة تساعدك في رحلتك التعليمية وتبني ثقتك بنفسك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`bg-[#FFF2EF] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="absolute top-4 right-4 bg-[#F7A5A5] text-white px-3 py-1 rounded-full text-sm font-semibold font-['Cairo']">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-reverse space-x-2">
                    <i className="ri-calendar-line text-[#F7A5A5]"></i>
                    <span className="font-['Cairo']">{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-reverse space-x-2">
                    <i className="ri-time-line text-[#F7A5A5]"></i>
                    <span className="font-['Cairo']">{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#1A2A4F] mb-3 font-['Cairo'] leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 font-['Cairo'] leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button className="text-[#F7A5A5] font-semibold hover:text-[#1A2A4F] transition-colors font-['Cairo'] flex items-center space-x-reverse space-x-2 cursor-pointer">
                  <span>اقرئي المزيد</span>
                  <i className="ri-arrow-left-line"></i>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1A2A4F] to-[#F7A5A5] rounded-3xl p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Cairo']">
            انضمي لمجتمع الفتيات المتميزات
          </h3>
          <p className="text-xl text-white/90 mb-8 font-['Cairo'] max-w-2xl mx-auto">
            احصلي على قصص الإلهام والنصائح التعليمية مباشرة في بريدك الإلكتروني
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="أدخلي بريدك الإلكتروني"
              className="flex-1 px-6 py-4 rounded-full text-[#1A2A4F] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white font-['Cairo']"
            />
            <button className="bg-white text-[#1A2A4F] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all whitespace-nowrap font-['Cairo'] cursor-pointer">
              انضمي الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
