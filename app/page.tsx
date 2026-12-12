import Link from "next/link";
import { Code2, Cpu, ExternalLink } from "lucide-react";
import { featuredApps } from "@/data/apps";

const socialLinks = [
  { href: "https://note.com/suwakero405", label: "note" },
  { href: "https://x.com/suwakero_405", label: "X" },
  { href: "https://zenn.dev/suwakero405", label: "Zenn" },
  { href: "https://github.com/Kerochan-SA", label: "GitHub" },
] as const;

export default function HomePage() {
  const highlights = featuredApps(4);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            すわけろ / suwakero
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600 sm:text-xl">
            京都大学工学部情報学科の学生。軽音サークル向けのポータルとか、個人開発のものを、AIと一緒に作ってます。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-900 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <section className="mb-20">
          <h2 className="mb-8 border-l-4 border-indigo-500 pl-4 text-2xl font-bold">
            About Me
          </h2>
          <div className="max-w-3xl space-y-4 leading-relaxed text-slate-700">
            <p>
              名前は、東方風神録の洩矢諏訪子が好きなところから。だいたいカエルです。趣味も東方くらい。
            </p>
            <p>
              軽音サークルに二つ入っていて、どちらでも似たようなポータルを作りました。片方は出演エントリーからタイムテーブルまで全体を、もう片方はその一部を担う形です。大学の実験でも、その簡素版みたいなものを試作していました。
            </p>
            <p>
              開発はAntigravity中心で、補助にCodex。Museは状況確認・情報収集・note運用に使っています。研究まわりでも、同じように試行錯誤中です。作って、困って、直した実録はnoteに書いています。
            </p>
          </div>
        </section>

        <section className="mb-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-l-4 border-indigo-500 pl-4">
            <h2 className="text-2xl font-bold">Projects</h2>
            <Link
              href="/apps"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              アプリ一覧へ →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {highlights.map((app) => {
              const isRos =
                app.id.includes("ros") || app.id.includes("robot");
              return (
                <div
                  key={app.id}
                  className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300"
                >
                  <div className="mb-4 flex items-start justify-between">
                    {isRos ? (
                      <Cpu className="text-emerald-600" size={32} />
                    ) : (
                      <Code2 className="text-indigo-600" size={32} />
                    )}
                    {app.url ? (
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 transition group-hover:text-indigo-500"
                        aria-label={`${app.title} を開く`}
                      >
                        <ExternalLink size={20} />
                      </a>
                    ) : null}
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{app.title}</h3>
                  <p className="mb-4 text-sm text-slate-600">{app.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {app.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-dashed border-slate-300 bg-white/60 p-8 text-center">
          <h2 className="text-lg font-semibold text-slate-800">note</h2>
          <p className="mt-2 text-sm text-slate-600">
            AIと一緒に作って、困って、直した実録を書いています。
          </p>
          <a
            href="https://note.com/suwakero405"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            noteを見る
          </a>
        </section>

        <section>
          <h2 className="mb-8 border-l-4 border-indigo-500 pl-4 text-2xl font-bold">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              "TypeScript",
              "Python",
              "Next.js",
              "PostgreSQL",
              "Supabase",
              "Docker",
              "GitHub Actions",
              "ROS",
              "OCaml",
              "Java",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-sm text-slate-400">
        © 2026 suwakero
      </footer>
    </div>
  );
}
