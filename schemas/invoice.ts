import { z } from "zod";
export const invoiceSchema = z.object({type:z.string(),status:z.string(),currency:z.string().length(3),items:z.array(z.object({description:z.string().min(1),qty:z.string(),unit:z.string().min(1),netUnit:z.string(),taxRate:z.string()}))});
