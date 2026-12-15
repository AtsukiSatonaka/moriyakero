"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "ready" | "charging" | "flying" | "done";

type Result = {
  power: number;
  label: string;
  detail: string;
  blessingYen: number;
  landX: number; // 0-100 (% of scene width)
  inBox: boolean;
};

const TARGET_POWER = 62;
const BOX_X = 82;

function judge(power: number): Result {
  const diff = power - TARGET_POWER;
  const landX = Math.min(98, Math.max(4, BOX_X + diff * 1.6));
  if (Math.abs(diff) <= 2) {
    return {
      power,
      label: "賽銭箱にイン！",
      detail: "カラン、といい音がした。神様もご満悦。",
      blessingYen: 50000,
      landX: BOX_X,
      inBox: true,
    };
  }
  if (diff < -25) {
    return {
      power,
      label: "足元に落ちた",
      detail: "賽銭は自分の足元で静かに転がった。願いは届いていない。",
      blessingYen: 0,
      landX,
      inBox: false,
    };
  }
  if (diff < 0) {
    return {
      power,
      label: "賽銭箱の手前に落下",
      detail: "あと少し。神様は見ていたが、拾ってはくれなかった。",
      blessingYen: 500,
      landX,
      inBox: false,
    };
  }
  if (diff <= 15) {
    return {
      power,
      label: "賽銭箱を飛び越えた",
      detail: "賽銭は本殿の裏へ消えた。たぶん誰かが拾う。",
      blessingYen: 1000,
      landX,
      inBox: false,
    };
  }
  if (diff <= 30) {
    return {
      power,
      label: "境内の池に着水",
      detail: "鯉がびっくりした。願いは水に流れた。",
      blessingYen: 3000,
      landX: 96,
      inBox: false,
    };
  }
  return {
    power,
    label: "賽銭、宇宙へ",
    detail: "投げた賽銭は大気圏を突破した。神様の管轄外である。",
    blessingYen: 100000,
    landX: 98,
    inBox: false,
  };
}

export function SaisenGame() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [power, setPower] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [coinPos, setCoinPos] = useState<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function startCharge() {
    setResult(null);
    setCoinPos(null);
    setPhase("charging");
    startRef.current = performance.now();
    const tick = (now: number) => {
      const t = ((now - startRef.current) / 900) % 2;
      setPower(Math.round((t < 1 ? t : 2 - t) * 100));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function throwCoin() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const r = judge(power);
    setResult(r);
    setPhase("flying");
    const fromX = 12;
    const toX = r.landX;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const x = fromX + (toX - fromX) * t;
      const y = Math.sin(t * Math.PI) * 55;
      setCoinPos({ x, y });
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase("done");
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function onTap() {
    if (phase === "ready" || phase === "done") startCharge();
    else if (phase === "charging") throwCoin();
  }

  const shareText = result
    ? `賽銭を投げたら「${result.label}」だった（パワー${result.power}、ご利益${result.blessingYen.toLocaleString()}円分） #賽銭どこまで飛ぶ`
    : "";
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent("https://moriyakero.vercel.app/games/saisen")}`;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div
        className="relative h-64 select-none overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-b from-sky-100 to-emerald-50 sm:h-72"
        onPointerDown={onTap}
        role="button"
        aria-label="タップで賽銭を投げる"
      >
        {/* 鳥居と賽銭箱 */}
        <div className="absolute bottom-10 right-[6%] text-center">
          <div className="text-6xl leading-none" aria-hidden>
            ⛩️
          </div>
          <div className="mx-auto mt-1 w-16 rounded bg-amber-800 px-1 py-1 text-[10px] font-bold text-amber-100">
            賽銭箱
          </div>
        </div>
        {/* すわけろ */}
        <div className="absolute bottom-10 left-[6%] text-center">
          <div className="text-6xl leading-none" aria-hidden>
            🐸
          </div>
          <div className="mt-1 text-[10px] font-bold text-emerald-800">すわけろ</div>
        </div>
        {/* 地面 */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-emerald-200/70" />
        {/* 賽銭 */}
        {coinPos ? (
          <div
            className="absolute text-2xl"
            style={{
              left: `${coinPos.x}%`,
              bottom: `calc(2.5rem + ${coinPos.y}%)`,
              transform: "translate(-50%, 50%)",
            }}
            aria-hidden
          >
            🪙
          </div>
        ) : null}
        {phase === "ready" ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="rounded-full bg-white/85 px-5 py-2 text-sm font-bold text-slate-800 shadow">
              タップでパワーをためて、もう一度タップで投げる
            </p>
          </div>
        ) : null}
      </div>

      {/* パワーゲージ */}
      <div className="mt-4">
        <div className="relative h-5 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-500 transition-[width] duration-75"
            style={{ width: `${power}%` }}
          />
          <div
            className="absolute top-0 h-full w-1 bg-slate-900/70"
            style={{ left: `${TARGET_POWER}%` }}
            aria-hidden
          />
        </div>
        <p className="mt-1 text-center text-xs text-slate-500">
          パワー {power}（黒い線が賽銭箱への目安）
        </p>
      </div>

      {phase === "done" && result ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-2xl font-bold text-slate-900">{result.label}</p>
          <p className="mt-2 text-sm text-slate-600">{result.detail}</p>
          <p className="mt-4 text-sm text-slate-500">
            ご利益換算{" "}
            <span className="text-xl font-bold text-indigo-600">
              {result.blessingYen.toLocaleString()}円分
            </span>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startCharge}
              className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              もう一回投げる
            </button>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
            >
              結果をXにシェア
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
