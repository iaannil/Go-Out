export default function PricingPage() {
  return (
    <section className="max-container padding-container py-20">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="bold-40 lg:bold-64">Pricing Plans</h1>
        <p className="regular-16 text-gray-30 max-w-2xl mx-auto mt-4">
          Choose the perfect plan for your adventure experience. 
          Simple pricing, no hidden fees.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Basic Plan */}
        <div className="rounded-3xl border p-8 shadow-sm hover:shadow-lg transition">
          <h2 className="bold-24 mb-2">Basic</h2>
          <p className="text-gray-40 mb-6">Perfect for beginners</p>
          <p className="bold-32 mb-6">$9<span className="regular-16">/month</span></p>

          <ul className="space-y-3 mb-8">
            <li>✔ Offline Maps</li>
            <li>✔ Track Adventures</li>
            <li>✔ Community Access</li>
          </ul>

          <button className="btn_dark_green w-full py-3 rounded-xl">
            Choose Basic
          </button>
        </div>

        {/* Standard Plan */}
        <div className="rounded-3xl border p-8 shadow-lg bg-green-50/10 overlay hover:shadow-xl transition">
          <h2 className="bold-24 mb-2">Standard</h2>
          <p className="text-gray-40 mb-6">Best for regular explorers</p>
          <p className="bold-32 mb-6">$19<span className="regular-16">/month</span></p>

          <ul className="space-y-3 mb-8">
            <li>✔ Everything in Basic</li>
            <li>✔ AR Navigation</li>
            <li>✔ Trip Scheduling</li>
          </ul>

          <button className="btn_dark_green w-full py-3 rounded-xl">
            Choose Standard
          </button>
        </div>

        {/* Premium Plan */}
        <div className="rounded-3xl border p-8 shadow-sm hover:shadow-lg transition">
          <h2 className="bold-24 mb-2">Premium</h2>
          <p className="text-gray-40 mb-6">For advanced hikers</p>
          <p className="bold-32 mb-6">$29<span className="regular-16">/month</span></p>

          <ul className="space-y-3 mb-8">
            <li>✔ Everything in Standard</li>
            <li>✔ Monthly New Locations</li>
            <li>✔ Priority Support</li>
          </ul>

          <button className="btn_dark_green w-full py-3 rounded-xl">
            Choose Premium
          </button>
        </div>

      </div>
    </section>
  );
}
