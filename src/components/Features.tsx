import { motion } from "framer-motion";
import { 
  Wand2, 
  Layout, 
  Palette, 
  Smartphone, 
  Zap, 
  Globe,
  Code,
  Image
} from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI-Powered Design",
    description: "Describe your vision and watch AI create stunning designs instantly.",
    color: "from-pink-400 to-pink-600",
  },
  {
    icon: Layout,
    title: "Smart Templates",
    description: "Choose from hundreds of AI-optimized templates for any industry.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Palette,
    title: "Auto Styling",
    description: "AI automatically matches colors, fonts, and spacing perfectly.",
    color: "from-rose-400 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Responsive Magic",
    description: "Every website looks perfect on all devices, automatically.",
    color: "from-pink-400 to-rose-400",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Build complete websites in minutes, not hours or days.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Globe,
    title: "One-Click Deploy",
    description: "Publish your website instantly with free hosting included.",
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: Code,
    title: "Clean Code Export",
    description: "Export clean, production-ready code whenever you need.",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: Image,
    title: "AI Image Generation",
    description: "Generate custom images and graphics with AI assistance.",
    color: "from-rose-400 to-pink-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-pink-50/30 to-background" />
      
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Everything You Need to
            <span className="gradient-text"> Build Amazing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful AI features that make website building effortless and fun.
            Create professional websites without any technical skills.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="h-full glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-card">
                {/* Icon */}
                <div 
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-soft group-hover:shadow-glow transition-all duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-pink-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
