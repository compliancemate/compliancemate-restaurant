
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "restaurant-launch"
);

const details = [
  {
    title: "Pre-Opening Coordination",
    description:
      "Track fit-out progress, equipment installation and operational readiness before opening.",
  },
  {
    title: "Vendor Onboarding",
    description:
      "Coordinate ingredient suppliers, equipment vendors and essential operational service providers.",
  },
  {
    title: "Menu Trials",
    description:
      "Support recipe trials, portion verification, preparation consistency and final menu refinements.",
  },
  {
    title: "Team Training",
    description:
      "Prepare kitchen and service staff through operational checklists and trial service procedures.",
  },
  {
    title: "Soft Launch",
    description:
      "Support trial restaurant operations, guest feedback collection and service performance assessment.",
  },
  {
    title: "Final Handover",
    description:
      "Review corrective actions and operational readiness before the formal opening.",
  },
];

const deliverables = [
  "Pre-opening operational checklist",
  "Vendor and supplier readiness review",
  "Menu trial and refinement support",
  "Staff training coordination",
  "Soft launch assessment",
  "Opening-day readiness and handover support",
];

const RestaurantLaunch = () => {
  return (
    <ServiceDetails
      service={service}
      overview="A successful restaurant opening requires coordination across interiors, equipment, suppliers, culinary development and staffing. Compliance Mate supports entrepreneurs through pre-opening preparations, trial service, guest feedback and final operational readiness."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default RestaurantLaunch;
