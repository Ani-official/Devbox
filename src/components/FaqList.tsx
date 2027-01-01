import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y border-y">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex list-none items-center justify-between gap-6 py-4 font-medium">
            {item.q}
            <Plus
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[42em] pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
