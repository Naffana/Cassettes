// app/lib/calc.ts
import { CassetteKind } from "../lib/definitions";

export type CalcInputNull = {
  B: number | null;
  H: number | null;
};

export type RangeResult = {
  Xmin: number;
  Xmax: number;
};

export function calcRange(
  type: CassetteKind,
  input: CalcInputNull,
): RangeResult | null {
  const { B, H } = input;
  switch (type) {
   
    case 'slim': {
    if (B == null || H == null) return null;
      const hyp = Math.sqrt(B * B + H * H);
      const X1 = (hyp - 0.40) / 25.4;
      const X2 = (hyp - 0.20) / 25.4;
      return {
        Xmin: Number(X1.toFixed(3)),
        Xmax: Number(X2.toFixed(3)),
      };
    }
    case 'round': {
    if (B == null || H == null) return null;
      const hyp = Math.sqrt(B * B + H * H);
      const X1 = (hyp - 0.45) / 25.4;
      const X2 = (hyp - 0.20) / 25.4;
      return {
        Xmin: Number(X1.toFixed(3)),
        Xmax: Number(X2.toFixed(3)),
      };
    }
    case 'slot': {
         if (H == null) return null;
      const X1 = H - 0.40;
      const X2 = H - 0.20;
      return {
        Xmin: Number(X1.toFixed(3)),
        Xmax: Number(X2.toFixed(3)),
      };
    }
    default:
      return null;
  }
}