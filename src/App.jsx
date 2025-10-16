import './App.css';
import LoginPage from './LoginPage'; 

function App() {
  return (
    <>
      {/* Para simplificar la prueba E2E, se renderiza el LoginPage
        directamente. En una aplicación real usarías React Router.
      */}
      <LoginPage />
    </>
  );
}

export default App;