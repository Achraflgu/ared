import { Check, Sparkles, Crown, Zap } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface PricingPageProps {
  onNavigate: (page: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const plans = [
    {
      id: "free",
      name: "Free",
      icon: Sparkles,
      price: 0,
      description: "Perfect for artists just starting out",
      features: [
        "Create artist profile",
        "Upload up to 10 artworks",
        "Basic portfolio gallery",
        "Community feed access",
        "Standard support",
        "ARED watermark on images",
      ],
      limitations: [
        "5% transaction fee on sales",
        "No crowdfunding campaigns",
        "Limited analytics",
      ],
      cta: "Get Started Free",
      highlighted: false,
    },
    {
      id: "premium",
      name: "Premium",
      icon: Crown,
      price: 19,
      description: "For serious artists ready to grow",
      features: [
        "Everything in Free",
        "Unlimited artwork uploads",
        "Advanced portfolio customization",
        "Launch crowdfunding campaigns",
        "Live streaming (up to 4 hours/month)",
        "No ARED watermark",
        "Priority support",
        "Detailed analytics dashboard",
        "Custom artist URL",
        "Featured in gallery",
      ],
      limitations: [
        "3% transaction fee on sales",
      ],
      cta: "Start Premium",
      highlighted: true,
      popular: true,
    },
    {
      id: "pro",
      name: "Professional",
      icon: Zap,
      price: 49,
      description: "For established artists and galleries",
      features: [
        "Everything in Premium",
        "Unlimited live streaming",
        "Verified artist badge",
        "API access for integrations",
        "Advanced marketing tools",
        "Custom branding options",
        "Dedicated account manager",
        "Early access to new features",
        "Monthly featured spotlight",
        "Commission management tools",
      ],
      limitations: [
        "1% transaction fee on sales",
      ],
      cta: "Go Professional",
      highlighted: false,
    },
  ];

  const faqs = [
    {
      question: "Can I change my plan later?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for annual plans.",
    },
    {
      question: "Is there a contract or commitment?",
      answer: "No long-term contracts. All plans are month-to-month and you can cancel anytime.",
    },
    {
      question: "What are transaction fees?",
      answer: "Transaction fees apply only when you make a sale. They're automatically deducted from your earnings.",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4">Pricing Plans</Badge>
          <h1 className="text-5xl mb-4">Choose Your Path to Success</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free and upgrade as you grow. All plans include our core features to help you
            succeed as an artist.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`relative p-8 ${
                  plan.highlighted
                    ? "border-2 border-primary shadow-2xl scale-105"
                    : "border border-border"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}

                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-semibold">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>

                <Button
                  className="w-full mb-6"
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                  onClick={() => onNavigate("dashboard")}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3 mb-6">
                  <p className="text-sm font-medium">Includes:</p>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.limitations.length > 0 && (
                  <div className="pt-6 border-t border-border">
                    <p className="text-sm font-medium mb-3">Transaction Fees:</p>
                    {plan.limitations.map((limitation, index) => (
                      <p key={index} className="text-sm text-muted-foreground">
                        • {limitation}
                      </p>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Comparison Note */}
        <Card className="p-8 mb-20 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl mb-4">All Plans Include</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl mb-2">🎨</div>
                <p className="font-medium mb-1">Professional Tools</p>
                <p className="text-sm text-muted-foreground">Portfolio & gallery</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🌍</div>
                <p className="font-medium mb-1">Global Reach</p>
                <p className="text-sm text-muted-foreground">Worldwide audience</p>
              </div>
              <div>
                <div className="text-3xl mb-2">💳</div>
                <p className="font-medium mb-1">Secure Payments</p>
                <p className="text-sm text-muted-foreground">Safe transactions</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🤝</div>
                <p className="font-medium mb-1">Community</p>
                <p className="text-sm text-muted-foreground">Connect with artists</p>
              </div>
            </div>
          </div>
        </Card>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about our pricing
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg mb-2">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <Card className="p-12 bg-gradient-to-br from-primary to-primary/80">
            <h2 className="text-4xl text-white mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of artists who are building their careers on ARED. Start free today!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => onNavigate("home")}
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20"
              >
                Contact Sales
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
