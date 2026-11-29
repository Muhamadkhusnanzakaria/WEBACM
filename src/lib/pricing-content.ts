import { addOns, pricingGroups, pricingTerms, pricingValidity } from "@/data/pricing";
import type { PricingGroup } from "@/types";

export async function getPricingGroups(): Promise<PricingGroup[]> {
  return pricingGroups;
}

export async function getPricingByService(serviceSlug: string): Promise<PricingGroup[]> {
  return pricingGroups.filter((g) => g.serviceSlug === serviceSlug);
}

export async function getPricingExtras() {
  return { addOns, terms: pricingTerms, validity: pricingValidity };
}