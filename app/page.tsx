"use client";
import { useState } from "react";

export default function Home() {
  const [r, setR] = useState("");
  const [l, setL] = useState("");
  const [N, setN] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const mu0 = 4 * Math.PI * 1e-7;

  const calcK = (r: number, l: number) => {
    const ratio = l / (2 * r);
    return 1 / (1 + 0.9 * ratio);
  };

  const handleCalc = () => {
    const rNum = parseFloat(r);
    const lNum = parseFloat(l);
    const nNum = parseFloat(N);

    if (!rNum || !lNum || !nNum) return;

    const A = Math.PI * rNum * rNum;
    const K = calcK(rNum, lNum);
    const L = mu0 * (nNum ** 2) * A / lNum * K;

    setResult(L);
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "400px", margin: "auto" }}>
      <h1>長岡係数 計算機</h1>

      <input
        placeholder="半径 r (m)"
        value={r}
        onChange={(e) => setR(e.target.value)}
        style={{ width: "100%" }}
      />
      <br /><br />

      <input
        placeholder="長さ l (m)"
        value={l}
        onChange={(e) => setL(e.target.value)}
        style={{ width: "100%" }}
      />
      <br /><br />

      <input
        placeholder="巻数 N"
        value={N}
        onChange={(e) => setN(e.target.value)}
        style={{ width: "100%" }}
      />
      <br /><br />

      <button onClick={handleCalc} style={{ width: "100%" }}>
        計算
      </button>

      {result && (
        <p style={{ marginTop: "1rem" }}>
          L: {result.toExponential(3)} H
        </p>
      )}
    </div>
  );
}