// GitHub Pages has no image optimiser. Serve the original file, prefixed with
// the base path, which next/image does not add on its own in a static export.
export default function pagesImageLoader({ src, width }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}
