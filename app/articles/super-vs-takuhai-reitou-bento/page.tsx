import type { Metadata } from "next";
import Link from "next/link";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

const ARTICLE_TITLE =
  "スーパーの冷凍弁当 vs 宅配冷凍弁当 — 価格・栄養・利便性を比較【2026年版】";
const ARTICLE_DESCRIPTION =
  "市販の冷凍ワンプレート18品（ニップン公式）と宅配冷凍弁当3社の栄養成分を比べ、宅配は送料込みの1食単価（441〜914円）も計算しました。糖質・塩分の違い、保管場所、買い物の手間から、スーパーと宅配のどちらが合うかを整理します（2027年1月1日公式確認）。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/super-vs-takuhai-reitou-bento/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "スーパー 冷凍弁当, 冷凍弁当 比較, 宅配弁当 vs スーパー, 冷凍食品 vs 宅食, 冷凍弁当 安い, 冷凍弁当 栄養, 一人暮らし 冷凍弁当, シニア 冷凍弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-05-28T00:00:00+09:00",
    modifiedTime: "2027-01-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "スーパーの冷凍弁当と宅配冷凍弁当、どっちが安い？",
    answer:
      "宅配は送料込みで比べる必要があります。2027年1月1日に公式サイトで確認した金額で計算すると、送料込みの1食あたりはnoshが709〜914円（関東）、ウェルネスダイニングが770〜824円、まごころケア食が441〜566円でした。スーパーの冷凍弁当の価格は店舗や特売で変わり、メーカーの公式商品ページにも記載がないため、店頭の価格とこの金額を比べてください。",
  },
  {
    question: "栄養面ではどちらが優れている？",
    answer:
      "1食の糖質・塩分に上限を決めて選びたい場合は、基準を公表している宅配のほうが選びやすくなります。noshは全メニュー糖質30g・塩分2.5g以下です。市販品の例として、ニップンの冷凍ワンプレート「彩りごはん。」18品は糖質45.8〜87.8g、食塩相当量1.7〜3.9gでした（2027年1月1日公式確認・ご飯やパスタを含む1食分）。ご飯の有無で糖質は大きく変わるため、条件をそろえて比べてください。",
  },
  {
    question: "ご飯は付いている？",
    answer:
      "ニップンの「彩りごはん。」はご飯やパスタとおかずが1つのトレーに入っています。ウェルネスダイニングの気配り宅配食はおかず4品、まごころケア食の健康バランス食は主菜1品と副菜3品で、ご飯は別に用意します。まごころケア食にはご飯付きセットもあります（2027年1月1日公式確認）。",
  },
  {
    question: "冷凍庫スペースが少ない場合はどっち？",
    answer:
      "1食ずつ買えるスーパーのほうが調整しやすくなります。宅配は、noshが6食から、ウェルネスダイニングとまごころケア食が7食からまとめて届きます。届く前に、冷凍庫に入るかを容器の大きさで確認してください。",
  },
  {
    question: "両方を併用するのはアリ？",
    answer:
      "できます。宅配を普段の食事に、スーパーの冷凍弁当を買い足しや予備に使う方法があります。宅配の定期便は、冷凍庫に残りがあるときはお届けを止めたり日程を変えたりして調整します。手続きの締切はサービスごとに異なります。",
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
          <Link href="/articles/#hikaku" className="text-foreground/70 hover:text-accent transition-colors">比較・料金データ</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">スーパー vs 宅配 冷凍弁当</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "intro", label: "スーパーと宅配の冷凍弁当 — 基本的な違い" },
    { id: "price", label: "価格比較:本体価格 vs 実質コスト" },
    { id: "nutrition", label: "栄養成分の違い（糖質・塩分・カロリー）" },
    { id: "convenience", label: "利便性比較:手間・買い物・保管" },
    { id: "taste", label: "味の確かめ方の違い" },
    { id: "menu", label: "メニューの多様性" },
    { id: "compare-table", label: "総合比較表" },
    { id: "user-type", label: "タイプ別の向き・不向き" },
    { id: "tips", label: "スーパーと宅配の併用方法" },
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

function FAQ({ question, answer }: { question: string; answer: string }) {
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

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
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

export default function SuperVsTakuhaiReitouBentoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-05-28T00:00:00+09:00",
    dateModified: "2027-01-01T00:00:00+09:00",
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
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "比較・料金データ" },
      { "@type": "ListItem", position: 3, name: "スーパー vs 宅配 冷凍弁当" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-super.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-super-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
            比較
          </span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-05-28">公開: 2026年5月28日</time>
            <time dateTime="2027-01-01">更新: 2027年1月1日（料金・送料・栄養成分を公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-xs leading-relaxed">
          <p className="font-bold mb-1">本記事の留意点</p>
          <p>
            本記事の料金・送料・栄養成分は、<strong>2027年1月1日に各社の公式サイトで確認</strong>した値です（金額は税込）。スーパーの冷凍弁当は店舗によって価格と品ぞろえが異なるため、金額は掲載していません。購入前にパッケージ・公式サイトの記載をご確認ください。当ページから各社公式サイトへのリンクは通常のリンクで、アフィリエイトリンクではありません。
          </p>
        </div>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            スーパーの冷凍弁当は1食ずつ買えて送料がかかりません。宅配の冷凍弁当は、糖質や塩分の基準を決めて作られた商品を自宅で受け取れます。
          </p>
          <ul className="list-disc list-inside space-y-1 mb-3">
            <li><strong>価格：</strong>宅配は送料込みで1食441〜914円（3社・当サイト計算）。店頭の価格と比べて判断します</li>
            <li><strong>糖質・塩分：</strong>noshは全メニュー糖質30g・塩分2.5g以下。市販の冷凍ワンプレート18品は糖質45.8〜87.8g・食塩相当量1.7〜3.9g（ご飯・パスタを含む）</li>
            <li><strong>買い方：</strong>スーパーは1食から。宅配は6〜7食からまとめて届く</li>
          </ul>
          <p>
            この記事では、<strong>価格・栄養・利便性・味の4つの観点</strong>から、どちらが生活に合うかを整理します。
          </p>
        </div>

        <TableOfContents />

        <SectionHeading id="intro">スーパーと宅配の冷凍弁当 — 基本的な違い</SectionHeading>

        <SubHeading>スーパーの冷凍弁当とは</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーなどで市販されている、主食とおかずが1つのトレーに入った冷凍食品です。「ワンプレート」とも呼ばれます。たとえばニップンは、家庭用の冷凍食品として<a href="https://www.nippn.co.jp/products/ohmy_irodori/index.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">「彩りごはん。」シリーズ</a>18品を公式サイトに掲載しています。内容量は1食280〜350g、賞味期限は製造後12か月です。取り扱う商品は店舗によって異なります。
        </p>

        <SubHeading>宅配冷凍弁当とは</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ナッシュ（nosh）・ウェルネスダイニング・まごころケア食などのサービスから、定期便や都度の注文で自宅に届く冷凍弁当です。<strong>糖質・塩分・カロリーの基準を公表している</strong>商品が多く、食事制限や高齢者向けなど、目的別のコースから選べます。
        </p>

        <SectionHeading id="price">価格比較:本体価格 vs 実質コスト</SectionHeading>

        <SubHeading>宅配は送料込みの1食あたりで比べる</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーの冷凍弁当には送料がかかりません。宅配は送料を足した金額で比べると、差が分かりやすくなります。3社の定期便を公式サイトの金額で計算しました。
        </p>

        <ComparisonTable
          headers={["サービス・食数", "お弁当代（税込）", "送料（税込）", "送料込みの1食あたり"]}
          rows={[
            ["nosh 6食", "4,318円", "1,166円（関東）", "914円"],
            ["nosh 12食", "7,344円", "1,166円（関東）", "709円"],
            ["ウェルネスダイニング 糖質＆カロリー制限 7食", "5,767円", "無料（定期）", "824円"],
            ["ウェルネスダイニング 糖質＆カロリー制限 21食", "16,178円", "無料（定期）", "770円"],
            ["まごころケア食 健康バランス食 7食", "2,982円", "980円", "566円"],
            ["まごころケア食 健康バランス食 14食", "5,572円", "980円", "468円"],
            ["まごころケア食 健康バランス食 21食", "8,274円", "980円", "441円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※1食あたり＝（お弁当代＋送料）÷食数で当サイトが計算し、円未満を四捨五入しました。初回限定・会員ランク・8回分のまとめ買いの割引は含みません。noshの送料は地域で異なります。ウェルネスダイニングは北海道・沖縄に追加送料があり、まごころケア食は沖縄県・離島の送料が1,480円です。出典: <a href="https://nosh.jp/plan" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh プラン</a>・<a href="https://nosh.jp/shipping" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh 送料</a>・<a href="https://www.wellness-dining.com/kikubari/products/k120/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング 糖質＆カロリー制限</a>・<a href="https://magokoro-care-shoku.com/products/detail/47" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころケア食 健康バランス食</a>・<a href="https://magokoro-care-shoku.com/products/list?category_id=7" target="_blank" rel="noopener noreferrer" className="text-accent underline">同 食数別の価格</a>・<a href="https://magokoro-care-shoku.com/help/guide.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころケア食 ご利用ガイド</a>（2027年1月1日確認）</p>

        <SubHeading>スーパーの価格は店頭で確認する</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーの冷凍弁当の価格は、店舗や特売で変わります。ニップンの公式商品ページにも価格の記載はありません。普段行く店の価格を確認し、上の表の金額と比べてください。店頭の価格が1食441円より低ければ、上の表のどのプランよりも1食あたりの金額は安くなります。
        </p>

        <p className="text-sm mb-6 leading-relaxed">
          金額のほかに、買い物にかかる時間や交通費も判断の材料になります。ほかの買い物と一緒に済ませる場合は、冷凍弁当のために増える手間はわずかです。noshの料金と地域別の送料は<Link href="/articles/nosh-ryoukin-souryou/" className="text-accent hover:text-accent-dark underline">noshの料金・送料</Link>で詳しく説明しています。
        </p>

        <SectionHeading id="nutrition">栄養成分の違い（糖質・塩分・カロリー）</SectionHeading>

        <SubHeading>市販の冷凍ワンプレート18品と宅配3社の比較</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          市販品の例として、ニップン「彩りごはん。」全18品の栄養成分を公式の商品ページで確認し、宅配3社が公表している基準と並べました。
        </p>

        <ComparisonTable
          headers={["商品", "エネルギー", "糖質", "食塩相当量（塩分）", "主食"]}
          rows={[
            ["ニップン「彩りごはん。」18品", "310〜615kcal", "45.8〜87.8g（平均57.9g）", "1.7〜3.9g（平均2.9g）", "含む"],
            ["nosh（全メニュー）", "メニューごとに表示", "30g以下", "2.5g以下", "メニューによる"],
            ["ウェルネスダイニング 糖質＆カロリー制限", "240kcal（±10％）", "15g以下", "2.0g以下", "含まない"],
            ["ウェルネスダイニング 塩分制限", "300kcal以下", "—", "2.0g以下", "含まない"],
            ["まごころケア食 健康バランス食", "300kcal以下", "—", "2.5g以下", "含まない"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※「—」は、確認したページに基準の記載がないことを示します。ニップンの値は1食（280〜350g）あたりで、公式によるとサンプル品分析による推定値です。平均は当サイトが計算しました。出典: <a href="https://www.nippn.co.jp/products/ohmy_irodori/index.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ニップン ワンプレート</a>・<a href="https://nosh.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh</a>・<a href="https://www.wellness-dining.com/kikubari/products/k120/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング 糖質＆カロリー制限</a>・<a href="https://www.wellness-dining.com/kikubari/products/k130/" target="_blank" rel="noopener noreferrer" className="text-accent underline">同 塩分制限</a>・<a href="https://magokoro-care-shoku.com/products/detail/47" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころケア食</a>（2027年1月1日確認）</p>

        <p className="text-sm mb-6 leading-relaxed">
          糖質の差には、<strong>ご飯やパスタが入っているかどうか</strong>が大きく影響します。おかずだけの宅配弁当にご飯を足すと、食事全体の糖質とカロリーは増えます。比べるときは、主食を含めた1食分で計算してください。
        </p>

        <SubHeading>市販品も商品によって塩分に差がある</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ニップンの18品のうち、食塩相当量が2.5g以下のものは5品でした。最も少ないのは「豆腐から作ったお肉のミラノ風ドリア＆カポナータ」の1.7g、最も多いのは「欧風カツカレー」の3.9gです。市販品を選ぶ場合は、パッケージの栄養成分表示で確認できます。
        </p>

        <SubHeading>糖質・塩分の上限を決めているなら宅配</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          1食ごとの上限を決めて選びたい場合は、基準を公表している宅配のほうが商品を探す手間を減らせます。目的別の選び方は<Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark underline">糖質制限向けの宅食</Link>と<Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark underline">減塩食の宅配</Link>をご覧ください。治療で食事制限の指示を受けている方は、利用前に医師や管理栄養士に相談してください。
        </p>

        <SectionHeading id="convenience">利便性比較:手間・買い物・保管</SectionHeading>

        <SubHeading>買い物の手間</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーは、店に行って商品を選び、溶けないように持ち帰る必要があります。宅配は自宅に届くため、買い物に出にくい時期でも続けられます。一方で、冷凍便を受け取る日時の調整が必要です。受け取り方は<Link href="/articles/okihai-taiou-takuhai-bento/" className="text-accent hover:text-accent-dark underline">置き配に対応した宅配弁当</Link>で説明しています。
        </p>

        <SubHeading>冷凍庫の保管</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーの冷凍弁当は、空きに合わせて1食ずつ買えます。宅配は、noshが6食から、ウェルネスダイニングとまごころケア食が7食からです。容器の大きさは、ニップンの18品が1品を除いて17×23×4cm、ウェルネスダイニングの気配り宅配食が15×20×3cmです。7食を重ねると、ウェルネスダイニングでは高さが約21cmになります。小さい冷凍庫で使う場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent hover:text-accent-dark underline">冷凍庫が小さい場合の宅配弁当</Link>も参考にしてください。
        </p>

        <SubHeading>温め方の手間</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          どちらも電子レンジで温めます。ウェルネスダイニングの気配り宅配食は600Wで約5分が目安です。加熱時間は商品ごとに異なるため、パッケージの表示に従ってください。温めムラを減らす方法は<Link href="/articles/reitou-bento-atatame-kata/" className="text-accent hover:text-accent-dark underline">冷凍弁当の温め方</Link>で説明しています。
        </p>

        <SubHeading>定期配送の手続き</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          宅配の定期便は、食べきれないときに停止や日程の変更が必要です。まごころケア食は、次回お届けの6日前16時までにマイページで手続きします。ウェルネスダイニングは、休止やお届け日の変更をいつでもできると案内しています。スーパーの冷凍弁当には、こうした手続きはありません。
        </p>

        <SectionHeading id="taste">味の確かめ方の違い</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          味の感じ方には個人差があり、当サイトでは実食による比較を行っていません。ここでは、味を確かめる方法の違いを説明します。
        </p>

        <SubHeading>スーパーは1食から試せる</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          1食だけ買って、口に合うかを確かめられます。合わなかった場合の負担も1食分で済みます。
        </p>

        <SubHeading>宅配は届く食数を確認してから試す</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          宅配は6〜7食からの注文が中心です。初回限定の価格を設けているサービスもありますが、定期便の申し込みが前提になる場合があります。注文前に、2回目以降の価格と停止の締切を確認してください。noshやまごころケア食の評判は、<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline">noshの口コミ</Link>と<Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark underline">まごころケア食の口コミ</Link>にまとめています。
        </p>

        <SectionHeading id="menu">メニューの多様性</SectionHeading>

        <SubHeading>スーパー: 店舗の品ぞろえから選ぶ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ニップンの「彩りごはん。」だけでも、チキン南蛮と鶏めし、欧風カツカレー、グラタンとオムライスなど18品があります。ただし、すべての品が1つの店舗に並ぶとは限りません。
        </p>

        <SubHeading>宅配: 40〜100種類から選ぶ、または任せる</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          公式サイトによると、メニュー数はnoshが約100種類、ウェルネスダイニングの気配り宅配食が100種類、まごころケア食の健康バランス食が40種類以上です。noshは「毎週メニューが新登場」と案内しています。
        </p>

        <SectionHeading id="compare-table">総合比較表</SectionHeading>

        <ComparisonTable
          headers={["項目", "スーパー冷凍弁当", "宅配冷凍弁当"]}
          rows={[
            ["1食あたりの価格", "店頭で確認（店舗・特売で変わる）", "441〜914円（3社・送料込み）"],
            ["送料", "なし", "無料〜1,166円（3社・関東の例）"],
            ["買える食数", "1食から", "6〜7食から"],
            ["買い物の手間", "店に行く", "自宅に届く"],
            ["糖質・塩分", "商品ごとに異なる（表示で確認）", "基準を公表しているコースがある"],
            ["主食", "付いた商品が多い", "おかずのみのコースが多い"],
            ["メニュー", "店舗の品ぞろえによる", "40〜100種類（3社）"],
            ["冷凍庫", "空きに合わせて買える", "まとめて入れる場所が必要"],
            ["定期の手続き", "不要", "停止・変更の手続きが必要"],
          ]}
        />

        <SectionHeading id="user-type">タイプ別の向き・不向き</SectionHeading>

        <SubHeading>スーパーが向いている人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "近所にスーパーがあって、買い物が苦にならない人",
              "店頭の価格が送料込みの宅配より安い人",
              "冷凍庫が小さくて、都度買いしたい人",
              "ご飯やパスタも一緒に温めて食べたい人",
              "定期配送や解約手続きが面倒だと感じる人",
              "宅配の予備として1〜2食だけ置きたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>宅配が向いている人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "買い物に行く時間・体力を節約したい人",
              "糖質制限・塩分制限など健康目的の食事管理をしたい人",
              "ダイエット中で栄養設計された食事を求める人",
              "多くのメニューから選びたい人",
              "一人暮らしで自炊が面倒な人（関連: 一人暮らしにおすすめの宅食）",
              "高齢の家族の食事サポートをしたい人（関連: 高齢者向け宅食）",
              "共働きで日常の食事準備を時短したい人",
              "悪天候や体調不良の日も食事に困らない備えをしたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SectionHeading id="tips">スーパーと宅配の併用方法</SectionHeading>

        <SubHeading>方法1: 普段は宅配、足りない日はスーパー</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          宅配の食数を1週間で食べきれる量に抑え、足りない日はスーパーの冷凍弁当で補います。冷凍庫の空きを保ちやすく、宅配を余らせることも防げます。
        </p>

        <SubHeading>方法2: 予備としてスーパーの商品を置く</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          宅配の次のお届けまで日が空くときのために、市販の冷凍弁当を1〜2食置いておく方法です。停電すると冷凍品は保管できないため、災害用の備蓄には常温で保存できる食品を用意してください。
        </p>

        <SubHeading>方法3: 栄養成分表示をそろえて比べる</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          スーパーで買った商品の栄養成分表示を控え、宅配の公式サイトの値と比べます。このとき、ご飯の有無と内容量をそろえると、違いを正しく確認できます。
        </p>

        <SubHeading>方法4: 家族で使い分ける</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          食事制限のある家族には基準を公表している宅配を、自分の食事にはスーパーの商品を選ぶ方法もあります。関連記事の<Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark underline">高齢者向け宅食ランキング</Link>も参考になります。
        </p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ：価格・目的・冷凍庫の空きで選ぶ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="text-sm leading-relaxed mb-4">
            スーパーの冷凍弁当と宅配の冷凍弁当は、買い方と栄養の基準が異なります。<strong>店頭の価格・食事の目的・冷凍庫の空き</strong>の3点で選ぶと判断しやすくなります。
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm mb-4">
            <li><strong>1食から買いたい・送料をかけたくない</strong> → スーパー</li>
            <li><strong>糖質・塩分に上限を決めている</strong> → 基準を公表している宅配</li>
            <li><strong>買い物に出る回数を減らしたい</strong> → 宅配</li>
            <li><strong>冷凍庫が小さい</strong> → スーパー、または食数の少ない宅配</li>
          </ul>
          <p className="text-sm leading-relaxed">
            宅配を選ぶ場合は、送料込みの1食あたりの金額と、定期便の停止・変更の締切を確認してから申し込んでください。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/reitou-bento-mazui/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            冷凍弁当がまずい？原因と美味しく食べる7つのコツ
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            一人暮らしにおすすめの宅食ランキング
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            高齢者向け宅食ランキング
          </Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">
              編
            </div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">
                宅配弁当・栄養食を専門とする編集チームです。各社公式情報をもとに、公平な比較情報の提供に努めます。
              </p>
            </div>
          </div>
        </div>
        <ServiceCaptureGrid ids={["nosh", "wellness", "magokoro"]} label="この記事で取り上げている主なサービスの公式サイト" />{/* svc-cap-202610 */}
              {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
