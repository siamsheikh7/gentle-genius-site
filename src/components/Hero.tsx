import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Star, Zap, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingElements = [
  { icon: Star, delay: 0, x: "10%", y: "20%", size: "w-12 h-12" },
  { icon: Zap, delay: 0.2, x: "85%", y: "15%", size: "w-10 h-10" },
  { icon: Wand2, delay: 0.4, x: "5%", y: "70%", size: "w-8 h-8" },
  { icon: Sparkles, delay: 0.6, x: "90%", y: "65%", size: "w-14 h-14" },
];

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30" style={{ background: "var(--gradient-glow)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20" style={{ background: "var(--gradient-glow)" }} />

      {/* Floating Elements */}
      {floatingElements.map((el, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: el.delay + 0.5, duration: 0.5 }}
          className={`absolute ${el.size} floating`}
          style={{ left: el.x, top: el.y }}
        >
          <div className="w-full h-full rounded-2xl glass-card flex items-center justify-center shadow-soft">
            <el.icon className="w-1/2 h-1/2 text-pink-500" />
          </div>
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Powered by Advanced AI
            <span className="px-2 py-0.5 rounded-full bg-pink-200 text-xs">New</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Build Stunning Websites
            <br />
            <span className="gradient-text">With AI Magic</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Transform your ideas into beautiful, responsive websites in minutes.
            No coding required. Just describe what you want, and watch the magic happen.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="btn-gradient gap-2 rounded-2xl px-8 py-6 text-lg shadow-glow">
              Start Building Free
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 rounded-2xl px-8 py-6 text-lg border-pink-200 hover:bg-pink-50"
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "50K+", label: "Users" },
              { value: "100K+", label: "Sites Built" },
              { value: "4.9", label: "Rating" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Preview Window */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 max-w-5xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-2 shadow-card">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100/50 rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center mx-auto mb-6 shadow-glow floating">
                  <Wand2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-2">AI Website Preview</h3>
                <p className="text-muted-foreground">Your beautiful website appears here</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
