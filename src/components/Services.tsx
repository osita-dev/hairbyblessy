import { motion } from "framer-motion";
import {
  Sparkles,
  Scissors,
  Crown,
  Palette,
  Heart,
  Flower2,
  HandMetal,
  Star,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Hair Washing & Treatment",
    description:
      "Deep cleansing and conditioning treatments to restore your hair's natural shine and health.",
  },
  {
    icon: Scissors,
    title: "Hair Styling & Setting",
    description:
      "Professional styling for any occasion—from everyday looks to special events.",
  },
  {
    icon: Crown,
    title: "Weaving",
    description:
      "Expert closure, frontal, and full weave installations for a flawless, natural finish.",
  },
  {
    icon: Star,
    title: "Wig Making & Fixing",
    description:
      "Custom wigs and professional installation services tailored to your preferences.",
  },
  {
    icon: Heart,
    title: "Braiding",
    description:
      "Knotless braids, box braids, twists, and more—crafted with patience and precision.",
  },
  {
    icon: Flower2,
    title: "Natural Hair Care",
    description:
      "Specialized treatments and styling for natural hair textures, embracing your crown.",
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description:
      "From subtle highlights to bold transformations, achieve your dream color safely.",
  },
  {
    icon: HandMetal,
    title: "Manicure & Pedicure",
    description:
      "Complete nail care services to complement your stunning new hairstyle.",
  },
];

const Services = () => {
  return (
    <section id="services" className="salon-section bg-secondary/30">
      <div className="salon-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground">
            Our Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="salon-card bg-card hover:bg-card/80 group cursor-default"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors duration-300">
                <service.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
