import React from "react";

const BakeryLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 to-purple-200 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-12">
        <h1 className="text-6xl font-bold text-pink-600 mb-4 animate-bounce">
          Welcome to The Sweet Spot Bakery!
        </h1>
        <p className="text-xl text-purple-800">
          Freshly baked goods made with love, every single day.
        </p>
      </header>

      <section className="max-w-4xl w-full bg-white bg-opacity-80 rounded-xl shadow-2xl p-8 mb-12">
        <h2 className="text-4xl font-semibold text-center text-pink-700 mb-6">Our Story</h2>
        <p className="text-lg text-gray-700 text-center">
          Founded with a passion for baking, The Sweet Spot Bakery has been serving our community with delicious treats for over a decade. We use only the finest ingredients to bring you a taste of homemade goodness in every bite.
        </p>
      </section>

      {/* Gallery Section */}
      <section className="max-w-4xl w-full mb-12">
        <h2 className="text-4xl font-semibold text-center text-pink-700 mb-6">Our Creations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Image 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-500 hover:scale-105">
            <img
              src="https://images.pexels.com/photos/3747440/pexels-photo-3747440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Delicious Cake"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold text-pink-600 mb-2">Custom Cakes</h3>
              <p className="text-gray-700 text-sm">Beautifully decorated cakes for any celebration.</p>
            </div>
          </div>
          {/* Image 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-500 hover:scale-105">
            <img
              src="https://images.pexels.com/photos/4109955/pexels-photo-4109955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Fresh Pastries"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold text-pink-600 mb-2">Artisan Pastries</h3>
              <p className="text-gray-700 text-sm">A delightful assortment of sweet and savory pastries.</p>
            </div>
          </div>
          {/* Image 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-500 hover:scale-105">
            <img
              src="https://images.pexels.com/photos/1147702/pexels-photo-1147702.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Crusty Bread"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold text-pink-600 mb-2">Fresh Breads</h3>
              <p className="text-gray-700 text-sm">Handcrafted breads with the perfect crust and crumb.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white bg-opacity-70 rounded-lg shadow-md p-6 text-center transform transition duration-500 hover:scale-105">
          <h3 className="text-2xl font-bold text-pink-600 mb-3">Cakes</h3>
          <p className="text-gray-700">Custom cakes for all occasions, from birthdays to weddings.</p>
        </div>
        <div className="bg-white bg-opacity-70 rounded-lg shadow-md p-6 text-center transform transition duration-500 hover:scale-105">
          <h3 className="text-2xl font-bold text-pink-600 mb-3">Pastries</h3>
          <p className="text-gray-700">Flaky croissants, danishes, and more to brighten your morning.</p>
        </div>
        <div className="bg-white bg-opacity-70 rounded-lg shadow-md p-6 text-center transform transition duration-500 hover:scale-105">
          <h3 className="text-2xl font-bold text-pink-600 mb-3">Breads</h3>
          <p className="text-gray-700">Artisan breads baked fresh daily with a perfect crust.</p>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-4xl font-semibold text-pink-700 mb-6">Visit Us Today!</h2>
        <p className="text-xl text-gray-700 mb-4">123 Sweet Street, Bakerville, CA 90210</p>
        <p className="text-xl text-gray-700 mb-8">Open Daily: 7:00 AM - 7:00 PM</p>
        <button className="bg-pink-500 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transform transition duration-300 hover:scale-110">
          Order Now
        </button>
      </section>

      <footer className="mt-16 text-center text-gray-600 text-sm">
        <p>&copy; 2023 The Sweet Spot Bakery. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default BakeryLanding;