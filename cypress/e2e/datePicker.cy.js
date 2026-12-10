import { DatePickerPage } from "../pageObjects/datePickerPage";

describe('DEMOQA', () => {

    context('Date Picker tests', () => {

        beforeEach(() => {
            DatePickerPage.visit();
        });

        it('Selects and validates date and time', () => {

            // Open the Date And Time calendar widget
            DatePickerPage.dateAndTimeField.click();

            // Validate that the calendar is visible
            DatePickerPage.calendar.should('be.visible');

            // Select the year 2013
            DatePickerPage.selectYear(2013);

            // Select February
            DatePickerPage.selectMonth('February');

            // Select the 28th day
            DatePickerPage.selectDay(28);

            // Select 12:00 PM
            DatePickerPage.selectTime('12:00');

            // Validate the selected date and time
            DatePickerPage.dateAndTimeField.should(
                'have.value',
                'February 28, 2013 12:00 PM'
            );

        });

    });

});