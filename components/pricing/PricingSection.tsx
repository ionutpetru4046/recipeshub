import PricingCard from "./PricingCard";

const plans = [
  {
    title: "Free",
    price: "€0",
    description: "Start discovering recipes.",
    features: [
      "Browse recipes",
      "Search recipes",
      "Recipe details",
      "Categories",
    ],
  },
  {
    title: "Pro",
    price: "€4.99",
    description: "Perfect for everyday meal planning.",
    popular: true,
    features: [
      "Unlimited favorites",
      "Weekly meal planner",
      "Shopping list",
      "Nutrition insights",
      "Priority support",
    ],
  },
  {
    title: "Premium",
    price: "€9.99",
    description: "For power users.",
    features: [
      "AI meal plans",
      "AI recipe suggestions",
      "Nutrition tracking",
      "Exports",
      "Early access",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold">
            Simple Pricing
          </h2>

          <p className="mt-4 text-muted-foreground">
            Choose the perfect plan for your cooking journey.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              key={plan.title}
              {...plan}
            />
          ))}
        </div>
      </div>
    </section>
  );
}