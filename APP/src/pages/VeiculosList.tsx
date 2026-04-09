import { useEffect, useState } from "react";
import { getVeiculos } from "../services/veiculoService";
import type { Veiculo } from "../types/veiculo";
import { VeiculoCard } from "../components/VeiculoCard";
import { ListaVazia } from "../components/ListaVazia";

export function VeiculosList() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getVeiculos().then((dados) => {
      setVeiculos(dados);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  return (
    <div>
      <h1>Lista de Veículos</h1>

      {veiculos.length === 0 ? (
        <ListaVazia />
      ) : (
        veiculos.map((veiculo) => (
          <VeiculoCard key={veiculo.id} veiculo={veiculo} />
        ))
      )}
    </div>
  );
}