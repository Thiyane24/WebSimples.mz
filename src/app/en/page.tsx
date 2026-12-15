import { Site } from "@/components/Site";
import { getContent } from "@/content/site";

export default function EnglishHomePage() {
  return <Site locale="en" c={getContent("en")} />;
}
