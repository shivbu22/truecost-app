export const SAMPLE_INPUT = `Loan Amount: ₹50,000
Annual Interest Rate: 18% (reducing balance method)
Processing Fee: 2% of loan amount (deducted upfront)
Tenure: 12 months
Late Payment Fee: ₹500 per missed EMI
Prepayment Penalty: 3% of outstanding principal if closed before 6 months
Loan Insurance: ₹1,200 (mandatory, non-refundable)
GST: 18% applicable on all fee components
Bounce Charge: ₹350 per returned cheque/failed auto-debit
Annual Maintenance Charge: ₹250
Default Policy: Default on this agreement triggers a cross-default on all associated accounts with this lender.
Dispute Resolution: Any legal disputes are strictly subject to mandatory binding arbitration waiving class-action rights.
Tax Liability: Borrower is strictly liable for applicable TDS and stamp duties without reduction in principal repayment.`;

export const SAMPLE_RESULT = {
  summary: "This is a ₹50,000 personal loan at 18% reducing balance interest over 12 months. While the stated rate seems moderate, hidden charges including mandatory insurance (₹1,200), processing fee (₹1,000 + GST), and multiple penalty clauses push the effective cost significantly higher. Furthermore, severe structural legal risks like cross-default and mandatory arbitration heavily favor the lender.",
  total_cost: {
    principal: 50000,
    interest: 5014,
    fees: 3068,
    grand_total: 58082,
    currency: "INR"
  },
  hidden_charges: [
    { name: "Processing Fee (2% + 18% GST)", amount: 1180, when: "Deducted upfront from disbursement" },
    { name: "Loan Insurance", amount: 1200, when: "Mandatory, non-refundable, charged upfront" },
    { name: "GST on Insurance", amount: 216, when: "18% GST on insurance premium" },
    { name: "Annual Maintenance Charge + GST", amount: 295, when: "Charged annually" },
    { name: "Late Payment Fee", amount: 500, when: "Per missed EMI installment" },
    { name: "Bounce Charge", amount: 350, when: "Per returned cheque/failed auto-debit" },
    { name: "Prepayment Penalty", amount: 0, when: "3% of outstanding if closed before 6 months" }
  ],
  risk_level: "High",
  risk_reasons: [
    "7 hidden charges detected (threshold: 3+), triggering High risk classification",
    "Effective APR is ~28.4% when all upfront fees are included (threshold: 24%)",
    "[Cross-Default Checked]: A missed payment will automatically place your other accounts with this lender in default status.",
    "[Arbitration Warning]: You are waiving your rights to sue the lender in a court of law or join class action lawsuits.",
    "Processing fee of ₹1,180 (with GST) is deducted upfront, reducing actual disbursement to ₹48,820",
    "Mandatory non-refundable insurance adds ₹1,416 (with GST) to total cost"
  ],
  emi: 4583,
  tenure_months: 12,
  warnings: [
    "GST of 18% applies to ALL fee components — processing fee, insurance, maintenance charge",
    "[Tax Implications]: The borrower is unilaterally responsible for bearing all TDS (Tax Deducted at Source) and stamp duty costs.",
    "[Variable Rate Stress Test]: If this 18% floats up matching historical repo hikes, your max EMI could surge by up to 14%.",
    "Insurance is non-refundable even if loan is closed early — you cannot recover ₹1,200",
    "Actual loan disbursed is only ₹48,820 after upfront deductions, but interest is charged on ₹50,000"
  ]
};
