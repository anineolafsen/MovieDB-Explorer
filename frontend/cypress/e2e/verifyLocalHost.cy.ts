/// <reference types="cypress" />
//referer til cypress rammeverket

describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:5173/')
    cy.contains("Filters").should("be.visible")
  })
})