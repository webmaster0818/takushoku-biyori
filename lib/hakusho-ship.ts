/**
 * 料金白書と目的別ハブ（HakushoUnitPriceTable）で共通に使う送料の前提。
 * 定期コース・定期便の送料が公式で無料と明記されている社は、定期価格＋送料0円で実質単価を計算する
 * （定期価格に都度の送料を足すと、実在しない組み合わせになるため）。
 * 確認: Dr.つるかめキッチン /souryo/「定期購入の場合は全国送料無料」（2026-11-24・11-29）、
 *       メディミール /QA/「定期便ご登録商品は送料無料」（2026-11-24）
 */
export const SUBSCRIPTION_SHIP: Record<string, number> = { "tsurukame-kitchen": 0, medimeal: 0 };

/** 定期の送料0円で計算する社の、都度購入時の送料（注記用） */
export const SUBSCRIPTION_SHIP_ONETIME_NOTE: Record<string, string> = {
  "tsurukame-kitchen": "Dr.つるかめキッチンは定期コース（全国送料無料）で計算しています（都度購入の送料は全国一律770円）",
  medimeal: "メディミールは定期便（送料無料）で計算しています（2回目以降の都度注文の送料は7食・14食880円）",
};
