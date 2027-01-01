import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "まごころケア食の口コミ・評判は？まずいって本当？良い・悪い評価を中立検証";
const ARTICLE_DESCRIPTION =
  "まごころケア食は「まずい」って本当？良い口コミ・悪い口コミの両方と、送料込みの実質単価、全コースの料金を中立に検証します。1食あたりの安さや向く人・向かない人を整理しました。最新の料金・お試し価格は公式でご確認ください。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/magokoro-care-reviews/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "まごころケア食 口コミ, まごころケア食 評判, まごころケア食 まずい, まごころケア食 料金, まごころケア食 送料, 宅配弁当 安い, 宅配弁当 口コミ",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-16T00:00:00+09:00",
    modifiedTime: "2026-12-08T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "まごころケア食のお試しはある？",
    answer:
      "はい、初回限定で「健康バランス」コースの14食定期セットが1食あたり190円（14食で2,660円・冷凍庫無料レンタル付き）でお試しできます（健康バランス・糖質制限・ムース。ご飯付きセットは1食240円）。定期（お得便）の14食5,572円と比べて約52%OFFの特別価格です（2026年12月7日・公式確認）。2回目以降も定期購入者用の割引料金が適用されるため、まずはこの初回特別価格で味やボリュームを確認するのがおすすめです。",
  },
  {
    question: "まごころケア食の賞味期限はどれくらい？",
    answer:
      "まごころケア食の賞味期限は商品お届け後3ヶ月以上です。冷凍保存（-18度以下）が必要で、解凍後はその日のうちにお召し上がりください。長期保存が可能なので、21食セットをまとめ買いしてストックしておくことも問題ありません。",
  },
  {
    question: "まごころケア食の解約方法は？",
    answer:
      "定期便（まごころお得便）の変更・キャンセルは、次回お届け日の6日前16時までにマイページから手続きするか、メールで連絡します（公式FAQ・2026年12月7日確認）。退会はマイページから手続きできます。冷凍庫の無料レンタルを利用している場合、返送にかかる梱包費・送料は利用者の負担です（公式の冷凍庫レンタルページ）。また、口コミでは「定期購入に自動的になっていた」という声もあるため、注文時に都度購入か定期購入かを確認することをおすすめします。",
  },
  {
    question: "まごころケア食は1食だけ注文できる？",
    answer:
      "まごころケア食は全てセット販売で、最低7食セットからの注文となります。1食のみの注文はできません。初めての方は7食セットから試して、味やボリュームに満足してから14食・21食セットに切り替えるのがおすすめです。",
  },
  {
    question: "まごころケア食の冷凍庫レンタルとは？",
    answer:
      "まごころケア食では、14食・21食セットの定期購入者を対象に、冷凍庫を無料でレンタルできるサービスがあります。一人暮らし用の小型冷蔵庫だと冷凍スペースが限られますが、専用冷凍庫があれば大量ストックが可能になります。レンタル料は無料で、定期購入を続けている限り使い続けられます。",
  },
];

/* ---------- Helper Components ---------- */

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="breadcrumb-sep" />
        <li><Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link></li>
        <li className="breadcrumb-sep" />
        <li><span className="text-foreground">まごころケア食の口コミ・評判</span></li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "まごころケア食とは？基本情報まとめ" },
    { id: "good-reviews", label: "まごころケア食の良い口コミ・評判" },
    { id: "bad-reviews", label: "まごころケア食の悪い口コミ・評判" },
    { id: "merits", label: "口コミから分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット3つ" },
    { id: "price", label: "まごころケア食の料金・送料を解説" },
    { id: "recommend", label: "おすすめな人・おすすめしない人" },
    { id: "comparison", label: "他社との簡易比較" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}><a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">{i + 1}. {s.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (<th key={h} className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap">{h}</th>))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (<td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FAQ({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="border border-warm-border rounded-lg mb-3 group">
      <summary className="flex items-center justify-between p-4 font-medium text-sm hover:bg-cream/50 transition-colors"><span>{question}</span><span className="faq-arrow text-warm-gray ml-2">&#9660;</span></summary>
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">{answer}</div>
    </details>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (<span key={i} className={i <= count ? "star-filled" : "star-empty"}>&#9733;</span>))}
    </span>
  );
}

/* ---------- Page Component ---------- */

export default function MagokoroCareReviewsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL,
    datePublished: "2026-04-16T00:00:00+09:00", dateModified: "2026-12-11T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: { "@type": "Organization", name: "宅食びより", url: "https://takushoku-biyori.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  const faqJsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u53e3\u30b3\u30df\u30fb\u8a55\u5224\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u307e\u3054\u3053\u308d\u30b1\u30a2\u98df\u306e\u53e3\u30b3\u30df\u30fb\u8a55\u5224\"}]}" }}
      />
      

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-koureisha-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-koureisha-a-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">口コミ・評判</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-16">公開: 2026年4月16日</time>
            <time dateTime="2026-12-11">更新: 2026年12月11日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「まごころケア食って安いけど、味は大丈夫？」「まずいって口コミは本当？」——1食390円台から利用できる<strong>低価格帯の冷凍宅配弁当</strong>として注目のまごころケア食。初回限定で1食190円（14食2,660円）のお試し価格もあります。
          </p>
          <p className="mb-3">
            この記事では、<strong>まごころケア食の口コミ・評判を調査しました</strong>。公開されている利用者の口コミや公式情報をもとに、安さの理由・味の評判・送料込みの実質単価を中立的に検証しました。
          </p>
          <p>
            <strong>全コースの料金・送料・冷凍庫レンタル</strong>まで詳しく解説します。まごころケア食が自分に合うかどうか、この記事で判断できます。
          </p>
        </div>

        {/* ===== 結論ボックス（ファーストビュー） ===== */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">まごころケア食が向いている方</p>
          <p className="text-sm leading-relaxed mb-4">
            まごころケア食は、<strong>「とにかく安く、栄養バランスの整った宅配弁当を続けたい人」</strong>に向いたサービスです。1食あたりの価格は宅配弁当の中でも最安クラスで、初回お試しのハードルも低めです。一方で、ボリュームは控えめ・送料が毎回かかる点は事前に押さえておきたいポイントです。「まずい」という声もありますが、価格を踏まえた評価は分かれており、味の感じ方には個人差があります。
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>1食あたりの安さは業界最安クラス</li>
                <li>初回お試しの価格が低くはじめやすい</li>
                <li>まとめ買い向けの冷凍庫無料レンタルあり</li>
              </ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>1食のボリュームは控えめという声</li>
                <li>送料が毎回かかる（食数が少ないと割高）</li>
                <li>副菜が似た傾向になることがある</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray mb-4">
            ※料金・送料・初回お試し価格・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。
          </p>
          <a
            href="https://magokoro-care-shoku.com/"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition"
          >
            まごころケア食 公式サイトで最新の料金・お試しを見る →
          </a>
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        {/* ===== 基本情報 ===== */}
        <SectionHeading id="about">まごころケア食とは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="magokoro" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          まごころケア食は、株式会社シルバーライフが運営する冷凍宅配弁当サービスです。<strong>1食390円台から</strong>という業界最安クラスの価格設定が最大の特徴です。管理栄養士が監修した栄養バランスの良いメニューを、低価格で提供しています。健康バランス・糖質制限・塩分制限・たんぱく質調整・カロリー調整・ムース食の6コース（ほかにご飯付きセット・おまかせ小鉢）を展開し、幅広いニーズに対応しています。
        </p>

        <SubHeading>まごころケア食の基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社シルバーライフ（東証スタンダード上場）"],
            ["コース", "健康バランス・カロリー調整食・糖質制限食・塩分制限食・たんぱく調整食・ムース食（ほかにご飯付きセット・おまかせ小鉢。公式サイト・2026年12月7日確認）"],
            ["メニュー構成", "主菜1品＋副菜3品"],
            ["セット", "7食・10食・14食・21食"],
            ["配送", "佐川急便またはヤマト運輸のクール冷凍便（業者は公式FAQで「佐川急便またはヤマト運輸」・2026年12月7日確認）"],
            ["支払い方法", "クレジットカード・口座自動引き落とし・都度代引き・GMO後払い（コンビニ支払・銀行振込は対象外。公式ご利用ガイド・2026年12月7日確認）"],
            ["定期の停止・変更", "マイページまたはメール（次回お届け日の6日前16時まで。公式FAQ・2026年12月7日確認）"],
            ["特徴", "業界最安クラス / 初回1食190円 / 冷凍庫無料レンタル / 置き配対応"],
          ]}
        />

        <SubHeading>料金プラン概要（健康バランスコース）</SubHeading>
        <ComparisonTable
          headers={["プラン", "通常価格（税込）", "定期価格（税込）", "定期1食あたり"]}
          rows={[
            ["7食セット", "4,137円", "2,982円", "426円"],
            ["10食セット", "5,760円", "4,140円", "414円"],
            ["14食セット", "7,784円", "5,572円（初回限定2,660円）", "398円（初回190円）"],
            ["21食セット", "11,571円", "8,274円", "394円"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          定期購入（お得便）の21食セットなら<strong>1食あたり394円</strong>（送料980円は別）。初回限定の14食定期セットは<strong>1食あたり190円</strong>（2026年12月7日・公式確認）。nosh（612円〜）、三ツ星ファーム（711円〜）（いずれも定期の最安・2026年12月8日・公式確認）と比較すると、圧倒的な価格優位性があります。
        </p>

        <SubHeading>まごころケア食の3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            { title: "業界最安クラスの価格設定", text: "1食390円台からという価格は、大手宅配弁当サービスの中でも最安クラスです。運営元の株式会社シルバーライフは東証スタンダード上場企業で、介護施設・高齢者向け配食サービスで培った大量生産のノウハウにより低価格を実現しています。コンビニ弁当（400〜600円）よりも安い価格帯で、栄養バランスの整った食事が摂れます。" },
            { title: "初回1食190円のお試し価格", text: "初回限定で14食定期セットが2,660円（1食190円・冷凍庫無料レンタル付き）で試せます。お得便の14食5,572円の約52%OFFです（2026年12月7日・公式確認）。味やボリュームを確認してから本契約に進めるため、初めての方でも安心して始められます。" },
            { title: "冷凍庫の無料レンタルサービス", text: "14食・21食セットの定期購入者向けに、冷凍庫を無料でレンタルできるサービスがあります。一人暮らし用の小型冷蔵庫では冷凍スペースが足りない方でも、専用冷凍庫があれば安心してまとめ買いできます。" },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== 良い口コミ ===== */}
        <SectionHeading id="good-reviews">まごころケア食の良い口コミ・評判</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">楽天市場・Yahoo!ショッピングの購入者レビューと、実食した第三者メディアの記事（いずれも2026年10月14日確認）から、好意的な意見に多いテーマを整理しました。口コミ本文の創作や、当サイトが独自に聞き取った声ではありません。</p>
        <ComparisonTable
          headers={["出典", "評価・件数（2026年10月14日確認）", "内容"]}
          rows={[
            ["楽天市場（ショップレビュー）", "4.53（685件）", "商品別では健康バランス食4.33（538件）・糖質制限食4.28（408件）など"],
            ["Yahoo!ショッピング（ストアレビュー）", "4.61（355件：星5が272件）", "購入者のストア評価"],
            ["第三者メディアの実食記事", "HonNe・OZmall・マイベスト・360LiFE", "各社の実食・モニター検証"],
          ]}
        />
        <p className="text-xs text-gray-500 mb-6 leading-relaxed">参考にした媒体: <a href="https://review.rakuten.co.jp/shop/4/371032_371032/1.1/" target="_blank" rel="noopener noreferrer nofollow" className="underline">楽天市場「まごころケア食」ショップレビュー</a>／<a href="https://shopping.yahoo.co.jp/store_rating/magokoro-careshoku/store/review/" target="_blank" rel="noopener noreferrer nofollow" className="underline">Yahoo!ショッピング ストアレビュー</a>／<a href="https://exidea.co.jp/blog/meal/home-meal/magokoro-care-shoku/" target="_blank" rel="noopener noreferrer nofollow" className="underline">HonNe（2026年10月2日更新）</a>／<a href="https://www.ozmall.co.jp/healthcare/food/article/40178/" target="_blank" rel="noopener noreferrer nofollow" className="underline">OZmall（2026年3月31日更新）</a>／<a href="https://my-best.com/27159" target="_blank" rel="noopener noreferrer nofollow" className="underline">マイベスト 高齢者向け食事宅配ランキング（2026年10月7日更新）</a>／<a href="https://360life.shinyusha.co.jp/articles/-/53762" target="_blank" rel="noopener noreferrer nofollow" className="underline">360LiFE（2026年5月7日更新）</a>。楽天の商品ページは送料無料表記のため、公式サイトの送料とは条件が異なります。みん評は当サイトから閲覧できず、引用していません。</p>

        {[
          {
            title: "価格が安い・コスパが良い",
            reviews: [
              "360LiFE（晋遊舎）の比較記事は「1食416円と圧倒的に安価」、マイベストは「検証したなかでは最安クラス」と評価しています。",
              "HonNeは「料金の安さが好評」とまとめ、楽天の購入者レビューにも「コスパ良し、味も美味しい」「他より安価でした」という声があります。",
            ],
          },
          {
            title: "家庭的でやさしい味",
            reviews: [
              "360LiFEは「味付けが家庭的で飽きがきません」、HonNeの実食では「優しい味付けのものが多い」と評価されています。",
              "マイベストのモニター検証では「出汁や素材を活かした繊細な味付け」、楽天レビューにも「優しい味で、量も、丁度いい」「お出汁が美味しい」という声があります。",
            ],
          },
          {
            title: "管理栄養士監修で栄養バランスが安心",
            reviews: [
              "HonNeは「栄養バランスが良い」を良い口コミで最も多いテーマとして挙げ、OZmallも「献立は管理栄養士が考案。栄養バランスも良好」と評価しています。",
              "楽天のたんぱく調整食のレビューには、腎機能の悪い高齢の母が夕食を楽しみにしているという声があります。",
            ],
          },
          {
            title: "高齢の家族の食事に使いやすい",
            reviews: [
              "楽天の健康バランス食のレビューには、78歳の母のためにお試しで購入した、88歳・総入れ歯の義母に170g程のおかずはちょうどいい、という声があります。",
              "ムース食のレビューには「歯のない母も食べやすく栄養面も安心」、Yahoo!ショッピングにも「母の為に購入。すぐに届くし味もしっかりしていて美味しい」という声があります。",
            ],
          },
          {
            title: "置き配に対応（お得便7食セットのみ）",
            reviews: [
              "置き配について触れた購入者レビューは確認できませんでしたが、OZmall・マイベストとも「置き配対応はお得便7食セットのみ」と案内しています。対象エリアは公式サイトでご確認ください。",
            ],
          },
        ].map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2">
              {category.reviews.map((review, i) => (<div key={i} className="bg-green-50 rounded-lg p-3 text-sm leading-relaxed">{review}</div>))}
            </div>
          </div>
        ))}

        {/* ===== 悪い口コミ ===== */}
        <SectionHeading id="bad-reviews">まごころケア食の悪い口コミ・評判</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">ネガティブな意見も、上と同じ媒体（楽天・Yahoo!ショッピングのレビュー、第三者メディアの実食記事）から整理して紹介します。</p>

        {[
          {
            title: "ボリュームが少ない",
            reviews: [
              "OZmallは「「健康バランス食」コースでも180gと、宅配食のなかではやや少なめ」、HonNeも「量が少ない」という意見があると紹介しています（HonNeは「高齢者にとっては適量」とも評価）。",
              "楽天の購入者レビューにも「男性には少し量が足りないかもしれません」という声があります。",
            ],
            comment: "公式サイトは1食あたりの内容量（g）を公表していません（2026年12月9日確認）。公式FAQに記載があるのは容器の大きさで、健康バランス・糖質制限食など5コースは縦15.8cm×横18cm×高さ2.8cm（健康バランスの商品ページでは縦16.5cm×横18cm×高さ3.05cm）です。180gはOZmallの記事に記載された健康バランス食の値です。その分、1食あたりのカロリーは低めです（公式の基準は健康バランス食で300kcal以下、カロリー調整食・糖質制限食で240kcal±10%）。ご飯・汁物を別途用意する前提で設計されているため、おかずのみで満足したい方には向きません。ただし、この少なさがダイエット向きという側面もあります。",
          },
          {
            title: "副菜が似たようなメニューが多い",
            reviews: [
              "マイベストは「メニューを1食ずつ選べない」「メニュー数が約50種類と少なめ」を注意点に挙げ、HonNeも「定期便はメニューを選べません」としています。",
              "楽天のレビューには「メインを選べると助かります」「少し飽きてしまう事があります」という声があります。",
            ],
            comment: "おまかせ制のため、副菜のバリエーションに限りがある点は事実です。ただし、主菜は和洋中と幅広く、全体としてのメニュー数は豊富です。同じ副菜が連続する場合は、次回の注文タイミングをずらすと改善されることがあります。",
          },
          {
            title: "お試しは定期セット（注文時に要確認）",
            reviews: [
              "OZmallによると、お試し専用のセットはなく、初回限定の「14食定期セット」などで試す形です。定期であることを把握せずに申し込むと、2回目以降も届きます。",
              "楽天のショップレビューには、キャンセルが締切に間に合わず定期便と両方届いたという声があります。",
            ],
            comment: "初回お試しが「定期購入のお試し」として設計されているため、自動的に定期コースに移行するケースがあります。注文時に「定期」か「都度」かをしっかり確認し、不要な場合は2回目の届け日前に解約手続きを行いましょう。解約金はかかりません。",
          },
        ].map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2 mb-3">
              {category.reviews.map((review, i) => (<div key={i} className="bg-red-50 rounded-lg p-3 text-sm leading-relaxed">{review}</div>))}
            </div>
            <div className="bg-cream rounded-lg p-4 text-sm leading-relaxed">
              <p className="font-bold mb-1">編集部の見解</p>
              <p>{category.comment}</p>
            </div>
          </div>
        ))}

        {/* ===== メリット ===== */}
        <SectionHeading id="merits">口コミから分かるメリット5つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">口コミや公開情報から見えてくるまごころケア食のメリットを5つにまとめました。</p>

        {[
          { num: 1, title: "圧倒的なコストパフォーマンス", text: "1食390円台は宅配弁当業界で最安クラスです。コンビニ弁当（400〜600円）より安いのに、管理栄養士が監修した栄養バランスの良い食事が摂れます。月30食利用しても食材費約12,000円＋送料で、外食や自炊と比較してもコスパは非常に優秀です。「安かろう悪かろう」ではなく、大量生産とシンプルなパッケージでコストを抑えている正当な低価格です。" },
          { num: 2, title: "初回1食190円のお試し価格", text: "14食定期セットが2,660円（1食190円）で試せるのは業界でも安い水準です。nosh（公式の初回特別価格で1食税込457.1〜487.0円）、三ツ星ファーム（初回は14食・21食の送料無料で1食711円〜）（いずれも2026年12月8日・公式確認）と比べても桁違いのお得さです。「まずは味を確かめたい」という方にとって、ほぼノーリスクでお試しできる価格設定は大きな魅力です。" },
          { num: 3, title: "冷凍庫の無料レンタルで保管場所の心配不要", text: "14食・21食セットの定期購入者向けに冷凍庫を無料レンタルできるサービスは、まごころケア食ならではの特徴です。一人暮らし用の小型冷蔵庫では冷凍スペースが足りず困る方が多いですが、専用冷凍庫があればまとめ買いも安心です。しかも無料。冷凍庫の購入費（約2〜3万円）を節約できるのも大きなメリットです。" },
          { num: 4, title: "置き配対応で不在時も受け取り可能", text: "仕事や外出で不在がちな方にとって、置き配対応は非常に便利です。冷凍品なので「保冷ボックスに入れて玄関先に置き配」してもらえます。noshは置き配・宅配ボックスでの受け取りに対応しておらず、三ツ星ファームは不在時に冷凍対応の宅配ボックス以外では受け取れません（いずれも2026年12月8日・公式FAQで確認）。まごころケア食の置き配はお得便7食セットのみが対象のため、置き配を利用したい方は7食セットを選んでください。" },
          { num: 5, title: "東証スタンダード上場企業の安心感", text: "運営元の株式会社シルバーライフは東証スタンダード上場企業です。介護施設や高齢者施設への配食サービスで長年の実績があり、品質管理体制がしっかりしています。「安いから品質が心配」という不安を払拭する信頼性があります。全国の介護施設に年間数千万食を提供する製造力が、個人向けサービスの低価格を支えています。" },
        ].map((merit) => (
          <div key={merit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">{merit.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{merit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{merit.text}</p>
            </div>
          </div>
        ))}

        {/* ===== デメリット ===== */}
        <SectionHeading id="demerits">注意すべきデメリット3つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">注意点も率直にお伝えします。</p>

        {[
          { num: 1, title: "味のクオリティはnosh・三ツ星ファームに劣る", text: "味のレベルはnoshや三ツ星ファームに一歩及びません。まごころケア食は「家庭料理的な素朴な味わい」で、レストラン級の感動体験はありません。ただし「まずい」というレベルでは全くなく、毎日食べても飽きない安定した味付けです。価格差（nosh612円 vs まごころ394円）を考えれば十分なクオリティと言えます。" },
          { num: 2, title: "ボリュームが少なめ", text: "OZmallの記事では健康バランス食で180gとされ、宅配弁当の中でもやや少なめです（公式は内容量を公表していません）。nosh（公式FAQで通常メニューの重量は平均240g）と比べるとコンパクトです。容器も、まごころケア食（公式の記載で高さ2.8〜3.05cm）は三ツ星ファームのトレイ（公式FAQで縦17.7×横18×高さ4cm）より浅い作りです。成人男性はもちろん、女性でも「おかずだけでは足りない」と感じる可能性が十分にあります。ご飯・汁物・サラダを別途用意する前提で考えましょう。ダイエット目的なら逆にちょうど良いサイズ感です。" },
          { num: 3, title: "メニューが選べない・副菜のバリエーション不足", text: "おまかせ制でメニューは選べません。noshのように「好きなものだけ選ぶ」楽しみはなく、副菜が似たパターンになりがちです。食事を「楽しみ」として捉えたい方には物足りないかもしれません。ただし、コストを最優先に考えるなら、この点は許容範囲でしょう。" },
        ].map((demerit) => (
          <div key={demerit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{demerit.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{demerit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{demerit.text}</p>
            </div>
          </div>
        ))}

        {/* ===== 料金・送料 ===== */}
        <SectionHeading id="price">まごころケア食の料金・送料を解説</SectionHeading>

        <SubHeading>コース別料金表</SubHeading>
        <ComparisonTable
          headers={["コース", "7食（定期）", "14食（定期）", "21食（定期）", "21食1食あたり"]}
          rows={[
            ["健康バランス", "2,982円", "5,572円", "8,274円", "394円"],
            ["糖質制限食", "2,982円", "5,572円", "8,274円", "394円"],
            ["塩分制限食", "2,982円", "5,572円", "8,274円", "394円"],
            ["たんぱく調整食", "2,982円", "5,572円", "8,274円", "394円"],
            ["カロリー調整食", "2,982円", "5,572円", "8,274円", "394円"],
            ["ムース食", "2,982円", "5,572円", "8,274円", "394円"],
          ]}
        />

        <SubHeading>送料</SubHeading>
        <ComparisonTable
          headers={["条件", "送料（税込）"]}
          rows={[
            ["全国一律", "980円"],
            ["沖縄・離島", "1,480円"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          <strong>送料のポイント：</strong>送料は全国一律980円（2026年3月改定）。定期（お得便）でも送料は無料にならず、21食セットなら1食あたりの送料負担は約47円で、送料込みでも1食約441円です。nosh（12食・関東の送料込みで約709円）、三ツ星ファーム（21食の送料込みで約758円）と比べても安い水準です（2026年12月8日・公式確認）。
        </p>
        <p className="text-sm mb-6 leading-relaxed">
          なお、編集部が18社の料金・送料を公式サイトで直接確認して送料込みの1食実質単価に正規化した<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark underline">宅食料金白書2026</Link>でも、まごころケア食（7食・定期）は送料込み1食566円で18社中最安でした。他社との横並び比較はそちらをご覧ください。
        </p>

        <SubHeading>月額コストシミュレーション（健康バランスコース・定期）</SubHeading>
        <ComparisonTable
          headers={["利用パターン", "食数/月", "食材費", "送料", "月額合計", "1食あたり"]}
          rows={[
            ["週2回（7食×1回）", "7食", "2,982円", "980円", "3,962円", "566円"],
            ["週3〜4回（14食×1回）", "14食", "5,572円", "980円", "6,552円", "468円"],
            ["毎日（21食×1回＋7食×1回）", "28食", "11,256円", "1,960円", "13,216円", "472円"],
          ]}
        />

        {/* ===== おすすめな人・おすすめしない人 ===== */}
        <SectionHeading id="recommend">おすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>まごころケア食がおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "とにかく安く宅配弁当を利用したい人",
              "コンビニ弁当からの乗り換えを検討している人",
              "年金暮らしや学生など食費を抑えたい人",
              "高齢のご家族に栄養バランスの良い食事を届けたい人",
              "冷凍庫のスペースが足りない一人暮らしの人（冷凍庫レンタルあり）",
              "不在がちで置き配を利用したい人",
              "まず安くお試しして宅配弁当を体験したい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-accent mt-0.5">&#10003;</span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <SubHeading>まごころケア食をおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "味のクオリティを最重視する人 → 三ツ星ファームがおすすめ",
              "自分でメニューを選びたい人 → noshがおすすめ",
              "ボリュームたっぷり食べたい人",
              "アプリで手軽に管理したい人 → noshがおすすめ",
              "おしゃれな食事体験・SNS映えを求める人 → 三ツ星ファームがおすすめ",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-red-500 mt-0.5">&#10007;</span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        {/* ===== 簡易比較 ===== */}
        <SectionHeading id="comparison">他社との簡易比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          まごころケア食と主要な競合サービスを比較します。詳しい比較は
          <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark underline">【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング</Link>
          の記事も参考にしてください。各社の口コミは<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline">三ツ星ファームの口コミ・評判</Link>・<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判</Link>で整理しています。
        </p>

        <ComparisonTable
          headers={["項目", "まごころケア食", "nosh", "三ツ星ファーム", "ウェルネスダイニング"]}
          rows={[
            ["1食あたり最安", "394円〜", "612円〜", "711円〜", "約752円〜（税込÷食数）"],
            ["初回お試し", "1食190円（14食2,660円）", "1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円）", "14食・21食は初回送料無料", "お試し注文は送料無料"],
            ["味の評価", "★★★☆☆", "★★★★☆", "★★★★★", "★★★☆☆"],
            ["ボリューム", "公式に記載なし（OZmallの記事では健康バランス食180g）", "通常メニューは平均240g（ボリュームメニューは300gが目安）", "公式に記載なし（トレイは縦17.7×横18×高さ4cm）", "公式に記載なし（主菜1品＋副菜3品・容器は縦15×横20×高さ3cm）"],
            ["メニュー選択", "おまかせ", "自由に選べる", "自由に選べる", "おまかせ"],
            ["送料", "980円", "1,023円〜（地域別）", "990円（北海道・沖縄2,500円）", "定期14・21食 無料（7食440円）"],
            ["定期の解約の締切", "次回お届け日の6日前16時まで", "お届け予定日の4〜5日前（地域で異なる）・初回分はキャンセル不可", "次回出荷予定日の4日前まで・初回分は解約不可", "次回お届け予定日の1週間前まで（契約期間の縛りなし）"],
            ["アプリ", "なし", "あり", "あり", "あり（iOS・配送スキップ等。2026年10月14日確認）"],
            ["冷凍庫レンタル", "あり（無料）", "なし", "冷凍庫プレゼントプラン（14・21食を合計12回・途中解約は16,500円）", "なし"],
            ["向いている人", "コスパ最優先", "コスパ・自由度", "味・クオリティ", "食事制限・高齢者"],
          ]}
        />

        <p className="text-xs text-warm-gray -mt-4 mb-6">※nosh・三ツ星ファーム・ウェルネスダイニングの1食あたり最安・初回お試し・送料・解約の締切・冷凍庫の条件は、2026年12月8日に各社の公式サイトで確認しました（税込。1食あたりは税込価格÷食数で算出）。まごころケア食の値は2026年12月7日の確認です。ウェルネスダイニングのアプリは2026年10月14日の確認です。ボリュームの欄のうち、まごころケア食は2026年12月9日に公式サイト（商品ページ・よくある質問）で内容量の記載がないことを確認しました。noshは2026年12月10日に公式のよくある質問（「プレミアムメニュー・ボリュームメニューとは」）で、通常メニューの重量が平均240g、ボリュームメニューは製品重量300gを目指したメニューと記載されていることを確認しました。三ツ星ファーム・ウェルネスダイニングは2026年12月11日に公式サイトを確認し、いずれも1食の重量の記載はありませんでした。三ツ星ファームはよくある質問（「冷凍弁当のトレイのサイズについて」）のトレイの寸法、ウェルネスダイニングは栄養バランス気配り宅配食の商品ページの内容量（主菜1品＋副菜3品）と容器サイズを掲載しています。</p>

        <div className="table-wrapper mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-accent/10">
                <th className="border border-warm-border px-3 py-2 text-left font-bold">項目</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">まごころケア食</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">nosh</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">食宅便</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["総合おすすめ度", 4, 5, 4],
                ["コスパ", 5, 4, 4],
                ["味", 3, 4, 4],
                ["ボリューム", 2, 3, 3],
                ["使いやすさ", 3, 5, 3],
                ["安心感・信頼性", 4, 4, 5],
              ].map(([label, mg, n, s], i) => (
                <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                  <td className="border border-warm-border px-3 py-2 font-medium">{label as string}</td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={mg as number} /></td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={n as number} /></td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={s as number} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (<FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：まごころケア食はこんな人におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">まごころケア食の総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ["総合おすすめ度", 4],
                  ["コスパ", 5],
                  ["味", 3],
                  ["ボリューム", 2],
                  ["栄養バランス", 4],
                  ["使いやすさ", 3],
                  ["お試ししやすさ", 5],
                ].map(([label, count], i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-white/50" : ""}>
                    <td className="border border-warm-border px-3 py-2 font-medium">{label as string}</td>
                    <td className="border border-warm-border px-3 py-2"><StarRating count={count as number} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            まごころケア食は<strong>「コスパ」「お試ししやすさ」</strong>の2つで他社を圧倒しています。1食390円台、初回1食190円という価格は宅配弁当の中でも特に低い水準です。冷凍庫レンタルや置き配対応など、実用的なサービスも充実しています。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            味のクオリティは三ツ星ファームやnoshに及ばないものの、「毎日食べても飽きない家庭料理的な味わい」は十分に及第点です。コストを最優先に考える方、高齢のご家族の食事管理をしたい方に最適なサービスです。
          </p>
          <p className="text-sm leading-relaxed">
            まずは<strong>初回1食190円のお試し</strong>を活用して14食セットを体験してみましょう。味やボリュームに納得できたら、21食セットの定期購入に切り替えてコスパを最大化するのがおすすめです。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">nosh(ナッシュ)の口コミ・評判</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">食宅便の口コミ・評判</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">一人暮らしにおすすめの宅食TOP5</Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">編</div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">宅配弁当・栄養食を専門とする編集チームです。公開情報や利用者の口コミをもとに、公平な比較情報の提供に努めます。</p>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-cream rounded-xl p-6">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】nosh(ナッシュ)の口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】食宅便の口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング</Link></li>
            <li><Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">【2026年】一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5</Link></li>
            <li><Link href="/articles/lifemeal-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ライフミールの口コミ・評判は？まずいって本当？（同じシルバーライフ運営）</Link></li>
            <li><Link href="/articles/gohan-tsuki-reitou-bento/" className="text-accent hover:text-accent-dark transition-colors">ご飯付きの冷凍弁当がある宅配食（まごころケア食 ご飯付きセットほか）</Link></li>
          </ul>
        </div>
      
        <section className="my-12">
          <h2 className="font-display text-2xl font-bold mb-3 text-foreground">主要15社の数値比較表（1食あたり）</h2>
          <p className="text-warm-gray text-sm mb-4">
            主要宅食サービスのカロリー・糖質・タンパク質・塩分・価格を公式公開データから集約しています。1食あたりの栄養基準を公式に明記している社はその基準値（「以下」「以上」・コース別の場合は範囲）、メニューごとの値だけを公開している社（nosh・FIT FOOD HOME）は公式メニュー一覧の主菜の中央50%（四分位）の範囲を記載しています。
            最新情報は各公式サイトでご確認ください。
            <Link href="/methodology/" className="text-accent hover:underline">評価方法・データ源</Link>をご参照ください。
          </p>
          <p className="text-xs text-warm-gray mb-3">※ヨシケイ・コープデリの行は2026年10月16日に公式サイトで再確認した値です（表の下の注記にある両社の栄養値の記述より新しい情報です）。ヨシケイの1食はヨシケイ東京の冷凍弁当（シンプルミール3食1,290円＝430円・ベジミール2食1,490円＝745円）と、2025年9月のコース刷新後のミールキット等（2人用5日分の通常価格目安6,830〜9,200円÷10食＝約683〜920円）の範囲です。kcalの基準はバランスミール（1食400kcal以下）のみ公表されており、糖質・タンパク質・塩分は1食あたりの公表がないため「−」としています。コープデリは夕食宅配（舞菜）6コースの税込価格（舞菜ミニ弁当464円〜舞菜御膳・エネルギー塩分調整食842円）で、2食以上の同時注文で1食24円（税抜）引きになるのは舞菜弁当・舞菜おかず・舞菜しっかりおかず・舞菜御膳の4コースのみです。kcal・塩分は公式の献立表サンプル（2026年3月の1週間）の範囲で、糖質・タンパク質は公表がないため「−」としています。</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-warm-border bg-white rounded-lg overflow-hidden">
              <thead className="bg-cream">
                <tr>
                  <th className="border-b border-warm-border px-3 py-2 text-left text-xs font-bold text-foreground">サービス</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">kcal</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">糖質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">タンパク質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">塩分(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">1食(円)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">nosh（ナッシュ）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">612-719</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://mitsuboshifarm.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">三ツ星ファーム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">25以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">711-927</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=W3533K.1.T697112.B1357443" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウェルネスダイニング</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">233-307（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-24（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-13（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">752-1,165</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://magokoro-care-shoku.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">まごころケア食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300以下（たんぱく調整食は300以上）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下（糖質制限食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10以下（たんぱく調整食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">394-426</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.watami-takushoku.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ワタミの宅食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">250-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-35以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-20以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.5-4.0以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">470-790</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://shokutakubin.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">食宅便</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">245-310</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-24</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0未満（ケア系）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">690-740</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">Muscle Deli</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350-750</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-75以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-50以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,109-1,557</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=G5087Q.1.X89994P.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ヨシケイ</a><img src="https://t.felmat.net/fmimp/G5087Q.X89994P.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">400以下（バランスミールのみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">430-920</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.coopdeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">コープデリ</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">229-496</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.2-3.8</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">464-842</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.pal-system.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">パルシステム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-25</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">580-720</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ナッシュclub（割引）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">492〜（最高ランク）</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://tsurukame-kitchen.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">つるかめキッチン</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">240-300</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">13</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">663-787</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://store.tavenal.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">FIT FOOD HOME</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">310-420</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">16-27</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">18-28</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.4-2.1</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,188-1,308</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://gofood.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">GOFOOD</a>（2025年6月30日にサービス終了）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">200-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-40</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">サービス終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-2">※表の値は、以下の日付に各社の公式サイトで再確認したものです（再確認できなかった値は、後述のとおり2026年5月時点の公開データのままです）。1食価格のMuscle Deli・FIT FOOD HOME・つるかめキッチンは2026年10月14日に再確認しました（Muscle Deliは4プランの単品価格（税込）÷食数（LEAN 15食〜GAIN 5食）、FIT FOOD HOMEは1人前の単品価格（税込1,188円・角煮など一部1,308円。10個まとめ割は1,129円〜）、つるかめキッチンは定期コースの税込価格÷食数（送料無料・バランス栄養御膳21食663円〜たんぱく＆塩分制限7食787円））。栄養値は2026年10月14日に再確認しました（noshは公式基準「糖質30g・塩分2.5g以下」と公式メニュー一覧の主菜88品、まごころケア食は全6コースの基準（健康バランス300kcal以下・カロリー調整240kcal±10%ほか。たんぱく調整食のみ300kcal以上）、ワタミの宅食は各商品の基準（熱量250〜500kcal基準・糖質は手鞠20g/おかず30g/ダブル35g以下・食塩相当量1.5〜4.0g以下）、Muscle Deliは4プランの基準（LOW CARB〜GAIN）、つるかめキッチンは5コースの基準（糖質15g以下は糖質制限気づかい御膳）、FIT FOOD HOMEは公式ストアの主菜19品（複数人前のパックを除く））。2026年10月15日には、ウェルネスダイニングの糖質・たんぱく質（各コースの公式公表の平均値の範囲。基準があるのは糖質＆カロリー制限の糖質15g以下、たんぱく＆塩分調整のたんぱく質10g以下、脂質制限の糖質27g以下・たんぱく質9g以上。厳選栄養バランスは糖質の公表なし）と塩分（6コースの基準：2.0〜2.5g以下）、まごころケア食の塩分（6コースの基準。健康バランス・カロリー調整は2.5g以下、ほかは2.0g以下）を再確認しました。2026年10月16日に公式サイト（6コースの商品ページの栄養表示）で再確認したところ、まごころケア食は1食あたりの平均値を公表しておらず、コース別の基準のみを公表しています。糖質の基準があるのは糖質制限食（15g以下）、たんぱく質の基準があるのはたんぱく調整食（10g以下）のみで、ほかのコースは公表がないため、この2つのみをコース名付きで記載しています（以前の「30-40」「15-20」は公式で確認できない値のため削除しました）。食宅便の塩分の基準はケア系（塩分&カロリーケア・たんぱくケア）の2.0g未満のみで、おまかせコースには基準がありません（10月15日掲載の7品で1.5〜2.4g）。食宅便の糖質（公式の基準は低糖質セレクトの糖質10g以下のみ）、Muscle Deliの塩分、つるかめキッチンのたんぱく質、パルシステム・GOFOODの栄養値は公式で確認できず、5月時点の値のままです。2026年10月19日には、食宅便のkcal・たんぱく質を公式の定期便メニュー一覧（6コース・39品の栄養成分。kcalの基準を公表しているコースはなく、たんぱく質の基準はたんぱくケアの10.2g程度のみ）の最小〜最大に、ワタミの宅食のたんぱく質を各商品の公表値（まごころおかず15g基準・ワタミdeおいしい健康16.2g以上・まごころダブル20g以上。まごころ御膳・まごころ手鞠・まごころ小箱は公表なし）に更新しました。ワタミの宅食の1食価格は2026年10月13日に再確認しました（冷蔵7商品の5日間コースで宅配料込み470〜790円）。食宅便とまごころケア食の1食価格は2026年10月12日に再確認しました（食宅便は7食セット690〜740円、まごころケア食はお得便394〜426円、いずれも送料別）。三ツ星ファームの行は2026年10月9日に再確認し、kcal・糖質・タンパク質を三ツ星基準に、価格を通常の定期便の1食単価に更新しました。塩分は公式に基準の記載が見当たらないため「−」としています。nosh・ナッシュclub・ウェルネスダイニングの価格は2026年10月10日に再確認しました。noshは公式表記の1食単価、ウェルネスダイニングは全6コース・7〜21食の税込価格÷食数で算出し、塩分は各コースの公式基準に更新しています。ウェルネスダイニングのkcalは2026年12月24日に、各コースの公式公表の平均値の範囲（脂質制限は300kcal以下の基準のみ）に更新しました。2026年10月21日には、noshの1食価格（6食719円〜12食612円）、ナッシュclubの最安価格（税込492円）、公式メニュー一覧の主菜85品のkcal・タンパク質（中央50%：259〜396kcal・13.6〜19.3g）を再確認し、表の値と一致しています。最新情報は各公式サイトでご確認ください。</p>
        </section>

                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
