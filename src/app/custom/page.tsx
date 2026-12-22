import { CustomNivedanBuilder } from "@/components/CustomNivedanBuilder";

export const metadata = {
  title: "खुला निवेदन जेनेरेटर (Custom Nepali Nivedan Builder) — OpenNivedan",
  description:
    "Write any custom formal Nepali Unicode application letter (electricity, water, ward complaint, bank, school, office) with live A4 preview, PDF print, WhatsApp share, and .docx export.",
};

export default function CustomPage() {
  return <CustomNivedanBuilder />;
}
