import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Shield, Headphones, Settings, Camera, Zap } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Camera,
      title: "CCTV Installation",
      description: "Professional installation of all types of security cameras including dome, bullet, and PTZ cameras with optimal placement.",
      features: ["Site survey", "Cable routing", "Network setup", "Testing & demo"],
    },
    {
      icon: Wrench,
      title: "System Maintenance",
      description: "Regular maintenance services to keep your security system running smoothly and efficiently.",
      features: ["Annual service plans", "Camera cleaning", "Software updates", "Performance checks"],
    },
    {
      icon: Settings,
      title: "System Configuration",
      description: "Expert configuration of recording systems, network settings, and mobile access for your convenience.",
      features: ["DVR/NVR setup", "Remote access", "Motion detection", "Alert configuration"],
    },
    {
      icon: Shield,
      title: "Security Audit",
      description: "Comprehensive security assessment to identify vulnerabilities and recommend improvements.",
      features: ["Site assessment", "Coverage analysis", "Risk evaluation", "Recommendation report"],
    },
    {
      icon: Zap,
      title: "System Upgrade",
      description: "Upgrade your existing system with latest technology and enhanced features.",
      features: ["Camera replacement", "Storage expansion", "HD upgrade", "AI features"],
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock technical support and emergency services for your peace of mind.",
      features: ["Phone support", "Remote assistance", "On-site service", "Emergency response"],
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">CCTV Services in Meham</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional installation, maintenance, and support services by Meham's trusted CCTV camera dealer - Shri Balaji CCTV
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader>
                <service.icon className="w-12 h-12 text-secondary mb-4" />
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="bg-muted/30 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Annual Maintenance Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Basic",
                price: "₹7,999",
                period: "/year",
                features: ["Annual maintenance", "Phone support", "Software updates", "1 service visit/year"],
              },
              {
                name: "Standard",
                price: "₹10,000",
                period: "/year",
                features: ["Bi-annual maintenance", "Priority support", "All updates included", "2 service visits/year"],
                popular: true,
              },
              {
                name: "Premium",
                price: "₹50,000",
                period: "/year",
                features: ["Quarterly maintenance", "24/7 support", "Premium features", "4 service visits/year", "Free parts replacement"],
              },
            ].map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-secondary shadow-glow' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-6 text-left">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "hero" : "default"}
                    onClick={() => window.open('tel:+919812727859', '_self')}
                  >
                    Call Now
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Shri Bhagwan: +91 98127 27859
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-hero text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Contact us for a personalized service plan tailored to your specific requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="hero"
              onClick={() => window.open('tel:+919812727859', '_self')}
            >
              Call: +91 98127 27859
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => window.open('tel:+919728457254', '_self')}
            >
              Call Jaideep: +91 9728457254
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
