/** One line of a statement the player investigates. */
export interface CasePayment {
  /** 1-based and in statement order; the server's answer key uses the same numbers. */
  id: number;
  /** Day shown when a statement covers more than one, e.g. "2 Dec". */
  day?: string;
  time: string;
  payee: string;
  /** What the bank can see about it: the clues. */
  detail: string;
  /** Rupees. */
  amount: number;
  /** Money coming in rather than going out. */
  credit?: true;
}

export interface CaseFile {
  title: string;
  /** Whose account it is, in a sentence. */
  customer: string;
  /** What is normal for them: the baseline every payment is judged against. */
  facts: readonly string[];
  payments: readonly CasePayment[];
}
