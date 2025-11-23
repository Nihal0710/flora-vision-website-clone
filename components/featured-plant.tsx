export default function FeaturedPlant() {
  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-r from-stone-800/50 to-stone-900/50 p-8 rounded-2xl border border-stone-700">
          {/* Featured Product Card */}
          <div className="space-y-4">
            <span className="inline-block text-xs font-semibold text-lime-400 uppercase tracking-wider">
              Featured Plant
            </span>
            <h3 className="text-2xl font-bold">Aglonema plant</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A stunning indoor plant known for its vibrant foliage and air-purifying qualities. Perfect for adding a
              pop of color to any space.
            </p>
            <div className="flex items-center gap-2 pt-4">
              <span className="text-2xl font-bold">Shop Now</span>
              <ArrowButton />
            </div>
          </div>

          {/* Plant Image */}
          <div className="flex justify-end">
            <img src="/potted-aglonema-plant-with-pink-and-green-leaves-w.jpg" alt="Aglonema plant" className="w-64 h-64 object-cover rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ArrowButton() {
  return <div className="w-6 h-6 border border-white rounded-full flex items-center justify-center">→</div>
}
