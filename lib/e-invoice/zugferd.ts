export type ZugferdExportResult = {xml:string;pdfa3Embedded:boolean;warning?:string};
export function prepareZugferd(xml:string): ZugferdExportResult { return { xml, pdfa3Embedded:false, warning:"ZUGFeRD-XML vorbereitet, Hybrid-PDF noch nicht vollständig erzeugt" }; }
