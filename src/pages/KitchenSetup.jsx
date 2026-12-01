
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "kitchen-setup"
);

const details = [
  {
    title: "Chef Selection",
    description:
      "Assist with chef shortlisting, culinary skill assessment and suitability for the proposed menu.",
  },
  {
    title: "Manpower Planning",
    description:
      "Define kitchen hierarchy, service staffing, job responsibilities and operational manpower requirements.",
  },
  {
    title: "Commercial Kitchen Layout",
    description:
      "Support planning of preparation areas, cooking stations, storage, washing and kitchen workflow.",
  },
  {
    title: "Equipment Selection",
    description:
      "Identify suitable cooking equipment, refrigeration, storage and food preparation systems.",
  },
  {
    title: "Standard Operating Procedures",
    description:
      "Develop practical procedures for purchasing, receiving, preparation, service, cleaning and daily reporting.",
  },
  {
    title: "Operational Training",
    description:
      "Coordinate team training and readiness assessments for consistent kitchen and service operations.",
  },
];

const deliverables = [
  "Chef and manpower requirement assessment",
  "Kitchen layout recommendations",
  "Commercial kitchen equipment requirements",
  "Staffing structure and role definitions",
  "Operational checklists and SOP framework",
  "Kitchen readiness and training support",
];

const KitchenSetup = () => {
  return (
    <ServiceDetails
      service={service}
      overview="An efficient kitchen and capable operating team are essential for delivering consistent dining experiences. Compliance Mate assists restaurant owners with chef selection, manpower planning, kitchen layout, equipment requirements and practical operating systems aligned with the proposed menu and business format."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default KitchenSetup;
