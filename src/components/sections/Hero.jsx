import { motion } from "framer-motion";
import hero from "../../assets/images/hero.webp";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-pink-50 overflow-hidden">
      
      {/* Background Image */}
      <img
        src={hero}
        alt="Boutique fashion"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-rose-900 mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            Timeless Boutique Fashion
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-700 text-lg mb-8"
            style={{ fontFamily: "Poppins" }}
          >
            Discover elegant collections crafted for modern women who love
            style, comfort, and confidence.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-rose-800 text-white px-8 py-3 rounded-full font-medium shadow-lg"
            style={{ fontFamily: "Poppins" }}
          >
            Shop Collection
          </motion.button>
        </div>

        {/* Optional empty column (keeps layout balanced) */}
        <div></div>
      </div>
    </section>
  );
}

export default Hero;
