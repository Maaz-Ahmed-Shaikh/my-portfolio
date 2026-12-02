import { toast } from "sonner";
import { PROFILE } from "../../data/content";

export const downloadResume = async () => {
  try {
    const res = await fetch(PROFILE.resume, { method: "HEAD" });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.includes("pdf")) throw new Error("missing");
    const a = document.createElement("a");
    a.href = PROFILE.resume;
    a.download = "Maaz_Ahmed_Shaikh_Resume.pdf";
    a.click();
  } catch {
    toast("Resume is being updated", { description: `Email ${PROFILE.email} and I'll send it right away.` });
  }
};
