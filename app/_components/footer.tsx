import { CigaretteIcon, CoffeeIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/config";

export const Footer = () => (
  <footer className="text-muted-foreground mx-auto w-full max-w-2xl p-4 text-center text-sm">
    <Badge
      className="shimmer text-muted-foreground [a]:hover:text-foreground"
      render={
        <a href={siteConfig.links.footer} rel="noopener" target="_blank" />
      }
      variant="outline"
    >
      Built by ftrdth with lots of{" "}
      <CoffeeIcon
        aria-hidden="true"
        className="inline size-4 align-text-bottom"
      />
      <span className="sr-only">coffee</span> and{" "}
      <CigaretteIcon
        aria-hidden="true"
        className="inline size-4 align-text-bottom"
      />
      <span className="sr-only">cigarettes</span>
    </Badge>
  </footer>
);
