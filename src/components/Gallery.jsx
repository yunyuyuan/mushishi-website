import { motion } from 'framer-motion'
import { useState } from 'react'
import { X } from 'lucide-react'
import image1 from '../assets/dIhpPeHPh8GV.jpg'
import image2 from '../assets/UfuLXW6ULCA8.jpg'
import image3 from '../assets/MCMB3Y8Rwxyr.jpg'
import image4 from '../assets/lK7hYYWNgvei.jpg'
import image5 from '../assets/HgsY1AscNYaO.jpg'
import image6 from '../assets/cgHzEyHqwn3z.jpg'
import image7 from '../assets/OEvER99FyFdi.jpg'
import image8 from '../assets/ajqILXPVDPUJ.jpg'
import image9 from '../assets/uxEeTEP8QRBw.jpg'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    { src: image1, title: "银古", description: "虫师银古的经典形象" },
    { src: image2, title: "角色设定", description: "《虫师》角色设定图" },
    { src: image3, title: "动画海报", description: "《虫师》动画版海报" },
    { src: image4, title: "萤火森林", description: "宁静的萤火森林场景" },
    { src: image5, title: "精美壁纸", description: "《虫师》高清精美壁纸" },
    { src: image6, title: "夜旅", description: "银古的静谧夜旅" },
    { src: image7, title: "动态壁纸", description: "《虫师》动态壁纸" },
    { src: image8, title: "森林场景", description: "神秘的森林场景" },
    { src: image9, title: "清新奇幻", description: "清新唯美的奇幻之作" }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${image4})`,
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4 mushishi-title text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            画廊
          </motion.h1>
          <motion.p 
            className="text-xl mushishi-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            欣赏《虫师》的视觉美学
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 mushishi-title">视觉艺术</h2>
            <p className="text-lg mushishi-text max-w-2xl mx-auto">
              《虫师》以其独特的视觉风格和宁静淡雅的美学意境而闻名，
              每一帧画面都如诗如画，传递着深远的哲学思考。
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedImage(image)}
              >
                <div className="mushishi-card overflow-hidden rounded-lg">
                  <div className="relative overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mushishi-title mb-2">{image.title}</h3>
                    <p className="mushishi-text text-sm text-muted-foreground">
                      {image.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4 rounded-b-lg">
              <h3 className="font-semibold text-lg mb-1">{selectedImage.title}</h3>
              <p className="text-sm opacity-90">{selectedImage.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Art Style Section */}
      <section className="py-20 bg-card/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 mushishi-title">艺术风格</h2>
            <div className="mushishi-card p-8 rounded-lg">
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                《虫师》的视觉风格以其独特的"淡而深远的意境、空灵隽永的风格"而著称。
                动画整体色调清淡、朦胧、温馨，不论白天黑夜都营造出淡淡的暖色调。
              </p>
              <p className="text-lg mushishi-text leading-relaxed mb-6">
                作品中没有夸张艳丽的色彩搭配和剧烈的明暗色彩对比，
                给人视觉刺激少，扑面而来的是满满的宁静感。
                这种美学风格完美地体现了日本独特的幽玄美学。
              </p>
              <p className="text-lg mushishi-text leading-relaxed">
                每一帧画面都如同精心绘制的水墨画，
                在宁静中蕴含着深邃的哲学思考，
                让观者在欣赏美景的同时，也能感受到作品传达的深层意境。
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Gallery

