import React, { useState } from "react";
import Navbar from "./Navbar.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(null);
  
  const API_HOST = import.meta.env.VITE_API_HOST || 'localhost';
  const API_PORT = import.meta.env.VITE_API_PORT || '8086';
  const API_BASE = import.meta.env.VITE_API_BASE || '/api/imc';
  
  const API_URL = `http://${API_HOST}:${API_PORT}${API_BASE}`;

  const calcularIMC = async () => {
    setError(null);
    setResultado(null);
    
    // Validaciones
    if (!peso || !altura) {
      setError("Por favor ingresa tu peso y altura");
      return;
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (pesoNum <= 0 || alturaNum <= 0) {
      setError("Los valores deben ser mayores a 0");
      return;
    }

    if (alturaNum > 3) {
      setError("La altura debe estar en metros (ej: 1.75)");
      return;
    }

    try {
      console.log('Llamando a:', API_URL);
      
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          peso: pesoNum,
          altura: alturaNum,
        }),
      });

      if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
      }

      const data = await res.json();
      setResultado({
        imc: data.data,
        mensaje: data.message
      });
    } catch (err) {
      console.error('Error:', err);
      setError(`Error al calcular el IMC: ${err.message}`);
    }
  };

  const obtenerColorCategoria = (imc) => {
    if (imc < 18.5) return "info";
    if (imc >= 18.5 && imc < 25) return "success";
    if (imc >= 25 && imc < 30) return "warning";
    return "danger";
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body">
                <h2 className="card-title text-center mb-4">
                  Calculadora de IMC
                </h2>

                <p className="text-muted text-center mb-4">
                  Índice de Masa Corporal
                </p>

                <div className="mb-3">
                  <label className="form-label">Peso (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                    placeholder="Ejemplo: 70.5"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Altura (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                    placeholder="Ejemplo: 1.75"
                  />
                </div>

                <button 
                  className="btn btn-primary w-100 mb-3" 
                  onClick={calcularIMC}
                >
                  Calcular IMC
                </button>

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                {resultado && !error && (
                  <div className={`alert alert-${obtenerColorCategoria(resultado.imc)}`}>
                    <h5 className="alert-heading">Resultado:</h5>
                    <p className="mb-0">
                      <strong>{resultado.mensaje}</strong>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;