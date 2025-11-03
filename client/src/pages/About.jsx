import { motion } from 'framer-motion';
function About() {
  const stats = [
    { label: 'فيديوهات', value: '50,000+' },
    { label: 'حصص مباشرة شهرياً', value: '450+' },
    { label: 'أساتذة', value: '280+' },
    { label: 'طلاب', value: '300,000+' },
    { label: 'دروس', value: '50,000+' },
    { label: 'موظفين', value: '150+' },
  ];
  return (
    <div className="min-h-screen py-20 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">من نحن</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            أوّل منصّة تعليميّة تونسيّة منذ 2013 مع Label Startup Act
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-6 text-center">
              <div className="text-4xl font-black text-primary-600 mb-2">{stat.value}</div>
              <div className="text-gray-700 dark:text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default About;
