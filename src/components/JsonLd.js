/**
 * JSON-LD block. The payload is site content, with angle brackets escaped.
 * @param {{data: object}} props
 * @return {import('react').ReactElement}
 */
export default function JsonLd({data}) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{__html: json}}
    />
  );
}
