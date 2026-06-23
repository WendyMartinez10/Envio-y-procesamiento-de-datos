import { useState } from "react";
import Navbar from "./components/Navbar";
import ParqueoForm from "./components/ParqueoForm";
import ResultadoCard from "./components/ResultadoCard";
import { calcularParqueo } from "./services/parqueoService";
import "./App.css";

function App() {
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const procesarCobro = async (datos) => {
    try {
      setError("");

      const respuesta = await calcularParqueo(datos);

      setResultado(respuesta);
    } catch (err) {
      setResultado(null);
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />

      <main className="container">
        <ParqueoForm onCalcular={procesarCobro} />

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <ResultadoCard resultado={resultado} />
      </main>
    </>
  );
}

export default App;