import { Site } from "@/components/Site";
import { getContent } from "@/content/site";

export default function HomePage() {
  return <Site locale="pt" c={getContent("pt")} />;
}
