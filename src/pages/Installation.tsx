import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Award, Users } from "lucide-react";
import installationImage from "@/assets/installation-service.jpg";

const Installation = () => {
  const process = [
    {
      step: "1",
      title: "Consultation",
      description: "Free site survey and security assessment",
    },
    {
      step: "2",
      title: "Planning",
      description: "Custom solution design and quotation",
    },
    {
      step: "3",
      title: "Installation",
      description: "Professional setup by certified technicians",
    },
    {
      step: "4",
      title: "Testing",
      description: "Complete system testing and demonstration",
    },
  ];

  const benefits = [
    "Professional installation by certified experts",
    "Optimal camera placement for maximum coverage",
    "Cable management and concealment",
    "Network configuration and setup",
    "Mobile app integration",
    "Complete system testing",
    "Training on system usage",
    "1-year installation warranty",
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional CCTV Installation in Rohtak
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert camera installation services across Rohtak by Shri Bhagwan's certified team - 15+ years experience
          </p>
        </div>

        {/* Hero Image Section */}
        <div className="mb-16 rounded-lg overflow-hidden shadow-lg animate-scale-in">
          <img
            src={installationImage}
            alt="Professional CCTV Installation Service"
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Users, label: "Happy Clients", value: "500+" },
            { icon: Award, label: "Years Experience", value: "10+" },
            { icon: Clock, label: "Projects Completed", value: "1000+" },
            { icon: CheckCircle, label: "Success Rate", value: "99%" },
          ].map((stat, index) => (
            <Card key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <p className="text-3xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Installation Process */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Installation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <Card key={index} className="relative hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-accent text-accent-foreground flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">Why Professional Installation Matters</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Professional installation ensures your security system works at peak performance, providing you with peace of mind and optimal protection.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-lg animate-scale-in">
            <img
              src={installationImage}
              alt="CCTV Installation Benefits"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-hero text-primary-foreground rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Schedule a free consultation with our installation experts today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero">Book Free Consultation</Button>
            <Button size="lg" variant="outline" className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              Call Us Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Installation;
