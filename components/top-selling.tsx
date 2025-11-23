import { ShoppingCart } from "lucide-react"

export default function TopSelling() {
  const products = [
    { id: 1, name: "Aglonema plant", price: 300, image: "potted aglonema plant pink green variegated" },
    { id: 2, name: "Plantain Lilies", price: 380, image: "potted plantain lilies lush green leaves" },
    { id: 3, name: "Cactus", price: 250, image: "potted orange cactus succulent plant" },
    { id: 4, name: "Swiss cheese Plant", price: 400, image: "potted monstera swiss cheese plant unique holes" },
    { id: 5, name: "Sanseveieria plant", price: 450, image: "tall sanseveieria snake plant green" },
    { id: 6, name: "Aglaot plant", price: 350, image: "potted aglaot plant white pot green leaves" },
  ]

  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Top Selling Plants</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-stone-800/50 border border-stone-700 rounded-xl overflow-hidden hover:border-stone-600 transition group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-stone-900">
                <img
                  src={`/.jpg?height=240&width=240&query=${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-semibold mb-2 text-white">{product.name}</h3>
                <p className="text-xs text-gray-400 mb-4 line-clamp-2">
                  Beautiful and hardy indoor plant. Perfect for office desks and home decorations. Low maintenance
                  required.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold">Rs. {product.price}/-</span>
                  <button className="p-2 bg-stone-700 hover:bg-stone-600 rounded-lg transition">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
