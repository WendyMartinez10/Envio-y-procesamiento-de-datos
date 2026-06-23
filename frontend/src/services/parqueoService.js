const API_URL = "http://localhost:4000/api/parqueo";

export const calcularParqueo = async (datos) => {
  const response = await fetch(`${API_URL}/calcular`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
};