import type { Metadata } from "next";
import Link from "next/link";
import { games } from "@/data/games";

export const metadata: Metadata = {
  title: "クソゲー置き場",
  description: "すわけろが作った、30秒で終わるブラウザゲーム置き場。",
};

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">クソゲー置き場</h1>
        <p className="mb-12 max-w-2xl text-slate-600">
          思いついたら作る、30秒で終わる東方二次創作ブラウザゲーム置き場。登録不要、スマホでそのまま遊べます。結果はXにシェアできます。
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {games.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300"
            >
              <p className="text-xs text-slate-400">{game.releasedAt}</p>
              <h2 className="mt-1 text-xl font-bold">{game.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {game.description}
              </p>
              <p className="mt-4 text-sm font-medium text-indigo-600">
                {game.howTo} →
              </p>
            </Link>
          ))}
        </div>
        <p className="mt-12 text-sm text-slate-500">
          作った過程や他の制作物は
          <a
            href="https://note.com/suwakero405"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-1 font-medium text-indigo-600 hover:underline"
          >
            note
          </a>
          と
          <a
            href="https://x.com/suwakero_405"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-1 font-medium text-indigo-600 hover:underline"
          >
            X（@suwakero_405）
          </a>
          に書いています。
        </p>
      </main>
    </div>
  );
}
