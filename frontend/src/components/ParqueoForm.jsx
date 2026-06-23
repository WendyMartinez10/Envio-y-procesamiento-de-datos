import { useState } from "react";

function ParqueoForm({ onCalcular }) {
  const [placa, setPlaca] = useState("");
  const [tipo, setTipo] = useState("carro");
  const [horas, setHoras] = useState("");
  const [minutos, setMinutos] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onCalcular({
      placa,
      tipo,
      horas: Number(horas),
      minutos: Number(minutos),
    });
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="campo">
        <label>Placa</label>
        <input
          type="text"
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
          placeholder="ABC123"
        />
      </div>

      <div className="campo">
        <label>Tipo</label>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="carro">Carro</option>
          <option value="moto">Moto</option>
        </select>
      </div>

      <div className="campo">
        <label>Horas</label>
        <input
          type="number"
          value={horas}
          onChange={(e) => setHoras(e.target.value)}
        />
      </div>

      <div className="campo">
        <label>Minutos</label>
        <input
          type="number"
          value={minutos}
          onChange={(e) => setMinutos(e.target.value)}
        />
      </div>

      <button type="submit">
        Calcular Cobro
      </button>
    </form>
  );
}

export default ParqueoForm;