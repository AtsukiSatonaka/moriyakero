import type { Metadata } from "next";
import Link from "next/link";
import { SaisenGame } from "@/features/games/saisen-game";

export const metadata: Metadata = {
  title: "諏訪子の鉄輪、どこまで飛ぶ？",
  description:
    "諏訪子が鉄の輪を引っ張って投げ、守矢神社の賽銭箱を狙う東方二次創作ブラウザゲーム。引っ張りすぎると輪は宇宙まで飛んでいく。",
  openGraph: {
    title: "諏訪子の鉄輪、どこまで飛ぶ？",
    description:
      "諏訪子が鉄の輪を引っ張って投げ、守矢神社の賽銭箱を狙う東方二次創作ブラウザゲーム。引っ張りすぎると輪は宇宙まで飛んでいく。",
  },
  twitter: {
    card: "summary_large_image",
    title: "諏訪子の鉄輪、どこまで飛ぶ？",
    description:
      "諏訪子が鉄の輪を引っ張って投げ、守矢神社の賽銭箱を狙う東方二次創作ブラウザゲーム。引っ張りすぎると輪は宇宙まで飛んでいく。",
  },
};

export default function SaisenPage() {
  return (
    <div className="relative h-[calc(100dvh-53px)] w-full overflow-hidden text-slate-900">
      <SaisenGame />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
        <Link
          href="/games"
          className="pointer-events-auto rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-slate-700 shadow hover:text-indigo-600"
        >
          ← クソゲー置き場
        </Link>
        <h1 className="rounded-full bg-white/85 px-4 py-1.5 text-sm font-bold tracking-tight shadow">
          諏訪子の鉄輪、どこまで飛ぶ？
        </h1>
        <span className="hidden w-28 sm:block" />
      </div>
      <p className="absolute bottom-8 left-3 text-[10px] text-slate-600/80">
        本作は東方Projectの二次創作です。公式素材は使用していません。
      </p>
      <p className="absolute bottom-8 right-3 text-xs text-slate-600">
        <a
          href="https://note.com/suwakero405"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-indigo-700 hover:underline"
        >
          note
        </a>
        {" / "}
        <a
          href="https://x.com/suwakero_405"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-indigo-700 hover:underline"
        >
          X
        </a>
      </p>
    </div>
  );
}
