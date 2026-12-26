import { getRates } from "./rates";
import type { Rates } from "./rates-types";

export async function loadRates(): Promise<Rates | null> {
  try {
    return await getRates();
  } catch {
    return null;
  }
}
