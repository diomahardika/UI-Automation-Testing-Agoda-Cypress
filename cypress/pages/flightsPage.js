import { agodaLocators } from "../locators/agodaLocators";

const flightsPage = {
  filterFlight() {
    // Tunggu kartu pertama terlihat (Ini sudah benar)
    cy.xpath(agodaLocators.flightCardDetail).first().should("be.visible");

    // 1. Lakukan SORTING (Ini sudah benar)
    cy.xpath(agodaLocators.sortBy)
      .should("be.visible")
      .and("be.enabled")
      .click();
    cy.xpath(agodaLocators.listSortBy)
      .should("be.visible")
      .contains("Earliest first")
      .click();


    cy.wait(2000);

    // 2. Langsung cari kartu PERTAMA yang berisi teks "Malaysia Airlines"
    // Kita gunakan .filter() untuk menyaring dari semua kartu
    const targetCard = cy.xpath(agodaLocators.flightCardDetail)
                         .filter(':contains("Malaysia Airlines")')
                         .first();

    // 3. Ambil data dari kartu spesifik tersebut SEBELUM mengklik
    targetCard.within(() => {
      cy.xpath(`.${agodaLocators.departureTime}`)
        .invoke("text")
        .then((departureTime) => {
          cy.wrap(departureTime.trim()).as("departureTime");
        });

      cy.xpath(`.${agodaLocators.arrivalTime}`)
        .invoke("text")
        .then((arrivalTime) => {
          cy.wrap(arrivalTime.trim()).as("arrivalTime");
        });
    }); // .within() selesai

    // 4. Lakukan klik untuk navigasi (HANYA pada kartu yang sudah kita temukan)
    targetCard.click();
    cy.xpath(agodaLocators.buttonBook).should("be.visible").click();
  },
};

export default flightsPage;