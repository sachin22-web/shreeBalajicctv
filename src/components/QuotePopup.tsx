import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuotePopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QuotePopup = ({ open, onOpenChange }: QuotePopupProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    requirement: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*New Quote Request - Shri Balaji CCTV*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Requirement:* ${formData.requirement}`;
    const whatsappUrl = `https://wa.me/919812727859?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "Request Sent!",
      description: "Opening WhatsApp to send your inquiry to Shri Bhagwan.",
    });
    
    setFormData({ name: "", phone: "", email: "", requirement: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Get a Free Quote
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="quote-name">Name *</Label>
            <Input
              id="quote-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Your name"
            />
          </div>
          <div>
            <Label htmlFor="quote-phone">Phone Number *</Label>
            <Input
              id="quote-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              placeholder="+91 XXXXXXXXXX"
            />
          </div>
          <div>
            <Label htmlFor="quote-email">Email</Label>
            <Input
              id="quote-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
            />
          </div>
          <div>
            <Label htmlFor="quote-requirement">Your Requirement *</Label>
            <Textarea
              id="quote-requirement"
              value={formData.requirement}
              onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
              required
              placeholder="Tell us about your security needs..."
              rows={3}
            />
          </div>
          <Button type="submit" className="w-full" variant="hero">
            Send via WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default QuotePopup;
