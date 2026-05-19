import { SCHEMA_LD_JSON } from "@/lib/schema-ld";

export default function Schema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: SCHEMA_LD_JSON }}
    />
  );
}
