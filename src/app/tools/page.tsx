import { DateConverterTool } from "@/components/DateConverterTool";

export const metadata = {
  title: "B.S. ↔ A.D. Date Converter & Roman→Nepali Tool — OpenNivedan",
  description:
    "100% offline Bikram Sambat to Gregorian date converter and Romanized Nepali to Devanagari Unicode transliterator.",
};

export default function ToolsPage() {
  return <DateConverterTool />;
}
