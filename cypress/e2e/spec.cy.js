describe('link verif', () => {
  it('click a link to verify that it is working properly', () => {
    cy.visit('http://127.0.0.1:5500/index.html')
    cy.get(':nth-child(2) > .nav-link').click()
  })
})