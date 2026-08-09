import { Check } from "lucide-react";

type PricingCardProps = {
  title: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
};

export default function PricingCard({
  title,
  price,
  description,
  features,
  popular,
}: PricingCardProps) {
  return (
    <div
      className={`
        relative rounded-2xl border p-8
        ${
          popular
            ? "border-primary shadow-xl scale-105"
            : "border-border"
        }
      `}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm text-white">
          Most Popular
        </span>
      )}

      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-muted-foreground">
        {description}
      </p>

      <div className="mt-6">
        <span className="text-5xl font-bold">
          {price}
        </span>
        <span className="text-muted-foreground">
          /month
        </span>
      </div>

      <ul className="mt-8 space-y-4">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3"
          >
            <Check className="h-5 w-5" />
            {feature}
          </li>
        ))}
      </ul>

      <button
        className="
          mt-8 w-full rounded-xl
          bg-primary py-3 text-white
        "
      >
        Get Started
      </button>
    </div>
  );
}