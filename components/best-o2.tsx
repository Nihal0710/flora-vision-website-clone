export default function BestO2() {
  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Best o2</h2>

        <div className="bg-gradient-to-r from-stone-800/50 to-stone-900/50 p-8 md:p-12 rounded-2xl border border-stone-700 flex flex-col md:flex-row gap-8 items-center">
          {/* Image */}
          <div className="md:w-1/3">
            <img src="/potted-plant-with-bright-green-yellow-variegated-l.jpg" alt="Best O2 Plant" className="w-full h-auto rounded-lg" />
          </div>

          {/* Content */}
          <div className="md:w-2/3">
            <h3 className="text-2xl font-bold mb-4">We Have Small And Best O2 Plants Collections</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Oxygen production is one of the most important benefits of indoor plants. Our O2 collection features
              plants specifically chosen for their superior air-purifying and oxygen-producing capabilities.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Many plants can help filter out toxins and increase oxygen levels. The included plants like Pothos, Snake
              Plant, Spider Plant, and Peace Lily are some of the best oxygen-producing plants. Learn more about these
              plants and how they can help you live a healthier lifestyle.
            </p>
            <button className="px-8 py-3 border border-gray-400 text-white rounded-lg hover:bg-stone-700 transition">
              Explore
            </button>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-2 h-2 bg-lime-400 rounded-full" />
          <div className="w-2 h-2 bg-gray-600 rounded-full cursor-pointer hover:bg-gray-500" />
        </div>
      </div>
    </section>
  )
}
