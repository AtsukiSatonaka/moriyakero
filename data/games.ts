export type Game = {
  slug: string;
  title: string;
  description: string;
  howTo: string;
  releasedAt: string;
};

export const games: Game[] = [
  {
    slug: "saisen",
    title: "諏訪子の鉄輪、どこまで飛ぶ？",
    description:
      "諏訪子が鉄の輪を引っ張って投げ、守矢神社の賽銭箱を狙う東方二次創作ゲーム。引っ張りすぎると輪は宇宙まで飛んでいく。",
    howTo: "引っ張って離して投げる",
    releasedAt: "2026-12-15",
  },
];
