// Prices in British pounds (GBP), the same for every country and language.
export interface PricingOption {
  price: number;
  originalPrice?: number;
  discount?: string;
  popular?: boolean;
}

export interface PricingConfig {
  1: PricingOption;
  3: PricingOption;
  6: PricingOption;
  12: PricingOption;
}

export const universalPricing: PricingConfig = {
  1: { price: 12 },
  3: { price: 20 },
  6: { price: 30 },
  12: { price: 45 }
};

// Kept for compatibility: every language now uses the same GBP prices.
export function getPricingByLanguage(language: string): PricingConfig {
  void language;
  return universalPricing;
}

// Format a price in pounds: "£12" for whole amounts, "£3.75" otherwise.
export function formatPrice(price: number, language?: string): string {
  void language;
  const rounded = Math.round(price * 100) / 100;
  return Number.isInteger(rounded) ? `£${rounded}` : `£${rounded.toFixed(2)}`;
}

// Get all pricing options for language
export function getAllPricingOptions(language: string) {
  const pricing = getPricingByLanguage(language);

  const period = (sv: string, no: string, fr: string, def: string) => {
    if (language === 'sv') return sv;
    if (language === 'no') return no;
    if (language === 'fr') return fr;
    return def;
  };

  const desc = (sv: string, no: string, fr: string, def: string) => {
    if (language === 'sv') return sv;
    if (language === 'no') return no;
    if (language === 'fr') return fr;
    return def;
  };

  return [
    {
      months: 1,
      price: pricing[1].price,
      originalPrice: pricing[1].originalPrice,
      period: period('1 månad', '1 måned', '1 mois', '1 month'),
      description: desc('Perfekt för testning', 'Perfekt for testing', 'Idéal pour tester', 'Perfect for testing'),
      popular: false
    },
    {
      months: 3,
      price: pricing[3].price,
      originalPrice: pricing[3].originalPrice,
      period: period('3 månader', '3 måneder', '3 mois', '3 months'),
      description: desc('Bra val', 'Godt valg', 'Bon choix', 'Good choice'),
      popular: false
    },
    {
      months: 6,
      price: pricing[6].price,
      originalPrice: pricing[6].originalPrice,
      period: period('6 månader', '6 måneder', '6 mois', '6 months'),
      description: desc('Utmärkt värde', 'Utmerket verdi', 'Excellent rapport', 'Great value'),
      popular: false
    },
    {
      months: 12,
      price: pricing[12].price,
      originalPrice: pricing[12].originalPrice,
      period: period('12 månader', '12 måneder', '12 mois', '12 months'),
      description: desc('Mest populär', 'Mest populær', 'Le plus populaire', 'Most popular'),
      popular: true
    }
  ];
}
