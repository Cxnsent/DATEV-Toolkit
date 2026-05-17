import Decimal from "decimal.js";
import { money } from "@/lib/decimal/money";
export function calcItemGross(netUnit:string, qty:string, taxRate:string){const net=money(new Decimal(netUnit).mul(qty));const tax=money(net.mul(taxRate).div(100));return {net:net.toFixed(2),tax:tax.toFixed(2),gross:money(net.add(tax)).toFixed(2)};}
