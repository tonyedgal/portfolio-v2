export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // escaping < keeps a string in the data from closing the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
