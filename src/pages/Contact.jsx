import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#080808] text-white py-20 px-6 md:px-16 relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-overline mb-3">
            CONTACT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white text-display">
            Get In Touch
          </h2>

          <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
            Connect with Grow Well Trading Academy and start your journey towards smarter trading.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="surface rounded-3xl p-8"
          >
            <h3 className="text-2xl font-semibold text-gold-static mb-6">
              Send a Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="input-luxury"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="input-luxury"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="input-luxury"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="input-luxury resize-none"
              ></textarea>

              <button
                type="submit"
                className="btn-primary w-full justify-center"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >

            {/* Email */}
            <div className="surface rounded-3xl p-6 flex items-start gap-4">
              <div className="bg-white/5 p-3 rounded-xl">
                <Mail className="text-gold-static" size={24} />
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white">
                  Email Address
                </h4>

                <p className="text-gray-400 mt-1">
                  growwellacademy@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="surface rounded-3xl p-6 flex items-start gap-4">
              <div className="bg-white/5 p-3 rounded-xl">
                <Phone className="text-gold-static" size={24} />
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white">
                  Phone Number
                </h4>

                <p className="text-gray-400 mt-1">
                  +91 9876543210
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="surface rounded-3xl p-6 flex items-start gap-4">
              <div className="bg-white/5 p-3 rounded-xl">
                <MapPin className="text-gold-static" size={24} />
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white">
                  Location
                </h4>

                <p className="text-gray-400 mt-1">
                  Chennai, Tamil Nadu
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="surface rounded-3xl p-6 flex items-start gap-4">
              <div className="bg-white/5 p-3 rounded-xl">
                <Clock className="text-gold-static" size={24} />
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white">
                  Business Hours
                </h4>

                <p className="text-gray-400 mt-1">
                  Monday - Saturday
                </p>

                <p className="text-gray-400">
                  9:00 AM - 7:00 PM
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="surface rounded-3xl p-6">
              <h4 className="text-lg font-semibold text-white mb-4">
                Follow Us
              </h4>

              <div className="flex gap-4">

                <button className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#c9a84c]/10 transition duration-300 hover:scale-110">
                  <FaFacebookF className="text-[#c9a84c]" />
                </button>

                <button className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#c9a84c]/10 transition duration-300 hover:scale-110">
                  <FaInstagram className="text-[#c9a84c]" />
                </button>

                <button className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#c9a84c]/10 transition duration-300 hover:scale-110">
                  <FaLinkedinIn className="text-[#c9a84c]" />
                </button>

              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}