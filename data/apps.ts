export type AppEntry = {
  id: string;
  title: string;
  description: string;
  /** 公開URLがあればカードから遷移できます */
  url?: string;
  repositoryUrl?: string;
  tags: string[];
};

/**
 * アプリ・制作物の一覧。項目を追加するだけで /apps とトップの抜粋が更新されます。
 */
export const apps: AppEntry[] = [
  {
    id: "keion-portal",
    title: "軽音サークル向けポータル",
    description:
      "出演エントリー、タイムテーブル作成、連絡まわりをまとめるWebアプリ。二つの軽音サークルで、規模の違うものをそれぞれ運用しています。",
    tags: ["Next.js", "TypeScript", "Supabase"],
  },
  {
    id: "note-devlog",
    title: "AIと個人開発の実録（note）",
    description:
      "AIエージェントと作って困って直した記録。考え方・結果・失敗談は無料で、再現材料は有料記事にまとめています。",
    url: "https://note.com/suwakero405",
    tags: ["note", "AIエージェント", "個人開発"],
  },
  {
    id: "ros-robotics",
    title: "ROSロボット制御（大学の実験）",
    description:
      "ROSを用いたロボット制御アルゴリズムの開発。画像認識やパスプランニングの実装。",
    tags: ["C++ / Python", "ROS", "OpenCV"],
  },
];

export function featuredApps(limit = 4) {
  return apps.slice(0, limit);
}
