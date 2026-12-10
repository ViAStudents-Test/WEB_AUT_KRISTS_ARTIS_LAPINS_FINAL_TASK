import { BasePage } from "./basePage";

export class DatePickerPage extends BasePage {

    static get url() {
        return '/date-picker';
    }

    static get dateAndTimeField() {
        return cy.get('#dateAndTimePickerInput');
    }

    static get calendar() {
        return cy.get('.react-datepicker');
    }

    static get yearDropdownButton() {
        return cy.get('.react-datepicker__year-read-view');
    }

    static get yearDropdown() {
        return cy.get('.react-datepicker__year-dropdown');
    }

    static get previousYearButton() {
        return cy.get('.react-datepicker__navigation--years-previous');
    }

    static get monthDropdownButton() {
        return cy.get('.react-datepicker__month-read-view');
    }

    static get monthOptions() {
        return cy.get('.react-datepicker__month-option');
    }

    static get days() {
        return cy.get('.react-datepicker__day')
            .not('.react-datepicker__day--outside-month');
    }

    static get timeOptions() {
        return cy.get('.react-datepicker__time-list-item');
    }

    // Select the required year
    static selectYear(year) {
        this.yearDropdownButton.click();

        const findYear = () => {
            this.yearDropdown.then(($dropdown) => {

                if ($dropdown.text().includes(String(year))) {
                    cy.contains(
                        '.react-datepicker__year-option',
                        new RegExp(`^${year}$`)
                    ).click();

                } else {

                    // Navigate to earlier years
                    this.previousYearButton.click();
                    findYear();
                }
            });
        };

        findYear();
    }

    // Select the required month
    static selectMonth(month) {
        this.monthDropdownButton.click();
        this.monthOptions.contains(month).click();
    }

    // Select the required day
    static selectDay(day) {
        this.days.contains(new RegExp(`^${day}$`)).click();
    }

    // Select the required time
    static selectTime(time) {
        this.timeOptions.contains(new RegExp(`^${time}$`)).click();
    }

}