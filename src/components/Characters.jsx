import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ginkoImage from '../assets/dIhpPeHPh8GV.jpg'
import characterImage from '../assets/UfuLXW6ULCA8.jpg'

const Characters = () => {
  const characters = [
    {
      name: "银古 (ギンコ)",
      image: ginkoImage,
      description: "故事主角，虫师。名字来自他白色的头发，不能在一个地方久留而四处游历。经常抽的烟具有驱虫作用的虫草。",
      details: [
        "小时候名叫良（ヨキ），与母亲在各地四处实过着居无定所的生活",
        "在一次山崩时母亲被压死，自己则被虫师阿笑所救",
        "因为被虫咬出的关系失去记忆和左眼，额下的右眼受成绿色，头发则变成银色",
        "致力于虫师的职志，尽心尽力的救助受害的人们，帮助人们击退虫的侵扰"
      ],
      voiceActor: "中野裕斗、泽城美雪（童年时期）",
      liveAction: "小田切让"
    },
    {
      name: "化野 (あだしの)",
      image: characterImage,
      description: "医生兼古董商，是虫师，本名不详，对于虫师有着浓厚的兴趣。",
      details: [
        "居住在固定的地方，与四处游历的银古形成对比",
        "收集各种与虫相关的物品和资料",
        "经常与银古交换信息和物品",
        "虽然是虫师，但更多时候扮演着银古的朋友和信息提供者的角色"
      ],
      voiceActor: "上田祐司",
      liveAction: "未出演"
    }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${ginkoImage})`,
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4 mushishi-title text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            登场人物
          </motion.h1>
          <motion.p 
            className="text-xl mushishi-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            走进《虫师》的角色世界
          </motion.p>
        </div>
      </section>

      {/* Characters Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {characters.map((character, index) => (
            <motion.div
              key={index}
              className="mb-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
              }`}>
                <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                  <img 
                    src={character.image} 
                    alt={character.name}
                    className="mushishi-image w-full max-w-md mx-auto rounded-lg"
                  />
                </div>
                <div className={index % 2 === 1 ? 'md:col-start-1' : ''}>
                  <Card className="mushishi-card">
                    <CardHeader>
                      <CardTitle className="mushishi-title text-3xl mb-4">
                        {character.name}
                      </CardTitle>
                      <p className="text-lg mushishi-text leading-relaxed">
                        {character.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mushishi-title mb-2">角色详情：</h4>
                          <ul className="space-y-2">
                            {character.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="mushishi-text text-sm leading-relaxed">
                                • {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border">
                          <div>
                            <h5 className="font-semibold mushishi-title text-sm mb-1">配音演员：</h5>
                            <p className="mushishi-text text-sm">{character.voiceActor}</p>
                          </div>
                          <div>
                            <h5 className="font-semibold mushishi-title text-sm mb-1">真人电影：</h5>
                            <p className="mushishi-text text-sm">{character.liveAction}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mushishi Profession */}
      <section className="py-20 bg-card/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">虫师这一职业</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                虫师是专门研究虫，并帮助人们解决因虫而产生问题的人。
                他们通常四处游历，因为长期接触虫会对身体产生影响，
                不能在一个地方停留太久。
              </p>
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                成为虫师需要特殊的体质才能看到虫，并具备相关的知识和技能。
                虫师不仅要了解各种虫的特性和习性，还要掌握与虫相关的药物和工具的使用方法。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                虫师的工作并不是消灭虫，而是维持人与虫之间的平衡，
                帮助人们理解虫的存在，找到与虫和谐共处的方式。
                这体现了《虫师》作品中"天人合一"的哲学思想。
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Characters

