import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Truck, Lock } from 'lucide-react'

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Elegant Abayas for Every Occasion
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Discover our premium collection of traditional and contemporary abayas, 
                crafted with finest fabrics and timeless designs.
              </p>
              <Link
                to="/products"
                className="btn-primary inline-flex items-center gap-2 text-lg"
              >
                Shop Now
                <ArrowRight size={24} />
              </Link>
            </div>
            <div className="bg-primary-50 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <img
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&h=600&fit=crop"
                  alt="Abaya"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Premium Quality',
                description: 'Crafted from the finest fabrics with exceptional attention to detail',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Free shipping on orders over $50. Delivery within 3-5 business days',
              },
              {
                icon: Lock,
                title: 'Secure Shopping',
                description: 'Your payments and personal information are completely secure',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card text-center">
                  <Icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Classic', 'Modern', 'Luxury'].map((collection, index) => (
              <div
                key={index}
                className="card bg-gradient-to-br from-primary-50 to-primary-100 hover:shadow-lg transition cursor-pointer"
              >
                <div className="h-48 bg-primary-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-600">{collection}</span>
                </div>
                <h3 className="text-2xl font-bold text-primary-600 mb-2">{collection} Collection</h3>
                <p className="text-gray-600 mb-4">
                  Explore our {collection.toLowerCase()} abaya collection
                </p>
                <Link to="/products" className="text-primary-600 font-semibold hover:text-primary-700">
                  Browse &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive deals, new arrivals, and styling tips
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
            />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  )
}
