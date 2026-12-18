import { Award, Briefcase, GraduationCap, Wrench, type LucideIcon } from "lucide-react";
import type { MilestoneKind } from "@/content/about";

/** One icon per kind of milestone, shared by the Home journey and the About timeline. */
export const milestoneIcons: Record<MilestoneKind, LucideIcon> = {
  education: GraduationCap,
  training: Wrench,
  certification: Award,
  work: Briefcase,
};
