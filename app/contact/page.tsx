export default function ContactPage() {
  return (
    <section className="max-container padding-container py-20">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="bold-40 lg:bold-64">Contact Us</h1>
        <p className="regular-16 text-gray-30 max-w-2xl mx-auto mt-4">
          Have questions? Our team is here to help you anytime. 
          Feel free to reach out!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="bold-24 mb-3">Get in Touch</h2>
            <p className="regular-16 text-gray-40">
              Contact us for support, feedback, or general inquiries.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <p className="bold-18">📞 Phone</p>
              <p className="regular-16 text-gray-40">123-456-7890</p>
            </div>

            <div>
              <p className="bold-18">📧 Email</p>
              <p className="regular-16 text-gray-40">support@go.out.com</p>
            </div>

            <div>
              <p className="bold-18">📍 Address</p>
              <p className="regular-16 text-gray-40">
                Near Railway Station, Bhubaneswar, Odisha, India
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-10/10 rounded-3xl p-8 shadow-md">
          <form className="space-y-6">

            <div>
              <label className="bold-16 block mb-2">Your Name</label>
              <input 
                type="text"
                className="w-full border rounded-xl p-3 regular-16 outline-none"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="bold-16 block mb-2">Email Address</label>
              <input 
                type="email"
                className="w-full border rounded-xl p-3 regular-16 outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="bold-16 block mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full border rounded-xl p-3 regular-16 outline-none"
                placeholder="Write your message"
              />
            </div>

            <button 
              type="submit"
              className="btn_dark_green w-full py-3 rounded-xl"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
