export default function Hero() {
    return (
      <section className="py-24 px-6 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Print Anything.
            <br />
            From Anywhere.
          </h1>
  
          <p className="mt-6 text-lg text-gray-600">
            Upload your design, choose a trusted printing shop, track your
            order in real time, and have it delivered anywhere in Ghana.
          </p>
  
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
              Get Started
            </button>
  
            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50">
              Become a Print Shop
            </button>
          </div>
        </div>
      </section>
    );
  }