import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Phone, MessageSquare, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const services = [
  "Hair Washing & Treatment",
  "Hair Styling & Setting",
  "Weaving (Closure)",
  "Weaving (Frontal)",
  "Weaving (Full Weave)",
  "Wig Making",
  "Wig Fixing",
  "Knotless Braids",
  "Box Braids",
  "Twists",
  "Natural Hair Care",
  "Hair Coloring",
  "Manicure",
  "Pedicure",
  "Makeup",
];

const WHATSAPP_NUMBER = "2348012345678"; // Replace with actual number

const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
    inspirationLink: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const messageText = `🌸 *New Appointment Request*

*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Service:* ${formData.service}
*Date:* ${formData.date}
*Time:* ${formData.time}

${formData.message ? `*Additional Notes:*\n${formData.message}\n` : ""}
${formData.inspirationLink ? `*Style Inspiration:*\n${formData.inspirationLink}` : ""}

Looking forward to my appointment! 💇‍♀️`;

    const encodedMessage = encodeURIComponent(messageText);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
    
    // Reset form and close modal
    setFormData({
      fullName: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      message: "",
      inspirationLink: "",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Book Your Appointment
          </DialogTitle>
          <DialogDescription>
            Fill in the details below and we'll confirm your appointment via
            WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-4 mt-4"
        >
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              Full Name *
            </label>
            <Input
              required
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Phone className="w-4 h-4 text-muted-foreground" />
              Phone Number *
            </label>
            <Input
              required
              type="tel"
              placeholder="e.g., 08012345678"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>

          {/* Service */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Service Type *
            </label>
            <Select
              required
              value={formData.service}
              onValueChange={(value) =>
                setFormData({ ...formData, service: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent className="bg-card z-50">
                {services.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                Preferred Date *
              </label>
              <Input
                required
                type="date"
                value={formData.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                Preferred Time *
              </label>
              <Input
                required
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              />
            </div>
          </div>

          {/* Additional Message */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              Additional Notes (Optional)
            </label>
            <Textarea
              placeholder="Any specific requests or style descriptions..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows={3}
            />
          </div>

          {/* Inspiration Link */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Link className="w-4 h-4 text-muted-foreground" />
              Style Inspiration (Optional)
            </label>
            <Input
              type="url"
              placeholder="Instagram or Pinterest link"
              value={formData.inspirationLink}
              onChange={(e) =>
                setFormData({ ...formData, inspirationLink: e.target.value })
              }
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Book via WhatsApp
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Your booking request will be sent via WhatsApp. We'll confirm your
            appointment shortly.
          </p>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
