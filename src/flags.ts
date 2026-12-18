import { flag } from "flags/next";
import { vercelAdapter } from "@flags-sdk/vercel";

export const enableOnboarding = flag({
  key: "enable-onboarding",
  adapter: vercelAdapter(),
  defaultValue: false,
  description: "Off = no new signups sitewide",
});
