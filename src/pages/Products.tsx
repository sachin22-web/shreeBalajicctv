import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart } from "lucide-react";
import domeCamera from "@/assets/product-dome-camera.jpg";
import bulletCamera from "@/assets/product-bullet-camera.jpg";
import ptzCamera from "@/assets/product-ptz-camera.jpg";
import hikvisionBullet from "@/assets/products/hikvision-colorvu-bullet.jpg";
import cpPlusPTZ from "@/assets/products/cpplus-ptz.jpg";
import cpPlusWiFi from "@/assets/products/cpplus-wifi.jpg";
import dvr from "@/assets/products/dvr-nvr.jpg";
import hdd from "@/assets/products/hdd-storage.jpg";
import cable from "@/assets/products/cctv-cable.jpg";
import connectors from "@/assets/products/connectors-set.jpg";
import powerSupply from "@/assets/products/power-supply-1.jpg";
import completeSystem from "@/assets/products/complete-system.jpg";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Dome Camera HD Pro",
      category: "dome",
      image: domeCamera,
      price: "₹4,999",
      features: ["2MP HD Resolution", "Night Vision 20m", "Indoor Use", "Wide Angle"],
      badge: "Popular",
    },
    {
      id: 2,
      name: "Bullet Camera Outdoor",
      category: "bullet",
      image: bulletCamera,
      price: "₹5,999",
      features: ["4MP HD Resolution", "Night Vision 30m", "Weatherproof", "IR LEDs"],
      badge: "Best Seller",
    },
    {
      id: 3,
      name: "PTZ Camera Advanced",
      category: "ptz",
      image: ptzCamera,
      price: "₹12,999",
      features: ["5MP HD Resolution", "360° Pan/Tilt", "30x Zoom", "Auto Tracking"],
      badge: "Premium",
    },
    {
      id: 4,
      name: "HIKVISION ColorVu Bullet",
      category: "bullet",
      image: hikvisionBullet,
      price: "₹8,499",
      features: ["2MP ColorVu", "24/7 Color Imaging", "130dB WDR", "IP67 Weatherproof"],
      badge: "New",
    },
    {
      id: 5,
      name: "CP PLUS PTZ Camera",
      category: "ptz",
      image: cpPlusPTZ,
      price: "₹15,999",
      features: ["4MP Resolution", "20x Optical Zoom", "Pan/Tilt/Zoom", "Smart Tracking"],
    },
    {
      id: 6,
      name: "CP PLUS WiFi Camera",
      category: "dome",
      image: cpPlusWiFi,
      price: "₹6,499",
      features: ["2MP WiFi", "Two-Way Audio", "Mobile App Access", "Smart Alerts"],
      badge: "Popular",
    },
    {
      id: 7,
      name: "DVR / NVR System",
      category: "accessories",
      image: dvr,
      price: "₹8,999",
      features: ["4CH/8CH/16CH", "H.265+ Compression", "Remote Access", "10TB Support"],
    },
    {
      id: 8,
      name: "Surveillance HDD",
      category: "accessories",
      image: hdd,
      price: "₹3,999",
      features: ["1TB/2TB/4TB", "24/7 Surveillance", "WD Purple/Seagate", "3 Year Warranty"],
    },
    {
      id: 9,
      name: "CCTV Cables",
      category: "accessories",
      image: cable,
      price: "₹2,499",
      features: ["3+1 Copper Cable", "90m/180m/305m", "Pure Copper", "Weather Resistant"],
    },
    {
      id: 10,
      name: "BNC Connectors Set",
      category: "accessories",
      image: connectors,
      price: "₹499",
      features: ["Male/Female BNC", "DC Connectors", "Brass Quality", "Pack of 20"],
    },
    {
      id: 11,
      name: "CCTV Power Supply",
      category: "accessories",
      image: powerSupply,
      price: "₹1,499",
      features: ["12V DC", "4CH/8CH/16CH", "Over-Current Protection", "1 Year Warranty"],
    },
    {
      id: 12,
      name: "Complete CCTV System",
      category: "all",
      image: completeSystem,
      price: "₹24,999",
      features: ["4 Cameras + DVR", "1TB HDD Included", "All Accessories", "Free Installation"],
      badge: "Best Value",
    },
  ];

  const [filter, setFilter] = useState("all");

  const filteredProducts = filter === "all" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">CCTV Products - Rohtak's Leading CCTV Camera Dealer</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Premium CCTV cameras, DVR/NVR systems, and complete security solutions at Shri Balaji CCTV, Rohtak
          </p>
        </div>

        <Tabs defaultValue="all" className="mb-12" onValueChange={setFilter}>
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="dome">Dome</TabsTrigger>
            <TabsTrigger value="bullet">Bullet</TabsTrigger>
            <TabsTrigger value="ptz">PTZ</TabsTrigger>
            <TabsTrigger value="accessories">Accessories</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <Card key={product.id} className="hover:shadow-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader className="p-0">
                <div className="relative h-64 overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <Badge className="absolute top-4 right-4 bg-accent">
                      {product.badge}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button 
                  className="w-full" 
                  variant="default"
                  onClick={() => window.open('https://wa.me/919812727859?text=Hi, I want a quote for ' + product.name, '_blank')}
                >
                  Get a Quote
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center bg-muted/30 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-muted-foreground mb-6">
            Our experts are ready to help you find the perfect security solution
          </p>
          <Button size="lg" variant="hero">Contact Our Team</Button>
        </div>
      </div>
    </div>
  );
};

export default Products;
