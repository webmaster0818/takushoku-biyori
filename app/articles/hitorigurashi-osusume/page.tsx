import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "【2026年最新】一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5｜コスパ・味・栄養で比較";
const ARTICLE_DESCRIPTION =
  "一人暮らしにおすすめの宅食・宅配弁当を目的別にランキング。nosh・三ツ星ファーム・ウェルネスダイニングなど人気5社を比較します。女性向けダイエット食、男性向けボリューム食、シニア向けやわらか食も紹介します。月額費用の試算も掲載しています。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/hitorigurashi-osusume/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅食 一人暮らし おすすめ, 宅配弁当 一人暮らし, 宅食 一人暮らし ランキング, 宅配弁当 コスパ, 宅食 安い, 一人暮らし 食事, 冷凍弁当 おすすめ, 宅配弁当 ダイエット",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-15T00:00:00+09:00",
    modifiedTime: "2026-12-30T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "一人暮らしで冷凍庫が小さいのですが、宅配弁当は利用できますか？",
    answer:
      "一人暮らし用の小型冷蔵庫（冷凍庫30L前後）でも、6食分程度なら保管可能です。noshなら6食プランがあり、容器サイズも横18×縦16.5×高さ4.5cm（公式）とコンパクトです。食宅便やまごころケア食はさらに容器が小さいので、冷凍庫の容量に不安がある方はこちらもおすすめです。配送頻度を1週間に1回にして少量ずつ受け取る方法もあります。",
  },
  {
    question: "宅配弁当だけで1日の栄養は足りますか？",
    answer:
      "宅配弁当（おかずのみ）は1食あたり300〜500kcal程度で、1日3食すべてを宅配弁当にすると栄養が偏る可能性があります。おすすめの使い方は「1日1〜2食を宅配弁当にして、残りは自炊やコンビニで補う」というスタイルです。朝食に果物やヨーグルト、昼食にサラダを追加するなど、ビタミン・食物繊維・カルシウムを意識して補うと良いでしょう。",
  },
  {
    question: "一人暮らしで留守が多いのですが、受け取りは大丈夫ですか？",
    answer:
      "冷凍の宅配弁当は多くがヤマト運輸のクール宅急便で届き、日時指定が可能です（まごころケア食は佐川急便またはヤマト運輸、noshは一部地域で佐川急便。各社公式FAQ・2026年10月13日確認）。不在の場合は不在票が入り、再配達を依頼できます。ただし、冷凍品なので宅配ボックスには入れてもらえません。確実に受け取れる日時をご指定ください。ヤマト運輸のクール宅急便は、受け取り場所を営業所に変更できますが、コンビニ受け取りは利用できません（ヤマト運輸公式サイト・2026年12月28日確認）。平日不在の方は土日の午前中指定がおすすめです。",
  },
  {
    question: "宅配弁当は自炊より高くつきますか？",
    answer:
      "一人暮らしの自炊の食費は月2〜3万円が一般的です。宅配弁当を週5回利用した場合の月額は約1.4〜1.8万円（nosh 10食プラン基準）で、これにご飯代（月2,000円程度）を加えても自炊とほぼ同額か少し安い水準です。さらに自炊の場合は食材を余らせるロスや調理時間のコストもあるため、時間対効果を考えると宅配弁当の方がコスパに優れるケースも少なくありません。",
  },
  {
    question: "途中で解約やプラン変更はできますか？",
    answer:
      "今回紹介した5社はすべて最低継続回数の縛りがなく、1回だけの利用で解約可能です。ウェルネスダイニングを除く4社は、解約金・違約金もかかりません。ウェルネスダイニングは公式FAQで「契約期間の縛りがない」と案内していますが、解約金についての記載は公式ページに見当たりません（2026年12月30日確認）。プラン変更（食数や配送頻度の変更）もマイページやアプリから簡単にできます（ウェルネスダイニングは1回休止がマイページ、複数回休止・解約はフォーム・電話でお届け予定日の7日前まで）。「まずは1回試してみて、合わなければ解約」という気軽な使い方ができるのが、最近の宅配弁当サービスの良いところです。",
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
          <span className="text-foreground">一人暮らしにおすすめの宅食</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "why", label: "一人暮らしに宅配弁当がおすすめな理由" },
    { id: "how-to-choose", label: "一人暮らし向け宅食の選び方5つのポイント" },
    { id: "ranking", label: "【総合ランキング】一人暮らしにおすすめの宅食TOP5" },
    { id: "women", label: "【女性向け】ダイエット・美容におすすめの宅食3選" },
    { id: "men", label: "【男性向け】ボリューム重視の宅食3選" },
    { id: "senior", label: "【シニア向け】やわらか食・制限食の宅食3選" },
    { id: "cost", label: "一人暮らしの宅食 月額コストシミュレーション" },
    { id: "vs-compare", label: "宅配弁当 vs コンビニ弁当 vs 自炊 コスト・栄養比較" },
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

export default function HitorigurashiOsusumePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-15T00:00:00+09:00",
    dateModified: "2026-12-30T00:00:00+09:00",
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
    name: "一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: 5,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "nosh（ナッシュ）",
        description:
          "1食612円〜（12食・税込）。100種類以上のメニューから自由に選べる高コスパ宅配弁当。全メニュー糖質30g・塩分2.5g以下。アプリ対応。nosh club最高ランクなら1食492円。",
        url: "https://nosh.jp/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "三ツ星ファーム",
        description:
          "料理人監修のメニュー125種類以上。おかずプレートは350kcal以下・糖質25g以下・たんぱく質15g以上です（一部商品を除く）。",
        url: "https://mitsuboshifarm.jp/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "ウェルネスダイニング",
        description:
          "気配り宅配食は6コース（糖質＆カロリー制限・塩分制限・たんぱく＆塩分調整など）。別シリーズでやわらか宅配食もあります。栄養相談無料。",
        url: "https://www.wellness-dining.com/",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "まごころケア食",
        description:
          "1食394円〜（21食・お得便）、送料980円込みでも1食約441円です。シニアの一人暮らしにも適した、やさしい味付けです。",
        url: "https://magokoro-care-shoku.com/",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "食宅便",
        description:
          "日清医療食品が運営。管理栄養士監修の約160種類のメニュー。バランス重視のオールラウンダー。",
        url: "https://shokutakubin.com/",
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
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u76ee\u7684\u5225\u30ac\u30a4\u30c9\u30fb\u30e9\u30f3\u30ad\u30f3\u30b0\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u4e00\u4eba\u66ae\u3089\u3057\u306b\u304a\u3059\u3059\u3081\u306e\u5b85\u98df\"}]}" }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-hitorigurashi.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-hitorigurashi-m.webp)" }}>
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
            <time dateTime="2026-04-15">公開: 2026年4月15日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        {/* Lead */}
        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「一人暮らしの食事、毎日コンビニ弁当やカップ麺ばかり...」「自炊は面倒だけど栄養バランスは気になる」——そんな一人暮らしの食事問題を解決するのが<strong>宅食・宅配弁当サービス</strong>です。
          </p>
          <p className="mb-3">
            最近の宅配弁当は、1食500〜700円で栄養バランスの取れた食事がレンジで温めるだけで食べられます。食材の買い出し・調理・後片付けの手間がゼロです。一人暮らしの「食」の悩みをまるごと解決してくれます。
          </p>
          <p>
            この記事では、<strong>一人暮らし向けの宅食サービスを5つの評価基準で比較</strong>し、総合ランキングTOP5を紹介します。さらに<strong>女性向け・男性向け・シニア向け</strong>の目的別おすすめや、<strong>コンビニ弁当・自炊との月額コスト比較</strong>まで、一人暮らしの宅食選びに必要な情報をすべてまとめました。
          </p>
        </div>

        <TableOfContents />

        {/* ===== おすすめな理由 ===== */}
        <SectionHeading id="why">一人暮らしに宅配弁当がおすすめな理由</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          一人暮らしで宅配弁当を利用するメリットは、単に「楽だから」だけではありません。時間・お金・健康の3つの観点から、一人暮らしにこそ宅配弁当がおすすめな理由を解説します。
        </p>

        {[
          {
            icon: "&#9200;",
            title: "圧倒的な時短：調理0分、片付け1分",
            text: "宅配弁当は冷凍のまま電子レンジで4〜6分温めるだけです。買い物・下ごしらえ・調理・後片付けの時間がすべてゼロになります。自炊にかかる時間は1食あたり30〜60分です。宅配弁当なら1日1食利用するだけでも、年間180〜360時間の時間を節約できます。仕事や趣味、自己投資に使える時間が増えるのは、一人暮らし最大のメリットです。容器はそのまま捨てられるので洗い物もほぼゼロです。",
          },
          {
            icon: "&#127860;",
            title: "栄養バランスが自動的に整う",
            text: "一人暮らしの自炊は「作れるもの」が偏りがちで、炭水化物や脂質が多くなりがちです。宅配弁当は管理栄養士が設計したメニューなので、カロリー・糖質・塩分・たんぱく質・食物繊維のバランスが最適化されています。特にnoshは全メニュー糖質30g以下・塩分2.5g以下で設計されており、「何を選んでも健康的」という安心感があります。栄養素を自分で計算する必要がないので、意識しなくても健康的な食事が取れます。",
          },
          {
            icon: "&#128176;",
            title: "食費管理がしやすい（食材ロスなし）",
            text: "一人暮らしの自炊で最大の問題は「食材ロス」です。キャベツ1玉、牛乳1パック、豆腐1丁——一人暮らしでは使い切れずに捨ててしまうことが多く、農林水産省の調査では一人暮らし世帯の食品ロスは年間約3〜5万円分と言われています。宅配弁当なら1食ずつ個包装で冷凍保存されているため、食材ロスはゼロです。食費が「1食◯◯円×食数」で計算できるので、月の食費が予測しやすく家計管理にも役立ちます。",
          },
          {
            icon: "&#10052;",
            title: "冷凍保存でいつでも食べられる",
            text: "冷凍宅配弁当の賞味期限は6ヶ月〜1年と長期保存が可能です。帰宅が遅くなった日、体調が悪い日、「今日は何も作りたくない」日にも、冷凍庫を開けてレンジで温めるだけで食事が用意できます。一人暮らしは「今日の晩ご飯どうしよう」問題が毎日発生しますが、冷凍庫にストックがあるだけで精神的な余裕が生まれます。災害時の非常食としても機能する安心感もあります。",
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
        <SectionHeading id="how-to-choose">一人暮らし向け宅食の選び方5つのポイント</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          宅食サービスは10社以上あり、それぞれ特徴が異なります。一人暮らしの方が宅食を選ぶ際に、特に重視すべき5つのポイントを解説します。
        </p>

        {[
          {
            num: 1,
            title: "1食あたりのコスト（送料込みで計算する）",
            text: "宅食を選ぶ際、まず見るべきは「1食あたりの実質コスト」です。食材費だけでなく送料も含めて計算することをおすすめします。例えば、noshの10食プランは1食620円ですが、送料1,166円（関東・2026年10月10日・公式確認）を含めると実質約737円/食です。一方、まごころケア食は21食（お得便）なら1食394円で、送料980円を含めても約441円/食です（2026年10月12日・公式確認）。見かけの価格に惑わされず、「送料込み1食あたり」で比較することが重要です。一人暮らしの食費の目安は月3万円前後です。宅配弁当を夕食に使う場合、1食700円以下なら月2.1万円（30日）で食費の大部分をカバーできます。",
          },
          {
            num: 2,
            title: "送料（地域差が大きいサービスに注意）",
            text: "宅配弁当の送料は、サービスによって大きく異なります。noshは4〜12食で1,023円（関西）〜1,713円（北海道）、三ツ星ファームは990円（北海道・沖縄2,500円）と、地域によって差があります。一方、まごころケア食は定期（お得便）でも全国一律980円（沖縄・離島1,480円）、ウェルネスダイニングは定期注文の14食・21食なら送料無料（7食は440円）です（nosh・ウェルネスは2026年10月10日・公式確認）。一人暮らしは支出管理が重要なので、送料は必ずご確認ください。",
          },
          {
            num: 3,
            title: "冷凍庫のサイズ（一人暮らし用冷蔵庫の限界を把握する）",
            text: "一人暮らし用の冷蔵庫は冷凍庫が30L前後のものが多く、宅配弁当を10食保管するのは厳しい場合があります。noshのメイン容器は横18×縦16.5×高さ4.5cm（2026年10月29日 公式で確認）で、10食分は冷凍庫の中段ほぼ1段分です。まごころケア食や食宅便は容器がやや小さめで省スペースです。「自分の冷凍庫に何食入るか」を事前に確認してからプランを選びましょう。6食プランにして配送頻度を上げる方法もあります。",
          },
          {
            num: 4,
            title: "メニューの自由度（飽きずに続けられるか）",
            text: "宅配弁当で最も多い解約理由は「飽きた」です。一人暮らしで毎日利用するなら、メニューの豊富さと選択の自由度は非常に重要です。noshは100種類以上から自分で選べ、毎週新メニューが追加されます。三ツ星ファームも125種類以上です（2026年10月9日・公式確認）。一方、ウェルネスダイニングやまごころケア食はコース制で、メニューを自分で選べません。「飽きやすいタイプ」の方は、メニュー数が多く自分で選べるサービスを選びましょう。",
          },
          {
            num: 5,
            title: "解約のしやすさ（気軽に始めて気軽に辞められるか）",
            text: "一人暮らしは生活スタイルが変わりやすいものです。転職、引っ越し、同棲など、環境の変化に合わせて柔軟に利用できるかが重要です。noshはマイページから解約・スキップでき、締切はお届け予定日の4〜5日前です（初回分はキャンセル不可）。三ツ星ファームは公式アプリ・LINE・電話で停止可能です（お届け7日前まで）。ウェルネスダイニングは1回休止がマイページ、複数回休止・解約がフォーム・電話です（お届け7日前まで）。「いつでも辞められる」という安心感があるサービスの方が、気軽に始められます。",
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

        {/* ===== 総合ランキング ===== */}
        <SectionHeading id="ranking">【総合ランキング】一人暮らしにおすすめの宅食TOP5</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          上記の5つの選び方ポイント（コスト・送料・冷凍庫サイズ・メニュー自由度・解約しやすさ）を総合的に評価し、一人暮らしにおすすめの宅食TOP5を選出しました。
        </p>

        <RankingCard
          rank={1}
          name="nosh（ナッシュ）"
          tagline="コスパ × 自由度 No.1。一人暮らしの定番"
          color="bg-yellow-50"
          features={[
            "全メニュー糖質30g以下・塩分2.5g以下",
            "100種類以上から自由に選べる",
            "スマホアプリ対応",
            "nosh club割引（最高ランクで12食1食492円）",
          ]}
          price="612円〜（12食プラン）"
          shipping="1,166円（関東・4〜12食）"
          pros={[
            "メニューの自由度が業界No.1",
            "アプリで注文・管理がストレスフリー",
            "nosh club最高ランクで1食492円（12食）まで下がる",
            "解約がマイページから即可能",
          ]}
          cons={[
            "送料が地域差大（北海道1,713円・4〜12食）",
            "おかずのみ（ご飯なし）",
            "メニューによって当たり外れあり",
          ]}
        />
        <ServiceCapture id="nosh" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          一人暮らしに最もおすすめなのがnosh。1食612円〜（12食）のコスパの良さ、100種類以上のメニューから自分で選べる自由度、アプリの使いやすさ、解約の簡単さ——一人暮らしに必要な要素をすべて高水準で満たしています。1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円・2026年11月27日・公式確認）の割引でお得に始められます。詳しくは<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline">nosh(ナッシュ)の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={2}
          name="三ツ星ファーム"
          tagline="味重視。自宅でレストラン品質を楽しみたい方に"
          color="bg-amber-50"
          features={[
            "プロの料理人監修メニュー",
            "メニュー125種類以上",
            "アプリ・LINEで変更・停止",
            "14食・21食コースは初回送料無料",
          ]}
          price="711円〜（21食・通常の定期便）"
          shipping="990円（北海道・沖縄2,500円）"
          pros={[
            "味のクオリティが冷凍弁当No.1",
            "食へのこだわりが強い方も満足",
            "1個から買える都度購入で試せる",
          ]}
          cons={[
            "noshより1食あたり少し高い",
            "北海道・沖縄は送料2,500円",
            "お得なプランは途中解約に手数料（7,700円〜）",
          ]}
        />
        <ServiceCapture id="mitsuboshi" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          「冷凍弁当でもおいしさは妥協したくない」という方には三ツ星ファームです。プロの料理人が監修したメニューは、「冷凍弁当とは思えない」と口コミで高評価です。定期便とは別に1個から買える都度購入もあるので、まずは味を確認してから判断できます（2026年10月9日・公式確認）。良い口コミ・悪い口コミと解約条件は<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline">三ツ星ファームの口コミ・評判</Link>で整理しています。
        </p>

        <RankingCard
          rank={3}
          name="ウェルネスダイニング"
          tagline="健康管理が必要な方に。管理栄養士に無料相談可"
          color="bg-blue-50"
          features={[
            "気配り宅配食6コース（糖質＆カロリー制限・塩分制限等）",
            "管理栄養士に無料で栄養相談",
            "別シリーズの「やわらか宅配食」（ムースやわらかまで3段階）あり",
            "定期14・21食は送料無料（7食は440円）",
          ]}
          price="約752円〜（栄養バランス21食・税込÷食数）"
          shipping="都度880円／定期7食440円・14食以上無料"
          pros={[
            "医療レベルの食事制限食に対応",
            "管理栄養士に無料相談できる安心感",
            "定期14・21食は送料無料",
          ]}
          cons={[
            "メニューが自分で選べない",
            "味が素朴（レストラン品質ではない）",
            "変更・休止・解約はお届け予定日の7日前まで",
          ]}
        />
        <ServiceCapture id="wellness" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          糖尿病・高血圧・腎臓病などで食事制限が必要な一人暮らしの方には、ウェルネスダイニングが最適です。管理栄養士に電話で無料相談できるのは、一人暮らしで食事管理に不安がある方にとって大きな安心感です。利用者の口コミと全6コースの料金は<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判</Link>、3社の詳しい比較は<Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark underline">【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング</Link>をご覧ください。
        </p>

        <RankingCard
          rank={4}
          name="まごころケア食"
          tagline="送料込みでも21食で1食約441円。シニアの一人暮らしにも"
          color="bg-green-50"
          features={[
            "1食394〜426円（お得便・送料別）",
            "送料は全国一律980円（沖縄・離島1,480円）",
            "やわらか食・たんぱく調整食あり",
            "14食・21食のまとめ買いでさらにお得",
          ]}
          price="398円（14食・お得便5,572円）"
          shipping="980円（沖縄・離島1,480円）"
          pros={[
            "送料込みでも21食なら1食約441円",
            "シニア向けのやわらか食がある",
            "容器がコンパクトで冷凍庫にやさしい",
          ]}
          cons={[
            "メニューが自分で選べない（コース制）",
            "味は家庭的（グルメ志向には物足りない）",
            "若い世代向けのメニューが少ない",
          ]}
        />
        <ServiceCapture id="magokoro" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          コスパ最重視の一人暮らし、特にシニアの一人暮らしにおすすめなのがまごころケア食です。1食394円〜（21食・お得便）で、送料980円を含めても1食約441円という安さが魅力です。やわらか食やたんぱく調整食もあり、高齢の一人暮らしの食事サポートに最適です。味は素朴で家庭的ですが、「毎日食べても飽きない安心感のある味」と評価されています。
        </p>

        <RankingCard
          rank={5}
          name="食宅便"
          tagline="バランス型。メニュー160種類以上の安定感"
          color="bg-purple-50"
          features={[
            "日清医療食品が運営する信頼性",
            "約160種類のメニュー",
            "管理栄養士監修",
            "らくらく定期便は送料940円（都度便1,330円）",
          ]}
          price="690円〜（おまかせコース7食4,830円）"
          shipping="940円（定期）／1,330円（都度）"
          pros={[
            "メニュー数160種類以上で飽きにくい",
            "日清医療食品の安心ブランド",
            "コースの種類が豊富（低糖質・塩分ケア等）",
          ]}
          cons={[
            "noshほどコスパが良くない",
            "三ツ星ファームほど味が突出していない",
            "送料込みでは1食約824円（定期）",
          ]}
        />
        <ServiceCapture id="shokutakubin" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          「突出した強みはないが、弱点もない」というバランス型が食宅便です。日清医療食品が運営しているため信頼性が高く、管理栄養士監修の約160種類のメニューは業界でもトップクラスの品数です。「とりあえず宅配弁当を試してみたい」という方のエントリーモデルとしておすすめです。
        </p>

        <SubHeading>5社の比較一覧表</SubHeading>
        <ComparisonTable
          headers={["サービス", "1食あたり", "送料", "メニュー数", "解約", "おすすめ度"]}
          rows={[
            ["nosh", "612円〜", "1,023円〜（地域別）", "100種類以上", "◎", "★★★★★"],
            ["三ツ星ファーム", "711円〜", "990円", "125種類以上", "○", "★★★★☆"],
            ["ウェルネスダイニング", "約752円〜", "定期14・21食無料（7食440円）", "コース制（お任せ）", "△", "★★★★☆"],
            ["まごころケア食", "394円〜（21食・お得便）", "980円（沖縄・離島1,480円）", "コース制", "○", "★★★★☆"],
            ["食宅便", "690円〜", "940円（定期）／1,330円（都度）", "160種類以上", "○", "★★★☆☆"],
          ]}
        />

        {/* ===== 女性向け ===== */}
        <SectionHeading id="women">【女性向け】ダイエット・美容におすすめの宅食3選</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          一人暮らしの女性に多い「ダイエットしたい」「美容のために栄養バランスを整えたい」というニーズに合った宅食サービスを3つ厳選しました。
        </p>

        {[
          {
            name: "1位：nosh（ナッシュ）",
            reason: "全メニュー糖質30g以下。糖質制限ダイエットに最適",
            detail: "noshは全メニュー糖質30g以下・塩分2.5g以下で設計されており、糖質制限ダイエットに最適です。カロリーは主菜の中央50%で260〜400kcal（2026年10月19日の公式メニュー一覧）と控えめで、夕食をnoshに置き換えるだけで無理なくカロリーを抑えられます。アプリで糖質・カロリー・たんぱく質を確認しながらメニューを選べるので、PFC管理も簡単です。スイーツメニュー（ドーナツ・ロールケーキ等）も糖質オフで、甘いもの好きの方にも嬉しいラインナップです。",
          },
          {
            name: "2位：三ツ星ファーム",
            reason: "低カロリー×高クオリティ。満足感のあるダイエット食",
            detail: "三ツ星ファームのメニューは350kcal以下・糖質25g以下・たんぱく質15g以上で設計されています。カロリーを抑えながらもプロの料理人監修で味のクオリティが高いため、「ダイエット中でも美味しいものが食べたい」という女性に最適です。メニューは125種類以上から選べます。",
          },
          {
            name: "3位：食宅便（低糖質セレクト）",
            reason: "1食あたり糖質10g以下のコースあり。本格的な糖質制限に",
            detail: "食宅便の「低糖質セレクト」は1食あたり糖質10g以下と、nosh（30g以下）よりさらに厳しい糖質制限に対応しています。短期集中でダイエットしたい方、厳密な糖質管理が必要な方におすすめです。日清医療食品の管理栄養士が設計しているため、栄養バランスも安心です。",
          },
        ].map((item) => (
          <div key={item.name} className="bg-pink-50 rounded-lg p-5 mb-4">
            <p className="font-bold mb-1">{item.name}</p>
            <p className="text-sm text-accent font-medium mb-2">{item.reason}</p>
            <p className="text-sm text-foreground/80 leading-relaxed">{item.detail}</p>
          </div>
        ))}

        {/* ===== 男性向け ===== */}
        <SectionHeading id="men">【男性向け】ボリューム重視の宅食3選</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          一人暮らしの男性に多い「量が足りるか心配」「ガッツリ食べたい」というニーズに合った宅食サービスを3つ厳選しました。
        </p>

        {[
          {
            name: "1位：nosh（ナッシュ）",
            reason: "10食プランでまとめ買い＋ご飯大盛りで満足度UP",
            detail: "noshはおかずのみですが、メニューの中にはハンバーグやチキン南蛮など、ボリュームのあるメニューも多数です。10食プランで注文してご飯を大盛りにすれば、成人男性でも十分な満足感が得られます。アプリでたんぱく質量をチェックして高たんぱくメニューを選ぶと、筋トレやボディメイク中の方にも最適です。1食612円〜（12食）のコスパで量と質を両立できます。",
          },
          {
            name: "2位：食宅便（まんぷく亭）",
            reason: "ご飯付きの大容量メニュー。男性の満腹感を重視",
            detail: "食宅便の「まんぷく亭」はご飯付きで1食のボリュームが多い男性向けコースです。通常の宅配弁当では物足りないという男性の声に応えた大容量設計です。1食あたりのカロリーも500kcal以上としっかりあり、「宅配弁当は量が少ない」という不満を解消します。日清医療食品の管理栄養士が設計しているため、ボリュームがありながらも栄養バランスは整っています。",
          },
          {
            name: "3位：三ツ星ファーム",
            reason: "質でカバー。量より味の満足感で選ぶ",
            detail: "三ツ星ファームは量は標準的ですが、味のクオリティが圧倒的に高いため「量は普通だけど満足度が高い」という評価が多く見られます。プロの料理人監修のレストラン品質メニューは、「仕事帰りのご褒美」感覚で楽しめます。ご飯を別途用意して、おかずの質で勝負するスタイルの方におすすめです。",
          },
        ].map((item) => (
          <div key={item.name} className="bg-blue-50 rounded-lg p-5 mb-4">
            <p className="font-bold mb-1">{item.name}</p>
            <p className="text-sm text-accent font-medium mb-2">{item.reason}</p>
            <p className="text-sm text-foreground/80 leading-relaxed">{item.detail}</p>
          </div>
        ))}

        {/* ===== シニア向け ===== */}
        <SectionHeading id="senior">【シニア向け】やわらか食・制限食の宅食3選</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          シニアの一人暮らしでは「噛む力・飲み込む力の衰え」「持病による食事制限」「買い物の負担」が大きな課題です。これらを解決できるシニア向け宅食サービスを3つ厳選しました。離れて暮らすご家族が注文して送る使い方もおすすめです。
        </p>

        {[
          {
            name: "1位：ウェルネスダイニング",
            reason: "糖尿病・腎臓病・高血圧の制限食に完全対応。栄養相談無料",
            detail: "ウェルネスダイニングは気配り宅配食として糖質＆カロリー制限（糖質15g以下）、塩分制限（塩分2.0g以下）、たんぱく＆塩分調整、脂質制限など6コースを用意し、別シリーズで「やわらか宅配食」もあります。管理栄養士に電話で無料相談でき、「自分にはどのコースが合うか」をプロに聞けるのが最大の強みです。高齢の方やそのご家族が安心して利用できるサービスです。送料は定期注文の14食・21食なら無料、7食は440円です（2026年10月10日・公式確認）。",
          },
          {
            name: "2位：まごころケア食",
            reason: "送料980円込みでも21食なら1食約441円。年金生活の方にも続けやすい価格",
            detail: "まごころケア食は1食394円〜（21食・お得便）で、送料980円込みでも1食約441円と、シニアの一人暮らしでも無理なく続けられる価格設定です。やわらか食・たんぱく調整食・糖質制限食などのコースがあり、優しい味付けでシニアの方にも食べやすいと好評です。容器もコンパクトで冷凍庫の場所を取りにくいのもポイントです。",
          },
          {
            name: "3位：食宅便（やわらかい食事）",
            reason: "日清医療食品の信頼感。歯ぐきでつぶせるやわらかさ",
            detail: "食宅便は日清医療食品が運営しており、病院や介護施設にも食事を提供している実績があります。「やわらかい食事」コースは、歯ぐきでつぶせるやわらかさに調理されており、噛む力が弱くなった方でも安心です。見た目は普通の食事と変わらず、食べる楽しみを損なわない工夫がされています。",
          },
        ].map((item) => (
          <div key={item.name} className="bg-amber-50 rounded-lg p-5 mb-4">
            <p className="font-bold mb-1">{item.name}</p>
            <p className="text-sm text-accent font-medium mb-2">{item.reason}</p>
            <p className="text-sm text-foreground/80 leading-relaxed">{item.detail}</p>
          </div>
        ))}

        {/* ===== 月額コスト ===== */}
        <SectionHeading id="cost">一人暮らしの宅食 月額コストシミュレーション</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          一人暮らしで宅配弁当を利用した場合の月額コストを、利用頻度別にシミュレーションしました。「週に何回利用するか」で月額がどう変わるか、具体的な数字でご確認ください。noshの10食プラン（関東在住・送料1,166円）を基準に、2026年10月10日に公式で確認した税込価格で計算しています。
        </p>

        <SubHeading>利用頻度別の月額コスト（nosh 10食プラン基準・関東在住）</SubHeading>
        <ComparisonTable
          headers={["利用パターン", "利用頻度", "月の食数", "食材費+送料", "月額合計", "1食あたり"]}
          rows={[
            ["軽め利用", "週2〜3回", "10食", "6,206円+1,166円", "7,372円", "約737円"],
            ["平日夕食", "週5回", "20食", "12,412円+2,332円", "14,744円", "約737円"],
            ["毎日利用", "毎日", "30食", "18,618円+3,498円", "22,116円", "約737円"],
          ]}
        />

        <SubHeading>サービス別月額比較（週5回利用・関東在住）</SubHeading>
        <ComparisonTable
          headers={["サービス", "プラン", "食材費/月", "送料/月", "月額合計", "1食あたり"]}
          rows={[
            ["nosh", "10食×2回", "12,412円", "2,332円", "14,744円", "約737円"],
            ["三ツ星ファーム", "14食+7食", "17,943円", "1,980円", "19,923円", "949円"],
            ["ウェルネスダイニング（栄養バランス）", "21食×1回", "15,800円", "0円", "15,800円", "約752円"],
            ["まごころケア食（お得便）", "21食", "8,274円", "980円", "9,254円", "約441円"],
            ["食宅便（おまかせ・定期）", "7食×3回", "14,490円", "2,820円", "17,310円", "約824円"],
          ]}
        />
        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">コスト比較のポイント</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>最安：まごころケア食</strong>（月9,254円/1食約441円）——送料980円を含めてもこの5社で最安</li>
            <li><strong>コスパ良好：nosh</strong>（月14,744円/1食約737円）——品質と価格のバランス◎</li>
            <li><strong>中間価格：食宅便</strong>（月17,310円/1食約824円）——noshより1食約90円高いが、メニュー数と医療食品メーカーの安心感がある</li>
            <li><strong>やや高め：三ツ星ファーム</strong>（月約2万円/1食949円）——味のクオリティを考えれば妥当</li>
            <li>nosh clubの最高ランク（累計280食）なら、noshは12食で1食492円（12食×2回で月11,808円＋送料）まで下がる</li>
          </ul>
        </div>

        {/* ===== vs比較 ===== */}
        <SectionHeading id="vs-compare">宅配弁当 vs コンビニ弁当 vs 自炊 コスト・栄養比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          「結局、宅配弁当・コンビニ弁当・自炊のどれが一番いいの？」という疑問にお答えします。コスト・栄養・時間の3軸で比較しました。
        </p>

        <ComparisonTable
          headers={["項目", "宅配弁当（nosh）", "コンビニ弁当", "自炊"]}
          rows={[
            ["1食あたりコスト", "612〜737円（送料込みは約709〜737円）", "500〜800円", "200〜400円"],
            ["月額コスト（夕食のみ）", "約14,700円（10食×2回・関東）", "約15,000〜24,000円", "約6,000〜12,000円"],
            ["調理時間", "レンジ5分", "0分（購入のみ）", "30〜60分"],
            ["買い物時間", "0分（配送）", "10〜20分/回", "30〜60分/回"],
            ["後片付け", "容器を捨てるだけ", "容器を捨てるだけ", "20〜30分"],
            ["栄養バランス", "◎（管理栄養士設計）", "△（偏りがち）", "○（作り手次第）"],
            ["糖質管理", "◎（30g以下保証）", "×（表示なし多い）", "△（自分で計算）"],
            ["塩分管理", "◎（2.5g以下保証）", "×（高塩分が多い）", "○（調整可能）"],
            ["食材ロス", "なし", "なし", "多い（年3〜5万円分）"],
            ["メニューの自由度", "○（60種類+）", "◎（無限）", "◎（無限）"],
            ["続けやすさ", "◎（自動配送）", "○（毎回買い物）", "△（疲れると挫折）"],
          ]}
        />

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="font-bold mb-2">まとめ：一人暮らしには「宅配弁当＋軽い自炊」の併用が効果的です</p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>夕食：宅配弁当</strong>——仕事帰りで疲れている日もレンジで5分です。栄養バランスにも配慮されています。</li>
            <li><strong>朝食：シリアル・ヨーグルト・果物</strong>——調理不要で栄養を補給できます。食物繊維とビタミンを補完。</li>
            <li><strong>昼食：コンビニ or 社食 or 軽い自炊</strong>——状況に応じて柔軟に対応。</li>
            <li><strong>月額の目安：</strong>宅配弁当（夕食）約14,000円 + 朝食・昼食 約15,000円 = 月29,000円。一人暮らしの平均食費（約3万円）とほぼ同額で、栄養バランスは格段に向上します。</li>
          </ul>
        </div>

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
        <SectionHeading id="summary">まとめ：一人暮らしの宅食選び、迷ったらまずnoshから</SectionHeading>

        <SubHeading>目的別おすすめ早見表</SubHeading>
        <ComparisonTable
          headers={["利用目的", "おすすめサービス"]}
          rows={[
            ["コスパ重視・迷ったらこれ", "nosh（ナッシュ）"],
            ["味のクオリティ最優先", "三ツ星ファーム"],
            ["食事制限・健康管理が必要", "ウェルネスダイニング"],
            ["とにかく安く抑えたい", "まごころケア食"],
            ["メニュー数重視・バランス型", "食宅便"],
            ["ダイエット（女性）", "nosh or 三ツ星ファーム"],
            ["ボリューム重視（男性）", "nosh + ご飯大盛り or 食宅便まんぷく亭"],
            ["シニア一人暮らし", "ウェルネスダイニング or まごころケア食"],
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
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">ウェルネス</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">まごころ</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">食宅便</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["一人暮らしおすすめ度", 5, 4, 4, 4, 3],
                  ["コスパ", 5, 3, 3, 5, 4],
                  ["味", 4, 5, 3, 3, 4],
                  ["メニュー自由度", 5, 4, 2, 2, 3],
                  ["使いやすさ", 5, 3, 3, 3, 3],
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
            一人暮らしの宅食選びで迷ったら、まずは<strong>nosh</strong>から始めるのがおすすめです。コスパ・メニューの自由度・アプリの使いやすさ・解約の簡単さと、一人暮らしに必要な要素をすべて高水準で満たしています。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円）の割引があり、10食プランなら初回4,706円でスタートできます。合わなければマイページから解約できます（お届け予定日の4〜5日前まで・初回分はキャンセル不可）。
          </p>
          <p className="text-sm leading-relaxed">
            「毎日のコンビニ弁当やカップ麺を卒業したい」「自炊は面倒だけど健康は気になる」——そんな一人暮らしの食事問題、宅配弁当でスマートに解決してみませんか。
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
            <li><Link href="/articles/fitdish-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">FitDish（フィットディッシュ）の口コミ・評判｜冷蔵パウチのおかず定期便</Link></li>
            <li><Link href="/articles/ana-kinaishoku-tsuhan/" className="text-accent hover:text-accent-dark transition-colors">ANAの機内食は通販で買える？冷凍セットの価格と1食あたり</Link></li>
            <li>
              <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】nosh(ナッシュ)の口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">
                【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
              </Link>
            </li>
            <li><Link href="/articles/okihai-taiou-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">置き配対応の冷凍宅配弁当｜不在時受け取りの方法と各社対応一覧</Link></li>
            <li><Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">冷凍庫が小さい家庭でも続けられる冷凍宅配弁当の選び方</Link></li>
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
