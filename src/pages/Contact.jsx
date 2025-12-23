import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: "📧",
      title: "Email Us",
      details: "support@forexacademy.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: "💬",
      title: "Live Chat",
      details: "Available 24/7",
      description: "Get instant help from our team"
    },
    {
      icon: "📞",
      title: "Phone",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri, 9am-6pm EST"
    }
  ]

  const faqs = [
    {
      question: "How long do I have access to a course?",
      answer: "Once you purchase a course, you have lifetime access. Learn at your own pace and revisit the material whenever you need."
    },
    {
      question: "Are there any prerequisites for the courses?",
      answer: "Our beginner courses have no prerequisites. Intermediate and advanced courses recommend completing the prerequisite level first."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with a course, contact us for a full refund."
    },
    {
      question: "Can I get a certificate after completing a course?",
      answer: "Absolutely! You'll receive a certificate of completion that you can share on LinkedIn or add to your resume."
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Get in
            <span className="bg-gradient-to-r from-forex-gold via-amber-400 to-forex-teal bg-clip-text text-transparent"> Touch</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed">
            Have questions? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-forex-gold/30 transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-forex-gold font-medium mb-1">{item.details}</p>
              <p className="text-sm text-white/50">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-forex-gold/50 focus:bg-white/10 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-forex-gold/50 focus:bg-white/10 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 focus:bg-white/10 transition-all"
                >
                  <option value="" className="bg-forex-navy">Select a subject</option>
                  <option value="general" className="bg-forex-navy">General Inquiry</option>
                  <option value="courses" className="bg-forex-navy">Course Question</option>
                  <option value="technical" className="bg-forex-navy">Technical Support</option>
                  <option value="billing" className="bg-forex-navy">Billing Issue</option>
                  <option value="partnership" className="bg-forex-navy">Partnership Opportunity</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-forex-gold/50 focus:bg-white/10 transition-all resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-forex-gold to-amber-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-[1.02]"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* FAQ Section */}
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-forex-gold/10 to-forex-teal/10 border border-white/10 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-2">
                Still have questions?
              </h3>
              <p className="text-white/60 text-sm mb-4">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <a 
                href="mailto:support@forexacademy.com"
                className="inline-flex items-center gap-2 text-forex-gold hover:text-forex-teal transition-colors font-medium"
              >
                Email our support team →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forex-gold/10 via-forex-teal/5 to-forex-gold/10 border border-white/10 p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-4">
                Visit Our Office
              </h2>
              <p className="text-white/60 mb-6">
                We'd love to meet you in person. Stop by our headquarters for a coffee and chat about your trading journey.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="text-white font-medium">Address</div>
                    <div className="text-white/60 text-sm">123 Trading Street, Financial District<br />New York, NY 10004</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <div className="text-white font-medium">Office Hours</div>
                    <div className="text-white/60 text-sm">Monday - Friday: 9:00 AM - 6:00 PM EST</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-white/5 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <div className="text-white/50">Map placeholder</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

