import { agodaLocators } from "../locators/agodaLocators";

const detailBookingPage = {
  fillContactDetails(firstName, lastName, email, country, phoneNumber) {
    cy.xpath(agodaLocators.contactDetails.firstName)
      .should("be.visible")
      .type(firstName);
    cy.xpath(agodaLocators.contactDetails.lastName).type(lastName);
    cy.xpath(agodaLocators.contactDetails.email).type(email);

    cy.xpath(agodaLocators.contactDetails.country).click();
    cy.xpath(agodaLocators.contactDetails.search)
      .should("be.visible")
      .type(country);
    cy.xpath(agodaLocators.contactDetails.listCountry)
      .contains("Indonesia")
      .click();
    cy.get("body").click({ force: true });

    cy.xpath(agodaLocators.contactDetails.codeNumber).click();
    cy.xpath(agodaLocators.contactDetails.search)
      .should("be.visible")
      .type(country);
    cy.xpath(agodaLocators.contactDetails.listCountry)
      .contains(country)
      .click();
    cy.get("body").click({ force: true });

    cy.xpath(agodaLocators.contactDetails.phoneNumber).type(phoneNumber);
  },

  fillPassengerData(firstName, lastName, day, month, year, country) {
    cy.xpath(agodaLocators.passenger.passenggerGender).first().check().click()
    cy.xpath(agodaLocators.passenger.firstMiddleName)
      .should("be.visible")
      .type(firstName);
    cy.xpath(agodaLocators.passenger.lastName).type(lastName);

    // Simpan nama lengkap penumpang sebagai alias untuk verifikasi nanti
    const fullName = `${firstName} ${lastName}`;
    cy.wrap(fullName).as("expectedPassengerName");

    cy.xpath(agodaLocators.passenger.day).type(day);
    cy.xpath(agodaLocators.passenger.month).click();
    cy.xpath(agodaLocators.passenger.listMonth)
      .should("be.visible")
      .contains(month)
      .click();
    cy.xpath(agodaLocators.passenger.year).type(year);

    cy.xpath(agodaLocators.passenger.nasionality).click();
    cy.xpath(agodaLocators.passenger.search).should("be.visible").type(country);
    cy.xpath(agodaLocators.passenger.listNasionality).contains(country).click();

    // Get Data
    cy.xpath(agodaLocators.passenger.priceCard).should("be.visible");
    cy.xpath(agodaLocators.passenger.price)
      .last()
      .invoke("text")
      .as("expectedPrice");

    cy.get("@expectedPrice").should("not.be.empty");

    // Travel Protection
    cy.xpath(agodaLocators.passenger.travelProtection.no)
      .should("be.visible")
      .click();

    // Button Continue
    cy.xpath(agodaLocators.passenger.buttonContinuePayment).click();

    //pop up modal
    cy.xpath(agodaLocators.buttonNoThanks).click();
  },
};
export default detailBookingPage;
