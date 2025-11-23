export default function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-800 px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-full" />
              <span className="text-lg font-bold">FloraVision.</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              "From tiny seedlings to vibrant plants. Transform your spaces with Earth's best."
            </p>
            <div className="flex gap-2">
              <a href="#" className="text-sm text-gray-400 hover:text-white">
                FB
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white">
                TW
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white">
                LI
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white">
                  Blogs
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white">
                  Plants
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-white">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* For Every Update */}
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-4">For Every Update.</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter Email"
                className="flex-1 bg-stone-800 border border-stone-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
              />
              <button className="px-6 py-2 bg-lime-400 text-stone-950 font-semibold rounded-lg hover:bg-lime-300 transition text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>FloraVision © all rights reserved</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
