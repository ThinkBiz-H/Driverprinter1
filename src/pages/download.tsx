import { motion } from "framer-motion";
import { useState } from "react";
import {
  Phone,
  PhoneCall,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

function DownloadPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    issue: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormData({
      name: "",
      email: "",
      phone: "",
      issue: "",
      message: "",
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6 bg-background text-foreground transition-colors duration-300">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-6xl"
      >
        {/* Need Immediate Assistance Section */}
        <motion.div variants={itemVariants} className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-border"
          >
            <span className="text-sm font-medium text-blue-300 tracking-wider">
              ⚡ NEED IMMEDIATE ASSISTANCE?
            </span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Support
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            We're here to help you 24/7
          </p>
        </motion.div>

        {/* Premium Glassmorphism Contact Card */}
        <motion.div
          variants={itemVariants}
          className="
relative overflow-hidden rounded-3xl
bg-card
border
border-border
backdrop-blur-xl
shadow-2xl
"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.8), inset 0 1px 2px rgba(255,255,255,0.05)",
          }}
        >
          {/* Glass reflection effect */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-10">
            {/* Left - Contact Info */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full" />
                Contact Support
              </h2>

              <div className="space-y-5">
                {/* Phone */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-400/20 group-hover:bg-blue-500/30 transition-all">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a
                      href="tel:+91XXXXXXXXXX"
                      className="text-foreground hover:text-blue-400 transition-colors font-medium"
                    >
                      +91-XXXXXXXXXX
                    </a>
                  </div>
                </motion.div>

                {/* WhatsApp */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center border border-green-400/20 group-hover:bg-green-500/30 transition-all">
                    <MessageCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <a
                      href="https://wa.me/91XXXXXXXXXX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-green-400 transition-colors font-medium"
                    >
                      +91-XXXXXXXXXX
                    </a>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-400/20 group-hover:bg-purple-500/30 transition-all">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href="mailto:support@example.com"
                      className="text-foreground hover:text-purple-400 transition-colors font-medium"
                    >
                      support@example.com
                    </a>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center border border-pink-400/20 group-hover:bg-pink-500/30 transition-all">
                    <MapPin className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">
                      12 Marine Crescent, Bandra West, Mumbai 400050
                    </p>
                  </div>
                </motion.div>

                {/* Business Hours */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center border border-yellow-400/20 group-hover:bg-yellow-500/30 transition-all">
                    <Clock className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Business Hours
                    </p>
                    <p className="text-foreground font-medium">
                      Monday–Sunday, 24/7
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-foreground font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:scale-105"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-foreground font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/25 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href="mailto:support@example.com"
                  className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-foreground font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-105"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </a>
              </motion.div>
            </div>

            {/* Right - Contact Form */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full" />
                Send a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-[340px] bg-green-500/10 rounded-2xl border border-green-400/20"
                >
                  <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                  <h3 className="text-2xl font-bold text-foreground">
                    Success!
                  </h3>
                  <p className="text-slate-300 mt-2">
                    Your message has been sent.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <select
                      name="issue"
                      value={formData.issue}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none"
                    >
                      <option
                        value=""
                        className="bg-background text-foreground"
                      >
                        Device / Printer / Software Issue
                      </option>
                      <option
                        value="printer"
                        className="bg-background text-foreground"
                      >
                        Printer Issue
                      </option>
                      <option
                        value="software"
                        className="bg-background text-foreground"
                      >
                        Software Issue
                      </option>
                      <option
                        value="device"
                        className="bg-background text-foreground"
                      >
                        Device Issue
                      </option>
                      <option
                        value="other"
                        className="bg-background text-foreground"
                      >
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      name="message"
                      placeholder="Describe your issue..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-[1.02]"
                  >
                    <Send className="w-4 h-4" />
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default DownloadPage;
