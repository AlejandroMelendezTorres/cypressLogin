describe('E2E: Pruebas de Autenticación en la Aplicación React', () => {

    // Define las credenciales válidas para usar en el test
    const CREDENCIALES_VALIDAS = {
        username: 'testuser',
        password: 'password123'
    };

    // Configuración: Visita la base URL (localhost:5173, configurada en cypress.config.js)
    beforeEach(() => {
        cy.visit('/'); 
    });

    // ----------------------------------------------------------------
    // CASO DE PRUEBA 1: Inicio de Sesión Exitoso 
    // Valida: Comandos Cypress y Aserción de Navegación Exitosa
    // ----------------------------------------------------------------
    it('Debe permitir un inicio de sesión exitoso con credenciales válidas', () => {
        // Comandos: cy.get, cy.type
        cy.get('#username').type(CREDENCIALES_VALIDAS.username);
        cy.get('#password').type(CREDENCIALES_VALIDAS.password);

        // Comando: cy.click
        cy.get('#login-button').click();

        // ASERCIÓN (Validación Exitosa): Verificar el contenido del Dashboard
        // cy.should: Verifica que el elemento con la clase .dashboard-page sea visible
        cy.get('.dashboard-page')
          .should('be.visible');

        // ASERCIÓN Adicional: Verificar el mensaje de bienvenida
        cy.get('.header-bienvenida')
          .should('contain', 'Bienvenido, ' + CREDENCIALES_VALIDAS.username);

        // ASERCIÓN de Limpieza: Verificar que el mensaje de error no exista
        cy.get('.error-message').should('not.exist');
    });

    // ----------------------------------------------------------------
    // CASO DE PRUEBA 2: Inicio de Sesión Fallido (Credenciales Inválidas)
    // Valida: Comandos Cypress y Aserción de Mensaje de Error
    // ----------------------------------------------------------------
    it('No debe permitir el login con credenciales inválidas y debe mostrar el error', () => {
        // Comandos: cy.get, cy.type (Credenciales incorrectas)
        cy.get('#username').type('usuario_falso');
        cy.get('#password').type('clave_incorrecta');

        // Comando: cy.click
        cy.get('#login-button').click();

        // ASERCIÓN (Validación de Error): Validar visibilidad y texto del mensaje de error
        // cy.should('be.visible'): Aparece el mensaje
        // .and('contain', ...): Contiene el texto correcto
        cy.get('.error-message')
            .should('be.visible')
            .and('contain', 'Credenciales inválidas. Intente de nuevo.');
        
        // ASERCIÓN Adicional: Verificar que el Dashboard NO exista
        cy.get('.dashboard-page').should('not.exist');
    });

    // ----------------------------------------------------------------
    // CASO DE PRUEBA 3: Inicio de Sesión Fallido (Campos Vacíos)
    // Valida: Aserción de Mensaje de Error específico
    // ----------------------------------------------------------------
    it('No debe permitir el login si se envían los campos vacíos', () => {
        // Los campos quedan vacíos.
        
        // Comando: cy.click
        cy.get('#login-button').click();

        // ASERCIÓN (Validación de Error): Validar el mensaje para campos vacíos
        cy.get('.error-message')
            .should('be.visible')
            .and('contain', 'Por favor, ingresa usuario y contraseña.');
        
        // ASERCIÓN Adicional: Verificar que el Dashboard NO exista
        cy.get('.dashboard-page').should('not.exist');
    });
});