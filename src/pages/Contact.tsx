import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappMessage = `*New Contact Form Inquiry*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/919812727859?text=${whatsappMessage}`, '_blank');
    
    toast({
      title: "Message Sent!",
      description: "Opening WhatsApp to send your message.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "098127 27859",
      subdetails: "Jaideep: 9728457254",
    },
    {
      icon: Mail,
      title: "Email",
      details: "shribalajicctvcamera@gmail.com",
      subdetails: "We reply within 24 hours",
    },
    {
      icon: MapPin,
      title: "Main Address",
      details: "Babra Mohalla near Mata Darwaja",
      subdetails: "Babra Chowk near Old Sabji Mandi, Rohtak",
    },
    {
      icon: MapPin,
      title: "Branch Office",
      details: "Mandir Wali Gali, Kharanti Chowk",
      subdetails: "Meham, Near Choubsi Hotel",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: "Monday - Saturday",
      subdetails: "9:00 AM - 7:00 PM",
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Shri Balaji CCTV - Rohtak</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get in touch with Rohtak's leading CCTV camera dealer for quotes, installation, and support
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <info.icon className="w-10 h-10 mx-auto mb-4 text-secondary" />
                <h3 className="font-semibold mb-2">{info.title}</h3>
                <p className="text-sm text-foreground mb-1">{info.details}</p>
                <p className="text-xs text-muted-foreground">{info.subdetails}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Form and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Enter your name"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="your@email.com"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXXXXXXX"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    placeholder="Tell us about your requirements..."
                    rows={5}
                    className="mt-2"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full" variant="hero">
                  Send via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Map and Additional Info */}
          <div className="space-y-6 animate-slide-up">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="h-[400px] bg-muted relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3494.234!2d76.575!3d28.895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBabra%20Chowk%20Rohtak!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Shri Balaji CCTV Location - Rohtak"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-hero text-primary-foreground">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Why Choose Shri Balaji CCTV?</h3>
                <ul className="space-y-3">
                  {[
                    "15+ years of experience (Shri Bhagwan)",
                    "Free consultation and site survey in Rohtak & Meham",
                    "Authorized dealer of HIKVISION, CP PLUS & Dahua",
                    "Expert installation by certified technicians",
                    "Same-day service in Rohtak region",
                    "Competitive pricing with quality assurance",
                    "1-2 year warranty on all installations",
                    "24/7 WhatsApp support: 098127 27859",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
