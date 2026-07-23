const features = [
    {
      title: "Upload Designs",
      description: "Upload your artwork in PDF, PNG, AI, PSD, and other supported formats.",
    },
    {
      title: "Compare Print Shops",
      description: "Choose the best print shop based on price, quality, and turnaround time.",
    },
    {
      title: "Live Order Tracking",
      description: "Track every stage of your order from printing to delivery.",
    },
    {
      title: "Fast Delivery",
      description: "Receive your printed items anywhere in Ghana through our delivery partners.",
    },
  ];
  
  export default function Features() {
    return (
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose PrintEase?
          </h2>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl shadow p-6"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
  
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }