describe('Side Menu Navigation Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:1234')
  })

  it('navigates to Card Set page when clicking Card Set', () => {
    cy.get('[data-cy=nav-card-set]').click()
    cy.url().should('include', '/card-set')
    cy.get('[data-cy=nav-card-set]').should('be.visible')
  })

  it('navigates to About page when clicking About', () => {
    cy.get('[data-cy=nav-about]').click()
    cy.url().should('include', '/about')
    cy.get('[data-cy=nav-about]').should('be.visible')
  })

  it('navigates to Home page when clicking Home', () => {
    cy.get('[data-cy=nav-home]').click()
    cy.url().should('eq', 'http://localhost:1234/')
    cy.get('[data-cy=nav-home]').should('be.visible')
  })

})
