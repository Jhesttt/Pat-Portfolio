import { Download } from "lucide-react";
import { Button, ButtonLink, type ButtonVariant } from "@/components/ui/button";
import { cv } from "@/content/links";

/** Downloads the CV, or shows a disabled "CV coming soon" until `cv.href` is set in src/content/links.ts. */
export function CvButton({ variant = "secondary" }: { variant?: ButtonVariant }) {
  const icon = <Download size={20} strokeWidth={2} />;
  if (cv.href) {
    return (
      <ButtonLink href={cv.href} variant={variant} icon={icon} download={cv.fileName}>
        Download CV
      </ButtonLink>
    );
  }
  return (
    <Button variant={variant} disabled icon={icon}>
      CV coming soon
    </Button>
  );
}
