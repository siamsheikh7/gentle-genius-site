import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { 
  Wand2, Palette, Zap, Shield, Globe, Layers, 
  Smartphone, Search, BarChart3, Users, Lock, Rocket,
  Bot, Code2, Cloud, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const mainFeatures = [
  {
    icon: Wand2,
    title: "AI Website Generation",
    description: "Describe your vision and watch AI create a stunning website in seconds. No coding required.",
    color: "from-pink-400 to-rose-500",
    demo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
  },
  {
    icon: Palette,
    title: "Smart Design System",
    description: "AI-powered color palettes, typography, and layouts that always look professional.",
    color: "from-violet-400 to-purple-500",
    demo: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
  },
  {
    icon: Code2,
    title: "Clean Code Export",
    description: "Export production-ready React, Vue, or HTML code. Full ownership of your code.",
    color: "from-blue-400 to-cyan-500",
    demo: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop",
  },
  {
    icon: Bot,
    title: "AI Content Writing",
    description: "Generate compelling copy, headlines, and product descriptions with AI.",
    color: "from-emerald-400 to-teal-500",
    demo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop",
  },
];

const additionalFeatures = [
  { icon: Smartphone, title: "Mobile First", description: "Fully responsive designs that look great on any device" },
  { icon: Search, title: "SEO Optimized", description: "Built-in SEO best practices for better rankings" },
  { icon: Shield, title: "Enterprise Security", description: "Bank-grade security with SSL and DDoS protection" },
  { icon: Globe, title: "Global CDN", description: "Lightning-fast loading with worldwide CDN" },
  { icon: Layers, title: "Component Library", description: "1000+ pre-built components to choose from" },
  { icon: BarChart3, title: "Analytics Built-in", description: "Track visitors and performance in real-time" },
  { icon: Users, title: "Team Collaboration", description: "Work together with real-time editing" },
  { icon: Cloud, title: "Cloud Hosting", description: "Automatic deployment and hosting included" },
  { icon: Lock, title: "Version Control", description: "Full history and rollback capabilities" },
];

const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1.3, 1, 1.3],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 15, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Rocket className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by Advanced AI</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Features That
              <br />
              <span className="gradient-text">Supercharge</span> Your Build
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Everything you need to create stunning websites without writing a single line of code. 
              Powered by cutting-edge AI technology.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Button size="lg" className="btn-gradient rounded-2xl px-8 gap-2">
                <Sparkles className="w-5 h-5" />
                Start Building Free
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl px-8 border-2 border-primary/30">
                View Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-32">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
              >
                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-glow`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                    {feature.title}
                  </h2>
                  
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {feature.description}
                  </p>

                  <ul className="space-y-4 mb-8">
                    {["Lightning fast performance", "Easy customization", "24/7 AI support"].map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-foreground/80">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <Button className="btn-gradient rounded-xl gap-2">
                    Learn More
                    <Zap className="w-4 h-4" />
                  </Button>
                </div>

                {/* Demo Image */}
                <motion.div
                  className="flex-1"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl blur-2xl opacity-20`} />
                    <div className="glass-card rounded-3xl overflow-hidden shadow-card relative">
                      <img
                        src={feature.demo}
                        alt={feature.title}
                        className="w-full h-[350px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="px-4 py-24 bg-gradient-to-b from-secondary/50 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              And <span className="gradient-text">So Much More</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every feature you need to build, launch, and scale your website.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-bold mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-xl opacity-30" />
            <div className="glass-card rounded-3xl p-12 text-center relative">
              <h2 className="text-4xl font-display font-bold mb-4">
                Ready to Experience the Magic?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of creators who are building their dream websites with PixieAI.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/">
                  <Button size="lg" className="btn-gradient rounded-2xl px-8 gap-2">
                    <Sparkles className="w-5 h-5" />
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button size="lg" variant="outline" className="rounded-2xl px-8 border-2 border-primary/30">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
