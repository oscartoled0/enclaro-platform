export type MortgageInput = {
  principal: number;
  annualRatePct: number;
  years: number;
  monthlyExtraPayment?: number;
  upfrontFees?: number;
  monthlyLinkedCosts?: number;
};

export type MortgageResult = {
  monthlyPayment: number;
  totalInterest: number;
  totalPaid: number;
  months: number;
  effectiveMonthlyCost: number;
  schedule: Array<{ month: number; payment: number; interest: number; principal: number; balance: number }>;
};

/** Fixed-rate, monthly-payment amortisation. Inputs are nominal annual rate and monthly compounding. */
export function calculateMortgage(input: MortgageInput): MortgageResult {
  const { principal, annualRatePct, years } = input;
  if (!(principal > 0) || !(years > 0) || annualRatePct < 0 || !Number.isFinite(principal + annualRatePct + years)) {
    throw new Error('Invalid mortgage inputs');
  }
  const r = annualRatePct / 100 / 12;
  const plannedMonths = Math.round(years * 12);
  const payment = r === 0 ? principal / plannedMonths : principal * r / (1 - Math.pow(1 + r, -plannedMonths));
  const extra = Math.max(0, input.monthlyExtraPayment ?? 0);
  const linked = Math.max(0, input.monthlyLinkedCosts ?? 0);
  const fees = Math.max(0, input.upfrontFees ?? 0);
  let balance = principal;
  let totalInterest = 0;
  let totalPaid = fees;
  const schedule: MortgageResult['schedule'] = [];
  for (let month = 1; month <= plannedMonths && balance > 0.005; month++) {
    const interest = balance * r;
    const principalPart = Math.min(balance, Math.max(0, payment - interest) + extra);
    const actualPayment = interest + principalPart;
    balance = Math.max(0, balance - principalPart);
    totalInterest += interest;
    totalPaid += actualPayment + linked;
    schedule.push({ month, payment: actualPayment, interest, principal: principalPart, balance });
  }
  return {
    monthlyPayment: payment,
    totalInterest,
    totalPaid,
    months: schedule.length,
    effectiveMonthlyCost: payment + linked,
    schedule,
  };
}

export function formatEUR(value: number, locale = 'es-ES'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}
