describe('Búsqueda en Google', () => {
  it('Debería buscar "pandas" en Google', () => {
    // 1. Visitar la página de Google
    cy.visit('https://www.google.com');

    // 2. Localizar el campo de búsqueda, escribir "pandas" y presionar Enter
    // Nota: El selector 'textarea[name="q"]' es el selector actual para el campo
    // de búsqueda principal de Google en muchos casos.
    // Si falla, es posible que se necesite un selector diferente o alternativo.
    cy.get('textarea[name="q"]', { timeout: 10000 })
      .should('be.visible')
      .type('pandas{enter}');

    // 3. Opcional: Afirmar que los resultados de búsqueda son visibles
    // Esto verifica que la URL ha cambiado o que la página de resultados está cargada.
    cy.url().should('include', 'q=pandas');
    cy.title().should('include', 'pandas');
  });
});