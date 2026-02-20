import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const vereadoresMock = [
  { nome: "André Barreto", voto: "SIM" },
  { nome: "Maria Souza", voto: "NÃO" },
  { nome: "Carlos Lima", voto: "ABSTENÇÃO" },
  { nome: "João Pedro", voto: "SIM" },
  { nome: "Ana Clara", voto: "SIM" },
];

function calcularTotais(lista: any[]) {
  return {
    SIM: lista.filter(v => v.voto === "SIM").length,
    NÃO: lista.filter(v => v.voto === "NÃO").length,
    ABSTENÇÃO: lista.filter(v => v.voto === "ABSTENÇÃO").length,
  };
}

export default function App() {
  const [vereadores] = useState(vereadoresMock);
  const [totais, setTotais] = useState(calcularTotais(vereadoresMock));

  useEffect(() => {
    setTotais(calcularTotais(vereadores));
  }, [vereadores]);

  return (
    <div style={{ padding: 40 }}>
      <h1>Painel do Plenário</h1>

      <h2>Totais</h2>
      <pre>{JSON.stringify(totais, null, 2)}</pre>

      <h2>Votação Individual</h2>
      <pre>{JSON.stringify(vereadores, null, 2)}</pre>
    </div>
  );
}