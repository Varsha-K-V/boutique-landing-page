import { motion } from "framer-motion";
import dressImg from "../../assets/images/dressImg.jpg";
import accessoriesImg from "../../assets/images/accessoriesImg.jpg";
import footwearImg from "../../assets/images/footwearImg.jpg";

const items = [
  {
    title: "Designer Dresses",
    image: dressImg,
    description: "Elegant styles crafted for every occasion.",
  },
  {
    title: "Accessories",
    image: accessoriesImg,
    description: "Complete your look with timeless accessories.",
  },
  {
    title: "Footwear",
    image: footwearImg,
    description: "Comfort meets fashion in every step.",
  },
];

function Specialties() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-rose-900 mb-4"
          style={{ fontFamily: "Playfair Display" }}
        >
          Our Specialties
        </motion.h2>

        <p
          className="text-center text-gray-600 max-w-2xl mx-auto mb-12"
          style={{ fontFamily: "Poppins" }}
        >
          Handpicked collections designed to enhance your personal style.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-pink-50 rounded-xl overflow-hidden shadow-md"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3
                  className="text-xl font-semibold text-rose-900 mb-2"
                  style={{ fontFamily: "Playfair Display" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-gray-600 text-sm"
                  style={{ fontFamily: "Poppins" }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Specialties;
