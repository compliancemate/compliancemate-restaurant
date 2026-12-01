
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "financial-planning"
);

const details = [
  {
    title: "CAPEX Planning",
    description:
      "Estimate interiors, civil work, kitchen equipment, refrigeration, furniture, signage and pre-opening expenses.",
  },
  {
    title: "Working Capital",
    description:
      "Plan initial inventory, rent, salaries, utilities, packaging, marketing and operating cash reserves.",
  },
  {
    title: "Revenue Projections",
    description:
      "Develop indicative revenue scenarios based on seating capacity, average billing and expected customer covers.",
  },
  {
    title: "Operating Cost Assessment",
    description:
      "Estimate recurring expenditure, including ingredients, manpower, rent, maintenance and utilities.",
  },
  {
    title: "Break-Even Analysis",
    description:
      "Assess the indicative sales levels required to cover fixed and variable operating costs.",
  },
  {
    title: "Budget Control",
    description:
      "Compare vendor quotations, prioritize essential expenditure and monitor planned versus committed costs.",
  },
];

const deliverables = [
  "Indicative project capital expenditure statement",
  "Working capital requirement assessment",
  "Monthly operating cost estimates",
  "Revenue scenario analysis",
  "Indicative break-even calculations",
  "Investment and budget planning recommendations",
];

const FinancialPlanning = () => {
  return (
    <ServiceDetails
      service={service}
      overview="Financial clarity is essential before establishing a restaurant or café. Compliance Mate helps entrepreneurs translate their business concept into a structured investment and operating plan, covering initial expenditure, working capital, revenue scenarios and budget control. Financial projections are indicative and depend on actual operating conditions."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default FinancialPlanning;
