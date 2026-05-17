import type { EN16931Model } from "./en16931";
export function toXRechnungXml(model: EN16931Model){
  const esc = (v:string)=>v.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  return `<Invoice><ID>${esc(model.invoiceNumber ?? "DRAFT")}</ID><IssueDate>${esc(model.issueDate ?? "")}</IssueDate></Invoice>`;
}
