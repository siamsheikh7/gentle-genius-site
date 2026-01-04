import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, X, Sparkles, Zap, Crown, Building2, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    description: "Perfect for getting started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    features: [
      { name: "1 Website", included: true },
      { name: "Basic AI Generation", included: true },
      { name: "Free Subdomain", included: true },
      { name: "Community Support", included: true },
      { name: "5 Pages per Site", included: true },
      { name: "Custom Domain", included: false },
      { name: "Remove Branding", included: false },
      { name: "Advanced Analytics", included: false },
    ],
    cta: "Start Free",
    color: "from-gray-400 to-gray-500",
  },
  {
    name: "Pro",
    icon: Crown,
    description: "For growing businesses",
    monthlyPrice: 29,
    yearlyPrice: 290,
    popular: true,
    features: [
      { name: "10 Websites", included: true },
      { name: "Advanced AI Generation", included: true },
      { name: "Custom Domain", included: true },
      { name: "Priority Support", included: true },
      { name: "Unlimited Pages", included: true },
      { name: "Remove Branding", included: true },
      { name: "Advanced Analytics", included: true },
      { name: "Team Collaboration", included: false },
    ],
    cta: "Get Started",
    color: "from-primary to-accent",
  },
  {
    name: "Enterprise",
    icon: Building2,
    description: "For large organizations",
    monthlyPrice: 99,
    yearlyPrice: 990,
    popular: false,
    features: [
      { name: "Unlimited Websites", included: true },
      { name: "Custom AI Models", included: true },
      { name: "Custom Domain", included: true },
      { name: "24/7 Dedicated Support", included: true },
      { name: "Unlimited Pages", included: true },
      { name: "White Label Solution", included: true },
      { name: "Advanced Analytics", included: true },
      { name: "Unlimited Team Members", included: true },
    ],
    cta: "Contact Sales",
    color: "from-violet-400 to-purple-500",
  },
];

const faqs = [
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate your billing accordingly.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for enterprise customers.",
  },
  {
    question: "Is there a free trial for paid plans?",
    answer: "Yes! All paid plans come with a 14-day free trial. No credit card required to start.",
  },
  {
    question: "What happens to my websites if I cancel?",
    answer: "Your websites will remain online for 30 days after cancellation. You can export your data anytime.",
  },
];

const PricingPage = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 left-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 10, repeat: Infinity }}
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
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Simple, Transparent Pricing</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Choose Your
              <br />
              <span className="gradient-text">Perfect Plan</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Start free and scale as you grow. No hidden fees, no surprises.
            </p>

            {/* Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-4 p-2 rounded-2xl bg-secondary"
            >
              <button
                onClick={() => setIsYearly(false)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  !isYearly ? "bg-white text-foreground shadow-soft" : "text-muted-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                  isYearly ? "bg-white text-foreground shadow-soft" : "text-muted-foreground"
                }`}
              >
                Yearly
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                  Save 20%
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative ${plan.popular ? "md:-mt-8 md:mb-8" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1.5 bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold rounded-full shadow-glow">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`glass-card rounded-3xl overflow-hidden ${
                  plan.popular ? "border-2 border-primary/30 shadow-glow" : ""
                }`}>
                  <div className="p-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6 shadow-soft`}>
                      <plan.icon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="text-2xl font-display font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-6">{plan.description}</p>

                    <div className="mb-8">
                      <span className="text-5xl font-display font-bold">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground">
                        /{isYearly ? "year" : "month"}
                      </span>
                    </div>

                    <Button
                      className={`w-full rounded-xl py-6 ${
                        plan.popular ? "btn-gradient" : ""
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </div>

                  <div className="border-t border-border p-8">
                    <p className="text-sm font-medium text-muted-foreground mb-4">What's included:</p>
                    <ul className="space-y-4">
                      {plan.features.map((feature) => (
                        <li key={feature.name} className="flex items-center gap-3">
                          {feature.included ? (
                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                              <Check className="w-3 h-3 text-primary" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                              <X className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )}
                          <span className={feature.included ? "text-foreground" : "text-muted-foreground"}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="px-4 py-24 bg-gradient-to-b from-secondary/50 to-background">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <span className="font-display font-semibold pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <HelpCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFaq === index ? "auto" : 0,
                    opacity: expandedFaq === index ? 1 : 0,
                  }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-muted-foreground">{faq.answer}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PricingPage;
