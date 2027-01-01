import { Helmet } from "@/lib/helmet";
import { useLocation } from "react-router-dom";

const SITE = "https://devbox-gamma.vercel.app";

type PageMetaProps = {
  title?: string;
  description?: string;
  canonicalPath?: string;
  robots?: string;
  /** Path of a 1200 x 630 image in public/, shown when the page is shared. */
  image?: string;
  schema?: Record<string, unknown>;
  noindexQueryParams?: boolean;
};

export default function PageMeta({
  title,
  description,
  canonicalPath,
  robots,
  image = "/preview.png",
  schema,
  noindexQueryParams = true,
}: PageMetaProps) {
  const location = useLocation();
  const hasQueryString = Boolean(location.search);
  const canonicalUrl = canonicalPath
    ? `${SITE}${canonicalPath}`
    : "";
  const imageUrl = `${SITE}${image}`;
  const shouldNoindex = noindexQueryParams && hasQueryString;

  return (
    <Helmet>
      {title ? <title>{title}</title> : null}
      {description ? <meta name="description" content={description} /> : null}
      {canonicalPath ? <link rel="canonical" href={canonicalUrl} /> : null}
      <meta name="robots" content={robots ?? (shouldNoindex ? "noindex,follow" : "index,follow")} />
      {title ? <meta property="og:title" content={title} /> : null}
      {description ? <meta property="og:description" content={description} /> : null}
      {canonicalPath ? <meta property="og:url" content={canonicalUrl} /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {title ? <meta name="twitter:title" content={title} /> : null}
      {description ? <meta name="twitter:description" content={description} /> : null}
      <meta name="twitter:image" content={imageUrl} />
      {schema ? (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      ) : null}
    </Helmet>
  );
}
