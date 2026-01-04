import { motion } from "framer-motion";
import { MessageSquare, Wand2, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Describe Your Vision",
    description: "Tell our AI what kind of website you want. Be as detailed or simple as you like.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "AI Creates Magic",
    description: "Watch as AI instantly generates a beautiful, fully functional website design.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Customize & Refine",
    description: "Fine-tune every detail with our intuitive drag-and-drop editor.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Grow",
    description: "Publish your website with one click and share it with the world.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            From Idea to Website
            <span className="gradient-text"> in Minutes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Four simple steps to create your dream website. No coding, no complexity.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-200 via-pink-400 to-pink-200 hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card rounded-2xl p-8 inline-block max-w-md"
                  >
                    <span className="text-5xl font-display font-bold text-pink-200 mb-4 block">
                      {step.number}
                    </span>
                    <h3 className="font-display text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </motion.div>
                </div>

                {/* Icon Circle */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center shadow-glow"
                >
                  <step.icon className="w-10 h-10 text-white" />
                </motion.div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
