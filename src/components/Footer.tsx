import { Instagram, Facebook, Twitter, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: "Hair Styling", href: "#services" },
      { label: "Braiding", href: "#services" },
      { label: "Wig Services", href: "#services" },
      { label: "Natural Hair", href: "#services" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Our Team", href: "#" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#reviews" },
    ],
    support: [
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
      { label: "Book Now", href: "#" },
      { label: "Pricing", href: "#services" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/elegancesalon", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com/elegancesalon", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/elegancesalon", label: "Twitter" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="salon-container py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#"
              className="font-serif text-2xl font-medium tracking-tight inline-block mb-4"
            >
              Elegance<span className="opacity-70">.</span>
            </a>
            <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-sm">
              Premium hair salon in Lagos, Nigeria. Where beauty meets care,
              and every client leaves feeling confident and beautiful.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Opening Hours */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-primary-foreground/70 text-sm">
              <span className="font-medium text-primary-foreground">Opening Hours: </span>
              Mon-Fri 9AM-7PM • Sat 9AM-8PM • Sun 12PM-6PM
            </div>
            <div className="text-primary-foreground/70 text-sm">
              123 Beauty Lane, Victoria Island, Lagos, Nigeria
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© {currentYear} Elegance Hair Salon. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-salon-rose fill-salon-rose" /> in Lagos
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
