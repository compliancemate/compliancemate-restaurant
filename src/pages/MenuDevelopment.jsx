
import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import services from "../data/services";

const service = services.find(
  (item) => item.slug === "menu-development"
);

const details = [
  {
    title: "Menu Engineering",
    description:
      "Develop menu categories and dishes suited to your target customers and restaurant format.",
  },
  {
    title: "Signature Dish Development",
    description:
      "Support the development of distinctive culinary offerings aligned with the restaurant concept.",
  },
  {
    title: "Recipe Standardization",
    description:
      "Define ingredient quantities, preparation methods, cooking procedures and plating guidelines.",
  },
  {
    title: "Food Costing",
    description:
      "Estimate ingredient costs and assess appropriate portion sizes and menu pricing.",
  },
  {
    title: "Ingredient Sourcing",
    description:
      "Identify potential suppliers, purchasing specifications and seasonal ingredient availability.",
  },
  {
    title: "Quality & Consistency",
    description:
      "Develop preparation checklists and quality standards for consistent food production.",
  },
];

const deliverables = [
  "Structured restaurant menu",
  "Standardized recipe cards",
  "Ingredient and portion specifications",
  "Indicative per-dish food costing",
  "Menu pricing recommendations",
  "Food preparation and quality guidelines",
];

const MenuDevelopment = () => {
  return (
    <ServiceDetails
      service={service}
      overview="A well-developed menu balances customer experience, culinary creativity, kitchen practicality and food costs. Compliance Mate supports restaurant owners in developing distinctive menus, standardized recipes and practical sourcing strategies suited to their business format."
      details={details}
      deliverables={deliverables}
    />
  );
};

export default MenuDevelopment;
