function ResultadoCard({ resultado }) {
  if (!resultado) return null;

  return (
    <div className="resultado">
      <h2>Resultado</h2>

      <p>
        <strong>Placa:</strong> {resultado.placa}
      </p>

      <p>
        <strong>Tipo:</strong> {resultado.tipo}
      </p>

      <p>
        <strong>Tarifa:</strong> ₡{resultado.tarifa}
      </p>

      <p>
        <strong>Tiempo:</strong> {resultado.tiempo}
      </p>

      <p>
        <strong>Horas cobradas:</strong> {resultado.horasCobradas}
      </p>

      <p>
        <strong>Total:</strong> ₡{resultado.total}
      </p>
    </div>
  );
}

export default ResultadoCard;