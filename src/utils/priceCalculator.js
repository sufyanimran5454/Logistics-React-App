export function calculatePrice(weight, deliveryType="Standard", category="Parcel") {
  const base = 220, perKg = 85, expressMultiplier = deliveryType === "Express" ? 1.65 : 1;
  const categoryFee = category === "Documents" ? 30 : category === "Fragile" ? 120 : 0;
  return Math.round((base + Math.max(0.5, Number(weight)||0) * perKg + categoryFee) * expressMultiplier);
}