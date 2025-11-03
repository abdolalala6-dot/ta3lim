import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PlayIcon,
  AcademicCapIcon,
  UserGroupIcon,
  BookOpenIcon,
  SparklesIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';

function Home() {
  const [stats, setStats] = useState({
    videos: 50000,
    live: 450,
    teachers: 280,
    students: 300000,
    lessons: 50000,
    staff: 150,
  });

  const features = [
    {
      icon: PlayIcon,
      title: 'فيديوهات تعليمية',
      description: '+50,000 فيديو بجودة عالية',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: UserGroupIcon,
      title: 'حصص مباشرة',
      description: '+450 حصة شهرياً',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: AcademicCapIcon,
      title: 'أساتذة متميزون',
      description: '+280 أستاذ محترف',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: BookOpenIcon,
      title: 'مجلات رقمية',
      description: 'محتوى تفاعلي غني',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: SparklesIcon,
      title: 'ذكاء اصطناعي',
      description: 'مساعد شخصي لكل طالب',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: TrophyIcon,
      title: 'تحفيز وألعاب',
      description: 'نظام نقاط وشارات',
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white">
        <div className="absolute inset-0 hero-pattern opacity-20"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <TrophyIcon className="h-5 w-5 text-yellow-300" />
              <span className="text-sm font-medium">Label Startup Act • منذ 2013</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
            >
              <span className="block">Ta3lmi</span>
              <span className="block text-3xl md:text-4xl mt-2">
                أوّل منصّة تعليميّة تونسيّة
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              تعلّم بذكاء مع أكثر من 50,000 درس وحصص مباشرة يومية
              <br />
              مع مساعد ذكي شخصي لكل طالب
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/register"
                className="btn-secondary text-lg px-8 py-4 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
              >
                <span>ابدأ الآن مجاناً</span>
                <SparklesIcon className="inline-block h-6 w-6 mr-2" />
              </Link>
              <Link
                to="/courses"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 border-2 border-white/30"
              >
                <span>استكشف الدروس</span>
                <BookOpenIcon className="inline-block h-6 w-6 mr-2" />
              </Link>
            </motion.div>

            {/* Video Demo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 max-w-4xl mx-auto"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <div className="video-container">
                  <iframe
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="Ta3lmi Platform Demo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="currentColor"
              className="text-gray-50 dark:text-gray-900"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              { label: 'فيديو', value: stats.videos.toLocaleString(), icon: PlayIcon },
              { label: 'حصة/شهر', value: stats.live, icon: UserGroupIcon },
              { label: 'أستاذ', value: stats.teachers, icon: AcademicCapIcon },
              { label: 'طالب', value: stats.students.toLocaleString(), icon: UserGroupIcon },
              { label: 'درس', value: stats.lessons.toLocaleString(), icon: BookOpenIcon },
              { label: 'موظف', value: stats.staff, icon: UserGroupIcon },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <stat.icon className="h-10 w-10 mx-auto mb-3 text-primary-500" />
                <div className="text-3xl font-black text-primary-600 dark:text-primary-400 mb-1">
                  {stat.value}+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">
              لماذا Ta3lmi؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              منصة متكاملة مع كل ما تحتاجه لتحقيق التفوق الدراسي
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 card-hover"
              >
                <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            جاهز للبدء؟
          </h2>
          <p className="text-xl text-white/90 mb-8">
            انضم إلى 300,000+ طالب يتعلمون بذكاء مع Ta3lmi
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-primary-600 font-bold px-10 py-4 rounded-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 text-lg"
          >
            ابدأ رحلتك التعليمية الآن
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
