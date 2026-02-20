import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const vereadoresMock = [
  { nome: "André Barreto", voto: "SIM" },
  { nome: "Maria Souza", voto: "NÃO" },
  { nome: "Carlos Lima", voto: "ABSTENÇÃO" },
  { nome: "João Pedro", voto: "SIM" },
  { nome: "Ana Clara", voto: "SIM" },
];

type Vereador = {
  nome: string;
  voto: "SIM" | "NÃO" | "ABSTENÇÃO";
};
const vereadoresMock: Vereador[] = [
  { nome: "André Barreto", voto: "SIM" },
  { nome: "Maria Souza", voto: "NÃO" },
  { nome: "Carlos Lima", voto: "ABSTENÇÃO" },
  { nome: "João Pedro", voto: "SIM" },
  { nome: "Ana Clara", voto: "SIM" },
];
function calcularTotais(lista: Vereador[]) {
  return {
    SIM: lista.filter(v => v.voto === "SIM").length,
    NÃO: lista.filter(v => v.voto === "NÃO").length,
    ABSTENÇÃO: lista.filter(v => v.voto === "ABSTENÇÃO").length,
  };
}

export default function App() {
  const [vereadores] = useState<Vereador[]>(vereadoresMock);
  const [totais, setTotais] = useState(calcularTotais(vereadoresMock));

  useEffect(() => {
    setTotais(calcularTotais(vereadores));
  }, [vereadores]);

  const corVoto = {
    SIM: "#16a34a",
    NÃO: "#dc2626",
    ABSTENÇÃO: "#eab308",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: 24,
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: 40, textAlign: "center", marginBottom: 30 }}>
        Painel do Plenário
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 30,
        }}
      >
        {Object.entries(totais).map(([tipo, valor]) => (
          <motion.div
            key={tipo}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div
              style={{
                background: "#1e293b",
                borderRadius: 16,
                padding: 20,
                textAlign: "center",
              }}
            >
              <p style={{ opacity: 0.7 }}>{tipo}</p>
              <p style={{ fontSize: 48, fontWeight: "bold" }}>{valor}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div
        style={{
          background: "#1e293b",
          borderRadius: 16,
          padding: 20,
        }}
      >
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>
          Votação Individual
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {vereadores.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#0f172a",
                borderRadius: 12,
                padding: 12,
              }}
            >
              <span>{v.nome}</span>
              <span
                style={{
                  background: corVoto[v.voto],
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontWeight: "bold",
                }}
              >
                {v.voto}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}