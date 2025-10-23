import { agodaLocators } from "../locators/agodaLocators";

const paymentPage = {
  verifyPaymentDetails() {
  
    cy.xpath(agodaLocators.paymentPage.passenggerName)
      .should("be.visible")
      .then(function () {
        
        // 1. Ambil SEMUA data alias dari "this" (konteks Cypress)
        const expectedName = this.expectedPassengerName;
        const expectedPrice = this.expectedPrice;
        const expectedDeparture = this.departureTime;
        const expectedArrival = this.arrivalTime;

        // 2. Verifikasi data yang sudah terlihat di halaman
        
        // Verifikasi Nama Penumpang
        cy.xpath(agodaLocators.paymentPage.passenggerName)
          .should("contain.text", expectedName);
          
        // Verifikasi Harga Total
        cy.xpath(agodaLocators.paymentPage.price)
          .should("be.visible")
          .and("contain.text", expectedPrice);
          
        // 3. Lakukan aksi untuk memunculkan sisa data
        // (Seperti yang Anda lakukan di kode sebelumnya)
        cy.xpath(agodaLocators.paymentPage.showMore).click();

        // 4. Verifikasi data yang baru muncul setelah di-klik
        
        // Verifikasi Waktu Keberangkatan PERTAMA
        cy.xpath(agodaLocators.paymentPage.departureTime)
          .first()
          .should("be.visible")
          .invoke("text")
          .should("contain", expectedDeparture);

        // Verifikasi Waktu Kedatangan TERAKHIR
        cy.xpath(agodaLocators.paymentPage.arrivalTime)
          .last()
          .should("be.visible")
          .invoke("text")
          .should("contain", expectedArrival);
      });
  },
};

export default paymentPage;