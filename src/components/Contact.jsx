import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

const contactInfo = [
  { label: 'Email', value: 'hello@finova.com', icon: Mail, href: 'mailto:hello@finova.com' },
  { label: 'Phone', value: '+971 4 123 4567', icon: Phone, href: 'tel:+97141234567' },
  { label: 'Dubai Office', value: 'Sheikh Zayed Road, Dubai, UAE', icon: MapPin },
  { label: 'Mumbai Office', value: 'BKC, Mumbai, Maharashtra, India', icon: MapPin },
  { label: 'Working Hours', value: 'Sun – Thu, 9:00 AM – 6:00 PM', icon: Clock },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy-900/70 border border-navy-800 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Let's Start a{' '}
            <span className="gradient-text">Conversation</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            Ready to take your finances to the next level? Reach out and our
            team will be in touch within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon
              const content = (
                <div className="flex items-center gap-4 p-4 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-xl hover:shadow-card transition-all duration-300 group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gold-400/10 border border-gold-400/20 group-hover:bg-gold-400/20 transition-colors duration-300 shrink-0">
                    <Icon className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-navy-400 mb-0.5">
                      {info.label}
                    </div>
                    <div className="text-sm font-medium text-navy-50">
                      {info.value}
                    </div>
                  </div>
                </div>
              )

              if (info.href) {
                return (
                  <a key={info.label} href={info.href}>
                    {content}
                  </a>
                )
              }
              return <div key={info.label}>{content}</div>
            })}

            {/* CTA Text */}
            <div className="p-6 bg-navy-900 border border-navy-800 rounded-2xl mt-6">
              <p className="text-navy-300 text-sm leading-relaxed">
                Prefer a call? We offer a free 30-minute discovery session to
                understand your needs and explore how we can help.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl p-6 lg:p-8 shadow-card"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white/80 border border-navy-800 rounded-xl text-navy-50 text-sm placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40 focus:border-gold-400/40 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-white/80 border border-navy-800 rounded-xl text-navy-50 text-sm placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40 focus:border-gold-400/40 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-300 mb-1.5">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Your company name"
                  className="w-full px-4 py-3 bg-white/80 border border-navy-800 rounded-xl text-navy-50 text-sm placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40 focus:border-gold-400/40 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-300 mb-1.5">
                  Service Needed
                </label>
                <select className="w-full px-4 py-3 bg-white/80 border border-navy-800 rounded-xl text-sm placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40 focus:border-gold-400/40 transition-all [&>option]:text-navy-100">
                  <option value="" className="text-navy-400">Select a service...</option>
                  <option value="audit" className="text-navy-100">Audit & Assurance</option>
                  <option value="tax" className="text-navy-100">Tax Planning & Compliance</option>
                  <option value="corporate" className="text-navy-100">Corporate Law Advisory</option>
                  <option value="advisory" className="text-navy-100">Financial Advisory</option>
                  <option value="setup" className="text-navy-100">Business Setup & Licensing</option>
                  <option value="other" className="text-navy-100">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your needs..."
                  className="w-full px-4 py-3 bg-white/80 border border-navy-800 rounded-xl text-navy-50 text-sm placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400/40 focus:border-gold-400/40 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="group relative w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-navy-100 text-white text-sm font-semibold rounded-xl overflow-hidden transition-all duration-300 shadow-premium hover:shadow-premium-lg"
              >
                <span className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
