import { Link } from "react-router-dom";

export type RelatedLink = { label: string; to: string };

/** Tool and guide links that close a page, side by side from tablet width up. */
export default function RelatedLinks({ tools, guides }: { tools: RelatedLink[]; guides: RelatedLink[] }) {
  if (!tools.length && !guides.length) return null;
  return (
    <section className="mt-14 grid gap-8 sm:grid-cols-2">
      <LinkList title="Try the tools" links={tools} />
      <LinkList title="Related guides" links={guides} />
    </section>
  );
}

function LinkList({ title, links }: { title: string; links: RelatedLink[] }) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="flex items-center py-1.5 text-[0.9375rem] text-brand underline-offset-4 hover:underline pointer-coarse:min-h-11"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
