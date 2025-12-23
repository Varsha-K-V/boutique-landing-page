import { motion } from "framer-motion";

const reasons = [
  {
    title: "Premium Quality",
    text: "We carefully select high-quality fabrics and designs for lasting comfort and elegance.",
  },
  {
    title: "Unique Collections",
    text: "Our boutique offers exclusive styles you won’t find in regular stores.",
  },
  {
    title: "Personalized Service",
    text: "We focus on understanding your style and helping you feel confident.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-rose-900 mb-4"
          style={{ fontFamily: "Playfair Display" }}
        >
          Why Choose Us
        </motion.h2>

        <p
          className="text-center text-gray-600 max-w-2xl mx-auto mb-12"
          style={{ fontFamily: "Poppins" }}
        >
          We combine style, quality, and care to give you the best boutique experience.
        </p>

        {/* Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white p-8 rounded-xl shadow-md text-center"
            >
              <h3
                className="text-xl font-semibold text-rose-900 mb-4"
                style={{ fontFamily: "Playfair Display" }}
              >
                {item.title}
              </h3>
              <p
                className="text-gray-600 text-sm"
                style={{ fontFamily: "Poppins" }}
              >
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
