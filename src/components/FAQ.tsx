import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do you accept walk-ins?",
    answer:
      "We welcome walk-ins when our schedule permits, but we highly recommend booking in advance to secure your preferred time slot. This ensures we can dedicate our full attention to your hair needs without rushing.",
  },
  {
    question: "How long does a style take?",
    answer:
      "Service duration varies depending on the style. Simple wash and styling takes about 1-2 hours. Braiding can range from 3-8 hours depending on size and length. Wig installations typically take 1-3 hours. We'll give you an accurate estimate when you book.",
  },
  {
    question: "Do I need to come with washed hair?",
    answer:
      "For most services, you can come with unwashed hair as we include hair preparation in our process. However, for some installations or treatments, we may recommend coming with freshly washed hair. We'll advise you when confirming your appointment.",
  },
  {
    question: "Can I bring my own attachment or wig?",
    answer:
      "Absolutely! You're welcome to bring your own quality hair extensions, attachments, or wigs. We're happy to work with materials you've sourced. We also have premium quality options available for purchase if needed.",
  },
  {
    question: "How do I prepare before coming?",
    answer:
      "We recommend eating before your appointment (especially for longer styles), wearing a comfortable button-up shirt, and bringing reference photos of your desired style. For natural hair services, avoid heavy products for a few days prior.",
  },
  {
    question: "Is booking required?",
    answer:
      "While booking isn't mandatory, it's strongly encouraged—especially for braiding, weaving, and wig services which require dedicated time slots. Booking ensures you get the stylist and time that works best for you.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, bank transfers, and mobile payments (including USSD). Payment is typically made at the end of your service. A deposit may be required for special orders or custom wig making.",
  },
  {
    question: "Do you offer home service?",
    answer:
      "Yes, we offer home service for select services within Lagos. Home service attracts an additional fee based on your location. Please contact us via WhatsApp to arrange home visits.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="salon-section">
      <div className="salon-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-3">
            Common Questions
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            Frequently Asked
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know before your visit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 border-none"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
