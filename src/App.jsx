import ComponenteUno from './components/ComponenteUno';
import ComponenteDos from './components/ComponenteDos';
import ComponenteTres from './components/ComponenteTres';
import './components/estilos.css';


function App() {
  return (
    <div className="app">
      {/* Barra superior */}
      <ComponenteUno />

      {/* Contenedor central con borde negro */}
      <div className="contenedor-central">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>

      {/* Barra inferior */}
      <ComponenteDos />
    </div>
  );
}

export default App;
