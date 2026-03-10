describe('Search Test', () => {

  it('should search for a product', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('#search')
      .type('notebook')

    cy.get('#search-button')
      .click()

  })

})