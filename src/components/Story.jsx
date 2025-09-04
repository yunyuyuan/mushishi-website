import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import storyImage from '../assets/OEvER99FyFdi.jpg'

const Story = () => {
  const mushiTypes = [
    {
      name: "腐酒",
      description: "光酒未能转化为生命而腐烂的产物，味似果酒但有毒性。进入少数耐毒性群体体内后会获得生命，宿主手上会出现黑色眼睛标记。"
    },
    {
      name: "虫宴",
      description: "人类饮下光酒并变为虫的仪式。某种虫会化为人形并设宴招待人类，参与者会半身为人，另一半化为不可见的'虫'。"
    },
    {
      name: "妖质",
      description: "人体内感受五感所不能感知事物的要素。妖质较多时可以看到无实体的'虫'，对婴儿阶段的人不可缺少。"
    },
    {
      name: "山主",
      description: "被大山认可为大脑的存在，通常是某种动物。可自由使用山中的'葎'感知山中一切，能控制山中气候。"
    },
    {
      name: "葎",
      description: "藤条状的虫，如同山的神经附着于山。与大山意志相连接，虫师可通过葎感知大山情况。"
    },
    {
      name: "第二层眼睑",
      description: "眼皮之下的第二层眼睑。闭上可进入绝对黑暗领域，看到脚下的光脉，但长时间闭上会被眼暗虫侵蚀。"
    }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${storyImage})`,
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4 mushishi-title text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            虫师的世界
          </motion.h1>
          <motion.p 
            className="text-xl mushishi-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            探索神秘的"虫"与人类的奇妙关系
          </motion.p>
        </div>
      </section>

      {/* Story Introduction */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">故事简介</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                "虫"，既不是动物，也不是植物，亦不是细菌，而是一种最接近生命之源的物体，
                有着种种不同的型态和生存方式。当人和虫接触的时候就会产生奇妙的现象，
                虫师银古会到各种问题，虫师就是为解决这些问题而存在的职业。
              </p>
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                本作是以"虫"为主题，但它们并不是我们一般认为的昆虫。所谓的"虫"就相当于
                我们世界的幽灵和妖怪一样的存在，拥有特殊能力的虫师"银古"做着的工作便是
                解决有关"虫"的普通人与"虫"发生的怪异现象。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                大约时代设定在明治时期的日本或江户时代与明治时代之间的过渡时代，
                没有人知道主角以外，其他人除全都穿着日式服装，营造出一种古朴宁静的氛围。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mushi Types */}
      <section className="py-20 bg-card/20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold text-center mb-16 mushishi-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            神秘的"虫"
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mushiTypes.map((mushi, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="mushishi-card h-full">
                  <CardHeader>
                    <CardTitle className="mushishi-title text-xl">
                      {mushi.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mushishi-text leading-relaxed">
                      {mushi.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">作品哲学</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <blockquote className="text-xl mushishi-text leading-relaxed italic mb-6">
                "万物的存在都有其既定的道理以及轨道。否认任何一种就等于否认自己的存在，
                所有的联系由混沌到秩序再归于混沌。"
              </blockquote>
              <p className="text-lg mushishi-text leading-relaxed">
                《虫师》表面上是说"虫"的奇幻故事，实际上表现的是人世百态。
                平淡的散文式叙事，传递出深远的意境。不论是故事，还是人物、台词、镜头，
                都蕴藏着日本独特的幽玄美学，体现了"天人合一"的和谐思想。
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Story

