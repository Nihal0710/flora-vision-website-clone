import Header from "@/components/header"
import Hero from "@/components/hero"
import FeaturedPlant from "@/components/featured-plant"
import TrendyPlants from "@/components/trendy-plants"
import TopSelling from "@/components/top-selling"
import CustomerReview from "@/components/customer-review"
import BestO2 from "@/components/best-o2"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="bg-stone-950 text-white">
      <Header />
      <Hero />
      <FeaturedPlant />
      <TrendyPlants />
      <TopSelling />
      <CustomerReview />
      <BestO2 />
      <Footer />
    </div>
  )
}
