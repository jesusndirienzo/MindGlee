import FooterNavbar from "@/components/layout/footerNavbar";
import { MoodTrigger } from "@/components/mood-selector/MoodTrigger";

export default function Journey() {
  return (
    <div>
      <MoodTrigger />
      <h1 className="text-3xl font-bold">Display journey page</h1>
      <FooterNavbar />
    </div>
  );
}
