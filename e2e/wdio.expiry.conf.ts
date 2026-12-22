import { scenario, shortenPlaintextLifetime } from "./scenario";

shortenPlaintextLifetime();

export const config = scenario("seal-e2e-expiry", "plaintext-expiry");
