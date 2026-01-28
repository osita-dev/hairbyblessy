import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const INSTAGRAM_URL = "https://instagram.com/elegancesalon"; // Replace with actual
const TIKTOK_URL = "https://tiktok.com/@elegancesalon"; // Replace with actual

// PASTE YOUR INSTAGRAM POST/REEL LINKS HERE
// Example: "https://www.instagram.com/reel/ABC123/" or "https://www.instagram.com/p/XYZ789/"
const instagramEmbeds = [
  "https://www.instagram.com/reel/DUAlwRpCM8r/?igsh=MWJ0ZHI3dzF6ZzE2aA", // Replace with your actual link
  "https://www.instagram.com/reel/DDGAuHLt0cD/", // Replace with your actual link
  "https://www.instagram.com/reel/DDIrJrPNFzS/", // Replace with your actual link
  "https://www.instagram.com/reel/DDLg7cBN8Kd/", // Replace with your actual link
];

// Convert Instagram URL to embed URL
const getEmbedUrl = (url: string) => {
  // Remove trailing slash if present, then add /embed/
  const cleanUrl = url.endsWith("/") ? url.slice(0, -1) : url;
  return `${cleanUrl}/embed`;
};

const SocialFeed = () => {
  return (
    <section className="salon-section bg-secondary/30">
      <div className="salon-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-3">
            Follow Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            @hair.byblessy
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Stay inspired with our latest styles and transformations. Follow us
            for daily hair inspiration.
          </p>

          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              onClick={() => window.open(INSTAGRAM_URL, "_blank")}
            >
              <Instagram className="w-4 h-4 mr-2" />
              Instagram
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open(TIKTOK_URL, "_blank")}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              TikTok
            </Button>
          </div>
        </motion.div>

        {/* Embedded Instagram Posts/Reels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {instagramEmbeds.map((url, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative w-full overflow-hidden rounded-lg bg-card shadow-sm"
              style={{ minHeight: "450px" }}
            >
              <iframe
                src={getEmbedUrl(url)}
                className="w-full h-full absolute inset-0 border-0"
                allowFullScreen
                loading="lazy"
                title={`Instagram post ${index + 1}`}
                scrolling="no"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
