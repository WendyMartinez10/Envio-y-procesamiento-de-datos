export function calcularCobro(req,res){
    const {placa, tipo, horas, minutos}= req.body;

if(!placa || placa.trim()==""){
  res.status(400).json ({error:"La Placa es obligatoria"})
}
if(!tipo || (tipo!=="carro" && tipo!=="moto")) {
  res.status(400).json ({error:"El tipo es obligatoria"})
}
if(Number.isNaN(horas)|| horas < 0){
  res.status(400).json ({error:"La cantidad de horas ingresada es negativa"})
}
if(Number.isNaN(minutos)|| minutos < 0 || minutos > 59){
  res.status(400).json ({error:"La cantidad de minutos  ingresados es negativa"})
}

const tarifa = tipo === "carro"? 1200 :500;

let h=Number(horas);
let m =Number(minutos);

if (m>5) h++;

const total= h*tarifa;

 res.json({
    placa: placa,
    tipo: tipo,
    tarifa: tarifa,
    tiempo: `${horas} horas : ${minutos} minutos`,
    horasCobradas: h,
    total: total
  }); 
}