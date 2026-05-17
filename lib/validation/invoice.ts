import type { Invoice, ValidationMessage } from "@/types/invoice";
export function validateInvoice(invoice: Invoice): ValidationMessage[] {
  const out: ValidationMessage[] = [];
  if (!invoice.sellerName) out.push({severity:"error",code:"SELLER_NAME_MISSING",field_path:"seller.name",message:"Verkäufername fehlt",recommendation:"Verkäuferdaten ergänzen",blocking:true,source:"internal"});
  if (!invoice.customerName) out.push({severity:"error",code:"BUYER_NAME_MISSING",field_path:"buyer.name",message:"Käufername fehlt",recommendation:"Käuferdaten ergänzen",blocking:true,source:"internal"});
  if (invoice.buyerType === "public" && !invoice.leitwegId) out.push({severity:"error",code:"B2G_LEITWEG_MISSING",field_path:"buyer.leitweg_id",message:"Leitweg-ID fehlt",recommendation:"Leitweg-ID eintragen",blocking:true,source:"internal"});
  if (invoice.type === "pdf") out.push({severity:"warning",code:"PDF_NOT_EINVOICE",field_path:"type",message:"PDF ist keine E-Rechnung",recommendation:"XRechnung oder ZUGFeRD verwenden",blocking:false,source:"internal"});
  return out;
}
