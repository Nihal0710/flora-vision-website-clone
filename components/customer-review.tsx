import { Star } from "lucide-react"

export default function CustomerReview() {
  const reviews = [
    {
      id: 1,
      name: "Shelly Russell",
      rating: 5,
      image: "avatar of woman with reddish hair",
      text: "Just got the finest quality plants, and I absolutely love them. Great customer service and support. Really impressed with the packaging and quality.",
    },
    {
      id: 2,
      name: "Leila Roftson",
      rating: 5,
      image: "avatar of woman with black hair and smile",
      text: "Best way top order unique types of plants online. Amazing variety and customer support. Highly recommended for plant lovers. Very satisfied with my purchase.",
    },
    {
      id: 3,
      name: "Carol Huels",
      rating: 5,
      image: "avatar of woman with reddish brown hair",
      text: "Not just bringing a little natural of house. It also improve Air quality of your home. Excellent service and plants are delivered in perfect condition.",
    },
  ]

  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Customer Review</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-stone-800/50 border border-stone-700 rounded-xl p-6">
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={`/.jpg?height=48&width=48&query=${review.image}`}
                  alt={review.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-white">{review.name}</h4>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-400 text-sm leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
