import type { Metadata } from "next";
import Link from "next/link";
import { HakushoUnitPriceTable } from "@/components/HakushoUnitPriceTable";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "【2026年最新】高齢者向け宅配弁当おすすめランキングTOP5｜やわらか食・制限食も比較";
const ARTICLE_DESCRIPTION =
  "高齢者におすすめの宅配弁当を公式情報と出典付きの口コミで比較します。やわらか食・塩分制限・たんぱく調整・ムース食対応の宅食サービスTOP5を紹介します。離れて暮らすご家族からの注文方法、介護食との違い、見守りサービスまで、シニアの宅食選びに必要な情報を網羅しています。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/koureisha-osusume/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅配弁当 高齢者 おすすめ, 高齢者 宅食, シニア 宅配弁当, 高齢者 食事 宅配, やわらか食 宅配弁当, 制限食 宅配, 高齢者 冷凍弁当, 介護食 宅配",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-16T00:00:00+09:00",
    modifiedTime: "2026-12-03T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "高齢の親に宅配弁当を送りたいのですが、離れた場所から注文できますか？",
    answer:
      "はい、ほとんどの宅配弁当サービスは「注文者の住所」と「届け先の住所」を別々に設定できます。ウェルネスダイニング・まごころケア食・食宅便はいずれも対応しています。注文はお子様がWebや電話で行い、届け先をご両親の住所にすれば、離れて暮らしていても定期的に食事を届けられます。ウェルネスダイニングは管理栄養士への電話相談もできるので、ご両親の健康状態に合ったコースを相談してから注文できます。",
  },
  {
    question: "「やわらか食」と「ムース食」の違いは何ですか？",
    answer:
      "やわらか食は通常の食事に近い見た目で、歯ぐきでつぶせる程度のやわらかさに調理したものです。噛む力がやや弱くなった方向けです。ムース食は食材をペースト状にして再形成したもので、噛む力・飲み込む力がかなり弱くなった方向け。見た目は食材の形を再現していますが、舌でつぶせる柔らかさです。ウェルネスダイニングは別シリーズの「やわらか宅配食」で3段階（ほどよくやわらか・かなりやわらか・ムースやわらか）から選べ、食宅便は「やわらかい食事」、まごころケア食は「ムース食」に対応しています。",
  },
  {
    question: "宅配弁当は毎日届けてもらえますか？配達頻度を選べますか？",
    answer:
      "冷凍宅配弁当は7食・14食・21食セットをまとめて配送するスタイルが基本で、毎日届くわけではありません。配送頻度は1週間に1回・2週間に1回・3週間に1回・月1回などから選べます。一方、常温・冷蔵の宅配弁当（ワタミの宅食、配食のふれ愛など）は毎日届けてくれるサービスもあり、見守り機能を兼ねる場合もあります。高齢者の状況に合わせて選びましょう。",
  },
  {
    question: "宅配弁当で塩分制限や糖質制限はどの程度対応していますか？",
    answer:
      "ウェルネスダイニングの気配り宅配食は、塩分制限（塩分2.0g以下）、糖質＆カロリー制限（糖質15g以下・240kcal±10%）、たんぱく＆塩分調整（たんぱく質10g以下）、脂質制限（脂質10g以下）の4つの制限食コースと、栄養バランス系2コースの計6コースです（2026年10月10日・公式確認）。まごころケア食も塩分制限食・糖質制限食・たんぱく調整食・カロリー調整食の4コースがあります。食宅便も低糖質セレクト（糖質10g以下）、塩分ケア（塩分2.0g以下）などが充実しています。持病による食事制限がある方は、これらのサービスから選ぶのが安心です。",
  },
  {
    question: "介護保険で宅配弁当の費用は補助されますか？",
    answer:
      "冷凍宅配弁当サービス（nosh・ウェルネスダイニング等）は介護保険の対象外です。ただし、市区町村が独自に実施する「配食サービス」は、要介護・要支援認定を受けた方に食事代の一部を助成する制度がある場合があります。補助金額は自治体によって異なり、1食あたり200〜400円の補助が出るケースが多くなっています。お住まいの市区町村の高齢福祉課や地域包括支援センターに問い合わせると、利用可能な制度がわかります。",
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
          <span className="text-foreground">高齢者向け宅配弁当おすすめ</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "why", label: "高齢者に宅配弁当がおすすめな理由" },
    { id: "how-to-choose", label: "高齢者向け宅食の選び方5つのポイント" },
    { id: "ranking", label: "【ランキング】高齢者におすすめの宅配弁当TOP5" },
    { id: "detail-review", label: "各サービスの詳細レビュー" },
    { id: "price-compare", label: "料金比較表" },
    { id: "menu-example", label: "高齢者向けメニューの実例紹介" },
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

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (
              <th key={h} className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (
                <td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{cell}</td>
              ))}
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
      <summary className="flex items-center justify-between p-4 font-medium text-sm hover:bg-cream/50 transition-colors">
        <span>{question}</span>
        <span className="faq-arrow text-warm-gray ml-2">&#9660;</span>
      </summary>
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">{answer}</div>
    </details>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star-filled" : "star-empty"}>&#9733;</span>
      ))}
    </span>
  );
}

function RankingCard({ rank, name, tagline, color, features, price, shipping, pros, cons }: {
  rank: number; name: string; tagline: string; color: string; features: string[]; price: string; shipping: string; pros: string[]; cons: string[];
}) {
  const rankColors: Record<number, string> = { 1: "bg-yellow-500", 2: "bg-gray-400", 3: "bg-amber-600", 4: "bg-accent", 5: "bg-accent" };
  return (
    <div className={`${color} rounded-xl p-6 mb-6 border border-warm-border`}>
      <div className="flex items-center gap-3 mb-3">
        <span className={`${rankColors[rank] || "bg-accent"} text-white font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center`}>{rank}</span>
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
              <li key={f} className="flex items-start gap-1.5"><span className="text-accent mt-0.5">&#10003;</span><span>{f}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium text-accent mb-1">メリット</p>
          <ul className="space-y-1">{pros.map((p) => (<li key={p} className="leading-relaxed">{p}</li>))}</ul>
        </div>
        <div>
          <p className="font-medium text-red-600 mb-1">デメリット</p>
          <ul className="space-y-1">{cons.map((c) => (<li key={c} className="leading-relaxed text-foreground/70">{c}</li>))}</ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page Component ---------- */

export default function KoureishaOsusumePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-16T00:00:00+09:00",
    dateModified: "2026-12-03T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: { "@type": "Organization", name: "宅食びより", url: "https://takushoku-biyori.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "高齢者におすすめの宅配弁当ランキングTOP5",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: 5,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ウェルネスダイニング", description: "気配り宅配食6コース（塩分制限・たんぱく＆塩分調整等）＋別シリーズのやわらか宅配食。管理栄養士に無料相談可。高齢者の食事制限に最も幅広く対応しています。", url: "https://www.wellness-dining.com/" },
      { "@type": "ListItem", position: 2, name: "まごころケア食", description: "1食394円〜（21食・お得便）、送料980円込みでも1食約441円です。シルバーライフ運営の高齢者特化サービス。やわらか食・ムース食対応。", url: "https://magokoro-care-shoku.com/" },
      { "@type": "ListItem", position: 3, name: "食宅便", description: "日清医療食品が運営。病院・介護施設への給食実績があります。やわらかい食事コース完備。約160種類のメニュー。", url: "https://shokutakubin.com/" },
      { "@type": "ListItem", position: 4, name: "nosh（ナッシュ）", description: "100種類以上のメニューから自由に選べます。全メニュー糖質30g以下。元気なシニアのバランス食に。", url: "https://nosh.jp/" },
      { "@type": "ListItem", position: 5, name: "Dr.つるかめキッチン", description: "専門医・管理栄養士のダブル監修。糖尿病食・腎臓病食・高血圧食に特化した制限食専門サービス。", url: "https://tsurukame-kitchen.com/" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u76ee\u7684\u5225\u30ac\u30a4\u30c9\u30fb\u30e9\u30f3\u30ad\u30f3\u30b0\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u9ad8\u9f62\u8005\u5411\u3051\u5b85\u914d\u5f01\u5f53\u304a\u3059\u3059\u3081\"}]}" }}
      />
      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-koureisha-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-koureisha-a-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">目的別ガイド・ランキング</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-16">公開: 2026年4月16日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「高齢の親が一人暮らしで栄養が偏っていないか心配...」「糖尿病や高血圧で食事制限が必要だけど、自炊が難しくなってきた」——そんな高齢者の食事の悩みを解決するのが<strong>シニア向け宅配弁当</strong>です。
          </p>
          <p className="mb-3">
            最近の宅配弁当は、やわらか食・ムース食・塩分制限・たんぱく調整など、高齢者特有のニーズに細かく対応しています。管理栄養士が設計した栄養バランスの取れた食事が、レンジで温めるだけで毎日食べられます。
          </p>
          <p>
            この記事では、<strong>高齢者向け宅配弁当5社をやわらか食対応・制限食・価格で比較</strong>し、おすすめランキングTOP5を紹介します。さらに<strong>離れて暮らすご家族からの注文方法</strong>や<strong>介護保険の活用法</strong>まで、シニアの宅食選びに必要な情報をすべてまとめました。
          </p>
        </div>

        <TableOfContents />

        {/* ===== おすすめな理由 ===== */}
        <SectionHeading id="why">高齢者に宅配弁当がおすすめな5つの理由</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          高齢者の食事問題は「栄養の偏り」「買い物の負担」「調理の危険性」など多岐にわたります。宅配弁当が高齢者の食生活をどう改善するのか、5つの観点から解説します。
        </p>

        {[
          {
            icon: "&#127860;",
            title: "管理栄養士が設計した栄養バランスで低栄養を防ぐ",
            text: "高齢者の約15〜20%が低栄養状態と言われています。一人暮らしの高齢者は「お茶漬けだけ」「パンとお茶だけ」のような食事になりがちで、たんぱく質・ビタミン・ミネラルが不足しやすい状況です。宅配弁当は管理栄養士が1食の栄養バランスを計算して設計しているため、「食べるだけ」で必要な栄養素をまんべんなく摂取できます。特にたんぱく質は筋肉量の維持に不可欠で、フレイル（要介護の前段階）予防に直結します。",
          },
          {
            icon: "&#128293;",
            title: "火を使わないから安全。コンロの消し忘れリスクがゼロ",
            text: "高齢者の住宅火災の主な原因のひとつは「コンロの消し忘れ」です。宅配弁当は電子レンジで4〜6分温めるだけなので、コンロを一切使いません。認知機能が低下し始めた高齢者でも安全に食事の準備ができます。包丁も使わないため、手指の力や視力が衰えた方でもケガのリスクがありません。ご家族にとっても「親が安全に食事できている」という安心感は大きなメリットです。",
          },
          {
            icon: "&#128717;",
            title: "買い物の負担がゼロ。重い食材を運ぶ必要なし",
            text: "高齢者にとってスーパーへの買い物は大きな負担です。重い食材を持って歩く、バスに乗る、天候の悪い日も出かける——これらの負担が宅配弁当なら完全にゼロになります。冷凍弁当は7食〜21食まとめて届くので、週に1〜2回の受け取りだけです。定期便にすれば自動的に届くので、注文の手間すら不要です。足腰が弱くなった方、車の運転をやめた方に特におすすめです。",
          },
          {
            icon: "&#129657;",
            title: "やわらか食・ムース食など咀嚼力に合わせた食事が選べる",
            text: "加齢により噛む力・飲み込む力が弱くなると、通常の食事が食べにくくなります。宅配弁当のやわらか食は「歯ぐきでつぶせる」柔らかさに調理されており、見た目は普通の食事と変わらないまま食べやすく仕上げられています。さらに柔らかいムース食は「舌でつぶせる」レベルで、嚥下機能が低下した方にも対応しています。食べやすさのレベルを段階的に選べるのは、介護食専門サービスならではです。",
          },
          {
            icon: "&#128105;",
            title: "離れて暮らすご家族が注文して届けられる安心感",
            text: "宅配弁当は「注文者」と「届け先」を別々に設定できるサービスがほとんどです。お子様が東京から注文し、実家の親御さんに直接届けることが可能です。定期便にすれば自動的に届くため「毎週の安否確認」の役割も果たします。ウェルネスダイニングは管理栄養士への電話相談が無料なので、親御さんの健康状態を伝えて最適なコースを選んでもらうこともできます。",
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
        <SectionHeading id="how-to-choose">高齢者向け宅食の選び方5つのポイント</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          高齢者向け宅配弁当は「やわらかさ」「制限食対応」「価格」など、若い世代とは異なるポイントで選ぶ必要があります。
        </p>

        {[
          { num: 1, title: "食事制限への対応（塩分・糖質・たんぱく質）", text: "高血圧なら塩分2.0g以下、糖尿病なら糖質制限食、腎臓病ならたんぱく質調整食が必要です。ウェルネスダイニングは気配り宅配食の6コース（別シリーズにやわらか宅配食）、まごころケア食は6つのコースで幅広い制限食に対応しています。まずはかかりつけ医に「どの栄養素を制限すべきか」を確認し、対応するコースがあるサービスを選びましょう。" },
          { num: 2, title: "やわらかさのレベル（通常→やわらか→ムース）", text: "噛む力・飲み込む力に合わせて選ぶことが重要です。ウェルネスダイニングの「やわらか宅配食」は3段階（ほどよくやわらか・かなりやわらか・ムースやわらか）から選べます（2026年10月10日・公式確認）。食宅便の「やわらかい食事」は歯ぐきでつぶせるレベルです。まごころケア食の「ムース食」は舌でつぶせるレベルです。迷ったらウェルネスダイニングの管理栄養士に相談するのがおすすめです。" },
          { num: 3, title: "価格と送料（年金生活でも続けられるか）", text: "高齢者の宅配弁当は長期利用が前提です。月額1万円〜1.5万円が無理のない目安です。まごころケア食は1食394円〜（21食・お得便）＋送料980円で、月21食なら約9,254円と最も経済的です（2026年10月12日・公式確認）。ウェルネスダイニングは定期注文の14食・21食なら送料無料、7食は440円です（都度注文は880円・北海道・沖縄1,870円）（2026年10月10日・公式確認）。年金収入で毎月続けられる価格かを必ずご確認ください。" },
          { num: 4, title: "注文方法の簡単さ（電話注文対応があるか）", text: "高齢者本人が注文する場合、スマホやPCの操作が難しいケースがあります。ウェルネスダイニングとまごころケア食は電話注文に対応しており、オペレーターと話しながら注文できます。食宅便もカタログからの電話注文が可能です。ご家族が代わりに注文する場合はWeb注文で問題ありませんが、本人が注文する場合は電話対応の有無をご確認ください。" },
          { num: 5, title: "味付けの優しさ（塩分控えめでも美味しいか）", text: "高齢者向けの宅配弁当は塩分を控えめにする必要がありますが、味が薄すぎると食欲が落ちて低栄養を招きます。ウェルネスダイニングは出汁や香辛料を活用して減塩でも美味しさを保つ工夫がされており、「薄味だけど美味しい」と高齢者の利用者から好評です。まごころケア食も家庭的な優しい味付けで「毎日食べても飽きない」と評価されています。" },
        ].map((point) => (
          <div key={point.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">{point.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{point.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{point.text}</p>
            </div>
          </div>
        ))}

        {/* ===== ランキング ===== */}
        <SectionHeading id="ranking">【ランキング】高齢者におすすめの宅配弁当TOP5</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          制限食対応・やわらか食・価格・味・注文のしやすさの5項目で総合評価し、高齢者におすすめの宅配弁当TOP5を選出しました。
        </p>

        <RankingCard
          rank={1}
          name="ウェルネスダイニング"
          tagline="制限食の種類No.1。管理栄養士に無料相談できる安心感"
          color="bg-yellow-50"
          features={[
            "気配り宅配食6コース＋別シリーズのやわらか宅配食",
            "管理栄養士に電話で無料栄養相談",
            "やわらかさ3段階から選べる",
            "定期14・21食は送料無料（7食は440円）",
          ]}
          price="約752円〜（栄養バランス21食・税込÷食数）"
          shipping="都度880円／定期7食440円・14食以上無料"
          pros={[
            "制限食の種類が業界最多",
            "常駐の管理栄養士に無料で個別相談できる",
            "やわらか食3段階で細かく選べる",
            "離れた家族からの注文にも対応",
          ]}
          cons={[
            "メニューが自分で選べない（コース制）",
            "味は素朴（レストラン品質ではない）",
            "変更・休止・解約はお届け予定日の7日前まで（フォーム・電話）",
          ]}
        />
        <ServiceCapture id="wellness" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          高齢者に最もおすすめなのがウェルネスダイニングです。塩分制限・糖質＆カロリー制限・たんぱく＆塩分調整・脂質制限のコースに加え、別シリーズのやわらか宅配食もあり、高齢者に必要な制限食を網羅しています。管理栄養士への無料電話相談で「父は糖尿病で腎臓も悪いのですが、どのコースがいい？」といった複雑な相談もできます。詳しくは<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={2}
          name="まごころケア食"
          tagline="送料込みでも21食で1食約441円。年金生活でも続けやすい価格"
          color="bg-amber-50"
          features={[
            "1食394〜426円（お得便・送料別）",
            "送料は全国一律980円（沖縄・離島1,480円）",
            "6つの制限食コース（ムース食含む）",
            "冷凍庫無料レンタルあり",
          ]}
          price="398円（14食・お得便5,572円）"
          shipping="980円（沖縄・離島1,480円）"
          pros={[
            "送料込みでも21食なら1食約441円",
            "シルバーライフ運営で高齢者に特化",
            "ムース食まで対応",
            "冷凍庫を無料で借りられる（条件あり）",
          ]}
          cons={[
            "メニューが自分で選べない（コース制）",
            "味は家庭的（グルメ志向には物足りない）",
            "栄養相談はウェルネスダイニングほど手厚くない",
          ]}
        />
        <ServiceCapture id="magokoro" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          コストを最優先する高齢者にはまごころケア食です。1食394円〜（21食・お得便）で、送料980円を含めても1食約441円は、年金生活の方でも無理なく続けやすい価格設定です。高齢者向け配食サービスを専門とするシルバーライフが運営しており、優しい味付けと食べやすさに定評があります。冷凍庫が小さい方向けに冷凍庫の無料レンタル（条件あり）もあるのは高齢者に嬉しいサービスです。詳しくは<Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark underline">まごころケア食の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={3}
          name="食宅便"
          tagline="日清医療食品の信頼感。病院給食レベルの安心品質"
          color="bg-blue-50"
          features={[
            "日清医療食品が運営（病院・介護施設の給食実績）",
            "約160種類のメニュー",
            "やわらかい食事コース完備",
            "低糖質セレクト・塩分ケアコースあり",
          ]}
          price="690円〜（おまかせコース7食4,830円）"
          shipping="940円（定期）／1,330円（都度）"
          pros={[
            "病院や介護施設への給食実績がある信頼性",
            "メニュー160種類以上で飽きにくい",
            "やわらかい食事コースの品質が高い",
          ]}
          cons={[
            "送料込みでは1食約824円（おまかせ7食・定期）と、まごころケア食より高い",
            "注文がWebメイン（高齢者本人には難しい場合も）",
          ]}
        />
        <ServiceCapture id="shokutakubin" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          医療食品メーカーの信頼感を重視する方には食宅便です。日清医療食品は全国約5,300の病院・介護施設に給食を提供しており、医療レベルの栄養管理ノウハウが冷凍弁当にも活かされています。詳しくは<Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark underline">食宅便の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={4}
          name="nosh（ナッシュ）"
          tagline="元気なシニアに。メニュー自由度No.1の宅配弁当"
          color="bg-green-50"
          features={[
            "100種類以上から自由に選べる",
            "全メニュー糖質30g以下・塩分2.5g以下",
            "スマホアプリ対応",
            "nosh club割引（最高ランクで12食1食492円）",
          ]}
          price="612円〜（12食プラン）"
          shipping="1,166円（関東・4〜12食）"
          pros={[
            "メニューの自由度が業界No.1",
            "糖質・塩分が自動的に制限される",
            "お孫さんと一緒にアプリで選ぶ楽しさ",
          ]}
          cons={[
            "やわらか食やムース食がない",
            "送料が地域差大",
            "アプリ操作が高齢者には難しい場合がある",
          ]}
        />
        <ServiceCapture id="nosh" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          噛む力・飲み込む力に問題のない元気なシニアにはnoshもおすすめです。全メニュー糖質30g以下・塩分2.5g以下で、意識しなくても糖質・塩分制限ができます。メニューを自分で選べる楽しさがあり、「食の自由」を大切にしたいアクティブシニアに人気です。詳しくは<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline">nosh(ナッシュ)の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={5}
          name="Dr.つるかめキッチン"
          tagline="専門医+管理栄養士のダブル監修。持病がある方に"
          color="bg-purple-50"
          features={[
            "専門医が監修した制限食",
            "糖尿病食・腎臓病食・高血圧食に特化",
            "専門医＆管理栄養士のダブル監修の献立",
            "定期便で送料無料",
          ]}
          price="710円〜（7食プラン・定期）"
          shipping="770円〜（定期便無料）"
          pros={[
            "専門医監修の制限食は高齢者に安心",
            "定期便で送料無料はコスパ良好",
            "持病に特化したきめ細かいメニュー設計",
          ]}
          cons={[
            "メニューが自分で選べない",
            "知名度がウェルネスダイニングより低い",
            "メニュー数がやや少ない",
          ]}
        />
        <ServiceCapture id="tsurukame" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          糖尿病・腎臓病・高血圧などの持病があり、医師の指導のもと食事管理が必要な方にはDr.つるかめキッチンです。糖尿病専門医や日本内科学会認定医などがコースごとに監修しており（公式）、医療レベルの制限食を自宅で手軽に食べられます。定期便は送料無料で、費用面でも優れています。
        </p>

        {/* ===== 詳細レビュー ===== */}
        <SectionHeading id="detail-review">各サービスの詳細レビュー</SectionHeading>

        <SubHeading>ウェルネスダイニング - 高齢者対応力No.1</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          ウェルネスダイニングが高齢者に最もおすすめな理由は「対応力の広さ」です。糖質＆カロリー制限（糖質15g以下・240kcal±10%）、塩分制限（塩分2.0g以下）、たんぱく＆塩分調整（たんぱく質10g以下）、脂質制限、別シリーズのやわらか宅配食（3段階）と、高齢者に必要な制限食をほぼすべてカバーしています。管理栄養士への電話相談で「母は糖尿病と腎臓病を併発しているのですが...」といった複雑なケースにも対応してもらえます。出汁や香辛料を活用した減塩調理で、「塩分が少なくても美味しい」と利用者から好評です。送料は定期注文の14食・21食なら無料、7食は440円です（2026年10月10日・公式確認）。
        </p>

        <SubHeading>まごころケア食 - 高齢者専門のコスパ王</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          まごころケア食は、高齢者向け配食サービスを専門とするシルバーライフが運営しています。高齢者の味覚や食べやすさを熟知した上でメニューを開発しており、「優しい味付けで毎日食べても飽きない」という声が多く見られます。1食394円〜（21食・お得便）、送料980円込みでも1食約441円というコスパは、年金生活の高齢者にとって大きな魅力です。冷凍庫無料レンタル（定期便で14食以上注文の場合）もあり、冷凍庫が小さい高齢者世帯にも対応できます。ムース食にも対応しており、嚥下機能が低下した方でも利用可能です。
        </p>

        <SubHeading>食宅便 - 病院給食レベルの安心品質</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          食宅便を運営する日清医療食品は、全国約5,300の病院・介護施設に給食を提供している国内最大の医療食品メーカーです。この実績に基づく栄養管理ノウハウが冷凍宅配弁当にも活かされており、「やわらかい食事」コースは見た目は普通の食事なのに歯ぐきでつぶせる柔らかさです。約160種類のメニューは業界トップクラスの豊富さで、長期利用しても飽きにくいのが強みです。低糖質セレクト（糖質10g以下）、塩分ケア（塩分2.0g以下）など、制限食のバリエーションも充実しています。
        </p>

        <SubHeading>nosh - アクティブシニアの自由な食生活に</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          noshは「やわらか食」「ムース食」がないため、咀嚼・嚥下機能に問題のある方には向きません。しかし、元気なシニアにとっては100種類以上のメニューから自由に選べる楽しさが最大の魅力です。全メニュー糖質30g以下・塩分2.5g以下で、意識しなくても生活習慣病予防に適した食事が取れます。お孫さんと一緒にアプリでメニューを選ぶ楽しみがあり、「食を通じた家族のコミュニケーション」にもなります。
        </p>

        <SubHeading>Dr.つるかめキッチン - 専門医監修の安心感</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          Dr.つるかめキッチンは、糖尿病専門医・日本内科学会認定医・総合内科専門医などがコースごとに監修する制限食専門サービスです（公式の各コースページ）。「医師が監修している」という安心感は、持病のある高齢者やそのご家族にとって大きな判断材料です。糖尿病食は糖質15g以下・塩分2.0g以下・カロリー240kcal±10%、腎臓病食はたんぱく質10g以下・カリウム500mg以下・塩分2.0g以下と、細かい栄養制限に対応しています。定期便で送料無料になるのもコスパ面で優秀です。
        </p>

        {/* ===== 料金比較 ===== */}
        <SectionHeading id="price-compare">料金比較表</SectionHeading>

        <SubHeading>5社の料金・対応食比較一覧</SubHeading>
        <ComparisonTable
          headers={["サービス", "1食あたり", "送料", "やわらか食", "制限食", "栄養相談"]}
          rows={[
            ["ウェルネスダイニング", "約752円〜（税込÷食数）", "定期14・21食無料（7食440円）", "3段階（別シリーズ）", "気配り宅配食6コース", "無料"],
            ["まごころケア食", "394円〜（21食・お得便）", "980円（沖縄・離島1,480円）", "ムース食あり", "6コース", "公式に記載なし"],
            ["食宅便", "690円〜", "940円（定期）／1,330円（都度）", "あり", "5コース以上", "コース選びの相談可（コールセンターに管理栄養士在籍）"],
            ["nosh", "612円〜", "1,023円〜（地域別）", "なし", "糖質30g・塩分2.5g以下", "公式に記載なし"],
            ["Dr.つるかめキッチン", "663円〜", "定期無料", "なし", "5コース", "公式に記載なし（献立は専門医＆管理栄養士の監修）"],
          ]}
        />
        <p className="text-xs text-warm-gray -mt-4 mb-6">※「栄養相談」は2026年10月14日に各公式サイト・公式FAQで確認しています。「公式に記載なし」は相談窓口の案内が見つからなかったもので、相談できないことを確認したものではありません。</p>

        <SubHeading>月額コストシミュレーション（毎日夕食利用）</SubHeading>
        <ComparisonTable
          headers={["サービス", "プラン", "食材費/月", "送料/月", "月額合計"]}
          rows={[
            ["ウェルネスダイニング（塩分制限）", "21食×約1.4回", "約22,650円", "0円（定期21食は無料）", "約22,650円"],
            ["まごころケア食（お得便）", "21食×約1.4回", "約11,580円", "約1,370円", "約12,960円"],
            ["食宅便（おまかせ・定期）", "7食×約4.3回", "約20,770円", "約4,040円", "約24,810円"],
            ["nosh", "10食×3回", "18,618円", "3,498円（関東）", "22,116円"],
            ["Dr.つるかめキッチン", "21食×約1.4回", "約20,060円", "0円", "約20,060円"],
          ]}
        />

        <p className="text-xs text-warm-gray -mt-4 mb-6">※ウェルネスダイニング・noshは2026年10月10日に公式サイトで確認した税込価格・送料から算出しています（ウェルネスは塩分制限21食16,178円、noshは10食6,206円・関東送料1,166円）。食宅便は2026年10月12日に公式サイトで確認しています（おまかせコース7食4,830円・らくらく定期便送料940円）。まごころケア食も同日に確認しています（お得便21食8,274円・送料980円）。その他は記事作成時の公開データです。</p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">高齢者のコスパの比較結果</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>最安：まごころケア食</strong>（月約12,960円）——送料980円を含めてもこの5社で最安</li>
            <li><strong>相談付き：ウェルネスダイニング</strong>（月約22,650円）——管理栄養士の相談料込みと考えれば妥当</li>
            <li><strong>信頼感：食宅便</strong>（月約24,810円）——この5社の試算では最も高いが、病院給食メーカーの安心品質</li>
            <li><strong>持病重視：Dr.つるかめキッチン</strong>（月約20,060円）——専門医監修で定期便送料無料</li>
          </ul>
        </div>

        {/* ===== メニュー実例 ===== */}
        <SectionHeading id="menu-example">高齢者向けメニューの実例紹介</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          「実際にどんなメニューが届くのか」をイメージしていただくため、各サービスの高齢者向けメニューの例を紹介します。
        </p>

        <SubHeading>ウェルネスダイニング - 塩分制限食の例</SubHeading>
        <ComparisonTable
          headers={["メニュー名", "カロリー", "塩分", "たんぱく質"]}
          rows={[
            ["鶏肉の照り焼き風", "約270kcal", "1.8g", "16.5g"],
            ["さわらの西京焼き", "約240kcal", "1.5g", "14.2g"],
            ["豚肉の生姜焼き風", "約290kcal", "1.9g", "17.8g"],
          ]}
        />

        <SubHeading>まごころケア食 - 健康バランス食の例</SubHeading>
        <ComparisonTable
          headers={["メニュー名", "カロリー", "塩分", "たんぱく質"]}
          rows={[
            ["さばの味噌煮", "約280kcal", "2.0g", "15.3g"],
            ["肉じゃが", "約260kcal", "1.8g", "12.5g"],
            ["鮭の塩焼きと煮物", "約250kcal", "1.9g", "16.1g"],
          ]}
        />

        <SubHeading>高齢者の1日の食事プラン例（1日1,600kcal目標）</SubHeading>
        <ComparisonTable
          headers={["食事", "メニュー例", "カロリー", "塩分"]}
          rows={[
            ["朝食", "ご飯150g+味噌汁+卵焼き+漬物少量", "約450kcal", "約2.0g"],
            ["昼食", "うどん+野菜の煮物", "約500kcal", "約2.5g"],
            ["夕食", "ウェルネスダイニング塩分制限食+ご飯100g", "約430kcal", "約1.8g"],
            ["合計", "", "約1,380kcal", "約6.3g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          高齢者の1日の塩分目標は6.5g以下です（日本高血圧学会推奨）。夕食をウェルネスダイニングの塩分制限食にすれば、1日の塩分を6g台に抑えることが可能です。朝食・昼食の塩分も意識すると、さらに効果的です。
        </p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：高齢者の宅食選び、迷ったらウェルネスダイニングから</SectionHeading>

        <SubHeading>目的別おすすめ早見表</SubHeading>
        <ComparisonTable
          headers={["ご高齢者の状況", "おすすめサービス"]}
          rows={[
            ["食事制限あり（糖尿・高血圧等）", "ウェルネスダイニング"],
            ["コスパ最優先（年金生活）", "まごころケア食"],
            ["やわらか食・ムース食が必要", "ウェルネスダイニング or まごころケア食"],
            ["医療食品メーカーの安心感重視", "食宅便"],
            ["元気でメニューを自分で選びたい", "nosh（ナッシュ）"],
            ["専門医監修の制限食が必要", "Dr.つるかめキッチン"],
          ]}
        />

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">項目</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">ウェルネス</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">まごころ</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">食宅便</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">nosh</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">つるかめ</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["高齢者おすすめ度", 5, 5, 4, 3, 4],
                  ["制限食対応", 5, 4, 4, 2, 5],
                  ["やわらか食", 5, 4, 4, 1, 1],
                  ["コスパ", 3, 5, 3, 3, 3],
                  ["相談サポート", 5, 2, 4, 1, 2],
                ].map(([label, ...scores], i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    <td className="border border-warm-border px-3 py-2 font-medium text-xs">{label as string}</td>
                    {(scores as number[]).map((score, j) => (
                      <td key={j} className="border border-warm-border px-3 py-2"><StarRating count={score} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            高齢者の宅食選びで迷ったら、まずは<strong>ウェルネスダイニング</strong>がおすすめです。制限食の種類が最も多く、管理栄養士への無料相談で「自分（または親御さん）に合ったコース」を一緒に選んでもらえます。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            コスト重視の方は<strong>まごころケア食</strong>（1食394円〜・送料980円込みで21食なら1食約441円）が候補です。年金生活でも無理なく続けられる価格で、高齢者に特化した優しい味付けが好評です。
          </p>
          <p className="text-sm leading-relaxed">
            「親がきちんと食べているか心配」「火を使った料理が危なくなってきた」——そんな高齢者の食事の悩み、宅配弁当で安全に解決してみませんか。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            ウェルネスダイニングの口コミ・評判を徹底調査
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            まごころケア食の口コミ・評判を徹底調査
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
          </Link>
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
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配4社を比較（1食の塩分2.0g以下のコース）</Link></li>
            <li><Link href="/articles/jinzobyo-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">腎臓病向けの宅配弁当4社（たんぱく質・カリウムの基準）</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配7社を比較｜やわらか食・ムース食の段階と料金</Link></li>
            <li><Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】ウェルネスダイニングの口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】まごころケア食の口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】食宅便の口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング</Link></li>
            <li><Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5</Link></li>
            <li><Link href="/articles/coopdeli-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">コープ（生協）の宅配弁当の口コミ｜コープデリ夕食宅配は冷蔵で平日毎日お届け</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の料金・配達料・安否確認｜1食から頼める高齢者向け宅配弁当</Link></li>
            <li><Link href="/articles/lifedeli-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ライフデリの口コミ・評判｜43都道府県の普通食の価格と治療食の料金</Link></li>
            <li><Link href="/articles/kenko-chokkyubin-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">健康直球便の口コミ・評判（6種類の調整食の冷凍弁当）</Link></li>
            <li><Link href="/articles/koureisha-tanpakushitsu/" className="text-accent hover:text-accent-dark transition-colors">高齢者のたんぱく質は1日何g？（食事摂取基準2025と宅配弁当の公表値）</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-kyoto/" className="text-accent hover:text-accent-dark transition-colors">京都市の高齢者向け宅配弁当（11区の配達エリア）</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-sapporo/" className="text-accent hover:text-accent-dark transition-colors">札幌市の高齢者向け宅配弁当（10区の配達エリア）</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-nagoya/" className="text-accent hover:text-accent-dark transition-colors">名古屋市の高齢者向け宅配弁当（16区の配達エリア）</Link></li>
            <li><Link href="/articles/koureisha-shokujiryou/" className="text-accent hover:text-accent-dark transition-colors">高齢者の食事量の目安（食事摂取基準2025と宅配弁当の1食の量）</Link></li>
            <li><Link href="/articles/kenko-gochisoubin/" className="text-accent hover:text-accent-dark transition-colors">健康ごちそう便 by ナッシュ（ごはん付き・塩分2.5g以下）</Link></li>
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
        <HakushoUnitPriceTable
          slugs={["wellness-dining", "magokoro-care-shoku", "shokutakubin", "tsurukame-kitchen", "nosh", "watami-takushoku"]}
          excludePlans={{ nosh: ["20食プラン"] }}
          extraNote="noshの20食プランは2回目以降の配送でのみ選択でき、2026年11月29日に公式サイトで価格を確認できなかったため計算から除いています。表の6社の料金・送料は、2026年11月29日に各社の公式サイトで再確認しました。"
        />


                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
