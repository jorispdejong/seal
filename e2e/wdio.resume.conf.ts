import { scenario, shortenPlaintextLifetime } from "./scenario";

shortenPlaintextLifetime();

export const config = scenario("seal-e2e-resume5", "resume-after-expiry");
