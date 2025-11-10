import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide cutting-edge security solutions that protect what matters most to our clients.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the most trusted security solutions provider, setting industry standards for quality and service.",
    },
    {
      icon: Award,
      title: "Quality Commitment",
      description: "We use only premium equipment and follow strict quality standards in every installation.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your security and satisfaction are our top priorities. We're here to serve you 24/7.",
    },
  ];

  const team = [
    {
      name: "Shri Bhagwan",
      role: "Founder & Owner",
      experience: "15+ years in security solutions",
      contact: "098127 27859"
    },
    {
      name: "Jaideep",
      role: "Co-Owner & Technical Head",
      experience: "Expert in CCTV installations",
      contact: "9728457254"
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Shri Balaji CCTV - Rohtak's Premier CCTV Camera Dealer</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            15+ years of trusted security solutions in Rohtak & Meham by Shri Bhagwan and team
          </p>
        </div>

        {/* Company Story */}
        <div className="max-w-4xl mx-auto mb-16 animate-slide-up">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Story - Leading CCTV Camera Dealer in Rohtak</h2>
              <p className="text-muted-foreground mb-4">
                Founded over 15 years ago by Shri Bhagwan, Shri Balaji CCTV has grown from a small security shop to Rohtak's most trusted and reliable CCTV camera dealer. With our main showroom at Babra Mohalla near Mata Darwaja, Babra Chowk near Old Sabji Mandi, Rohtak, Haryana 124001, and a branch office at Mandir Wali Gali, Kharanti Chowk near Choubsi Hotel in Meham, we've successfully secured thousands of homes, businesses, and institutions across Rohtak, Meham, and surrounding areas of Haryana.
              </p>
              <p className="text-muted-foreground mb-4">
                Our unwavering commitment to quality and customer satisfaction has established us as the authorized dealer for premium international brands including HIKVISION, CP PLUS, Dahua, Honeywell, and many more in the Rohtak region. We don't just sell CCTV cameras - we are your complete security partner, offering end-to-end surveillance solutions from consultation and design to installation, maintenance, and 24/7 support.
              </p>
              <p className="text-muted-foreground mb-4">
                Under the visionary leadership of Shri Bhagwan (15+ years experience, Contact: 098127 27859) and our Technical Head Jaideep (Contact: 9728457254), our highly skilled team brings decades of combined expertise in security system design, installation, troubleshooting, and customer support. We pride ourselves on staying ahead of technology trends, offering cutting-edge solutions like AI-powered cameras, ColorVu night vision technology, facial recognition systems, and cloud-based monitoring.
              </p>
              <p className="text-muted-foreground mb-4">
                From basic 2-camera home security setups to complex 100+ camera enterprise installations, from wireless WiFi cameras to advanced PTZ surveillance, from drone cameras for aerial monitoring to GPS vehicle tracking systems, and from video door phones to complete intercom solutions - Shri Balaji CCTV handles it all with professional excellence.
              </p>
              <p className="text-muted-foreground">
                What sets us apart is our deep understanding of local security challenges in Rohtak and Meham, our commitment to using only genuine products with proper warranty, our transparent pricing with no hidden costs, and our promise of lifetime technical support. Whether you're a homeowner looking to secure your family, a shop owner protecting your business, or an institution requiring comprehensive surveillance - Shri Balaji CCTV is your trusted security partner in Rohtak.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <value.icon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                  <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Experienced Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-hero mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-secondary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-2">{member.experience}</p>
                  <p className="text-sm font-semibold text-primary">{member.contact}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-hero text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold text-center mb-12">Rohtak's Most Trusted CCTV Dealer</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5000+", label: "Projects Completed" },
              { value: "2000+", label: "Happy Customers" },
              { value: "15+", label: "Years Experience" },
              { value: "100%", label: "Customer Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
