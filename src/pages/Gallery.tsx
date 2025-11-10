import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import installationImage from "@/assets/installation-service.jpg";
import domeCamera from "@/assets/product-dome-camera.jpg";
import bulletCamera from "@/assets/product-bullet-camera.jpg";
import ptzCamera from "@/assets/product-ptz-camera.jpg";

const Gallery = () => {
  const installations = Array(6).fill({
    image: installationImage,
    title: "Professional Installation",
    location: "Meham, Haryana",
  });

  const products = [
    { image: domeCamera, title: "Dome Camera Setup" },
    { image: bulletCamera, title: "Bullet Camera Installation" },
    { image: ptzCamera, title: "PTZ Camera System" },
    { image: domeCamera, title: "Indoor Security" },
    { image: bulletCamera, title: "Outdoor Surveillance" },
    { image: ptzCamera, title: "360° Coverage" },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Installation Gallery - Meham</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Completed CCTV installations across Meham by Shri Balaji CCTV - Your trusted security partner
          </p>
        </div>

        <Tabs defaultValue="installations" className="mb-12">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="installations">Installations</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
          </TabsList>

          <TabsContent value="installations" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {installations.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-glow transition-all duration-300 group animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-primary-foreground font-bold text-xl mb-1">
                        {item.title}
                      </h3>
                      <p className="text-primary-foreground/80 text-sm">{item.location}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="products" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-glow transition-all duration-300 group animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <h3 className="text-primary-foreground font-bold text-xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <Card className="bg-gradient-hero text-primary-foreground">
          <div className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Want to See Your Project Here?</h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Contact us today to start your security camera installation project
            </p>
            <button className="px-8 py-3 bg-gradient-accent text-accent-foreground rounded-md font-semibold hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Gallery;
