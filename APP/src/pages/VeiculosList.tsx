//import { useEffect, useState } from "react";
//import { getVeiculos } from "../services/veiculoService";
//import type { Veiculo } from "../types/veiculo";
import { VeiculoCard } from "../components/VeiculoCard";
import { ListaVazia } from "../components/ListaVazia";
import { useVeiculos } from "../hooks/useVeiculos";

export function VeiculosList() {
  const { veiculos, loading, error } = useVeiculos();
  //const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  //const [loading, setLoading] = useState(true);

  //useEffect(() => {
    //getVeiculos().then((dados) => {
      //setVeiculos(dados);
      //setLoading(false);
    //});
  //}, []);

  if (loading) {
    return <p>Carregando Veiculos...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Lista de Veículos</h1>

     {veiculos.map((v) => (
        <VeiculoCard key={v.id} veiculo={v} />
     ))}
     </div>
  );
}