import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "Best CCTV Camera Dealer in Rohtak - Complete Buying Guide 2025",
      excerpt: "Looking for a trusted CCTV camera dealer in Rohtak? Shiv Shakti CCTV offers premium surveillance solutions with 15+ years of experience. Learn about HIKVISION, CP PLUS, and Dahua camera options, installation services, and expert guidance from Shri Bhagwan and team in Babra Mohalla, Rohtak.",
      category: "Buying Guide",
      date: "Jan 20, 2025",
      author: "Shri Bhagwan",
      readTime: "8 min read",
      keywords: ["CCTV camera dealer in Rohtak", "CCTV shop Rohtak", "security cameras Rohtak", "HIKVISION dealer Rohtak"],
    },
    {
      title: "Drone Camera Dealer in Rohtak - Professional Aerial Surveillance Solutions",
      excerpt: "Discover advanced drone camera solutions for security and surveillance in Rohtak. Shiv Shakti CCTV now offers professional-grade drone cameras for residential, commercial, and industrial monitoring. Contact us at Babra Chowk, Rohtak for expert consultation on aerial surveillance technology.",
      category: "Technology",
      date: "Jan 18, 2025",
      author: "Jaideep",
      readTime: "6 min read",
      keywords: ["drone camera dealer in Rohtak", "aerial surveillance Rohtak", "drone security cameras", "UAV cameras Rohtak"],
    },
    {
      title: "CCTV Camera Shop in Rohtak - Your One-Stop Security Solution Provider",
      excerpt: "Visit Shiv Shakti CCTV camera shop near Mata Darwaja, Babra Mohalla, Rohtak for all your security needs. We stock bullet cameras, dome cameras, PTZ cameras, DVR/NVR systems, and complete CCTV packages. Expert installation, maintenance, and 24/7 support available. Call 098127 27859 for free consultation.",
      category: "Local Services",
      date: "Jan 16, 2025",
      author: "Shri Bhagwan",
      readTime: "7 min read",
      keywords: ["CCTV camera shop in Rohtak", "security camera store Rohtak", "CCTV accessories Rohtak", "surveillance equipment Rohtak"],
    },
    {
      title: "Top 10 CCTV Security Tips for Rohtak Home Owners",
      excerpt: "Essential security camera placement strategies for homes in Rohtak. Learn best practices from 15 years of installation experience by Shiv Shakti CCTV. Protect your property with professional guidance on camera angles, night vision setup, and remote monitoring.",
      category: "Security Tips",
      date: "Jan 15, 2025",
      author: "Shri Bhagwan",
      readTime: "5 min read",
      keywords: ["CCTV installation Rohtak", "home security Rohtak", "CCTV camera dealer in Rohtak"],
    },
    {
      title: "ColorVu vs Traditional Night Vision - Which is Best for Rohtak Climate?",
      excerpt: "Compare HIKVISION ColorVu technology with traditional infrared cameras for Rohtak's weather conditions. Expert analysis from Rohtak's leading CCTV dealer on choosing the right night vision technology for homes and businesses.",
      category: "Technology",
      date: "Jan 10, 2025",
      author: "Jaideep",
      readTime: "6 min read",
      keywords: ["ColorVu cameras Rohtak", "night vision CCTV Rohtak", "CCTV camera dealer in Rohtak"],
    },
    {
      title: "Complete CCTV Installation Guide for Businesses in Rohtak",
      excerpt: "Professional CCTV installation services for shops, offices, and warehouses in Rohtak. From site survey to final setup, learn how Shiv Shakti CCTV ensures complete security coverage for your business premises.",
      category: "Installation",
      date: "Jan 5, 2025",
      author: "Shri Bhagwan",
      readTime: "9 min read",
      keywords: ["CCTV installation Rohtak", "business security Rohtak", "CCTV camera shop in Rohtak"],
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">CCTV Security Blog - Rohtak</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert insights from Rohtak's leading CCTV camera dealer - Tips, guides, and security solutions by Shri Bhagwan and team
          </p>
        </div>

        {/* Featured Post */}
        <Card className="mb-12 overflow-hidden hover:shadow-glow transition-all duration-300 animate-scale-in">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-64 md:h-auto bg-gradient-hero" />
            <CardContent className="p-8 flex flex-col justify-center">
              <Badge className="w-fit mb-4">Featured</Badge>
              <h2 className="text-3xl font-bold mb-4">
                Complete CCTV Guide for Rohtak Residents - From Rohtak's #1 Dealer
              </h2>
              <p className="text-muted-foreground mb-6">
                Comprehensive guide to choosing, installing, and maintaining CCTV systems in Rohtak. Expert advice from Shiv Shakti CCTV's 15+ years of experience serving homes and businesses in Babra Mohalla and across Rohtak.
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> Jan 20, 2025
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" /> Rajesh Kumar
                </span>
              </div>
              <Button variant="default">
                Read More <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </div>
        </Card>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader>
                <div className="h-48 bg-gradient-card rounded-t-lg mb-4" />
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{post.category}</Badge>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <h3 className="font-bold text-xl mb-2 hover:text-primary transition-colors">
                  {post.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {post.author}
                  </span>
                </div>
                <Button variant="ghost" size="sm" className="w-full">
                  Read Article <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter */}
        <Card className="mt-16 bg-gradient-hero text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Rohtak's #1 CCTV Security Newsletter</h2>
            <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Get expert security tips, product updates, and exclusive offers from Shiv Shakti CCTV Rohtak
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-md text-foreground"
              />
              <Button size="lg" variant="hero">Subscribe</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Blog;
