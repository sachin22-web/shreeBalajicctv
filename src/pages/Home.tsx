import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, Camera, Wrench, Headphones, CheckCircle, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-cctv.jpg";
import hikvisionBullet from "@/assets/products/hikvision-colorvu-bullet.jpg";
import dvr from "@/assets/products/dvr-nvr.jpg";
import hdd from "@/assets/products/hdd-storage.jpg";
import cable from "@/assets/products/cctv-cable.jpg";
import connectors from "@/assets/products/connectors-set.jpg";
import powerSupply from "@/assets/products/power-supply-1.jpg";

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const products = [
    {
      id: 1,
      name: "CCTV Camera",
      image: hikvisionBullet,
      specs: {
        type: "Security Camera",
        resolution: "2MP/4MP/5MP/8MP",
        brands: "HIKVISION, CP PLUS, Dahua",
        features: "Night Vision, ColorVu, Audio Support",
        warranty: "1-2 Years",
        usage: "Indoor & Outdoor Surveillance"
      }
    },
    {
      id: 2,
      name: "DVR / NVR",
      image: dvr,
      specs: {
        type: "Digital Video Recorder",
        channels: "4CH, 8CH, 16CH, 32CH",
        brands: "HIKVISION, CP PLUS, Dahua",
        features: "H.265+ Compression, Remote Access",
        storage: "Supports up to 10TB HDD",
        usage: "Recording & Storage Solution"
      }
    },
    {
      id: 3,
      name: "Storage (HDD)",
      image: hdd,
      specs: {
        type: "Hard Disk Drive",
        capacity: "1TB, 2TB, 4TB, 6TB, 8TB, 10TB",
        brands: "Seagate, WD Purple, Toshiba",
        features: "24/7 Surveillance Grade",
        warranty: "2-3 Years",
        usage: "CCTV Recording Storage"
      }
    },
    {
      id: 4,
      name: "Cables",
      image: cable,
      specs: {
        type: "CCTV Cable",
        specification: "3+1 Copper Cable, Coaxial Cable",
        lengths: "90m, 180m, 305m Rolls",
        quality: "Pure Copper for Better Signal",
        usage: "Camera to DVR Connection",
        warranty: "1 Year"
      }
    },
    {
      id: 5,
      name: "Connectors",
      image: connectors,
      specs: {
        type: "BNC & DC Connectors",
        variants: "Male/Female BNC, DC Power Connectors",
        material: "High Quality Brass/Copper",
        features: "Easy Installation, Durable",
        quantity: "Available in Packs",
        usage: "Cable Termination & Connection"
      }
    },
    {
      id: 6,
      name: "Power Supply",
      image: powerSupply,
      specs: {
        type: "CCTV Power Supply",
        specification: "12V DC, 1A/2A/5A/10A",
        variants: "Single, 4CH, 8CH, 16CH Power Box",
        features: "Over-Current Protection",
        warranty: "1 Year",
        usage: "Camera Power Source"
      }
    }
  ];

  const features = [
    {
      icon: Camera,
      title: "Premium CCTV Products",
      description: "Complete range of cameras, DVRs, and accessories",
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Expert installation services in Rohtak and Meham area",
    },
    {
      icon: Shield,
      title: "Complete Security Solutions",
      description: "End-to-end security systems tailored for you",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support via WhatsApp",
    },
  ];

  const benefits = [
    "High-definition video quality",
    "Night vision capabilities",
    "Remote monitoring access",
    "Weather-resistant designs",
    "Professional warranty coverage",
    "Free consultation service",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <img
          src={heroImage}
          alt="Professional CCTV Security Installation - Shri Balaji CCTV Meham"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Shri Balaji CCTV - CCTV CAMERA DEALER IN ROHTAK
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Secure your home and business with Shri Balaji CCTV — Reliable, Affordable, and Trusted Surveillance Solutions in Rohtak.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" asChild>
              <Link to="/products">
                View Products <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              <Link to="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our CCTV Products</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Complete CCTV system components - Click on any product to view detailed specifications
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {products.map((product, index) => (
              <Card 
                key={product.id} 
                className="hover:shadow-glow transition-all duration-300 animate-scale-in cursor-pointer" 
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedProduct(product)}
              >
                <CardContent className="p-0">
                  <div className="h-64 overflow-hidden rounded-t-lg bg-muted/30 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-4 hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{product.specs.features || product.specs.usage}</p>
                    <Button variant="default" className="w-full">Get a Quote</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Shri Balaji CCTV</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Rohtak's premier CCTV camera dealer with comprehensive security solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6 text-center">
                  <feature.icon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Advanced Security Features
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Our CCTV systems come equipped with the latest technology to ensure maximum protection for your property.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link to="/products">Explore Products</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg animate-slide-up">
              <img
                src={heroImage}
                alt="Security Camera Features"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Secure Your Property?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Contact Rohtak's leading CCTV camera dealer for a free consultation
          </p>
          <Button size="lg" variant="hero" asChild>
            <Link to="/contact">Contact Us Now</Link>
          </Button>
        </div>
      </section>

      {/* Product Details Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="bg-muted/30 rounded-lg p-4 flex items-center justify-center">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-64 object-contain"
                />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Specification</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(selectedProduct.specs).map(([key, value]) => (
                    <TableRow key={key}>
                      <TableCell className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</TableCell>
                      <TableCell>{value as string}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex gap-3">
                <Button variant="hero" className="flex-1" asChild>
                  <Link to="/contact">Get Quote</Link>
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => window.open('https://wa.me/919812727859', '_blank')}
                >
                  WhatsApp Inquiry
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;
