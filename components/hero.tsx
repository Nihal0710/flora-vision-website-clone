import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-balance">Earth's Exhale</h1>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Breathe life into your spaces with our curated collection and transform your surroundings into a lush
              green sanctuary. Our carefully selected plants are chosen to thrive in any environment and to create a
              personal connection to nature.
            </p>
            <button className="px-8 py-3 bg-lime-400 text-stone-950 font-semibold rounded-lg hover:bg-lime-300 transition flex items-center gap-2">
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-96">
            <img
              src="/potted-green-monstera-plant-on-white-background-pr.jpg"
              alt="Potted green plant"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-900/20 rounded-full blur-3xl" />
    </section>
  )
}
