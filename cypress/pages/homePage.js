import { agodaLocators } from "../locators/agodaLocators";

const pickDate = () => {
  // --- 1. Kalkulasi Tanggal "Besok" ---
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  // --- 2. Format tanggal ke "YYYY-MM-DD" ---
  const year = tomorrow.getFullYear();
  // .getMonth() (0-11), jadi +1. .padStart(2, '0') untuk '09', '10', '11', '12'
  const month = (tomorrow.getMonth() + 1).toString().padStart(2, "0");
  const day = tomorrow.getDate().toString().padStart(2, "0");

  // Gabungkan menjadi string format YYYY-MM-DD
  return `${year}-${month}-${day}`;
};

const homePage = {
  searchForm(flyingFrom, flyingTo) {
    const departureDate = pickDate();

    cy.xpath(agodaLocators.flight).click();
    cy.xpath(agodaLocators.flyingFrom).type(flyingFrom);
    cy.xpath(agodaLocators.airportList).click();
    cy.xpath(agodaLocators.flyingTo).type(flyingTo);
    cy.xpath(agodaLocators.airportList).click();
    cy.xpath(agodaLocators.date(departureDate)).click();

    cy.get("body").click({ force: true });

    cy.xpath(agodaLocators.buttonSearch).click();
  },
};

export default homePage;
