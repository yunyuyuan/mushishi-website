import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import heroImage from '../assets/ajqILXPVDPUJ.jpg'
import ginkoImage from '../assets/dIhpPeHPh8GV.jpg'

const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-6 mushishi-title text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            虫师
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 mushishi-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            那是一群遥远的存在，低等而奇怪，与人们熟知的动植物截然不同
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Link to="/story">
              <Button className="mushishi-button text-lg px-8 py-3">
                探索世界
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 mushishi-title">
                宁静致远的奇幻世界
              </h2>
              <p className="text-lg mushishi-text mb-6 leading-relaxed">
                《虫师》是漆原友纪创作的日本漫画作品，讲述了虫师银古在各地游历，
                帮助人们解决与"虫"相关问题的故事。作品以其独特的世界观、
                深邃的哲学思考和宁静淡雅的美学风格而闻名。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                在这个世界中，"虫"是最接近生命原型的存在，它们既不是动物也不是植物，
                而是一种神秘的生命形态。虫师银古作为能够看见"虫"的特殊存在，
                游走于人与虫之间，维持着微妙的平衡。
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <img 
                src={ginkoImage} 
                alt="银古" 
                className="mushishi-image max-w-full h-auto rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16 mushishi-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            探索《虫师》的世界
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "神秘的虫",
                description: "了解各种奇异的虫类，它们的特性和与人类的关系",
                link: "/story"
              },
              {
                title: "银古的旅程",
                description: "跟随虫师银古的足迹，体验他的冒险和智慧",
                link: "/characters"
              },
              {
                title: "美学意境",
                description: "欣赏《虫师》独特的视觉风格和深邃的哲学思考",
                link: "/gallery"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="mushishi-card p-6 rounded-lg text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold mb-4 mushishi-title">
                  {feature.title}
                </h3>
                <p className="mushishi-text mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <Link to={feature.link}>
                  <Button variant="outline" className="mushishi-button">
                    了解更多
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

