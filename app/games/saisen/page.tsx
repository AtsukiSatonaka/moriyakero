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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-500">
          <Link href="/games" className="hover:text-indigo-600">
            ← クソゲー置き場
          </Link>
        </p>
        <h1 className="mb-2 mt-4 text-center text-3xl font-bold tracking-tight">
          諏訪子の鉄輪、どこまで飛ぶ？
        </h1>
        <p className="mb-8 text-center text-sm text-slate-600">
          鉄の輪を引っ張って離すだけ。守矢神社の賽銭箱に入れよう。引っ張りすぎ注意。
        </p>
        <SaisenGame />
        <p className="mt-10 text-center text-xs text-slate-400">
          本作は東方Projectの二次創作です。公式素材は使用していません。
        </p>
        <p className="mt-4 text-center text-sm text-slate-500">
          作った過程は
          <a
            href="https://note.com/suwakero405"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-1 font-medium text-indigo-600 hover:underline"
          >
            note
          </a>
          、新作のお知らせは
          <a
            href="https://x.com/suwakero_405"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-1 font-medium text-indigo-600 hover:underline"
          >
            X（@suwakero_405）
          </a>
          で。
        </p>
      </main>
    </div>
  );
}
