
import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsappButton = () => {
  const phoneNumber = "919773870268";

  const message =
    "Hello Compliance Mate, I am interested in Restaurant & Café Setup Services. Please share more details.";

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-5 sm:right-7 z-[60] flex items-center gap-3 group">

      {/* WhatsApp Tooltip */}

      <div className="hidden sm:block bg-white border border-border rounded-lg shadow-sm px-4 py-3 opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">

        <p className="text-primary text-sm font-semibold">
          Planning a Restaurant?
        </p>

        <p className="text-muted text-xs mt-1">
          Chat with our experts
        </p>

      </div>

      {/* Floating Button */}

      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Compliance Mate on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-secondary text-white rounded-full shadow-sm hover:bg-secondary-hover hover:scale-110 transition-all duration-300"
      >

        {/* Pulse Animation */}

        <MessageCircle
          size={32}
          strokeWidth={2}
          className="relative z-10"
        />

      </a>

    </div>
  );
};

export default WhatsappButton;
