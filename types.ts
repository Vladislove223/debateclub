export type QA = { question: string; answer: string; };
export type Evidence = { claim: string; sources: string[] };

export type DebateResult = {
  motion: string;
  openings: { pro: string; con: string; };
  rebuttals: { pro: string; con: string; };
  cross_examination: { pro_to_con: QA[]; con_to_pro: QA[]; };
  closings: { pro: string; con: string; };
  evidence_cards: { pro: Evidence[]; con: Evidence[] };
  feedback: {
    logic: number; evidence: number; clarity: number; civility: number;
    notes: string[]; improvements: string[];
    verdict: 'pro' | 'con' | 'draw';
  }
};
