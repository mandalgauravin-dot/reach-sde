import type { Resource } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Star } from "lucide-react";

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
      <Card className="h-full transition-colors group-hover:border-foreground/20">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{resource.type}</Badge>
            <Badge variant="secondary">{resource.provider}</Badge>
            {resource.free ? (
              <Badge className="border-0 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">Free</Badge>
            ) : (
              <Badge variant="secondary">Paid</Badge>
            )}
            {resource.recommended && (
              <span className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
                <Star className="h-3 w-3 fill-current" /> Recommended
              </span>
            )}
          </div>
          <CardTitle className="pt-2 text-base">{resource.title}</CardTitle>
          {resource.description && <CardDescription>{resource.description}</CardDescription>}
        </CardHeader>
        <CardContent>
          <span className="inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground">
            Open resource <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </CardContent>
      </Card>
    </a>
  );
}

export function ResourceComingSoon() {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="text-base text-muted-foreground">Resource coming soon</CardTitle>
        <CardDescription>No verified link for this yet. Use the recommended resources in this section.</CardDescription>
      </CardHeader>
    </Card>
  );
}
