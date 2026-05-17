import type { ValidationMessage } from "@/types/invoice";
export function internalValidationBanner(messages: ValidationMessage[]) { return messages.some(m=>m.blocking) ? "blocking" : "ok"; }
