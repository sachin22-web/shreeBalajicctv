import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, FileText } from "lucide-react";
import QuotePopup from "./QuotePopup";

const FloatingButtons = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
        <Button
          size="lg"
          variant="hero"
          className="rounded-full shadow-glow hover:scale-110 transition-transform"
          onClick={() => setQuoteOpen(true)}
        >
          <FileText className="w-5 h-5 mr-2" />
          Get a Quote
        </Button>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full shadow-glow hover:scale-110 transition-transform bg-green-600 hover:bg-green-700"
          onClick={() => window.open('https://wa.me/919812727859', '_blank')}
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          WhatsApp
        </Button>
      </div>

      <QuotePopup open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
};

export default FloatingButtons;
