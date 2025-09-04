import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Award, Calendar, Tv, Film } from 'lucide-react'

const About = () => {
  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "漫画奖项",
      items: [
        "2003年 日本新媒体动漫艺术节漫画部门优秀奖",
        "2006年 第30回讲谈社漫画奖一般部门奖"
      ]
    },
    {
      icon: <Tv className="w-6 h-6" />,
      title: "动画奖项",
      items: [
        "2006年 第5回东京动画奖电视优秀作品奖",
        "2006年 第十届日本新媒体动漫艺术节动画部门推荐作品",
        "2015年 SUGOI JAPAN Award动画部门第6名"
      ]
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "出版信息",
      items: [
        "连载期间：1999年-2008年",
        "单行本：全10册",
        "特别篇：《蚀日之影》全1册"
      ]
    },
    {
      icon: <Film className="w-6 h-6" />,
      title: "影视化",
      items: [
        "2005-2006年 TV动画第一季（全26话）",
        "2014年 TV动画第二季《虫师 续章》",
        "2007年 真人电影（大友克洋监督）"
      ]
    }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4 mushishi-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            关于《虫师》
          </motion.h1>
          <motion.p 
            className="text-xl mushishi-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            了解这部经典作品的创作历程与成就
          </motion.p>
        </div>
      </section>

      {/* Creator Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">作者介绍</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4 mushishi-title">漆原友纪</h3>
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                《虫师》是日本女性漫画家漆原友纪获得"Afternoon1998年冬季比赛四季大赏"的出道作品。
                漆原友纪以其独特的创作风格和深邃的哲学思考而闻名，
                《虫师》是她的代表作品，也是日本漫画史上的经典之作。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                作品于1999年至2008年在《月刊Afternoon》上连载，
                以其宁静淡雅的画风和深刻的人文关怀赢得了广泛赞誉，
                被誉为"散文诗般的动画"和"给成年人的睡前故事"。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-20 bg-card/20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16 mushishi-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            作品成就
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="mushishi-card h-full">
                  <CardHeader>
                    <CardTitle className="mushishi-title flex items-center gap-3">
                      <div className="text-primary">
                        {achievement.icon}
                      </div>
                      {achievement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {achievement.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="mushishi-text text-sm leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Publication Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">出版发行</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="mushishi-card p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 mushishi-title">日本</h3>
                <p className="mushishi-text mb-2">出版社：讲谈社</p>
                <p className="mushishi-text mb-2">连载杂志：《月刊Afternoon》</p>
                <p className="mushishi-text">单行本：全10册 + 特别篇1册</p>
              </div>
              <div className="mushishi-card p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 mushishi-title">中文版</h3>
                <p className="mushishi-text mb-2">台湾：台湾东贩</p>
                <p className="mushishi-text mb-2">香港：玉皇朝</p>
                <p className="mushishi-text">大陆：磨铁文化·大鱼读品BigFish、花城出版社</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Website Info */}
      <section className="py-20 bg-card/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">关于本网站</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                本网站是一个致力于展示《虫师》世界观、故事和美学风格的粉丝网站。
                我们希望通过精心设计的页面和内容，
                让更多人了解和欣赏这部经典作品的独特魅力。
              </p>
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                网站设计遵循《虫师》原作的宁静淡雅风格，
                采用低饱和度的自然色系，营造出空灵隽永的视觉体验。
                每一个页面都力求体现作品的哲学内涵和美学意境。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                感谢您的访问，希望您能在这里找到属于《虫师》的那份宁静与美好。
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About

