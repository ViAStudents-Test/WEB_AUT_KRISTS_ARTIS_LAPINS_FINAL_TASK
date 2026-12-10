export class BasePage {

    static get url() {
        return '';
    }

    // Open the page
    static visit() {
        cy.visit(this.url);
    }

}