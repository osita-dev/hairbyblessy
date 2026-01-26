import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const testimonials = [
  {
    name: "Chioma Adebayo",
    rating: 5,
    text: "Absolutely love the attention to detail! My knotless braids lasted for weeks and looked amazing. The salon is clean and the staff are so friendly.",
    service: "Knotless Braids",
  },
  {
    name: "Adaeze Okonkwo",
    rating: 5,
    text: "Best wig installation I've ever had in Lagos. The frontal looks so natural, people think it's my real hair! Highly recommend.",
    service: "Wig Installation",
  },
  {
    name: "Temitope Williams",
    rating: 5,
    text: "Finally found a salon that understands natural hair care. My curls have never looked this healthy and defined. Thank you!",
    service: "Natural Hair Care",
  },
];

const WHATSAPP_NUMBER = "2349124768617"; // Replace with actual number

const services = [
  "Knotless Braids",
  "Box Braids",
  "Cornrows",
  "Wig Installation",
  "Wig Revamp",
  "Natural Hair Care",
  "Hair Coloring",
  "Twist Styles",
  "Other",
];

const Reviews = () => {
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [reviewText, setReviewText] = useState("");

  const resetForm = () => {
    setSelectedRating(0);
    setHoveredRating(0);
    setName("");
    setService("");
    setReviewText("");
  };

  const handleSubmit = () => {
    if (!selectedRating || !name.trim() || !service || !reviewText.trim()) return;

    const stars = "\u2B50".repeat(selectedRating)
    const message = encodeURIComponent(
      `"\u2B50" *New Review*\n\n` +
      `*Rating:* ${stars} (${selectedRating}/5)\n` +
      `*Name:* ${name.trim()}\n` +
      `*Service:* ${service}\n\n` +
      `*Review:*\n${reviewText.trim()}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    setShowRatingModal(false);
    resetForm();
  };

  const isFormValid = selectedRating > 0 && name.trim() && service && reviewText.trim();

  return (
    <section id="reviews" className="salon-section bg-secondary/30">
      <div className="salon-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-3">
            Client Love
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real experiences from our valued clients in Lagos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card p-8 rounded-lg relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/60" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating
                        ? "text-salon-gold fill-salon-gold"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-medium text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.service}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-4">
            Had a great experience? We'd love to hear from you!
          </p>
          <Button
            onClick={() => setShowRatingModal(true)}
            variant="outline"
            size="lg"
          >
            Leave a Review
          </Button>
        </motion.div>
      </div>

      {/* Review Form Modal */}
      <Dialog open={showRatingModal} onOpenChange={(open) => {
        setShowRatingModal(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="sm:max-w-md bg-card max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl sm:text-2xl text-center">
              Share Your Experience
            </DialogTitle>
            <DialogDescription className="text-center">
              Your feedback helps us serve you better.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-4">
            {/* Star Rating */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">How would you rate us?</Label>
              <div className="flex justify-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedRating(i + 1)}
                    onMouseEnter={() => setHoveredRating(i + 1)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-1 transition-transform hover:scale-110"
                    aria-label={`Rate ${i + 1} stars`}
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        i < (hoveredRating || selectedRating)
                          ? "text-salon-gold fill-salon-gold"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={50}
              />
            </div>

            {/* Service Select */}
            <div className="space-y-2">
              <Label>Service You Received</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent className="bg-card border z-50">
                  {services.map((svc) => (
                    <SelectItem key={svc} value={svc}>
                      {svc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Review Text */}
            <div className="space-y-2">
              <Label htmlFor="review">Your Review</Label>
              <Textarea
                id="review"
                placeholder="Tell us about your experience..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={4}
                maxLength={500}
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className="w-full"
            >
              Send via WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Reviews;
