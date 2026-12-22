import { provide, scenario } from "./scenario";

provide("SEAL_E2E_SECOND_REPO", "seal-e2e-settling-second");

export const config = scenario("seal-e2e-settling", "settling-in");
