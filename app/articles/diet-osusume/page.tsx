import type { Metadata } from "next";
import Link from "next/link";
import { HakushoUnitPriceTable } from "@/components/HakushoUnitPriceTable";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "【2026年最新】ダイエット向け宅配弁当おすすめランキングTOP5｜低糖質・低カロリーで無理なく痩せる";
const ARTICLE_DESCRIPTION =
  "ダイエットにおすすめの宅配弁当を公式情報と出典付きの口コミで比較します。nosh・三ツ星ファーム・ウェルネスダイニングなど人気5社を糖質・カロリー・価格で比較し、低糖質・低カロリーの宅食ランキングTOP5を紹介します。置き換えダイエットの成功のコツも解説します。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/diet-osusume/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅配弁当 ダイエット おすすめ, ダイエット 宅食, 低糖質 宅配弁当, ダイエット弁当 宅配, 低カロリー 宅配弁当, 糖質制限 弁当 宅配, 冷凍弁当 ダイエット, 宅配弁当 痩せる",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-16T00:00:00+09:00",
    modifiedTime: "2026-12-22T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "宅配弁当だけで本当に痩せますか？",
    answer:
      "宅配弁当を夕食に置き換えることで、1日の摂取カロリーを無理なく200〜400kcal削減できます。例えばnoshの平均カロリーは約350kcalで、コンビニ弁当（約700〜800kcal）の約半分です。1ヶ月続ければ約6,000〜12,000kcalの削減となり、体脂肪約0.8〜1.7kgの減少に相当します。ただし、宅配弁当以外の食事で食べ過ぎると効果が薄れるため、朝食・昼食もバランスを意識することが大切です。",
  },
  {
    question: "糖質制限と脂質制限、どちらが向いていますか？",
    answer:
      "短期間で結果を出したい方には糖質制限がおすすめです。糖質を減らすと体内のグリコーゲンと水分が減り、1〜2週間で体重が1〜3kg落ちやすくなります。一方、長期的に無理なく続けたい方には脂質制限が向いています。宅配弁当では、noshが糖質制限（全メニュー糖質30g以下）、食宅便の低糖質セレクトが厳密な糖質制限（糖質10g以下）に対応しています。",
  },
  {
    question: "ダイエット中、宅配弁当にご飯は付けるべきですか？",
    answer:
      "ダイエット目的なら、ご飯なし（おかずのみ）で食べるか、低糖質のご飯に置き換えるのがおすすめです。白米150gは糖質約55g・約250kcal。これをカットするだけで大幅なカロリー削減になります。どうしてもご飯が食べたい場合は、100g（糖質約37g）に減らすか、こんにゃく米やカリフラワーライスで代替するのが効果的です。",
  },
  {
    question: "宅配弁当ダイエットでリバウンドしないコツは？",
    answer:
      "リバウンドを防ぐ最大のコツは「極端な食事制限をしないこと」です。1日の摂取カロリーを基礎代謝（女性約1,200kcal、男性約1,500kcal）以下に落とすと、筋肉量が減り代謝が低下してリバウンドしやすくなります。宅配弁当を1日1〜2食取り入れ、残りの食事もバランスよく食べる「ゆるやかなカロリー制限」が長期的に最も効果的です。目標減量ペースは月1〜2kgが理想的です。",
  },
  {
    question: "運動なしでも宅配弁当ダイエットは効果がありますか？",
    answer:
      "運動なしでもカロリー収支がマイナスになれば体重は減ります。ただし、運動を組み合わせた方が効率的です。特にウォーキングや軽い筋トレを週3回程度取り入れると、基礎代謝が上がり痩せやすい体質になります。宅配弁当で食事管理をしながら、まずは1日8,000歩のウォーキングから始めるのがおすすめです。食事8割・運動2割のバランスが、無理なく続けられるダイエットの黄金比率です。",
  },
];

/* ---------- Helper Components ---------- */

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-accent transition-colors">
            ホーム
          </Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <Link href="/articles/#mokuteki" className="text-foreground/70 hover:text-accent transition-colors">目的別ガイド・ランキング</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">ダイエット向け宅配弁当おすすめ</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "why", label: "ダイエットに宅配弁当がおすすめな理由" },
    { id: "how-to-choose", label: "ダイエット向け宅食の選び方4つのポイント" },
    { id: "ranking", label: "【ランキング】ダイエットにおすすめの宅配弁当TOP5" },
    { id: "detail-review", label: "各サービスの詳細レビュー" },
    { id: "price-compare", label: "料金比較表" },
    { id: "menu-example", label: "ダイエット向けメニューの実例紹介" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav
      aria-label="目次"
      className="bg-cream border border-warm-border rounded-xl p-5 mb-10"
    >
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="text-accent hover:text-accent-dark transition-colors"
            >
              {i + 1}. {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (
              <th
                key={h}
                className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FAQ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="border border-warm-border rounded-lg mb-3 group">
      <summary className="flex items-center justify-between p-4 font-medium text-sm hover:bg-cream/50 transition-colors">
        <span>{question}</span>
        <span className="faq-arrow text-warm-gray ml-2">&#9660;</span>
      </summary>
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">
        {answer}
      </div>
    </details>
  );
}

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20"
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">
      {children}
    </h3>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star-filled" : "star-empty"}>
          &#9733;
        </span>
      ))}
    </span>
  );
}

function RankingCard({
  rank,
  name,
  tagline,
  color,
  features,
  price,
  shipping,
  pros,
  cons,
}: {
  rank: number;
  name: string;
  tagline: string;
  color: string;
  features: string[];
  price: string;
  shipping: string;
  pros: string[];
  cons: string[];
}) {
  const rankColors: Record<number, string> = {
    1: "bg-yellow-500",
    2: "bg-gray-400",
    3: "bg-amber-600",
    4: "bg-accent",
    5: "bg-accent",
  };
  return (
    <div className={`${color} rounded-xl p-6 mb-6 border border-warm-border`}>
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`${rankColors[rank] || "bg-accent"} text-white font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center`}
        >
          {rank}
        </span>
        <div>
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-sm text-warm-gray">{tagline}</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
        <div>
          <p className="font-medium mb-1">1食あたり: {price}</p>
          <p className="font-medium">送料: {shipping}</p>
        </div>
        <div>
          <ul className="space-y-1">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-1.5">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium text-accent mb-1">メリット</p>
          <ul className="space-y-1">
            {pros.map((p) => (
              <li key={p} className="leading-relaxed">{p}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium text-red-600 mb-1">デメリット</p>
          <ul className="space-y-1">
            {cons.map((c) => (
              <li key={c} className="leading-relaxed text-foreground/70">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page Component ---------- */

export default function DietOsusumePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-16T00:00:00+09:00",
    dateModified: "2026-12-22T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: {
      "@type": "Organization",
      name: "宅食びより",
      url: "https://takushoku-biyori.com",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ダイエットにおすすめの宅配弁当ランキングTOP5",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: 5,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "nosh（ナッシュ）",
        description:
          "全メニュー糖質30g以下・塩分2.5g以下。100種類以上から自由に選べてアプリでPFC管理も簡単です。ダイエッターに最も支持される宅配弁当です。",
        url: "https://nosh.jp/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "三ツ星ファーム",
        description:
          "350kcal以下・糖質25g以下・たんぱく質15g以上の三ツ星基準。プロの料理人監修で美味しくダイエット。",
        url: "https://mitsuboshifarm.jp/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "食宅便（低糖質セレクト）",
        description:
          "糖質10g以下の本格糖質制限メニュー。日清医療食品の管理栄養士が設計しています。厳密な糖質管理に最適。",
        url: "https://shokutakubin.com/",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "ウェルネスダイニング",
        description:
          "糖質＆カロリー制限食（糖質15g以下・240kcal±10％）を用意しています。管理栄養士に無料相談可。健康数値が気になる方に。",
        url: "https://www.wellness-dining.com/",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "筋肉食堂DELI",
        description:
          "高たんぱく・低脂質・低カロリー。ボディメイク・筋トレとの併用に最適。PFCバランスを重視する方に。2026年11月13日からお届けを一時停止中で、2027年2月頃からの順次再開を目指すと公式が案内しています（2026年12月22日確認）。",
        url: "https://deli.kinnikushokudo.jp/",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u76ee\u7684\u5225\u30ac\u30a4\u30c9\u30fb\u30e9\u30f3\u30ad\u30f3\u30b0\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u30c0\u30a4\u30a8\u30c3\u30c8\u5411\u3051\u5b85\u914d\u5f01\u5f53\u304a\u3059\u3059\u3081\"}]}" }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-diet.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-diet-m.webp)" }}>
        <Breadcrumbs />

        {/* Title */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
            目的別ガイド・ランキング
          </span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
            {ARTICLE_TITLE}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-16">公開: 2026年4月16日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        {/* Lead */}
        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「ダイエットしたいけど、自分でカロリー計算するのが面倒...」「糖質制限を始めたいけど、何を食べればいいかわからない」——そんなダイエットの悩みを解決するのが<strong>低糖質・低カロリーの宅配弁当</strong>です。
          </p>
          <p className="mb-3">
            最近の宅配弁当は管理栄養士がカロリー・糖質・塩分を計算して設計しているため、メニューを選ぶだけで自動的にカロリーコントロールが可能です。面倒な栄養計算や食材の買い出しは一切不要で、レンジで温めるだけの手軽さです。
          </p>
          <p>
            この記事では、<strong>ダイエットに最適な宅配弁当5社を糖質量・カロリー・価格で比較</strong>し、おすすめランキングTOP5を紹介します。さらに<strong>置き換えダイエットの成功のコツ</strong>や<strong>目的別（糖質制限・脂質制限・筋トレ）のおすすめメニュー</strong>まで、ダイエット宅食選びに必要な情報をすべてまとめました。
          </p>
        </div>

        <TableOfContents />

        {/* ===== おすすめな理由 ===== */}
        <SectionHeading id="why">ダイエットに宅配弁当がおすすめな5つの理由</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          ダイエットの成功率は食事管理が8割と言われています。宅配弁当がダイエットに効果的な理由を5つの観点から解説します。
        </p>

        {[
          {
            icon: "&#128200;",
            title: "カロリー・糖質が計算済みで「食べるだけダイエット」が可能",
            text: "宅配弁当は1食あたりのカロリー・糖質・たんぱく質・脂質・塩分がすべて計算されています。noshなら全メニュー糖質30g以下・平均350kcal、三ツ星ファームなら350kcal以下・糖質25g以下。自分で栄養素を計算する手間がゼロで、「メニューを選んで食べるだけ」で自動的にカロリーコントロールができます。これは自炊やコンビニ弁当では絶対に実現できない、宅配弁当最大のダイエットメリットです。",
          },
          {
            icon: "&#127860;",
            title: "管理栄養士が設計した栄養バランスで、健康的に痩せられる",
            text: "極端な食事制限ダイエットは、筋肉量の低下・基礎代謝の低下・リバウンドを引き起こします。宅配弁当は管理栄養士が栄養バランスを設計しているため、必要な栄養素を確保しながらカロリーだけを適切に抑えられます。たんぱく質はしっかり確保（nosh平均20g以上、三ツ星ファーム15g以上）しつつ糖質を抑えることで、筋肉を維持しながら体脂肪を落とす「健康的なダイエット」が可能です。",
          },
          {
            icon: "&#128337;",
            title: "調理不要だから「ダイエット疲れ」が起きにくい",
            text: "ダイエット挫折の最大の原因は「面倒になる」ことです。自炊でダイエット食を作ると、食材の買い出し・計量・調理・後片付けで1食あたり40〜60分かかります。宅配弁当ならレンジで5分。毎日の食事準備がストレスにならないから、3ヶ月・6ヶ月と長期間続けやすいのです。ダイエットは「続けること」が最も重要です。手軽さは継続のうえで大きな利点です。",
          },
          {
            icon: "&#127869;",
            title: "メニューが豊富で飽きない。ダイエットなのに「美味しい」",
            text: "「ダイエット食＝まずい・味気ない」は過去の話です。noshは100種類以上、三ツ星ファームは125種類以上（2026年10月9日・公式確認）のメニューから自由に選べます。noshは公式サイトで「毎週メニューが新登場」とされ、三ツ星ファームは新商品をまとめて発売しています（公式サイトのお知らせ：2026年10月2日に新商品13種類・2026年10月22日確認）。三ツ星ファームは公式サイトで「一流シェフの味を自宅にお届け」としています（2026年11月10日に公式サイトで確認）。低糖質のスイーツ（ドーナツ・ロールケーキ等）もあり、甘いもの好きの方も無理なく続けられます。",
          },
          {
            icon: "&#128176;",
            title: "コンビニダイエット食より実はコスパが良い",
            text: "コンビニのサラダチキン+サラダ+低糖質パンを組み合わせると1食600〜800円。しかも栄養バランスは自分で考える必要があります。宅配弁当なら1食500〜700円で、管理栄養士が栄養バランスを設計した食事をとれます。nosh clubの最高ランク（累計280食）なら12食で1食492円まで下がります（2026年10月10日・公式確認）。「安い・美味しい・栄養バランス完璧」の三拍子が揃っています。",
          },
        ].map((item) => (
          <div key={item.title} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-xl" dangerouslySetInnerHTML={{ __html: item.icon }} />
            <div>
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          </div>
        ))}

        {/* ===== 選び方 ===== */}
        <SectionHeading id="how-to-choose">ダイエット向け宅食の選び方4つのポイント</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          ダイエット向け宅配弁当は各社で糖質量・カロリー・価格が異なります。自分のダイエットスタイルに合ったサービスを選ぶための4つのポイントを解説します。
        </p>

        {[
          {
            num: 1,
            title: "糖質量で選ぶ（ゆるい糖質制限 or 厳密な糖質制限）",
            text: "糖質制限ダイエットには3つのレベルがあります。プチ糖質制限（1食40g以下）、スタンダード糖質制限（1食30g以下）、スーパー糖質制限（1食20g以下）。noshは全メニュー糖質30g以下でスタンダード糖質制限に対応しています。食宅便の低糖質セレクトは糖質10g以下でスーパー糖質制限レベルです。自分の目標に合った糖質量のサービスを選びましょう。初めて糖質制限をする方は、noshの30g以下からスタートするのがおすすめです。",
          },
          {
            num: 2,
            title: "カロリーで選ぶ（1食300〜500kcalが目安）",
            text: "ダイエット中の夕食は300〜500kcalが理想です。これにご飯なし（または少量）で食べれば、1日の総摂取カロリーを1,200〜1,800kcalに抑えやすくなります。noshの平均カロリーは約350kcal、三ツ星ファームは350kcal以下、ウェルネスダイニングの糖質＆カロリー制限食は240kcal±10%。ただし、カロリーが低すぎるメニューは量が少なく満足感に欠けることがあるため、たんぱく質量もチェックして「低カロリーでも満腹感がある」メニューを選びましょう。",
          },
          {
            num: 3,
            title: "たんぱく質量で選ぶ（1食15g以上が理想）",
            text: "ダイエット中に最も重要な栄養素がたんぱく質です。筋肉量を維持して基礎代謝を保つために、1食あたり15〜25gのたんぱく質が必要です。noshの平均たんぱく質は約20g、三ツ星ファームは15g以上、筋肉食堂DELIはコース平均31.8〜42.3gです（筋肉食堂DELIは2026年11月13日からお届けを一時停止中）。運動を併用している方は、たんぱく質25g以上のメニューを選ぶとより効果的です。noshはアプリでたんぱく質量をフィルタリングして選べるので便利です。",
          },
          {
            num: 4,
            title: "継続コスト（3ヶ月以上続けられる価格か）",
            text: "ダイエットは最低3ヶ月は続ける必要があります。週5回利用した場合の月額は、nosh（10食×2回・関東送料込み）約14,700円、三ツ星ファーム約19,900円、まごころケア食約9,254円です（21食・お得便・送料980円込み）。この金額を3ヶ月以上無理なく払えるかをご確認ください。nosh clubは累計購入数に応じて割引ランクが上がるため、続けるほど1食単価が下がります。",
          },
        ].map((point) => (
          <div key={point.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
              {point.num}
            </span>
            <div>
              <p className="font-bold text-sm mb-1">{point.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{point.text}</p>
            </div>
          </div>
        ))}

        {/* ===== ランキング ===== */}
        <SectionHeading id="ranking">【ランキング】ダイエットにおすすめの宅配弁当TOP5</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          糖質量・カロリー・たんぱく質・メニューの豊富さ・価格の5項目で総合評価し、ダイエットにおすすめの宅配弁当TOP5を選出しました。
        </p>

        <RankingCard
          rank={1}
          name="nosh（ナッシュ）"
          tagline="糖質30g以下 × 100種類以上。ダイエッターNo.1支持"
          color="bg-yellow-50"
          features={[
            "全メニュー糖質30g以下・塩分2.5g以下",
            "平均カロリー約350kcal",
            "たんぱく質平均約20g",
            "アプリでPFC管理が簡単",
          ]}
          price="612円〜（12食プラン）"
          shipping="1,166円（関東・4〜12食）"
          pros={[
            "糖質・カロリー・PFCをアプリで確認して選べる",
            "低糖質スイーツ（ドーナツ等）もあり甘いもの我慢不要",
            "100種類以上のメニューから選べるため、飽きにくくなっています。毎週新メニュー追加",
            "nosh club最高ランクで1食492円（12食）まで下がる",
          ]}
          cons={[
            "送料が地域差大（北海道1,713円・4〜12食）",
            "おかずのみ（ご飯なし）",
            "メニューによってカロリーにばらつきあり（主菜87品で199〜770kcal・中央50%は260〜400kcal／2026年10月19日公式メニュー一覧）",
          ]}
        />
        <ServiceCapture id="nosh" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          ダイエット向け宅配弁当で最もおすすめなのがnosh。全メニュー糖質30g以下で、アプリで糖質・カロリー・たんぱく質を確認しながらメニューを選べるのが最大の強みです。「低糖質なのに美味しい」と口コミでも高評価です。1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円・10食なら初回6,206円→4,706円、2026年11月27日・公式確認）の割引があります。詳しくは<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline">nosh(ナッシュ)の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={2}
          name="三ツ星ファーム"
          tagline="350kcal以下 × レストラン品質。美味しくダイエット"
          color="bg-amber-50"
          features={[
            "おかずプレートは350kcal以下（一部商品を除く）",
            "糖質25g以下・たんぱく質15g以上",
            "プロの料理人監修",
            "メニュー125種類以上",
          ]}
          price="711円〜（21食・通常の定期便）"
          shipping="990円（北海道・沖縄2,500円）"
          pros={[
            "カロリー350kcal以下が保証されている",
            "味のクオリティが業界トップクラス",
            "ダイエット中でも「食べる楽しみ」を維持できる",
          ]}
          cons={[
            "noshより1食あたり少し高い",
            "お得なプランは途中解約に手数料（7,700円〜）",
            "メニュー変更の自由度がnoshほど高くない",
          ]}
        />
        <ServiceCapture id="mitsuboshi" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          「ダイエット食でも妥協なく美味しいものが食べたい」方には三ツ星ファームです。350kcal以下・糖質25g以下・たんぱく質15g以上の三ツ星基準です。公式サイトは「一流シェフの味を自宅にお届け」としています（2026年11月10日に公式サイトで確認）。味の評価は出典付きの口コミで確かめてください。詳しくは<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline">三ツ星ファームの口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={3}
          name="食宅便（低糖質セレクト）"
          tagline="糖質10g以下。本格的な糖質制限ダイエットに"
          color="bg-blue-50"
          features={[
            "1食あたり糖質10g以下",
            "日清医療食品の管理栄養士が設計",
            "約160種類のメニュー",
            "らくらく定期便は送料940円（都度便1,330円）",
          ]}
          price="740円（低糖質セレクト7食5,180円）"
          shipping="940円（定期）／1,330円（都度）"
          pros={[
            "糖質10g以下は業界最厳のストイックさ",
            "医療食品メーカーの信頼性",
            "公式アプリで注文・配送スケジュール変更ができる",
          ]}
          cons={[
            "メニューが自分で選べない（セット制）",
            "味は素朴（レストラン品質ではない）",
            "送料込みでは1食約874円（定期）とnoshより高め",
          ]}
        />
        <ServiceCapture id="shokutakubin" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          短期集中で体重を落としたい方、厳密な糖質管理が必要な方には食宅便の低糖質セレクトがおすすめです。1食あたり糖質10g以下はnosh（30g以下）の3分の1以下で、スーパー糖質制限に対応しています。日清医療食品の管理栄養士が設計しているため栄養バランスも安心です。詳しくは<Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark underline">食宅便の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={4}
          name="ウェルネスダイニング"
          tagline="糖質＆カロリー制限食。管理栄養士に無料相談"
          color="bg-green-50"
          features={[
            "糖質＆カロリー制限食（糖質15g以下・240kcal±10％）",
            "献立は管理栄養士のお任せ（メニューは選べない）",
            "管理栄養士に無料で栄養相談",
            "定期14・21食は送料無料（7食は440円）",
          ]}
          price="約770円〜（糖質＆カロリー制限21食・税込÷食数）"
          shipping="都度880円／定期7食440円・14食以上無料"
          pros={[
            "糖質とカロリーを同時に管理する専用コースがある",
            "管理栄養士に個別の食事相談ができる",
            "定期14・21食は送料無料",
          ]}
          cons={[
            "メニューが自分で選べない（コース制）",
            "味が素朴でダイエットのモチベーションが上がりにくい",
            "変更・休止・解約はお届け予定日の7日前まで（フォーム・電話）",
          ]}
        />
        <ServiceCapture id="wellness" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          糖尿病予備群などで医師から食事制限を指示されている方、プロに相談しながらダイエットしたい方にはウェルネスダイニングです。管理栄養士に無料で「自分に合った糖質量やカロリー量」を相談できるのは他社にない強みです。詳しくは<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={5}
          name="筋肉食堂DELI"
          tagline="高たんぱく × 低脂質。筋トレ＋ダイエットに最適"
          color="bg-purple-50"
          features={[
            "たんぱく質30g以上のメニューが豊富",
            "PFCバランスに特化した設計",
            "ベーシック・ローカーボ・バルクアップの3コース",
            "アスリートやトレーナーも利用",
          ]}
          price="994〜1,480円（定期・税込）※受付停止中"
          shipping="1,640円〜（地域・食数別）"
          pros={[
            "高たんぱく×低脂質で筋肉を維持しながらダイエット",
            "PFCバランスが徹底されている",
            "ボリュームがあり満足感が高い",
          ]}
          cons={[
            "1食あたりの価格がやや高い",
            "味の好みが分かれる（筋トレ飯感が強い）",
            "メニュー数がnoshほど多くない",
            "2026年11月13日からお届けを一時停止中（2027年2月頃から順次再開予定と公式が案内）",
          ]}
        />
        <ServiceCapture id="kinnikushokudo" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          筋トレやジム通いをしながらダイエットしている方には筋肉食堂DELI。たんぱく質30g以上の高たんぱくメニューで、ダイエット中の筋肉量維持をサポートします。PFCバランスに特化した設計はアスリートやパーソナルトレーナーからも高評価です。なお、2026年11月13日からお届けを一時停止しており、公式サイトでは現在すべての注文の受付を停止し、2027年2月頃からの順次再開を目指すと案内しています（2026年12月22日確認）。
        </p>

        {/* ===== 詳細レビュー ===== */}
        <SectionHeading id="detail-review">各サービスの詳細レビュー</SectionHeading>

        <SubHeading>nosh（ナッシュ） - ダイエット総合力No.1</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          noshがダイエット宅配弁当で1位の理由は「糖質管理の手軽さ」です。アプリのフィルター機能で「糖質の低い順」「カロリーの低い順」「たんぱく質の高い順」にメニューをソートでき、自分のダイエット目標に合ったメニューを簡単に見つけられます。低糖質スイーツ（ロールケーキ・ドーナツ・チーズケーキ等）もすべて糖質30g以下で、「甘いものが食べたい」欲求もヘルシーに満たせます。nosh clubの最高ランク（累計280食）なら12食プランで1食492円まで下がるため、長期のダイエットにもコスパ良好です。1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円）の割引で気軽に始められます。
        </p>

        <SubHeading>三ツ星ファーム - 美味しさ最優先のダイエット食</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          三ツ星ファームの最大の特徴は、料理人監修による味の評価の高さです。公式サイトは「一流シェフの味を自宅にお届け」としています（2026年11月10日に公式サイトで確認）。カロリー350kcal以下・糖質25g以下・たんぱく質15g以上の「三ツ星基準」（一部商品を除く）で作られており、数値面でもダイエットに向いています。定期便の初回分はキャンセルできないため、不安な人は1個から買える都度購入で味を確かめてから始められます（2026年10月9日・公式確認）。
        </p>

        <SubHeading>食宅便（低糖質セレクト） - 厳密な糖質制限に</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          食宅便の低糖質セレクトは、1食あたり糖質10g以下という業界最厳の糖質制限を実現しています。noshの糖質30g以下、三ツ星ファームの25g以下と比べて圧倒的にストイック。短期集中のケトジェニックダイエットや、医師から糖質制限を指示された方に最適です。日清医療食品が病院や介護施設に食事を提供してきた実績があり、医療レベルの栄養管理が強みです。
        </p>

        <SubHeading>ウェルネスダイニング - プロに相談しながらダイエット</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          ウェルネスダイニングは「糖質＆カロリー制限」コース（糖質15g以下・240kcal±10％・塩分2.0g以下）がダイエットに対応しています（2026年10月10日・公式確認）。最大の特徴は管理栄養士への無料電話相談です。「自分にはどのコースが合う？」「栄養バランスコースと糖質＆カロリー制限コース、どちらがいい？」といった個別の相談ができるのは、ダイエット初心者にとって大きな安心材料です。
        </p>

        <SubHeading>筋肉食堂DELI - 筋トレ×ダイエットの最適解</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          筋肉食堂DELIは渋谷・六本木のレストラン「筋肉食堂」が運営する宅配弁当です。ローカーボコースはカロリーを抑えながらたんぱく質を確保し（1食の平均値：269.0kcal・たんぱく質31.8g・糖質12.2g）、筋肉量を維持しながら体脂肪を落とすことに特化しています。PFCバランス（たんぱく質・脂質・炭水化物）が細かく設計されており、ジム通い中の方やボディメイク中の方に特に人気です。価格は定期で1食994〜1,480円（税込）とやや高めですが、パーソナルジムの食事指導（月2〜3万円）を考えれば十分コスパ良好です。ただし、2026年11月13日からお届けを一時停止しており、公式サイトでは現在すべての注文の受付を停止し、2027年2月頃からの順次再開を目指すと案内しています（2026年12月22日確認）。
        </p>

        {/* ===== 料金比較 ===== */}
        <SectionHeading id="price-compare">料金比較表</SectionHeading>

        <SubHeading>5社の料金・栄養素比較一覧</SubHeading>
        <ComparisonTable
          headers={["サービス", "1食あたり", "送料", "糖質", "カロリー", "たんぱく質"]}
          rows={[
            ["nosh", "612円〜", "1,023円〜（地域別）", "30g以下", "平均350kcal", "平均20g"],
            ["三ツ星ファーム", "711円〜", "990円", "25g以下（一部除く）", "350kcal以下（一部除く）", "15g以上（一部除く）"],
            ["食宅便（低糖質セレクト）", "740円", "940円（定期）／1,330円（都度）", "10g以下", "約250kcal", "約15g"],
            ["ウェルネスダイニング（糖質＆カロリー制限）", "約770円〜", "定期14・21食無料（7食440円）", "15g以下", "240kcal±10%", "平均13.2g"],
            ["筋肉食堂DELI（ローカーボ・2026年11月13日からお届け停止中）", "994円〜（21食）", "1,640円〜（関東・食数別）", "平均12.2g", "平均269.0kcal", "平均31.8g"],
          ]}
        />

        <SubHeading>月額コストシミュレーション（週5回夕食利用・関東在住）</SubHeading>
        <ComparisonTable
          headers={["サービス", "食材費/月", "送料/月", "月額合計", "1食あたり実質"]}
          rows={[
            ["nosh（10食×2回）", "12,412円", "2,332円", "14,744円", "約737円"],
            ["三ツ星ファーム（14食+7食）", "17,943円", "1,980円", "19,923円", "949円"],
            ["食宅便（低糖質セレクト7食×3回・定期）", "15,540円", "2,820円", "18,360円", "約874円"],
            ["ウェルネスダイニング（糖質＆カロリー制限21食×1回）", "16,178円", "0円", "16,178円", "約770円"],
            ["筋肉食堂DELI（ローカーボ21食×1回・定期・受付停止中）", "20,866円", "1,840円", "22,706円", "約1,081円"],
          ]}
        />

        <p className="text-xs text-warm-gray -mt-4 mb-6">※nosh・ウェルネスダイニングの料金・送料は2026年10月10日に公式サイトで確認しています（税込・noshの送料は関東1,166円で計算・1食あたりは税込価格÷食数で算出）。三ツ星ファームは2026年10月9日に確認しています。食宅便（低糖質セレクト7食5,180円・らくらく定期便送料940円）と筋肉食堂DELI（ローカーボ21食20,866円・関東21食送料1,840円）は2026年10月12日に公式サイトで確認し、2026年12月22日にも公式サイトで同じ価格・送料と、ローカーボコースの1食の平均値（269.0kcal・たんぱく質31.8g・糖質12.2g）を確認しています。筋肉食堂DELIは2026年11月13日からお届けを一時停止しており、2026年12月22日時点では全注文の受付を停止しています（公式は2027年2月頃からの順次再開を目指すと案内）。</p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">コスパの比較結果</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>コスパ重視：nosh</strong>（月14,744円/1食約737円）——この5社の試算では最安です。コスパと自由度の両立。継続割引でさらに安くなる</li>
            <li><strong>厳密な糖質制限：食宅便</strong>（月18,360円/1食約874円）——全メニュー糖質10g以下。送料込みの1食はnoshより約140円高い</li>
            <li><strong>味重視：三ツ星ファーム</strong>（月19,923円/1食949円）——美味しさと栄養管理の両立</li>
            <li><strong>ボディメイク：筋肉食堂DELI</strong>（月22,706円/1食約1,081円）——5社で最も高いが、高たんぱくに特化（2026年11月13日からお届け停止中・2027年2月頃から順次再開予定）</li>
          </ul>
        </div>

        {/* ===== メニュー実例 ===== */}
        <SectionHeading id="menu-example">ダイエット向けメニューの実例紹介</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          各サービスの具体的なダイエット向けメニューを、栄養素付きで紹介します。「実際にどんなメニューが届くのか」をイメージしていただけます。
        </p>

        <SubHeading>nosh - 低糖質メニューの例</SubHeading>
        <ComparisonTable
          headers={["メニュー名", "カロリー", "糖質", "たんぱく質", "脂質"]}
          rows={[
            ["チリハンバーグステーキ", "360kcal", "17.9g", "21.6g", "21.3g"],
            ["鮭のマッシュポテトアヒージョ", "285kcal", "15.8g", "18.2g", "16.1g"],
            ["旨だれペッパーチキン", "402kcal", "14.3g", "25.2g", "27.5g"],
            ["ロールケーキ（プレーン）", "161kcal", "4.7g", "3.2g", "14.6g"],
          ]}
        />

        <SubHeading>三ツ星ファーム - 三ツ星基準メニューの例</SubHeading>
        <ComparisonTable
          headers={["メニュー名", "カロリー", "糖質", "たんぱく質"]}
          rows={[
            ["濃厚トマトソースとチーズの贅沢ハンバーグ", "312kcal", "17.3g", "18.5g"],
            ["タルタル南蛮 若鶏のもも肉揚げ", "348kcal", "22.1g", "21.3g"],
            ["回鍋肉風 豚と野菜の味噌炒め", "290kcal", "18.5g", "16.8g"],
          ]}
        />

        <SubHeading>1日のダイエット食事プラン例（1日1,400kcal目標）</SubHeading>
        <ComparisonTable
          headers={["食事", "メニュー例", "カロリー", "糖質"]}
          rows={[
            ["朝食", "ギリシャヨーグルト200g+グラノーラ30g+バナナ1本", "約350kcal", "約50g"],
            ["昼食", "コンビニサラダ+サラダチキン+おにぎり1個", "約500kcal", "約60g"],
            ["夕食", "nosh「チリハンバーグステーキ」（ご飯なし）", "360kcal", "17.9g"],
            ["間食", "nosh「ロールケーキ」", "161kcal", "4.7g"],
            ["合計", "", "約1,371kcal", "約132.6g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          上記プランは1日の糖質を約130gに抑えた「スタンダード糖質制限」レベルです。夕食をnoshに置き換えるだけで、面倒な糖質計算をせずに適切な糖質量に収められます。
        </p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ
              key={i}
              question={`Q${i + 1}. ${faq.question}`}
              answer={faq.answer}
            />
          ))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：ダイエットの宅食選び、迷ったらまずnoshから</SectionHeading>

        <SubHeading>目的別おすすめ早見表</SubHeading>
        <ComparisonTable
          headers={["ダイエットの目的", "おすすめサービス"]}
          rows={[
            ["迷ったらこれ（万能型）", "nosh（ナッシュ）"],
            ["美味しさ重視でダイエット", "三ツ星ファーム"],
            ["本格的な糖質制限", "食宅便（低糖質セレクト）"],
            ["プロに相談しながら管理", "ウェルネスダイニング"],
            ["筋トレ+ダイエット", "筋肉食堂DELI（2026年11月13日からお届け停止中）"],
            ["コスパ最優先", "nosh（継続割引活用）"],
          ]}
        />

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">項目</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">nosh</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">三ツ星</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">食宅便</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">ウェルネス</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">筋肉食堂</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ダイエットおすすめ度", 5, 4, 4, 4, 3],
                  ["糖質制限", 4, 4, 5, 5, 4],
                  ["味", 4, 5, 3, 3, 3],
                  ["コスパ", 5, 3, 4, 3, 2],
                  ["続けやすさ", 5, 4, 3, 3, 3],
                ].map(([label, ...scores], i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    <td className="border border-warm-border px-3 py-2 font-medium text-xs">{label as string}</td>
                    {(scores as number[]).map((score, j) => (
                      <td key={j} className="border border-warm-border px-3 py-2">
                        <StarRating count={score} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            ダイエット向け宅配弁当で迷ったら、まずは<strong>nosh</strong>から始めるのがおすすめです。全メニュー糖質30g以下のスタンダード糖質制限に対応し、アプリで栄養素を確認しながらメニューを選べる自由度、低糖質スイーツまである豊富なラインナップが魅力です。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円・10食プランの初回は4,706円）でスタートできます。合わなければマイページから解約できます（お届け予定日の4〜5日前まで・初回分はキャンセル不可）。
          </p>
          <p className="text-sm leading-relaxed">
            「カロリー計算が面倒」「糖質制限を始めたいけど何を食べればいいかわからない」——そんなダイエットの悩み、宅配弁当で一気に解決してみませんか。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link
            href="/articles/nosh-reviews/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            nosh(ナッシュ)の口コミ・評判を徹底調査
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/nosh-vs-mitsuboshi-vs-wellness/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/toushitsu-seigen-osusume/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            糖質制限におすすめの宅配弁当ランキング
          </Link>
        </div>

        {/* Author info */}
        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">
              編
            </div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">
                宅配弁当・栄養食を専門とする編集チームです。公開情報や利用者の口コミをもとに、公平な比較情報の提供に努めます。
              </p>
            </div>
          </div>
        </div>

        {/* Related articles */}
        <div className="mt-10 bg-cream rounded-xl p-6">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】nosh(ナッシュ)の口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】三ツ星ファームの口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">
                【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
              </Link>
            </li>
            <li>
              <Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】糖質制限におすすめの宅配弁当ランキングTOP5
              </Link>
            </li>
            <li>
              <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5
              </Link>
            </li>
            <li><Link href="/articles/dietician-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ダイエティシャン(Dietician)の口コミ・評判と販売終了後の代替サービス</Link></li>
            <li><Link href="/articles/your-meal/" className="text-accent hover:text-accent-dark transition-colors">YOUR MEAL（ユアミール）の料金・送料・定期の条件</Link></li>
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
        <HakushoUnitPriceTable slugs={["nosh", "mitsuboshi-farm", "shokutakubin", "wellness-dining", "kinnikushokudo-deli"]}
          excludePlans={{ nosh: ["20食プラン"] }}
          extraNote="noshの20食プランは2回目以降の配送でのみ選択でき、2026年11月30日に公式サイトで価格を確認できなかったため計算から除いています（6〜12食プランの価格と送料（4〜12食は同額・関東1,166円）は同日に公式サイトで再確認しました）。"
        />


                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
