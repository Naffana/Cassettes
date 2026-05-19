export type CassettesType = {
    id: string;
    type: CassetteKind;
    diagX: string;
    sizeY: number;
    name: string;
    fence: string;
    press: string;
    strut: string;
};

export type CassetteKind = 'slim' | 'round' | 'slot';

export type SizeCassettes = {sizeY: number};

export const linksDB: {type: CassetteKind; name: string; href: string; span: string; model: string;}[]=[
  { type: 'slim', name: 'ТОНКИЕ КРУГЛЫЕ КАССЕТЫ', span:'◎', model:'LGTM-6110-CE', href:'/db/slim', },
  { type: 'round', name: 'КРУГЛЫЕ КАССЕТЫ', span:'●', model:'LGTM-4000-CE', href:'/db/round',  },
  { type: 'slot', name: 'ЩЕЛЕВЫЕ КАССЕТЫ', span:'▌', model:'LGTM-4000-CE', href:'/db/slot',  },
];

export function getCassetteTypeName(type: CassetteKind): string {
  const item = linksDB.find((x) => x.type === type);
  return item?.name ?? type;
}

export const links: {name: string; href: string; span: string; model: string; math: string}[] = [
  { name: 'ТОНКИЕ КРУГЛЫЕ КАССЕТЫ', span:'◎', model:'LGTM-6110-CE', math:'(√(B²+H²)-0.40)/25.4 ≤ X ≤ (√(B²+H²)-0.2)/25.4', href: '/slimCassettes'},
  { name: 'КРУГЛЫЕ КАССЕТЫ', span:'●', model:'LGTM-4000-CE', math:'(√(B²+H²)-0.45)/25.4 ≤ X ≤ (√(B²+H²)-0.2)/25.4', href: '/roundCassettes'},
  {name: 'ЩЕЛЕВЫЕ КАССЕТЫ', span:'▌', model:'LGTM-4000-CE', math:'H - 0.4 ≤ X ≤ H - 0.2', href: '/slotCassettes'},
];
