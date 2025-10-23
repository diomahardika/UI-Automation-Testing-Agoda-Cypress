import homePage from "../../pages/homePage";
import flightsPage from "../../pages/flightsPage";
import detailBookingPage from "../../pages/detailBookingPage";
import paymentPage from "../../pages/paymentPages";

let passengerData;
before(() => {
  cy.fixture("passengerData.json").then((data) => {
    passengerData = data;
    expect(passengerData).to.have.all.keys(
      "flyingFrom",
      "flyingTo",
      "firstName",
      "lastName",
      "email",
      "country",
      "phoneNumber",
      "dateOfBirth"
    );
  });
});

describe("E2E book flight tickets using agoda.com", () => {
  beforeEach(() => {
    // Kunjungi URL sebelum SETIAP tes untuk memastikan kondisi awal yang bersih.
    cy.visit(Cypress.env("baseUrl"));
  });
  it("Should Successfully book flight ticket", () => {
    homePage.searchForm(passengerData.flyingFrom, passengerData.flyingTo);
    // Assertion: Verifikasi bahwa URL sekarang mengandung '/flights'
    cy.url().should("include", "/flights");

    // filter flights
    flightsPage.filterFlight();

    //Assertion: Verifikasi bahwa URL sekarang mengandung '/book'
    cy.url().should("include", "/packages/book");

    detailBookingPage.fillContactDetails(
      passengerData.firstName,
      passengerData.lastName,
      passengerData.email,
      passengerData.country,
      passengerData.phoneNumber
    );
    detailBookingPage.fillPassengerData(
      passengerData.firstName,
      passengerData.lastName,
      passengerData.dateOfBirth.day,
      passengerData.dateOfBirth.month,
      passengerData.dateOfBirth.year,
      passengerData.country
    );

    //Assertion: Verifikasi bahwa URL sekarang mengandung '/packages/payment'
    cy.url().should("include", "/packages/payment");

    paymentPage.verifyPaymentDetails();
  });
});
