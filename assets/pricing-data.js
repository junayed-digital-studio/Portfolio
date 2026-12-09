/* Junayed Digital Studio: PRICES (final, set by Junayed 2026-12-09). Edit here; no rebuild needed.
   Each package: name, usd, bdt, badge (optional), tagline, features[], cta.
   The currency switch on the site shows usd ("International ($)") or bdt ("Bangladesh (৳)"). */
window.PRICING = {
  defaultService: "graphic",
  defaultCurrency: "usd",
  services: {
    graphic: {
      label: "Graphic Design",
      packages: [
        { name: "Starter", usd: "$49", bdt: "৳5,000", tagline: "The essentials to launch a small brand.",
          features: ["Logo design + colour palette", "2 social media designs", "2 YouTube assets", "1 product label", "Print & web-ready files (PNG, JPG, PDF)"],
          cta: "Choose Starter" },
        { name: "Business", usd: "$150", bdt: "৳9,999", badge: "Most popular", tagline: "A complete branding kit for a growing business.",
          features: ["Complete branding kit", "3 social media designs", "3 YouTube assets", "2 packaging designs", "6 revisions", "Print & web-ready files (PNG, JPG, PDF)"],
          cta: "Choose Business" },
        { name: "Premium", usd: "$250", bdt: "৳19,999", tagline: "The full premium suite for brands that want to stand out.",
          features: ["Premium branding suite", "5 social media designs", "5 YouTube assets", "3 packaging designs", "Unlimited revisions", "Print & web-ready files (PNG, JPG, PDF)"],
          cta: "Choose Premium" }
      ]
    },
    web: {
      label: "Web Design",
      packages: [
        { name: "Starter", usd: "$149", bdt: "৳6,999", tagline: "A sharp one-page site to get you online fast.",
          features: ["One-page landing website", "Mobile responsive design", "Contact / WhatsApp form", "Basic SEO setup", "2 revisions", "Delivery in ~5 days"],
          cta: "Choose Starter" },
        { name: "Business", usd: "$299", bdt: "৳13,999", badge: "Most popular", tagline: "A complete custom site for a growing business.",
          features: ["Up to 5 pages", "Custom design (no templates)", "Smooth animations", "Speed + SEO setup", "Google Maps & social links", "3 revisions", "Delivery in ~10 days"],
          cta: "Choose Business" },
        { name: "Premium", usd: "$499", bdt: "৳19,999", tagline: "Bigger sites and online stores, built to sell.",
          features: ["Up to 10 pages or an online store (eCommerce)", "Product / catalogue setup", "Advanced animations", "CMS / blog", "1 month support", "Unlimited revisions within scope", "Delivery in ~3 weeks"],
          cta: "Choose Premium" }
      ]
    }
  }
};
