import { useState } from 'react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "What are the Three Bays product variants (e.g. sparkling, still, cask)?",
      answer: "Still (air mineral tetap) — “Perfectly still with a sweet creamy taste and smooth finish. Sparkling (carbonated mineral water) — “Delightfully sparkling with a crisp taste and delicate bubbles.",
      category: "Common"
    },
    {
      id: 2,
      question: "wheter a subscription or regular purchase option?",
      answer: "Yes — for Three Bays products both options are available: one-time purchase and subscription.For example: on the “Sparkling” product page, it says “Frequency: One-off purchase / Subscribe & Save 10%”. In the shop page, products are displayed at their normal price as well as a “/ month” price for subscription options.",
      category: "Common"
    },
    {
      id: 3,
      question: "Is there free shipping or a minimum purchase promotion available?",
      answer: "For products like the “Sparkling 750 ml Glass Bottle” variant, free shipping is available if you buy three or more cases — but this free shipping is only valid for the Victoria (Australia) region.",
      category: "Common"
    },
    {
      id: 4,
      question: "Where does Three Bays' water come from?",
      answer: "Three Bays water originates from an ancient aquifer called the Palaeolithic Basement, located approximately 900 meters below the surface in the Red Hill region of the Mornington Peninsula, Victoria, Australia. This aquifer is believed to be approximately 600 million years old, and it took the water at least 2,000 years to rise to the surface through the mineral-rich soil.",
      category: "Sources & Quality"
    },
    {
      id: 5,
      question: "What is the total dissolved solids (TDS) content of this water?",
      answer: "The TDS of Three Bays water is approximately 1,300 mg/L.",
      category: "Sources & Quality"
    },
    {
      id: 6,
      question: "Why is it called 'the world's most unique water'?",
      answer:
        "Because it possesses a combination of rare and exceptional characteristics, including: The water originates from a depth of about 900 metres beneath Mornington Peninsula in Victoria, Australia — from an aquifer called the 'Palaeolithic Basement', estimated to be around 600 million years old, and takes about 2,000 years to rise to the surface. It has an extremely high mineral content (TDS ~1,300 mg/L) and is reported to supply 23 of the 24 essential minerals for human health — which is far above what most bottled waters provide. It is also extremely pure (for instance, nitrate levels of ~0.008 mg/L) and flows through undisturbed soil and rock, giving it a unique taste, texture ('sweet creamy taste and smooth finish') and recognition by fine-water judges.",
      category: "Sources & Quality"
    },
    {
      id: 7,
      question: "Is shipping available outside Victoria (Australia)?",
      answer: "For 10 L Cask packaging: “Free shipping when purchasing three Casks or more (Vic only). For other products: Free shipping for orders of three boxes or more in Metro Melbourne!",
      category: "Shipping & Ordering"
    },
    {
      id: 8,
      question: "How to order for wholesale?",
      answer: "To order Three Bays products for wholesale, please follow these steps: 1. Register for a wholesale account through our website. 2. Once approved, log in to the wholesale portal to access wholesale pricing and exclusive products (such as the 330 ml bottles). 3. Select your desired products and place your order directly through the portal.4. For distributor or export enquiries, please contact us directly via email for pricing, minimum order quantities, and shipping details.",
      category: "Shipping & Ordering"
    },
    {
      id: 9,
      question: "What is the subscription and cancellation policy?",
      answer: "Once you sign up for a subscription, your order will be shipped at the beginning of each month. For example, if you subscribe on the 5th of a month, your PayPal account will be charged on the 1st of the next month, and the order dispatched within three days after that. Three Bays You can cancel your subscription at any time via PayPal. Three Bays Please note that once a subscription is created, you cannot modify it (for example, switching from Still to Sparkling requires cancelling the existing subscription and creating a new one). Three Bays The subscription is managed entirely by you (the customer) — Three Bays does not have authority to make changes to your subscription.",
      category: "Shipping & Ordering"
    }
  ];

  const categories = ["All", "Common", "Water Sources & Quality", "Shipping & Ordering"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFaqs = selectedCategory === "All" 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-purple-900 text-white'
                : 'bg-gray-50 text-gray-700 '
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, index) => (
          <div
            key={faq.id}
            className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300"
          >
            <button
              className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
              onClick={() => toggleFAQ(index)}
            >
              <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  activeIndex === index ? 'transform rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`px-6 overflow-hidden transition-all duration-300 ${
                activeIndex === index ? 'max-h-96 pb-4' : 'max-h-0'
              }`}
            >
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Support */}
      <div className="mt-12 text-center p-6 bg-blue-50 rounded-lg">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Do you have any other questions?</h3>
        <p className="text-gray-600 mb-4">Didn’t find the answer you were looking for? Please contact our support team.</p>
        <button className="bg-purple-900  text-white font-medium py-2 px-6  transition-colors">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default FAQSection;