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
    title: "賽銭、どこまで飛ぶ？",
    description:
      "お賽銭を投げて、賽銭箱までの距離を競うだけのゲーム。力加減をミスると、賽銭は思わぬところまで飛んでいく。",
    howTo: "タップでパワーを止めて投げる",
    releasedAt: "2026-12-15",
  },
];
