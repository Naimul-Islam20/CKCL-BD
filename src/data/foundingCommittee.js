import { PORTRAIT_IMAGES } from "@/data/stockImages";

const ROLES = [
  "President",
  "Vice President",
  "General Secretary",
  "Treasurer",
  "Joint Secretary",
  "Executive Member",
  "Executive Member",
  "Executive Member",
];

export const FOUNDING_COMMITTEE_MEMBERS = ROLES.map((role, index) => ({
  id: index + 1,
  name: "Committee Member",
  role,
  image: PORTRAIT_IMAGES[index],
}));
