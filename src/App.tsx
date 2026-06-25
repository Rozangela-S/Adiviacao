import { RefreshCw, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";

const palavras = [
  {
    palavra: "react",
    dica: "Biblioteca para criar interfaces Web",
  },
  {
    palavra: "python",
    dica: "Linguagem muito usada em IA",
  },
  {
    palavra: "javascript",
    dica: "Linguagem principal dos navegadores",
  },
  {
    palavra: "software",
    dica: "Programa de computador",
  },
  {
    palavra: "frontend",
    dica: "Parte visual de uma aplicação",
  },
];

export default function App() {
  const [indicePalavra, setIndicePalavra] = useState(0);
  const [palpiteInput, setPalpiteInput] = useState("");
  const [tentativa, setTentativa] = useState(0);
  const [letrasTentadas, setLetrasTentadas] = useState<string[]>([]);

  const palavraAtual = palavras[indicePalavra];

  const confirmarPalpite = () => {
    const letra = palpiteInput.toLowerCase();

    if (!letra) return;

    if (!letrasTentadas.includes(letra)) {
      setLetrasTentadas((state) => [...state, letra]);
    }

    setTentativa((state) => state + 1);
    setPalpiteInput("");
  };

  const ganhou = palavraAtual.palavra
    .toLowerCase()
    .split("")
    .slice(1)
    .every((letra) => letrasTentadas.includes(letra));

  useEffect(() => {
    if (ganhou) {
      setTimeout(() => {
        const proximoIndice =
          (indicePalavra + 1) % palavras.length;

        setIndicePalavra(proximoIndice);
        setTentativa(0);
        setLetrasTentadas([]);
        setPalpiteInput("");
      }, 1000);
    }
  }, [ganhou, indicePalavra]);

  const reiniciar = () => {
    setIndicePalavra(0);
    setTentativa(0);
    setLetrasTentadas([]);
    setPalpiteInput("");
  };

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-zinc-100 rounded-xl p-8">
        <div className="max-w-md mx-auto bg-white rounded-xl p-8 shadow-sm">
          {/* Logo */}
          <div className="flex justify-center mb-10">
            <div className="flex gap-1">
              {["A", "D", "I", "V", "I", "N", "H", "E"].map(
                (letter, index) => (
                  <div
                    key={index}
                    className={`
                      w-8 h-8 rounded flex items-center justify-center
                      font-bold text-sm
                      ${
                        index % 3 === 0
                          ? "bg-indigo-500 text-white"
                          : index % 3 === 1
                          ? "bg-amber-400 text-black"
                          : "bg-emerald-200 text-zinc-800"
                      }
                    `}
                  >
                    {letter}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Tentativas */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-zinc-500">
              <span className="text-orange-500 font-bold">
                {tentativa}
              </span>{" "}
              tentativas
            </p>

            <button onClick={reiniciar}>
              <RefreshCw
                size={22}
                className="text-indigo-500 hover:rotate-180 transition-all"
              />
            </button>
          </div>

          {/* Dica */}
          <div className="bg-indigo-100 rounded-lg p-4 mb-8">
            <div className="flex gap-3">
              <Lightbulb
                size={20}
                className="text-indigo-600 mt-1"
              />

              <div>
                <h3 className="font-semibold text-indigo-700">
                  Dica
                </h3>

                <p className="text-sm text-indigo-600">
                  {palavraAtual.dica}
                </p>
              </div>
            </div>
          </div>

          {/* Palavra */}
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {palavraAtual.palavra
              .split("")
              .map((letra, index) => {
                const mostrar =
                  index === 0 ||
                  letrasTentadas.includes(
                    letra.toLowerCase()
                  );

                return (
                  <div
                    key={index}
                    className="
                      w-12 h-12
                      rounded
                      bg-indigo-100
                      flex
                      items-center
                      justify-center
                      text-indigo-700
                      font-bold
                      text-xl
                    "
                  >
                    {mostrar
                      ? letra.toUpperCase()
                      : ""}
                  </div>
                );
              })}
          </div>

          {/* Mensagem de sucesso */}
          {ganhou && (
            <div className="text-center text-green-600 font-bold mb-4">
              🎉 Você acertou! Próxima palavra...
            </div>
          )}

          {/* Input */}
          <div className="mb-8">
            <label className="block text-sm text-zinc-700 mb-2">
              Palpite
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                maxLength={1}
                value={palpiteInput}
                onChange={(e) =>
                  setPalpiteInput(e.target.value)
                }
                className="
                  w-12 h-12
                  border-2 border-indigo-500
                  rounded
                  text-center
                  text-xl
                  outline-none
                "
              />

              <button
                onClick={confirmarPalpite}
                className="
                  bg-indigo-500
                  hover:bg-indigo-600
                  text-white
                  px-4
                  rounded
                  transition
                "
              >
                Confirmar
              </button>
            </div>
          </div>

          <hr className="mb-4" />

          {/* Letras utilizadas */}
          <div>
            <p className="text-xs text-zinc-600 mb-3">
              Letras utilizadas
            </p>

            <div className="flex gap-2 flex-wrap">
              {letrasTentadas.map((letra) => (
                <span
                  key={letra}
                  className="
                    w-8 h-8
                    rounded
                    bg-amber-300
                    border
                    border-amber-500
                    flex
                    items-center
                    justify-center
                    font-bold
                  "
                >
                  {letra.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}