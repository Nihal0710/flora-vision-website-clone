export default function TrendyPlants() {
  const plants = [
    {
      id: 1,
      name: "Plant Name",
      price: 599,
      description: "Beautiful indoor plant perfect for any room",
    },
    {
      id: 2,
      name: "Plant Name",
      price: 599,
      description: "Beautiful indoor plant perfect for any room",
    },
  ]

  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Trendy plants</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {plants.map((plant) => (
            <div
              key={plant.id}
              className="bg-gradient-to-r from-stone-800/50 to-stone-900/50 p-8 rounded-2xl border border-stone-700 flex gap-8"
            >
              <img
                src="/potted-succulent-plant-green-leaves-in-decorative-.jpg"
                alt={plant.name}
                className="w-64 h-64 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex flex-col justify-between py-4">
                <div>
                  <h4 className="text-lg font-semibold mb-2">{plant.name}</h4>
                  <p className="text-gray-400 text-sm mb-6">{plant.description}</p>
                </div>
                <div>
                  <p className="text-xl font-bold mb-4">Rs. {plant.price}/-</p>
                  <button className="px-6 py-2 border border-gray-400 text-white rounded-lg hover:bg-stone-700 transition text-sm">
                    Explore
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
