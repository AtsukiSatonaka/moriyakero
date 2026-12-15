"use client";

import { useEffect, useRef, useState } from "react";

// 座標系: viewBox 0 0 800 450。地面 y=390
const GROUND_Y = 390;
const START = { x: 150, y: 270 };
const BOX = { x: 640, y: GROUND_Y - 46, w: 110, h: 46 };
const GRAVITY = 900; // px/s^2
const MAX_PULL = 190;

type Phase = "ready" | "aiming" | "flying" | "done";
type Vec = { x: number; y: number };

type Result = {
  distanceM: number;
  label: string;
  detail: string;
  blessingYen: number;
};

function judge(landX: number, inBox: boolean): Result {
  const distanceM = Math.max(0, Math.round((landX - START.x) * 0.11));
  if (inBox) {
    return {
      distanceM,
      label: "賽銭箱にイン！",
      detail: "鉄の輪が賽銭箱にすっぽり。諏訪子、ご満悦。",
      blessingYen: 50000,
    };
  }
  if (landX < START.x + 40) {
    return {
      distanceM,
      label: "足元に転がった",
      detail: "もっと大きく引っ張ってみよう。諏訪子はまだ本気を出していない。",
      blessingYen: 0,
    };
  }
  if (landX < 420) {
    return {
      distanceM,
      label: "境内の真ん中に落下",
      detail: "まだまだ遠い。角度を浅くするか、もっと引っ張ろう。",
      blessingYen: distanceM * 10,
    };
  }
  if (landX < BOX.x - 30) {
    return {
      distanceM,
      label: "賽銭箱の手前に落下",
      detail: "あと少し。神奈子様は見ていたが、拾ってはくれなかった。",
      blessingYen: 500 + distanceM * 20,
    };
  }
  if (landX <= 800) {
    return {
      distanceM,
      label: "守矢神社を飛び越えた",
      detail: "鉄の輪は本殿の裏へ消えた。早苗が拾いに行った。",
      blessingYen: 3000 + distanceM * 30,
    };
  }
  return {
    distanceM: distanceM + 9999,
    label: "鉄の輪、宇宙へ",
    detail: "引っ張りすぎた。輪は大気圏を突破し、諏訪子の管轄外へ。",
    blessingYen: 100000,
  };
}

// 諏訪子風オリジナル描画（公式素材は使わない）
function Suwako() {
  return (
    <g transform={`translate(${START.x - 95} ${GROUND_Y - 150})`}>
      {/* 鉄の輪（背後） */}
      <circle cx="34" cy="52" r="40" fill="none" stroke="#64748b" strokeWidth="7" />
      {/* スカート */}
      <path d="M10 150 L34 92 L62 92 L88 150 Z" fill="#7c3aed" />
      <path d="M10 150 L88 150 L82 132 L16 132 Z" fill="#f8fafc" />
      {/* 上半身 */}
      <path d="M30 96 L34 64 L62 64 L68 96 Z" fill="#f8fafc" />
      <path d="M34 64 L62 64 L60 78 L36 78 Z" fill="#7c3aed" />
      {/* 腕 */}
      <path d="M62 70 L92 88" stroke="#fcd9b8" strokeWidth="10" strokeLinecap="round" />
      {/* 髪 */}
      <path d="M22 58 Q18 16 48 14 Q78 16 74 58 L68 78 L60 60 L36 60 L28 78 Z" fill="#f6c453" />
      {/* 顔 */}
      <circle cx="48" cy="46" r="17" fill="#ffe3c2" />
      <circle cx="42" cy="46" r="2.4" fill="#334155" />
      <circle cx="55" cy="46" r="2.4" fill="#334155" />
      <path d="M44 54 Q48 57 53 54" stroke="#b45309" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* 蛙目帽子 */}
      <path d="M24 34 Q48 6 72 34 L72 40 L24 40 Z" fill="#8a6d3b" />
      <circle cx="36" cy="16" r="9" fill="#f8fafc" stroke="#8a6d3b" strokeWidth="3" />
      <circle cx="60" cy="16" r="9" fill="#f8fafc" stroke="#8a6d3b" strokeWidth="3" />
      <circle cx="36" cy="16" r="3.4" fill="#1e293b" />
      <circle cx="60" cy="16" r="3.4" fill="#1e293b" />
    </g>
  );
}

function Shrine() {
  return (
    <g>
      {/* 本殿 */}
      <rect x="620" y={GROUND_Y - 120} width="150" height="120" fill="#fef3c7" />
      <path d={`M608 ${GROUND_Y - 120} L695 ${GROUND_Y - 168} L782 ${GROUND_Y - 120} Z`} fill="#991b1b" />
      <rect x="681" y={GROUND_Y - 84} width="28" height="84" fill="#78350f" />
      {/* 賽銭箱 */}
      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx="4" fill="#92400e" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={BOX.x + 10 + i * 21}
          y={BOX.y + 4}
          width="7"
          height={BOX.h - 8}
          fill="#451a03"
        />
      ))}
      <rect x={BOX.x + 22} y={BOX.y + 12} width={BOX.w - 44} height="24" rx="4" fill="#fef3c7" />
      <text
        x={BOX.x + BOX.w / 2}
        y={BOX.y + 29}
        textAnchor="middle"
        fontSize="16"
        fontWeight="bold"
        fill="#92400e"
      >
        賽銭箱
      </text>
    </g>
  );
}

export function SaisenGame() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [pull, setPull] = useState<Vec>({ x: 0, y: 0 });
  const [ring, setRing] = useState<Vec>(START);
  const [result, setResult] = useState<Result | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const draggingRef = useRef(false);

  const resultRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (phase === "done") {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [phase]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function toSvg(e: React.PointerEvent): Vec {
    const rect = svgRef.current!.getBoundingClientRect();
    // preserveAspectRatio="xMidYMid meet" のレターボックス分を差し引く
    const scale = Math.min(rect.width / 800, rect.height / 450);
    const offsetX = (rect.width - 800 * scale) / 2;
    const offsetY = (rect.height - 450 * scale) / 2;
    return {
      x: (e.clientX - rect.left - offsetX) / scale,
      y: (e.clientY - rect.top - offsetY) / scale,
    };
  }

  function onPointerDown(e: React.PointerEvent) {
    if (phase === "flying") return;
    draggingRef.current = true;
    (e.target as Element).setPointerCapture(e.pointerId);
    setResult(null);
    setRing(START);
    setPhase("aiming");
    onPointerMove(e);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!draggingRef.current) return;
    const p = toSvg(e);
    let dx = p.x - START.x;
    let dy = p.y - START.y;
    const len = Math.hypot(dx, dy);
    if (len > MAX_PULL) {
      dx = (dx / len) * MAX_PULL;
      dy = (dy / len) * MAX_PULL;
    }
    dx = Math.max(dx, 34 - START.x);
    dy = Math.min(dy, GROUND_Y - 26 - START.y);
    setPull({ x: dx, y: dy });
    setRing({ x: START.x + dx, y: START.y + dy });
  }

  function onPointerUp() {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const power = Math.hypot(pull.x, pull.y);
    if (power < 18) {
      setPhase("ready");
      setRing(START);
      setPull({ x: 0, y: 0 });
      return;
    }
    // 引っ張った逆方向へ発射
    let vx = -pull.x * 4.6;
    let vy = -pull.y * 4.6;
    let pos: Vec = { ...ring };
    let last = performance.now();
    let bounces = 0;
    setPhase("flying");

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      vy += GRAVITY * dt;
      pos = { x: pos.x + vx * dt, y: pos.y + vy * dt };

      const inBoxX = pos.x > BOX.x && pos.x < BOX.x + BOX.w;
      if (inBoxX && pos.y >= BOX.y && pos.y <= BOX.y + 30 && vy > 0) {
        setRing({ x: BOX.x + BOX.w / 2, y: BOX.y + 12 });
        setResult(judge(pos.x, true));
        setPhase("done");
        return;
      }
      if (pos.y >= GROUND_Y - 14) {
        pos.y = GROUND_Y - 14;
        if (Math.abs(vy) > 240 && bounces < 3) {
          vy = -vy * 0.42;
          vx *= 0.72;
          bounces += 1;
        } else {
          // 転がって止まる
          vx *= 0.9;
          vy = 0;
          if (Math.abs(vx) < 24 || pos.x > 860) {
            setRing(pos);
            setResult(judge(pos.x, false));
            setPhase("done");
            return;
          }
        }
      }
      if (pos.x > 900 || pos.y < -260) {
        setRing(pos);
        setResult(judge(pos.x, false));
        setPhase("done");
        return;
      }
      setRing({ ...pos });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  const powerPct = Math.round((Math.hypot(pull.x, pull.y) / MAX_PULL) * 100);
  const previewDots: Vec[] = [];
  if (phase === "aiming" && powerPct >= 10) {
    const vx = -pull.x * 4.6;
    let vy = -pull.y * 4.6;
    let pos: Vec = { ...ring };
    for (let i = 0; i < 26; i += 1) {
      const dt = 0.055;
      vy += GRAVITY * dt;
      pos = { x: pos.x + vx * dt, y: pos.y + vy * dt };
      if (pos.y > GROUND_Y) break;
      if (i % 2 === 0) previewDots.push({ ...pos });
    }
  }

  const shareText = result
    ? `諏訪子の鉄の輪を投げたら「${result.label}」だった（${result.distanceM.toLocaleString()}m、ご利益${result.blessingYen.toLocaleString()}円分） #賽銭どこまで飛ぶ`
    : "";
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent("https://suwakero.vercel.app/games/saisen")}`;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100">
      <svg
        ref={svgRef}
        viewBox="0 0 800 450"
        className="absolute inset-0 h-full w-full touch-none select-none"
        role="img"
        aria-label="諏訪子が鉄の輪を引っ張って投げるゲーム画面"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#ecfdf5" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#sky)" />
        <circle cx="720" cy="64" r="30" fill="#fde68a" />
        {/* 守矢の山 */}
        <path d="M430 390 L600 210 L770 390 Z" fill="#a7f3d0" opacity="0.7" />
        <rect y={GROUND_Y} width="800" height={450 - GROUND_Y} fill="#6ee7b7" />
        <Shrine />
        <Suwako />
        {/* 引っ張りゴム */}
        {phase === "aiming" ? (
          <line
            x1={START.x}
            y1={START.y}
            x2={ring.x}
            y2={ring.y}
            stroke="#b45309"
            strokeWidth="4"
            strokeDasharray="7 6"
          />
        ) : null}
        {/* 軌道プレビュー */}
        {previewDots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="4" fill="#4f46e5" opacity={0.75 - i * 0.04} />
        ))}
        {/* 鉄の輪 */}
        <circle cx={ring.x} cy={ring.y} r="22" fill="none" stroke="#475569" strokeWidth="8" />
        <circle cx={ring.x} cy={ring.y} r="22" fill="none" stroke="#94a3b8" strokeWidth="2" />
        {phase === "ready" ? (
          <g>
            <rect x="190" y="36" width="420" height="46" rx="23" fill="#ffffff" opacity="0.92" />
            <text x="400" y="66" textAnchor="middle" fontSize="21" fontWeight="bold" fill="#1e293b">
              鉄の輪を引っ張って、離して投げよう
            </text>
          </g>
        ) : null}
        {phase === "aiming" ? (
          <text x="400" y="52" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#4f46e5">
            パワー {powerPct}%
          </text>
        ) : null}
      </svg>

      <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-xs font-medium text-emerald-900/70">
        左下へ引っ張るほど強く、角度で飛距離が変わる。賽銭箱に入れれば大当たり。
      </p>

      {phase === "done" && result ? (
        <div ref={resultRef} className="absolute inset-x-4 bottom-10 mx-auto max-w-md rounded-2xl border border-slate-200 bg-white/95 p-5 text-center shadow-xl">
          <p className="text-2xl font-bold text-slate-900">{result.label}</p>
          <p className="mt-2 text-sm text-slate-600">{result.detail}</p>
          <p className="mt-4 text-sm text-slate-500">
            飛距離{" "}
            <span className="text-xl font-bold text-indigo-600">
              {result.distanceM.toLocaleString()}m
            </span>
            {"　"}ご利益換算{" "}
            <span className="text-xl font-bold text-indigo-600">
              {result.blessingYen.toLocaleString()}円分
            </span>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPhase("ready");
                setRing(START);
                setPull({ x: 0, y: 0 });
                setResult(null);
              }}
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
