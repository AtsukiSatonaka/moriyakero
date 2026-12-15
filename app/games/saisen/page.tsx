import type { Metadata } from "next";
import Link from "next/link";
import { SaisenGame } from "@/features/games/saisen-game";

export const metadata: Metadata = {
  title: "賽銭、どこまで飛ぶ？",
  description:
    "お賽銭を投げて賽銭箱を狙うだけのブラウザゲーム。力加減をミスると賽銭は宇宙まで飛んでいく。",
  openGraph: {
    title: "賽銭、どこまで飛ぶ？",
    description:
      "お賽銭を投げて賽銭箱を狙うだけのブラウザゲーム。力加減をミスると賽銭は宇宙まで飛んでいく。",
  },
  twitter: {
    card: "summary_large_image",
    title: "賽銭、どこまで飛ぶ？",
    description:
      "お賽銭を投げて賽銭箱を狙うだけのブラウザゲーム。力加減をミスると賽銭は宇宙まで飛んでいく。",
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
          賽銭、どこまで飛ぶ？
        </h1>
        <p className="mb-8 text-center text-sm text-slate-600">
          タップでパワーを止めて、賽銭箱に5円玉を入れよう。入れすぎ注意。
        </p>
        <SaisenGame />
        <p className="mt-10 text-center text-sm text-slate-500">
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
