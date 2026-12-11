import { SITE } from "@/lib/site";

/** Missing key: not answered yet. */
export type Answers = Record<string, string | undefined>;

export type Step = {
  id: "name" | "address" | "issue";
  label: string;
  question: string;
  placeholder: string;
  autoComplete: string;
  maxLength: number;
};

export const GREETING =
  "Assalam o Alaikum! Welcome to Onyx Pest Management. I will ask a few questions for your quote.";

export const STEPS: Step[] = [
  { id: "name", label: "Name", question: "What is your name?", placeholder: "Your name", autoComplete: "name", maxLength: 100 },
  { id: "address", label: "Address", question: "What is your address, with area?", placeholder: "House / street / area", autoComplete: "street-address", maxLength: 300 },
  { id: "issue", label: "Issue", question: "What is the pest issue?", placeholder: "e.g. cockroaches in the kitchen", autoComplete: "off", maxLength: 300 },
];

/** Quick choices for pages that let the visitor pick a pest before chatting. */
export const PESTS = ["Termite", "Cockroach", "Bed bug", "Mosquito", "Rodent", "Ant", "Fly", "Lizard", "Not sure"];

export function whatsappUrl(answers: Answers) {
  const lines = STEPS.map((step) => `${step.label}: ${answers[step.id]}`);
  const message = ["*New Pest Control Request*", ...lines].join("\n");
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
