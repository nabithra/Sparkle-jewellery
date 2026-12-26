export type GoldHistory = {
  date: string;
  gold24: number;
  gold22: number;
  gold24Change: number | null;
  gold22Change: number | null;
};

export type SilverHistory = {
  date: string;
  silverKg: number;
  silverKgChange: number | null;
};

export type IbjaRates = {
  date: string;
  session: string;
  gold24: number | null;
  gold22: number;
  gold18: number | null;
  silverGram: number;
  silverKg: number;
  attribution: string;
};

export type Rates = {
  city: string;
  source: string;
  sourceUrl: string;
  updatedAt: string;
  rateDate: string | null;
  istDate: string;
  unitNote: string;
  gold: {
    k24: number;
    k22: number;
    k18: number;
    k24Change: number | null;
    k22Change: number | null;
    history: GoldHistory[];
  };
  silver: {
    gram: number;
    kg: number;
    kgChange: number | null;
    history: SilverHistory[];
  };
  ibja: IbjaRates | null;
  stale: boolean;
  error?: string;
};
