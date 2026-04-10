export const STRIPE_LINKS = {
  premium:   "https://buy.stripe.com/4gM00i9yS48v1IRcybfbq00",
  proFull:   "https://buy.stripe.com/eVqbJ05iCawT2MVfKnfbq01",
  proBundle: "https://buy.stripe.com/00wbJ0h1kbAXfzHcybfbq02",
} as const;

export function goToCheckout(type: "premium" | "pro", isPremium: boolean) {
  if (type === "premium") {
    window.location.href = STRIPE_LINKS.premium;
  } else {
    window.location.href = isPremium ? STRIPE_LINKS.proBundle : STRIPE_LINKS.proFull;
  }
}
