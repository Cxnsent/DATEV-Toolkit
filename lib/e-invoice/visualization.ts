export function semanticSummary(xml:string){return { length: xml.length, kind: xml.includes("Invoice") ? "invoice" : "unknown"};}
