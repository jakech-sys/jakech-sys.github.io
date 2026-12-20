import { site } from "./site";
import { portfolioAssets } from "./assets";
import { education } from "./education";

export const profile = {
  name: "John AKECH",
  headline: "Infrastructure Engineering | Cloud & Distributed Systems | Intelligent Systems",
  get university() {
    return education[0]?.university ?? "";
  },
  get degree() {
    return education[0]?.degree ?? "";
  },
  get track() {
    return education[0]?.track ?? "";
  },
  get graduation() {
    return education[0]?.graduation ?? 0;
  },
  location: "Kigali, Rwanda",
  availability:
    "Open to Summer 2027 internship opportunities in infrastructure, cloud, and DevOps engineering",
  github: "https://github.com/jakech-sys",
  linkedin: "https://www.linkedin.com/in/john-akech/",
  siteUrl: site.url,
  email: "johnakec12@gmail.com",
  resumePdf: "",
  photo: portfolioAssets.portrait,
  githubLabel: "github.com/jakech-sys",
  linkedinLabel: "linkedin.com/in/john-akech",
  portraitCaption: "MSIT · CMU AFRICA",
  get degreeAbbreviation() {
    return education[0]?.abbreviation ?? "";
  },
};

// Compatibility export; edit skills.ts for technical focus areas.
export { focusAreas } from "./skills";
