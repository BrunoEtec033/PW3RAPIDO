//import { useEffect, useState } from "react";
//import { getVeiculos } from "../services/veiculoService";
//import type { Veiculo } from "../types/veiculo";
import { VeiculoCard } from "../components/VeiculoCard";  
import { useVeiculos } from "../hooks/useVeiculos";
import { ListaVazia } from "../components/ListaVazia";

export function VeiculosList() {
  const { veiculos, loading, error, refetch } = useVeiculos();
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



    if (veiculos.length === 0)  {
      return <ListaVazia/>
    }
    return(
        <div>
          <h1>Lista de Veículos</h1>
          <button onClick={refetch}>Recarregar</button>
          
         {veiculos.map((v) => (
            <VeiculoCard key={v.id} veiculo={v} />
         ))}
         </div>
    )
      
}