import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "マッスルデリの口コミ・評判｜料金・塩分・アレルギー・配送の締切を公式で確認【2027年1月】";
const ARTICLE_DESCRIPTION =
  "マッスルデリの口コミ・評判を、公式サイト掲載の利用者の声とメディアのSNS調査（出典つき）で整理しました。4プランの料金・送料込みの1食単価、プラン別の食塩相当量、アレルギー表示の変更（7品目）、1月14日までの新春1,000円OFFクーポンを2027年1月2日に公式サイトで確認しています。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/muscle-deli-reviews/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "マッスルデリ 口コミ, マッスルデリ 評判, Muscle Deli 口コミ, マッスルデリ 料金, マッスルデリ プラン, 高タンパク 宅配弁当, 筋トレ 弁当, ダイエット 宅配, 高タンパク 冷凍弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-05-28T00:00:00+09:00",
    modifiedTime: "2027-01-02T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "マッスルデリはアレルギーに対応していますか？",
    answer:
      "公式FAQでは、特定原材料8品目と準ずる20品目の計28品目について各メニューのアレルギー情報を表示しています。ただし「アレルギーの完全対応はしておりません」とされており、同じ製造ラインでアレルギー品目を含む商品も作っているため、重い症状が出る方は利用を控えるよう案内されています。アレルギー食材の登録はおまかせメニューコースのみが対象です。2026年12月16日には22品目の商品情報が更新され、うち7品目のアレルギー表示が変わっているため（お知らせは12月25日に更新）、届いた商品のパッケージ表示もあわせて確認してください（2027年1月2日確認）。",
  },
  {
    question: "マッスルデリは本当に筋トレやボディメイクに効果ありますか？",
    answer:
      "マッスルデリは「高タンパク・低脂質・栄養バランス」をコンセプトに設計された宅配食です。各プランの商品ページ（2027年1月2日確認）では、LEANはタンパク質30g以上、MAINTAINは35g以上、GAINは50g以上、LOW CARBは20g以上と表示されており、PFCバランスを管理したいトレーニーやダイエッターに向く構成です。公式サイトの利用者の声にも「※個人の感想であり、効能・効果を保証するものではありません」と記載があるとおり、食べるだけで痩せる・筋肉がつくわけではなく、運動と1日の総摂取カロリーの管理が前提です。",
  },
  {
    question: "LEAN/MAINTAIN/GAIN/LOW CARBはどう選べばいい？",
    answer:
      "公式の商品ページでは、LEANが「女性ダイエット用」（350〜450kcal・タンパク質30g以上・糖質35g以下・脂質15g以下）、MAINTAINが「男性ダイエット用」（450〜550kcal・35g以上・55g以下・20g以下）、GAINが「増量用」（550〜750kcal・50g以上・75g以下・25g以下）、LOW CARBが「低糖質ダイエット用」（350kcal以上・20g以上・糖質15g以下）とされています（2027年1月2日確認）。LEANは「カロリーを大きく抑えたい男性」にもすすめられています。",
  },
  {
    question: "マッスルデリの賞味期限と保存方法は？",
    answer:
      "公式FAQでは「出荷時点で、賞味期限が30日以上あるものをお届け」とされています。冷凍庫で保存し、フタをはがさず電子レンジで加熱します。600Wの目安はLEAN 4分30秒・MAINTAIN 5分30秒・GAIN 9分です。自然解凍には対応していないため、職場に持っていく場合は冷凍のまま保冷バッグに入れ、食べる直前に加熱するよう案内されています（2027年1月2日確認）。",
  },
  {
    question: "解約は簡単にできますか？縛りはありますか？",
    answer:
      "通常の定期プランは「縛りなしのため、初回ご利用後の解約も可能」と商品ページに記載されています。解約は公式の定期購入解約申込フォームから、お届け予定日の5日前までに申請します（問い合わせフォームからのメッセージだけでは解約扱いになりません）。一方、定期継続割プラン（6回・12回・24回）は、契約回数に満たずに解約すると、直近でお届けした1回分の商品代金（送料は除く）が違約金としてかかり、回数を終えると自動更新されます（2027年1月2日確認）。詳しくはマッスルデリの解約方法の記事にまとめています。",
  },
  {
    question: "1食あたりの価格はどれくらい？noshより高い？",
    answer:
      "単品（5食・税込）で見ると、LEAN 5,800円（1食1,160円）・LOW CARB 6,134円（1,227円）・MAINTAIN 6,469円（1,294円）・GAIN 7,787円（1,557円）で、別途送料（5食1,200円・10〜15食1,420円）がかかります。定期の初回は25%OFF、2回目以降は10%OFFです（2027年1月2日 公式確認）。noshの公式プランページでは6〜12食プランが1食719〜612円（送料別・同日確認）と表示されており、1食単価ではマッスルデリが高めです。送料まで含めると、定期2回目以降でもLEAN 15食の約1,093円〜GAIN 5食の約1,640円です（2027年1月2日 公式の価格から当サイトが計算）。",
  },
  {
    question: "友達紹介のクーポンやポイントはありますか？",
    answer:
      "公式FAQによると、会員が家族や友人に配れる「紹介クーポン」があり、紹介された人がクーポンを使うと、紹介した人に1人につき2,500円分のポイントが付きます（付与ポイントは変更の可能性あり）。ポイントは1ポイント1円で、1回に使えるのは2,000ポイントまで、有効期限は最後に付与された日から60日間です。紹介クーポンはほかのクーポンと併用できず、ほかの割引がすでに適用されているプランでも使えません。紹介された側の割引額はFAQに記載がないため、クーポンに表示される内容を確認してください（2027年1月2日確認）。",
  },
];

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
          <Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">マッスルデリの口コミ・評判</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "price", label: "料金・送料・1食単価の早見表（2027年1月2日 公式確認）" },
    { id: "before-order", label: "注文前に確認したいこと（塩分・アレルギー・温め・苦手メニュー・締切・お知らせ）" },
    { id: "about", label: "マッスルデリとは？基本情報まとめ" },
    { id: "plans", label: "4つのプラン(LEAN/MAINTAIN/GAIN/LOW CARB)解説" },
    { id: "good-reviews", label: "マッスルデリの良い口コミ・評判" },
    { id: "bad-reviews", label: "マッスルデリの悪い口コミ・評判" },
    { id: "merits", label: "口コミから分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット3つ" },
    { id: "recommend", label: "マッスルデリがおすすめな人・おすすめしない人" },
    { id: "comparison", label: "他の高タンパク宅配との比較" },
    { id: "faq", label: "よくある質問(FAQ)" },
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

// 2026-12-02 felmat 6292（Muscle Deli お試し購入）の計測リンク。href・計測画像は提供コードのまま（文言のみサイト側）
const MD_AFF = "https://t.felmat.net/fmcl?ak=O62928.1.3103514N.B1357443";
const MD_IMP = "https://t.felmat.net/fmimp/O62928.3103514N.B1357443";

function CTAButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a
        href={href}
        target="_blank"
        rel="nofollow noopener sponsored"
        className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md"
      >
        {children}
      </a>
      {href === MD_AFF && <img src={MD_IMP} width={1} height={1} alt="" style={{ border: "none" }} />}
      <p className="text-xs text-warm-gray mt-2">※公式サイトへ移動します</p>
    </div>
  );
}

export default function MuscleDeliReviewsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-05-28T00:00:00+09:00",
    dateModified: "2027-01-02T00:00:00+09:00",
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      { "@type": "ListItem", position: 3, name: "マッスルデリの口コミ・評判" },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-kou-tanpaku.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-kou-tanpaku-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
            口コミ・評判
          </span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
            {ARTICLE_TITLE}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-05-28">公開: 2026年5月28日</time>
            <time dateTime="2027-01-02">更新: 2027年1月2日（料金・送料を公式で再確認。新春クーポン、アレルギー表示が変わる7品目、塩分の集計、年末年始の案内を更新）</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link></span>
          </div>
          <div className="mt-3 text-xs text-warm-gray bg-yellow-50 border border-yellow-200 rounded p-2">
            PR: 本記事には広告(アフィリエイトリンク)が含まれます。価格・プラン内容は変更される場合があるため、最新情報は必ず<a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer sponsored" className="text-accent underline">公式サイト</a>でご確認ください。
          </div>
        </header>
        </div>{/* /subhead */}

        {/* 料金・プラン早見表（2027-01-02 公式確認） */}
        <section id="price" className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white scroll-mt-20">
          <h2 className="font-bold text-lg mb-3">マッスルデリの料金・送料・1食単価の早見表（2027年1月2日 公式確認）</h2>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  {["プラン（5食）", "単品", "定期 初回（25%OFF）", "定期 2回目〜（10%OFF）", "1食あたり（単品）", "栄養の目安（1食）"].map((h) => (
                    <th key={h} className="border border-warm-border px-3 py-2 text-left font-bold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["LEAN（女性ダイエット用）", "5,800円", "4,342円", "5,216円", "1,160円", "350〜450kcal・P30g以上・糖質35g以下・脂質15g以下"],
                  ["MAINTAIN（男性ダイエット用）", "6,469円", "4,849円", "5,821円", "1,294円", "450〜550kcal・P35g以上・糖質55g以下・脂質20g以下"],
                  ["GAIN（増量用）", "7,787円", "5,832円", "6,998円", "1,557円", "550〜750kcal・P50g以上・糖質75g以下・脂質25g以下"],
                  ["LOW CARB（低糖質）", "6,134円", "4,590円", "5,508円", "1,227円", "350kcal以上・P20g以上・糖質15g以下"],
                ].map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    {row.map((c, j) => (
                      <td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mb-4">※すべて税込・送料別。各プランの商品ページ（おまかせメニュー・5食）に表示された金額です。1食あたりは単品の税込価格÷5で当サイトが計算。</p>

          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  {["単品の食数別（税込）", "5食", "10食", "15食"].map((h) => (
                    <th key={h} className="border border-warm-border px-3 py-2 text-left font-bold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["LEAN", "5,800円（1,160円/食）", "11,351円（1,135円/食）", "16,632円（1,109円/食）"],
                  ["MAINTAIN", "6,469円（1,294円/食）", "12,668円（1,267円/食）", "18,608円（1,241円/食）"],
                  ["GAIN", "7,787円（1,557円/食）", "15,304円（1,530円/食）", "22,572円（1,505円/食）"],
                  ["LOW CARB", "6,134円（1,227円/食）", "12,020円（1,202円/食）", "17,626円（1,175円/食）"],
                  ["送料（税込）", "1,200円", "1,420円", "1,420円"],
                ].map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    {row.map((c, j) => (
                      <td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mb-4">※10食・15食は、商品ページのデータに記載された税抜の単品価格（例: LEAN 10食10,510円・15食15,400円）に食品の軽減税率8%をかけて当サイトが換算した目安です。送料は北海道・沖縄県が1,530円〜。</p>

          <p className="text-sm font-bold mb-2">送料まで含めた1食あたり（定期 2回目以降・税込）</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  {["定期2回目〜＋送料", "5食", "10食", "15食"].map((h) => (
                    <th key={h} className="border border-warm-border px-3 py-2 text-left font-bold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["LEAN", "約1,283円", "約1,163円", "約1,093円"],
                  ["MAINTAIN", "約1,404円", "約1,281円", "約1,211円"],
                  ["GAIN", "約1,640円", "約1,519円", "約1,448円"],
                  ["LOW CARB", "約1,342円", "約1,222円", "約1,152円"],
                  ["送料の上乗せ（1食あたり）", "240円", "142円", "約95円"],
                ].map((row, i) => (
                  <tr key={row[0]} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    {row.map((c, j) => (
                      <td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mb-4">※各プランの商品ページのデータに記載された定期（2回目以降）の税抜価格（例: LEAN 5食4,830円・10食9,450円・15食13,860円）に8%をかけ、送料（5食1,200円・10〜15食1,420円）を足して食数で割った当サイトの計算です（2027年1月2日確認・北海道と沖縄県を除く）。5食で続けると送料だけで1食240円上乗せになるため、続けると決めたら10食・15食のほうが1食あたりは下がります。</p>

          <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
            <li><strong>通常の定期プランは縛りなし</strong>: 初回25%OFF、2回目以降も毎回10%OFF。初回のあとに解約できます（お届け周期は1週間・2週間から選択）</li>
            <li><strong>定期継続割プラン</strong>: 6回（2回目〜13%OFF）・12回（15%OFF）・24回（20%OFF）。回数の途中で解約すると、直近でお届けした1回分の商品代金（送料は除く）が違約金としてかかり、回数を終えると自動更新</li>
            <li><strong>変更・スキップ・解約の期限</strong>: マイページでの変更・スキップはお届け予定日の5日前まで、解約は解約申込フォームから5日前まで</li>
            <li><strong>受け取り</strong>: ヤマト運輸の冷凍便。通常の宅配ボックスでは受け取れず、冷凍対応の宅配ボックスのみ可</li>
            <li><strong>そのほか</strong>: 賞味期限は出荷時点で30日以上、容器は約20×15×4.5cm（GAINは高さ5cm）、支払いはクレジットカード（1回払い）・GMO後払い（手数料370円）、LINEで管理栄養士に食事相談ができます</li>
          </ul>
          <p className="text-xs text-warm-gray mb-3">※出典: マッスルデリ公式 <a href="https://muscledeli.jp/shop/products/page-md-lean-base" target="_blank" rel="noopener noreferrer" className="text-accent underline">LEAN</a>・<a href="https://muscledeli.jp/shop/products/page-md-maintain-base" target="_blank" rel="noopener noreferrer" className="text-accent underline">MAINTAIN</a>・<a href="https://muscledeli.jp/shop/products/page-md-gain-base" target="_blank" rel="noopener noreferrer" className="text-accent underline">GAIN</a>・<a href="https://muscledeli.jp/shop/products/page-md-low-carb-base" target="_blank" rel="noopener noreferrer" className="text-accent underline">LOW CARB</a>の商品ページ・<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（料金・送料・容器サイズは2027年1月2日に再確認し、2026年12月3日の値から変更なし）、<a href="https://muscledeli.jp/shop/pages/subscription-discount" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期継続割プラン</a>（2027年1月2日確認）。</p>
          <p className="text-sm leading-relaxed"><strong>新春クーポン「MD2027NY」で1,000円OFF</strong>（2027年1月1日〜1月14日23:59の注文・税込3,000円以上・1人1回・公式ショップ限定）が配布されています。利用中の定期便とセール品には使えません（<a href="https://muscledeli.jp/shop/information/mdnewyear27-anniversary_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のお知らせ</a>・2027年1月2日確認）。使い方とほかの割引は<Link href="/articles/muscle-deli-coupon/" className="text-accent underline">マッスルデリのクーポン・割引</Link>、全メニューの栄養成分は<Link href="/articles/muscle-deli-menu/" className="text-accent underline">マッスルデリのメニュー一覧</Link>にまとめています。</p>
        </section>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「筋トレしてるけど、自炊で高タンパク食を毎日作るのがしんどい…」「鶏むね肉とブロッコリーに飽きた…」そんなトレーニーやダイエッターの強い味方として知られるのがマッスルデリ(Muscle Deli)です。
          </p>
          <p className="mb-3">
            この記事では、<strong>マッスルデリの口コミ・評判を調査しました</strong>。LEAN/MAINTAIN/GAIN/LOW CARBの4プランの栄養設計を公式情報ベースで整理し、味・コスパ・続けやすさを公平に評価します。
          </p>
          <p>
            「<strong>本当に筋トレ・ダイエットに役立つのか</strong>」「価格に見合う価値があるか」を判断できる内容にまとめました。
          </p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">マッスルデリが向いている方</p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm leading-relaxed mb-4">
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p><ul className="space-y-1 list-disc list-inside"><li>1食タンパク質30g以上〜50g以上の高タンパク設計で、PFC計算なしでも食事が整う</li><li>減量・増量・糖質制限など目的別4プランを切り替えられる</li><li>メイン肉・魚料理のボリュームがあり、食べごたえ・満足感が高い</li></ul></div>
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-warm-gray mb-2">△ 注意したい点</p><ul className="space-y-1 list-disc list-inside"><li>1食あたりの単価が一般的な冷凍宅配弁当より高め</li><li>節約目的・栄養を気にしない一般的な用途には不向き</li><li>味の方向性やメニューの好みが分かれる場合がある</li></ul></div>
          </div>
          <p className="text-xs text-warm-gray mb-4">※料金・送料・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。</p>
          <a href={MD_AFF} target="_blank" rel="nofollow noopener sponsored" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">マッスルデリ 公式サイトで最新の料金・お試しを見る →</a><img src={MD_IMP} width={1} height={1} alt="" style={{ border: "none" }} />
        </div>

        <TableOfContents />

        {/* 注文前の確認事項（2026-12-13 公式確認・12-23 再確認） */}
        <SectionHeading id="before-order">注文前に確認したいこと（塩分・アレルギー・温め・苦手メニュー・締切）</SectionHeading>
        <p className="text-sm mb-4 leading-relaxed">
          料金以外で、申し込む前に知っておくと失敗しにくい点を公式サイトの記載から整理しました（2027年1月2日確認）。
        </p>

        <SubHeading>1食の食塩相当量はプランとメニューで差が大きい</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          公式のメニュー一覧には、メニューごとにプラン別の栄養価（食塩相当量を含む）が載っています。同じメニューでもMAINTAIN・GAINは量が増えるぶん、食塩相当量も多くなります。
        </p>
        <ComparisonTable
          headers={["プラン", "対象メニュー数", "食塩相当量（1食）の幅", "中央値", "3gを超えるメニュー"]}
          rows={[
            ["LEAN", "61品", "1.2〜5.3g", "2.7g", "20品"],
            ["MAINTAIN", "61品", "1.4〜7.1g", "3.3g", "36品"],
            ["GAIN", "56品", "2.0〜8.3g", "4.25g", "50品"],
            ["LOW CARB", "16品", "1.5〜3.7g", "2.75g", "6品"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-4">※出典: マッスルデリ公式<a href="https://muscledeli.jp/shop/product_categories/md-lowfat" target="_blank" rel="noopener noreferrer" className="text-accent underline">メニュー一覧（LOW FAT）</a>・<a href="https://muscledeli.jp/shop/product_categories/md-lowcarb" target="_blank" rel="noopener noreferrer" className="text-accent underline">メニュー一覧（LOW CARB）</a>に2027年1月2日時点で掲載されていたプラン別の値を、当サイトが集計しました。LEAN・MAINTAIN・GAINはLOW FATのメニュー（GAINは56品が対象）です。2026年12月の商品情報の更新（下記）で一部メニューの栄養成分が変わっており、メニューの入れ替えでも値は変わります。</p>
        <p className="text-sm mb-6 leading-relaxed">
          「味が濃い」「しょっぱい」と感じるかどうかはメニューによって変わります。塩分を控えたい方は、お好きなメニューコースでメニュー一覧の「食塩相当量（少ない順）」の並び替えを使って選ぶと確実です。メニューごとの値は<Link href="/articles/muscle-deli-menu/" className="text-accent underline">マッスルデリのメニュー一覧（全品の栄養成分）</Link>にもまとめています。
        </p>

        <SubHeading>アレルギーは28品目を表示。ただし完全対応ではない</SubHeading>
        <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
          <li>表示の対象は特定原材料8品目（えび・かに・くるみ・小麦・そば・卵・乳成分・落花生）と、それに準ずる20品目の計28品目です。各メニューのアレルギー情報はメニュー一覧で確認できます</li>
          <li>公式FAQは「アレルギーの完全対応はしておりません」としています。アレルギー品目を含む商品と同じラインで製造しているためで、重い症状が出る方には利用を控えるよう案内しています</li>
          <li>アレルギー食材の登録が使えるのは<strong>おまかせメニューコースだけ</strong>です（購入時のお客様情報の登録画面で登録し、変更は問い合わせフォームから）。お好きなメニューコースは登録の対象外のため、自分で原材料・アレルギー情報を見て選びます</li>
          <li><strong>2026年12月16日のお知らせ（12月25日更新）</strong>: 22品目の商品情報（アレルギー物質・原材料・栄養成分）を、届く商品のラベル表示に合わせて更新。うち7品目はアレルギー表示が変わります（下の表）。「12/15切替」とある商品は12月15日製造分から切り替わっているため、手元の商品のパッケージ表示も確認するよう案内されています</li>
          <li>同じお知らせで、ビビンバ・カレー・ハンバーグ・オムライス・焼き魚など多くのメニューのごはんが<strong>麦入り玄米ごはん</strong>に変わったことが示されています（栄養成分は各プランの基準内で変更）</li>
        </ul>
        <ComparisonTable
          headers={["アレルギー表示が変わる商品（7品目）", "追加", "削除"]}
          rows={[
            ["鶏肉の柔らか塩麹焼きセット", "大豆（一部プラン）", "—"],
            ["さばのみそ煮セット", "ゼラチン", "—"],
            ["さばの蒲焼きセット", "ゼラチン", "—"],
            ["サーモンとアスパラのパスタセット", "乳成分", "牛肉・豚肉"],
            ["直火炒め炒飯と麻婆豆腐セット", "—", "牛肉"],
            ["チキンたっぷりカレーセット", "—", "牛肉"],
            ["チンジャオロース焼きそばセット", "—", "ゼラチン"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: マッスルデリ公式<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>・<a href="https://muscledeli.jp/shop/information/MDrevision_20261216_1" target="_blank" rel="noopener noreferrer" className="text-accent underline">一部商品の原材料・アレルギー表示変更のお知らせ</a>（2026年12月25日更新・2027年1月2日確認）。メニュー一覧の食材フィルターにも「本フィルターはアレルギーに完全対応しておりません」と表示されています。</p>

        <SubHeading>温め方・容器の大きさ</SubHeading>
        <ComparisonTable
          headers={["プラン", "600Wの温め時間の目安", "容器（縦×横×高さ）"]}
          rows={[
            ["LEAN", "4分30秒", "20×15×4.5cm"],
            ["MAINTAIN", "5分30秒", "20×15×4.5cm"],
            ["GAIN", "9分", "20×15×5cm"],
            ["LOW CARB", "FAQに記載なし", "20×15×4.5cm"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          フタをはがさずに電子レンジに入れて加熱します。自然解凍には対応していません。10食・15食で頼むと、この大きさの容器が10〜15個届くため、冷凍庫に入るかを先に確かめておくと安心です。
        </p>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2027年1月2日確認）。LOW CARBの温め時間はFAQに載っていないため、届いた商品の表示に従ってください。</p>

        <SubHeading>苦手なメニューを外せる数</SubHeading>
        <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
          <li><strong>おまかせメニューコース</strong>: マイページの「苦手メニュー」で3個まで除外できます。配送日の5日前までに登録すると、次回の配送から反映されます。品切れ時の代わりのメニュー（代替メニュー）は選べません</li>
          <li><strong>お好きなメニューコース</strong>: 届けるメニューを自分で選ぶ方式です。品切れに備えて、代わりに届けてよいメニューを最大5個まで登録できます</li>
          <li><strong>Premiumメニュー</strong>: 全プランが対象ですが、注文できるのは定期の5回目以降です。おまかせメニューコースでも、5回目以降の注文からランダムに届きます</li>
        </ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2027年1月2日確認）。</p>

        <SubHeading>毎週配送にすると、届いてから次回の締切まで2日しかない</SubHeading>
        <p className="text-sm mb-3 leading-relaxed">
          定期のお届け周期は「7日ごと」か「14日ごと」です。お届け日時の変更・スキップはマイページで、解約は解約申込フォームで、いずれもお届け予定日の5日前までに手続きします。
        </p>
        <ComparisonTable
          headers={["お届け周期", "次回お届け日", "次回分の変更・スキップ・解約の締切"]}
          rows={[
            ["7日ごと", "届いた日の7日後", "届いた日の2日後（7日−5日）"],
            ["14日ごと", "届いた日の14日後", "届いた日の9日後（14日−5日）"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed">
          7日ごとにすると、1回目の5食を食べきる前に2回目が確定してしまいます。味や量を確かめてから続けるか決めたい場合は、14日ごとで始めるほうが判断する時間を取れます（締切の日数は公式の「5日前まで」から当サイトが計算）。なお、スキップは一度行うと次の配送が終わるまで再度スキップできません。
        </p>
        <p className="text-sm mb-3 leading-relaxed">
          初回は注文確定後1週間以内に届き、お届け日は最短で注文の4日後から指定できます。<strong>初回分の住所・お届け日・メニューの変更はマイページではできず</strong>、お届け予定日の8日前までに問い合わせフォームで連絡します。2回目以降も、マイページを使わず問い合わせフォーム・電話で変更を頼む場合は8日前までです。
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3 text-sm leading-relaxed">
          <p className="font-bold mb-1">年末年始（2026〜2027年）の注意</p>
          <p>2027年1月1日〜1月6日にお届け予定の定期は、変更期限（2026年12月27日）を過ぎており、<strong>お届け日時を変更できません</strong>。1月7日以降のお届け分は通常どおり5日前までにマイページで変更します（1月7日お届け分は1月2日まで）。年末年始をまたぐ新規注文は、届くまで10日ほどかかる場合があります。電話・問い合わせフォームの窓口は<strong>1月3日までお休み</strong>です。フォームの受付は続いていますが、回答は1月4日以降の順次になります。</p>
        </div>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>・各プランの商品ページ・<a href="https://muscledeli.jp/shop/information/MDnews20261208_info_2" target="_blank" rel="noopener noreferrer" className="text-accent underline">年末年始のお届けについて（マッスルデリ）</a>（2026年12月10日掲載・2027年1月2日確認）。</p>

        <SubHeading>12月17日のお知らせ: メール配信の委託先への不正アクセス</SubHeading>
        <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
          <li>運営会社は、メールマガジン配信に使っていた外部サービス（NHN テコラス株式会社の「MMDS」）が不正アクセスを受けたと公表しています（同社サーバーへの不正アクセス期間は2026年12月6日22時14分〜12月8日1時11分）</li>
          <li>漏えいのおそれがあるのは、2026年9月頃以降にメールマガジンを受け取った人のメールアドレス・配信記録などで、マッスルデリのメールが該当するか・対象件数は「確認中」とされています</li>
          <li>クレジットカード等の決済情報、ログインパスワード、住所・電話番号・注文内容はこのサービスに保存しておらず影響はないとされ、オンラインショップへの不正アクセスや二次被害は確認されていません。注文・定期便はそのまま使えます</li>
          <li>マッスルデリを装った不審なメールのURL・添付ファイルは開かないよう注意を呼びかけています</li>
        </ul>
        <p className="text-xs text-warm-gray mb-6">※出典: マッスルデリ公式<a href="https://muscledeli.jp/shop/information/MDnews20261217_info_2" target="_blank" rel="noopener noreferrer" className="text-accent underline">【お詫びとご報告】メール配信サービスの委託先への不正アクセスによる個人情報漏えいについて</a>（2026年12月17日掲載・12月23日確認）。続報は同ページで案内されます。</p>

        <SectionHeading id="about">マッスルデリとは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="muscledeli" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          マッスルデリ(Muscle Deli)は、株式会社YOUR MEALが運営する、ボディメイク・ダイエット向けの高タンパク冷凍宅配弁当サービスです。「<strong>目的別に栄養設計された食事を、温めるだけで食べられる</strong>」というコンセプトで、公式サイトの「お客様のお声」には会社員・経営者・医師・トレーナー・アスリートなどの利用者が掲載されています。運営会社は2026年11月29日に創業10周年を迎えました（公式のお知らせ）。
        </p>

        <SubHeading>マッスルデリの基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社YOUR MEAL"],
            ["プラン", "LEAN / MAINTAIN / GAIN / LOW CARB の4種類"],
            ["メニュー", "LEANは「50種類以上の中から」（公式）。おまかせメニュー／お好きなメニューを選べる"],
            ["タンパク質量", "1食 20g以上（LOW CARB）〜50g以上（GAIN）"],
            ["食数・送料", "5食1,200円／10食・15食1,420円（税込・北海道と沖縄県は1,530円〜）"],
            ["購入形態", "単品／定期（縛りなし）／定期継続割（6・12・24回）"],
            ["配送", "ヤマト運輸の冷凍便。配達可能な国内地域ならどこでも（離島は遅れる場合あり）"],
            ["支払い", "クレジットカード（1回払い）／GMO後払い（手数料370円）"],
            ["公式サイト", "https://muscledeli.jp/"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: マッスルデリ公式の各プラン商品ページ・<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>・<a href="https://muscledeli.jp/shop/information/md10th-anniversary_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">創業10周年のお知らせ</a>（商品ページ・よくあるご質問は2027年1月2日、10周年のお知らせは2026年12月23日確認）。</p>

        <SubHeading>マッスルデリの3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            {
              title: "目的別に4プランを用意(PFC設計済)",
              text: "LEAN(女性ダイエット)、MAINTAIN(男性ダイエット/女性体型維持)、GAIN(増量)、LOW CARB(糖質制限)の4プラン。それぞれカロリー・タンパク質・脂質・糖質の上下限が明確に設計されており、自分でPFC計算をしなくても目的に合った食事が取れます。",
            },
            {
              title: "鶏肉・パスタ・魚・和食・エスニックまで幅広いメニュー",
              text: "公式のLEANプランのページでは「鶏肉、パスタ、魚、和食からエスニック料理まで、50種類以上の中から」届けると案内されています。苦手なメニューは、おまかせコースならマイページで3個まで除外でき、お好きなメニューコースなら自分で選べます（公式FAQ）。",
            },
            {
              title: "目的が変わってもプラン変更しやすい",
              text: "定期継続割プランの案内では、商品プランの途中変更は「いつでも好きなタイミングで」可能とされています（例: MAINTAIN⇒LEAN）。減量期はLEAN/MAINTAIN、増量期はGAINというように、トレーニングの時期に合わせて食事を変えられます。",
            },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="plans">4つのプラン(LEAN/MAINTAIN/GAIN/LOW CARB)解説</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          マッスルデリ最大の特徴は、目的別の4プランで栄養設計が明確に分けられている点です。それぞれのカロリー・PFCバランスを表で整理しました。
        </p>

        <ComparisonTable
          headers={["プラン", "カロリー", "タンパク質", "脂質", "糖質", "想定ターゲット"]}
          rows={[
            ["LEAN", "350〜450kcal", "30g以上", "15g以下", "35g以下", "減量したい女性"],
            ["MAINTAIN", "450〜550kcal", "35g以上", "20g以下", "55g以下", "減量したい男性/体型維持の女性"],
            ["GAIN", "550〜750kcal", "50g以上", "25g以下", "75g以下", "増量・筋肥大したい男性"],
            ["LOW CARB", "350kcal以上", "20g以上", "—", "15g以下", "厳しい糖質制限をしたい方"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: マッスルデリ公式の各プラン商品ページに掲載された設計値（2027年1月2日確認）。LOW CARBの脂質は公式表記「ANY」（上限の設定なし）。想定ターゲットはLEAN「女性ダイエット用」・MAINTAIN「男性ダイエット用」・GAIN「増量用」・LOW CARB「低糖質ダイエット用」という公式の呼び方にもとづきます。</p>

        <SubHeading>プラン選びの目安</SubHeading>
        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-1">
            <li><strong>ダイエット中の女性(体重50kg前後/活動量普通):</strong> LEAN推奨。1日2〜3食の置き換えで自然にPFCが整います。</li>
            <li><strong>ダイエット中の男性(体重70kg前後):</strong> MAINTAINが基本です。脂質と糖質を抑えつつタンパク質35g以上を確保しています。</li>
            <li><strong>増量・バルクアップ期(男性70〜80kg):</strong> GAIN。1食でタンパク質50g以上、カロリー550kcal以上を確保しています。</li>
            <li><strong>ケトジェニックや厳しい糖質制限:</strong> LOW CARB。糖質15g以下に抑えながらタンパク質20g以上です。</li>
          </ul>
        </div>

        <CTAButton href={MD_AFF}>マッスルデリ公式サイトを見る</CTAButton>

        <SectionHeading id="good-reviews">マッスルデリの良い口コミ・評判</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">
          当サイトはマッスルデリを試食しておらず、口コミは<strong>出典を確認できたものだけ</strong>を引用しています。出典は①公式サイトの「お客様のお声」（運営会社が掲載した利用者の声）、②メディアがX（旧Twitter）の投稿を調べた記事の2種類です。①は運営会社が選んだ声である点にご注意ください。
        </p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-2">SNSの声の傾向（第三者メディアの集計）</p>
          <p className="mb-2">moovの記事は、X（旧Twitter）で「マッスルデリ」を含む投稿561件（2023年1月1日〜31日）から利用の感想を抜き出し、のべ44件を分類しています。内訳は<strong>味22件（50.0%）・使い勝手5件（11.4%）・ボリューム5件（11.4%）・価格2件（4.5%）・その他10件（22.7%）</strong>で、話題の半分が味についての感想でした。</p>
          <p className="text-xs text-warm-gray">※出典: <a href="https://moov.ooo/article/63e4bb10e312660baa9f8435" target="_blank" rel="noopener noreferrer" className="text-accent underline">moov「マッスルデリの評判・口コミをリサーチ」</a>（最終更新 2024年12月11日・2026年12月3日閲覧）。のべ件数は1投稿に複数の指摘があれば重複して数えたもので、利用者数ではありません。</p>
        </div>

        <SubHeading>1. 食事管理が手軽になった</SubHeading>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「マッスルデリはダイエットやボディメイクに最適化された栄養バランスの食事が手軽に食べられることが嬉しいです。」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: マッスルデリ公式「お客様のお声」35歳・男性（4ヵ月で11kgのダイエットに成功と掲載）</p>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「1日1回どこかマッスルデリ食べてればタンパクも過剰摂取ならないし、カロリー低いし」</blockquote>
        <p className="text-xs text-warm-gray mb-4">出典: X（旧Twitter）の投稿。<a href="https://exidea.co.jp/blog/meal/home-meal/muscledeli/" target="_blank" rel="noopener noreferrer" className="text-accent underline">HonNe（株式会社エクシディア）のマッスルデリ記事</a>に引用</p>

        <SubHeading>2. 味がよく、続けやすい</SubHeading>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「以前の食事管理は我慢が多く辛かったので、食事管理に悩んでいましたが、今は毎日マッスルデリを食べることが楽しみになっています。」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: マッスルデリ公式「お客様のお声」28歳・女性</p>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「これさえ食べていればいいという安心感と、バリエーションも豊富なので飽きずに続けられています。」</blockquote>
        <p className="text-xs text-warm-gray mb-4">出典: マッスルデリ公式「お客様のお声」54歳・男性（GAINを利用）</p>

        <SubHeading>3. ボリュームがあり、お腹が満たされる</SubHeading>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「意外に美味しいしボリューミーでお腹膨れるんですよね。」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: X（旧Twitter）の投稿（2023年1月29日）。moovの記事に引用</p>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「GAINはボリューム満点なので、夕方までお腹空かなくなり間食もなくなりました！」</blockquote>
        <p className="text-xs text-warm-gray mb-4">出典: マッスルデリ公式「お客様のお声」54歳・男性</p>

        <SubHeading>4. 減量期・増量期でプランを使い分けられる</SubHeading>
        <blockquote className="border-l-4 border-accent/40 bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「減量期や増量期などタイミングに合わせて、MAINTAINとLEANを使い分けています。」</blockquote>
        <p className="text-xs text-warm-gray mb-4">出典: マッスルデリ公式「お客様のお声」51歳・男性（職場の冷凍庫に届けて利用と掲載）</p>
        <p className="text-xs text-warm-gray mb-6">※公式「お客様のお声」は <a href="https://muscledeli.jp/shop/pages/voice" target="_blank" rel="noopener noreferrer" className="text-accent underline">muscledeli.jp/shop/pages/voice</a>（2026年12月23日確認）。公式ページにも「※個人の感想であり、効能・効果を保証するものではありません」と記載されています。</p>

        <SectionHeading id="bad-reviews">マッスルデリの悪い口コミ・評判</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          気になる声は、価格・冷凍庫のスペース・ご飯の量・味の好みに集まっています。いずれも第三者メディアが引用したX（旧Twitter）の投稿です。
        </p>

        <SubHeading>1. 1食あたりの価格が高め</SubHeading>
        <blockquote className="border-l-4 border-warm-border bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「結構高いのだけが難点…」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: X（旧Twitter）の投稿。HonNeの記事に引用</p>
        <p className="text-sm mb-4 leading-relaxed">
          2027年1月2日に公式で確認した単品価格は1食1,109円（LEAN 15食）〜1,557円（GAIN 5食）で、送料が別にかかります。定期プランなら初回25%OFF・2回目以降10%OFFになり、たとえばMAINTAIN 5食の2回目以降は5,821円（1食1,164円）です（<a href="#price" className="text-accent underline">早見表</a>）。
        </p>

        <SubHeading>2. 冷凍庫のスペースが必要</SubHeading>
        <blockquote className="border-l-4 border-warm-border bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「準備＝冷凍庫のスペース確保」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: X（旧Twitter）の投稿。HonNeの記事に引用</p>
        <p className="text-sm mb-4 leading-relaxed">
          公式FAQでは容器の大きさを約20×15×4.5cm（GAINは高さ5cm）としており、「冷凍庫に入るかあらかじめご確認いただくこと」をすすめています。10食・15食で頼む前に、置き場所を測っておくと安心です。
        </p>

        <SubHeading>3. ご飯の量・味の好み</SubHeading>
        <blockquote className="border-l-4 border-warm-border bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「ごはん少なくて泣いてる」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: X（旧Twitter）の投稿。HonNeの記事に引用</p>
        <blockquote className="border-l-4 border-warm-border bg-white pl-4 py-2 mb-2 text-sm leading-relaxed">「マッスルデリのナポリタン、あんまり美味しくないな……」</blockquote>
        <p className="text-xs text-warm-gray mb-3">出典: X（旧Twitter）の投稿（2023年1月17日）。moovの記事に引用</p>
        <p className="text-sm mb-6 leading-relaxed">
          ご飯の量が物足りない場合は、糖質の上限が高いMAINTAIN（55g以下）やGAIN（75g以下）を選ぶ方法があります。苦手なメニューは、おまかせコースならマイページで3個まで除外できます（公式FAQ）。
        </p>
        <SectionHeading id="merits">口コミから分かるメリット5つ</SectionHeading>

        {[
          {
            num: 1,
            title: "PFC計算ゼロで筋トレ食が完成する",
            text: "減量中・増量中はマクロ栄養素(P/F/C)の管理が重要です。マッスルデリは1食ごとにPFCの範囲が明示されているため、自分で計算する必要がほぼありません。「アプリで食事を記録→マクロが合うか確認→足りなければプロテイン1杯」というシンプルな運用ができます。",
          },
          {
            num: 2,
            title: "減量フェーズと増量フェーズで切り替えられる",
            text: "コンテスト前の減量はLEAN、オフシーズンの増量はGAINと、フェーズに応じてプランを切り替えられるのは他社にない強みです。食事の方向性を変える=新しい献立を考える、というストレスが消えます。",
          },
          {
            num: 3,
            title: "メイン料理の満足感が高い",
            text: "肉・魚のメインがしっかりした構成で、噛みごたえ・食べごたえともに充実しています。減量中でも「我慢している感」が少なく、ストレスフルな食事制限を避けやすくなります。",
          },
          {
            num: 4,
            title: "外食やコンビニ飯より圧倒的に栄養が整う",
            text: "コンビニ弁当やチェーン店の定食は脂質・糖質過多、タンパク質不足になりがちです。マッスルデリは1食でタンパク質30g以上が確保されるため、忙しい日のランチ・夕食代替として極めて優秀です。",
          },
          {
            num: 5,
            title: "電子レンジで温めるだけ",
            text: "公式FAQの温め時間の目安は600WでLEAN 4分30秒・MAINTAIN 5分30秒・GAIN 9分です。鶏むね肉を茹でてタッパーに詰める自炊と比べると、買い物・調理・洗い物の時間がかかりません。",
          },
        ].map((merit) => (
          <div key={merit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
              {merit.num}
            </span>
            <div>
              <p className="font-bold text-sm mb-1">{merit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{merit.text}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="demerits">注意すべきデメリット3つ</SectionHeading>

        {[
          {
            num: 1,
            title: "1食単価が一般的な冷凍宅配弁当より高い",
            text: "単品の1食単価は1,109円（LEAN 15食）〜1,557円（GAIN 5食）＋送料で、noshの1食719〜612円（6〜12食・送料別）より高めです（いずれも2027年1月2日 公式確認）。続けるなら定期（2回目以降10%OFF）や定期継続割（13〜20%OFF）が安くなりますが、継続割は回数の途中で解約すると違約金がかかります。",
          },
          {
            num: 2,
            title: "糖質を厳しく制限するならLOW CARB一択",
            text: "公式の設計値では糖質の上限がLEAN 35g・MAINTAIN 55g・GAIN 75gで、糖質15g以下に抑えたいならLOW CARBを選ぶ必要があります。LOW CARBはタンパク質20g以上と、ほかのプランより少なめの設計です。",
          },
          {
            num: 3,
            title: "受取の冷凍便対応が必要",
            text: "ヤマト運輸のクール宅急便で届き、冷凍対応の宅配ボックス以外では受け取れません。不在時は不在連絡票から再配達の依頼が必要で、クール宅急便の保管は不在票の初日を含め3日間。期間を過ぎると廃棄され、請求は発生します（公式FAQ・2027年1月2日確認）。",
          },
        ].map((demerit) => (
          <div key={demerit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
              {demerit.num}
            </span>
            <div>
              <p className="font-bold text-sm mb-1">{demerit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{demerit.text}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="recommend">マッスルデリがおすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>マッスルデリがおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "筋トレ・ボディメイク中で高タンパク食を続けたい人",
              "減量中で自炊する時間が取れない人",
              "PFCバランスを意識した食事を簡単に取りたい人",
              "コンテスト出場者・モデル・俳優など見た目を作る職業の人",
              "自炊のレパートリーが鶏むねとブロッコリーで限界に達した人",
              "プロテインだけでは満足感が足りない人",
              "増量期と減量期で食事を切り替えたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>マッスルデリをおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "1食あたりの単価を最重視する人(→nosh, まごころケア食がおすすめ)",
              "筋トレやダイエットを特にしておらず、栄養バランスを気にしない人",
              "冷凍庫のスペースに余裕がない一人暮らしの人",
              "腎臓病など医療レベルの食事制限が必要な人(→ウェルネスダイニング)",
              "高齢者向けの軟らかい食事が必要な人(→食宅便/まごころケア食)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">&#10007;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SectionHeading id="comparison">他の高タンパク宅配との比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          「マッスルデリ 評判」で比べられることが多い筋肉食堂DELIと、日常使いの冷凍宅配として比べられやすいnoshを並べました。
        </p>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">筋肉食堂DELIは現在、注文の受付を停止しています</p>
          <p>筋肉食堂DELIの公式サイト（2027年1月2日確認）では、商品の供給状況によりすべての注文の受付を停止しており、2027年2月頃からの順次再開を目指していると案内されています。いま高タンパクの冷凍宅配を始めるなら、選択肢はマッスルデリなど受付中のサービスになります。停止前の口コミや料金は<Link href="/articles/kinnikushokudo-deli-kuchikomi/" className="text-accent underline">筋肉食堂DELIの口コミ・評判</Link>にまとめています。</p>
          <p className="text-xs text-warm-gray mt-2">※出典: <a href="https://deli.kinnikushokudo.jp/shop/information/news1113" target="_blank" rel="noopener noreferrer" className="text-accent underline">筋肉食堂DELI公式「お届け停止に関する最新のお知らせ」</a>（最終更新 2026年12月3日）</p>
        </div>

        <ComparisonTable
          headers={["項目", "マッスルデリ", "nosh"]}
          rows={[
            ["タンパク質（1食）", "20g以上〜50g以上（プラン別の設計値）", "メニューごとに表示"],
            ["プラン分け", "目的別4プラン（LEAN・MAINTAIN・GAIN・LOW CARB）", "食数で選ぶ（6・8・10・12食など）"],
            ["1食価格", "単品1,109〜1,557円／定期2回目以降は10%OFF", "719〜612円（6〜12食）"],
            ["送料", "5食1,200円・10〜15食1,420円", "地域・食数で異なる"],
            ["定期の縛り", "通常定期は縛りなし（継続割は回数契約）", "縛り・解約金なし"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※マッスルデリは各プランの商品ページ・公式FAQ、noshは<a href="https://nosh.jp/plan" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のプランページ</a>（いずれも2027年1月2日確認・税込・送料別）。2社の詳しい比較は<Link href="/articles/muscle-deli-nosh-hikaku/" className="text-accent underline">マッスルデリとnoshの比較</Link>をご覧ください。</p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-2">使い分けの目安</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>マッスルデリ:</strong> 減量・増量・糖質制限など目的がはっきりしていて、タンパク質量を優先したい方。</li>
            <li><strong>nosh:</strong> 1食単価を抑えて、日常の食事を冷凍宅配に置き換えたい方。</li>
          </ul>
        </div>

        <p className="text-sm mb-6 leading-relaxed">
          高タンパク質の宅配弁当全体を比較したい方は、当サイトの<Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark underline">高タンパク質 冷凍宅配弁当ランキング</Link>もあわせてご覧ください。ダイエット目的全般は<Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark underline">ダイエット向け宅配弁当のおすすめ</Link>、糖質制限なら<Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark underline">糖質制限おすすめ宅配</Link>を参考にしてください。
        </p>

        <SectionHeading id="faq">よくある質問(FAQ)</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ
              key={i}
              question={`Q${i + 1}. ${faq.question}`}
              answer={faq.answer}
            />
          ))}
        </div>

        <SectionHeading id="summary">まとめ:マッスルデリはこんな人におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">マッスルデリの総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ["総合おすすめ度(ボディメイク用途)", 5],
                  ["タンパク質量", 5],
                  ["メニューの多様性", 4],
                  ["コスパ(円/g換算)", 4],
                  ["コスパ(1食単価)", 3],
                  ["プラン設計の分かりやすさ", 5],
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
            マッスルデリは<strong>「高タンパク×目的別プラン×時短」</strong>を求めるトレーニー・ダイエッターにとって、現状もっともバランスの良い宅配サービスのひとつです。1食単価は高めですが、自炊でPFCを揃える手間とタンパク質コストを考慮すると、十分検討に値します。
          </p>
          <p className="text-sm leading-relaxed">
            通常の定期プランは縛りがなく、初回25%OFFで始めて初回のあとに解約することもできます（2027年1月2日 公式確認）。まずは5食で味と冷凍庫の収まりを確かめ、続けられそうなら継続割を検討するのがリスクの低い始め方です。料金・プラン詳細は変更される可能性があるため、申込前に<a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer sponsored" className="text-accent underline">公式サイト</a>で最新情報をご確認ください。
          </p>
        </div>

        <CTAButton href={MD_AFF}>マッスルデリ公式サイトをチェック</CTAButton>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/muscle-deli-kaiyaku/" className="text-accent hover:text-accent-dark underline font-medium text-sm">マッスルデリの解約方法と違約金</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/muscle-deli-coupon/" className="text-accent hover:text-accent-dark underline font-medium text-sm">マッスルデリのクーポン・割引</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/muscle-deli-nosh-hikaku/" className="text-accent hover:text-accent-dark underline font-medium text-sm">マッスルデリとnoshの比較</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/kinnikushokudo-deli-kuchikomi/" className="text-accent hover:text-accent-dark underline font-medium text-sm">筋肉食堂DELIの口コミ・評判</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/muscle-deli-menu/" className="text-accent hover:text-accent-dark underline font-medium text-sm">マッスルデリのメニュー一覧（全品の栄養成分）</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark underline font-medium text-sm">高タンパク質 冷凍宅配弁当ランキング</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">ダイエットおすすめ宅配</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">糖質制限おすすめ宅配</Link>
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
              {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
