describe('Login Test', () => {

  it('should login with valid credentials', () => {
    cy.visit('/login')
    cy.get('#email').type('testQA@email.com')
    cy.get('#password').type('quality123456')
    cy.get('#login').click()
  })

})