import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    icon: Sparkles,
    price: "Free",
    period: "",
    description: "Perfect for trying out PixieAI",
    features: [
      "3 website projects",
      "AI-powered design",
      "Basic templates",
      "PixieAI subdomain",
      "Community support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    icon: Zap,
    price: "$19",
    period: "/month",
    description: "Best for professionals and small teams",
    features: [
      "Unlimited projects",
      "Advanced AI features",
      "Premium templates",
      "Custom domain",
      "Priority support",
      "Analytics dashboard",
      "Code export",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "$99",
    period: "/month",
    description: "For large teams and agencies",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "White-label option",
      "API access",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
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
            Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Simple, Transparent
            <span className="gradient-text"> Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the perfect plan for your needs. No hidden fees, cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-medium rounded-full shadow-glow">
                  Most Popular
                </div>
              )}
              
              <div 
                className={`h-full rounded-2xl p-8 transition-all duration-300 hover:shadow-card ${
                  plan.popular 
                    ? "bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-glow" 
                    : "glass-card"
                }`}
              >
                {/* Icon */}
                <div 
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                    plan.popular 
                      ? "bg-white/20" 
                      : "bg-gradient-to-br from-pink-400 to-pink-600"
                  }`}
                >
                  <plan.icon className={`w-7 h-7 ${plan.popular ? "text-white" : "text-white"}`} />
                </div>

                {/* Plan Info */}
                <h3 className={`font-display text-2xl font-bold mb-2 ${plan.popular ? "text-white" : ""}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? "text-white/80" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  <span className={plan.popular ? "text-white/80" : "text-muted-foreground"}>
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className={`w-5 h-5 ${plan.popular ? "text-white" : "text-pink-500"}`} />
                      <span className={`text-sm ${plan.popular ? "text-white/90" : ""}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button 
                  className={`w-full rounded-xl py-6 ${
                    plan.popular 
                      ? "bg-white text-pink-600 hover:bg-white/90" 
                      : "btn-gradient"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
