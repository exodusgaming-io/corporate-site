import { CtaBand } from "@/components/blocks/CtaBand";
import { Button } from "@/components/ui/Button";
import type { Site } from "@/lib/site";

// "Come and talk to us" above the footer: on every page except Contact, and on the 404.
export function ClosingCta({ site }: { site: Site }) {
  const t = site.dictionary;
  return (
    <CtaBand
      title={t.cta.title}
      text={t.cta.text}
      actions={
        <>
          <Button href="#demo">{t.bookDemo}</Button>
          <Button href={site.href("/contact/")} variant="outline">
            {t.cta.message}
          </Button>
        </>
      }
    />
  );
}
