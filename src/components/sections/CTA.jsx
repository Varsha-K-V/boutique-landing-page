import { motion } from "framer-motion";
import ctaImg from "../../assets/images/ctaImg.jpg";

function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">

      {/* Background Image */}
      <img
        src={ctaImg}
        alt="Boutique collection"
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-rose-900/70"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6"
          style={{ fontFamily: "Playfair Display" }}
        >
          Visit Our Boutique Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg mb-10 text-gray-200"
          style={{ fontFamily: "Poppins" }}
        >
          Step into a world of elegance and discover styles crafted just for you.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-rose-900 px-10 py-4 rounded-full font-medium shadow-lg"
          style={{ fontFamily: "Poppins" }}
        >
          Explore Collection
        </motion.button>

      </div>
    </section>
  );
}

export default CTA;
