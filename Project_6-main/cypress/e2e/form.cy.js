describe('Forms Functionality Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:1234')
  })


  it('happy path: successfully submits Create Set form with valid input', () => {
    cy.contains('Create Set').click()

    cy.get('input[name="setName"]').type('My First Set')
    cy.get('button[type="submit"]').click()

    cy.contains('Set created').should('be.visible')
  })

  it('unhappy path: shows error when Create Set form is submitted empty', () => {
    cy.contains('Create Set').click()

    cy.get('button[type="submit"]').click()

    cy.contains('required').should('be.visible')
  })

  it('happy path: successfully submits Add Card form with valid input', () => {
    cy.contains('Add Card').click()

    cy.get('input[name="question"]').type('What is JavaScript?')
    cy.get('input[name="answer"]').type('A programming language')
    cy.get('button[type="submit"]').click()

    cy.contains('Card added').should('be.visible')
  })

  it('unhappy path: shows error when Add Card form is submitted empty', () => {
    cy.contains('Add Card').click()

    cy.get('button[type="submit"]').click()

    cy.contains('required').should('be.visible')
  })

})
