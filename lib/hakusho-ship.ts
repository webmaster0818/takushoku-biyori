/**
 * 料金白書と目的別ハブ（HakushoUnitPriceTable）で共通に使う送料の前提。
 * 定期コース・定期便の送料が公式で無料と明記されている社は、定期価格＋送料0円で実質単価を計算する
 * （定期価格に都度の送料を足すと、実在しない組み合わせになるため）。
 * 確認: Dr.つるかめキッチン /souryo/「定期購入の場合は全国送料無料」（2026-11-24・11-29）、
 *       メディミール /QA/「定期便ご登録商品は送料無料」（2026-11-24）、
 *       ウェルネスダイニング /faq/kikubari/「定期注文 送料無料（送料は当社負担）※7食セットのみ送料440円（税込）」
 *       ・商品ページ k140「おトクな定期注文 ずっと送料無料！」（2026-12-03）。価格は都度・定期で同じ表示
 */
export const SUBSCRIPTION_SHIP: Record<string, number> = { "tsurukame-kitchen": 0, medimeal: 0, "wellness-dining": 0 };

/** 定期でも食数によって送料がかかる社（slug → 食数 → 定期の送料）。ここに無い食数は SUBSCRIPTION_SHIP の値 */
export const SUBSCRIPTION_SHIP_BY_MEALS: Record<string, Record<number, number>> = {
  "wellness-dining": { 7: 440 },
};

/** 定期の送料（食数別の例外を含む）。定期送料で計算しない社は undefined */
export const subscriptionShipFor = (slug: string, meals: number | null | undefined): number | undefined =>
  (meals != null ? SUBSCRIPTION_SHIP_BY_MEALS[slug]?.[meals] : undefined) ?? SUBSCRIPTION_SHIP[slug];

/** 定期の送料0円で計算する社の、都度購入時の送料（注記用） */
export const SUBSCRIPTION_SHIP_ONETIME_NOTE: Record<string, string> = {
  "tsurukame-kitchen": "Dr.つるかめキッチンは定期コース（全国送料無料）で計算しています（都度購入の送料は全国一律770円）",
  medimeal: "メディミールは定期便（送料無料）で計算しています（2回目以降の都度注文の送料は7食・14食880円）",
  "wellness-dining":
    "ウェルネスダイニングは定期注文（14食・21食は送料無料、7食は440円）で計算しています（都度注文の送料は880円）",
};
