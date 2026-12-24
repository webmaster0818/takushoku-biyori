import type { Metadata } from "next";
import Link from "next/link";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

const ARTICLE_TITLE =
  "【2026年最新】宅配弁当 vs コンビニ弁当を比較｜栄養・価格・手軽さでどっちがお得？";
const ARTICLE_DESCRIPTION =
  "宅配弁当とコンビニ弁当を栄養・価格・手軽さ・添加物の4項目で比較します。nosh・三ツ星ファームとセブンイレブン・ローソン・ファミマの具体的なデータで解説します。一人暮らし・ダイエット中・共働きの方に最適な選択がわかります。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/takuhai-vs-conveni/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅配弁当 コンビニ弁当 比較, 宅配弁当 コンビニ どっち, 冷凍弁当 コンビニ 比較, 宅食 コンビニ 栄養, 宅配弁当 コスパ",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-21T00:00:00+09:00",
    modifiedTime: "2026-10-16T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "宅配弁当はコンビニ弁当より高い？",
    answer:
      "必ずしも高くありません。コンビニ弁当は1食500〜700円程度ですが、サラダや飲み物を追加すると800〜1,000円近くになることもあります。宅配弁当はnoshが1食612〜719円（nosh club最高ランクで492円）、ヨシケイ（夕食ネット）のシンプルミールなら1食450円（3食1,350円・配達料原則無料・2026年10月24日公式確認）と、サービスによってはコンビニより安く利用できます。送料を含めた総額で比較することが大切です。",
  },
  {
    question: "宅配弁当とコンビニ弁当、栄養バランスはどっちが良い？",
    answer:
      "栄養バランスは宅配弁当のほうが優れています。多くの宅配弁当は管理栄養士が献立を監修しており、1食あたりのカロリー・糖質・塩分・たんぱく質が計算されています。コンビニ弁当は糖質と脂質に偏りがちで、野菜の摂取量が不足しやすい傾向があります。",
  },
  {
    question: "コンビニ弁当の添加物は本当に体に悪い？",
    answer:
      "コンビニ弁当に使われている添加物は国の安全基準をクリアしたものですが、種類が多い傾向にあります。短期的な健康リスクは低いものの、添加物よりも「栄養の偏り」のほうが問題です。糖質・脂質に偏った食事が続くと生活習慣病のリスクが高まるため、栄養バランスを意識した食事選びが重要です。",
  },
  {
    question: "宅配弁当は電子レンジだけで食べられる？",
    answer:
      "はい、ほとんどの冷凍宅配弁当は電子レンジで5〜7分温めるだけで食べられます。nosh、三ツ星ファーム、食宅便、まごころケア食などの冷凍弁当はすべて電子レンジ対応です。容器のまま温められるため、洗い物もほとんど出ません。一部のサービス（わんまいるなど）は湯煎解凍が必要なものもあります。",
  },
  {
    question: "一人暮らしなら宅配弁当とコンビニ、どちらがおすすめ？",
    answer:
      "一人暮らしの方には宅配弁当がおすすめです。理由は3つです。(1)栄養バランスが管理されているため健康管理が楽です。(2)冷凍ストックできるため急な予定変更にも対応可能です。(3)定期購入で買い出しの手間がゼロになります。ただし、冷凍庫のスペースが必要なため、ミニ冷凍庫のない方は6〜8食プランから始めるのがおすすめです。",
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
          <span className="text-foreground">宅配弁当 vs コンビニ弁当</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "overview", label: "宅配弁当とコンビニ弁当の違いとは？" },
    { id: "nutrition", label: "栄養バランス比較" },
    { id: "price", label: "価格・コスパ比較" },
    { id: "convenience", label: "手軽さ・利便性の比較" },
    { id: "additives", label: "添加物・安全性の比較" },
    { id: "specific", label: "具体的なサービス比較（nosh・三ツ星 vs コンビニ3社）" },
    { id: "recommend", label: "シーン別おすすめ" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">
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

export default function TakuhaiVsConveniPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-21T00:00:00+09:00",
    dateModified: "2026-10-21T00:00:00+09:00",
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u6bd4\u8f03\u30fb\u6599\u91d1\u30c7\u30fc\u30bf\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u5b85\u914d\u5f01\u5f53 vs \u30b3\u30f3\u30d3\u30cb\u5f01\u5f53\"}]}" }}
      />
      

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-compare.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-compare-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">比較・料金データ</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-21">公開: 2026年4月21日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「忙しい日の食事はコンビニ弁当で済ませてるけど、健康面が心配」「宅配弁当って高そうだけど、実際はどうなの？」——そんな疑問を抱えている方は多いのではないでしょうか。
          </p>
          <p className="mb-3">
            この記事では、<strong>宅配弁当とコンビニ弁当を「栄養」「価格」「手軽さ」「添加物」の4つの視点</strong>で比較します。
          </p>
          <p>
            さらに、nosh・三ツ星ファームといった人気宅配弁当とセブンイレブン・ローソン・ファミマのコンビニ弁当を具体的なデータで比較します。<strong>ライフスタイルに合った選択</strong>の参考にしてください。
          </p>
        </div>

        <TableOfContents />

        {/* ===== 概要 ===== */}
        <SectionHeading id="overview">宅配弁当とコンビニ弁当の違いとは？</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          宅配弁当（宅食）とコンビニ弁当は、どちらも「手軽に食事を済ませたい」というニーズに応えるサービスですが、根本的な設計思想が異なります。
        </p>

        <ComparisonTable
          headers={["項目", "宅配弁当（冷凍）", "コンビニ弁当"]}
          rows={[
            ["保存方法", "冷凍保存（-18℃以下）", "常温 or チルド（購入後数時間〜1日以内）"],
            ["賞味期限", "6ヶ月〜1年", "数時間〜2日程度"],
            ["栄養設計", "管理栄養士監修（カロリー・糖質・塩分管理）", "特に栄養管理なし（栄養成分表示のみ）"],
            ["メニュー選択", "60〜100種類から事前に選択", "店頭にある商品から当日選択"],
            ["購入方法", "定期宅配（ネット注文）", "店頭購入（即時入手）"],
            ["ご飯の有無", "おかずのみが主流（一部ご飯付き）", "ご飯付きが主流"],
            ["1食の価格", "350〜800円程度", "400〜700円程度"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          宅配弁当の最大のメリットは<strong>管理栄養士による栄養設計</strong>です。カロリー・糖質・塩分が計算されたメニューが届くため、自分で栄養管理をする手間がありません。一方、コンビニ弁当の強みは<strong>即時性</strong>。今すぐ食べたいときに店頭で購入できる手軽さは宅配弁当にはない利点です。
        </p>

        {/* ===== 栄養 ===== */}
        <SectionHeading id="nutrition">栄養バランス比較</SectionHeading>

        <SubHeading>主要栄養素の比較</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          代表的な宅配弁当とコンビニ弁当の栄養成分を比較します。宅配弁当は管理栄養士が監修しているため、カロリー・糖質・塩分がコントロールされています。
        </p>

        <ComparisonTable
          headers={["サービス/商品", "カロリー", "糖質", "塩分", "たんぱく質"]}
          rows={[
            ["nosh（主菜の中央50%）", "260〜400kcal", "30g以下", "2.5g以下", "14〜20g"],
            ["三ツ星ファーム（平均）", "350kcal以下", "25g以下", "2.5g以下", "15g以上"],
            ["ウェルネスダイニング", "平均233〜307kcal（コース別。脂質制限は300kcal以下）", "15g以下（糖質＆カロリー制限）", "2.0〜2.5g以下", "コースによる"],
            ["セブン 幕の内弁当", "約700〜800kcal", "約90〜110g", "約3.5〜4.5g", "約20〜25g"],
            ["ローソン のり弁当", "約700〜750kcal", "約95〜105g", "約3.0〜4.0g", "約18〜22g"],
            ["ファミマ 親子丼", "約650〜700kcal", "約85〜95g", "約3.5〜4.0g", "約22〜28g"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※noshのカロリー・たんぱく質は、公式メニュー一覧の主菜87品（2026年10月19日確認）の中央50%の範囲です。糖質・塩分は公式の全メニュー基準（糖質30g・塩分2.5g以下）です。</p>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="font-bold text-sm mb-2">注目すべき差：糖質量</p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            コンビニ弁当はご飯が占める割合が多いため、糖質が90〜110g程度になります。noshは全メニュー糖質30g以下、三ツ星ファームは25g以下と、<strong>コンビニ弁当の約3分の1</strong>。糖質制限中の方にとって、この差は大きな意味を持ちます。ただし、宅配弁当はおかずのみのサービスが多いため、別途ご飯を用意する場合はその分の糖質も加わります。
          </p>
        </div>

        <SubHeading>野菜の摂取量</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          厚生労働省が推奨する1日の野菜摂取量は350g以上です。コンビニ弁当だけでは1食あたり50〜80g程度の野菜しか摂れず、3食すべてコンビニでも推奨量に届きません。宅配弁当は副菜に野菜が多く使われているため、1食あたり100〜150g程度の野菜を摂取でき、不足分をサラダ等で補いやすい設計になっています。
        </p>

        {/* ===== 価格 ===== */}
        <SectionHeading id="price">価格・コスパ比較</SectionHeading>

        <SubHeading>1食あたりの価格比較</SubHeading>
        <ComparisonTable
          headers={["サービス", "1食あたり価格", "送料", "送料込み実質価格"]}
          rows={[
            ["nosh（10食プラン・2026年10月10日確認）", "620円", "関西1,023円〜北海道1,713円", "約723〜792円/食"],
            ["三ツ星ファーム（14食）", "819円", "990円（14食・21食は初回無料）", "約889円/食"],
            ["ヨシケイ（夕食ネット）シンプルミール", "450円", "無料（自社配達・一部地域を除く）", "450円/食"],
            ["まごころケア食（7食・お得便・2026年10月12日確認）", "約426円", "980円（沖縄・離島1,480円）", "約566円/食"],
            ["セブン 幕の内弁当", "550〜650円", "なし", "550〜650円"],
            ["ローソン のり弁当", "450〜550円", "なし", "450〜550円"],
            ["ファミマ 幕の内弁当", "550〜650円", "なし", "550〜650円"],
          ]}
        />

        <SubHeading>1ヶ月のコスト比較（1日1食利用の場合）</SubHeading>
        <ComparisonTable
          headers={["パターン", "1食の総額目安", "月30食の合計"]}
          rows={[
            ["nosh（10食プラン・関東）", "約737円", "約22,110円"],
            ["三ツ星ファーム（14食）", "約889円", "約26,670円"],
            ["ヨシケイ（夕食ネット）シンプルミール", "450円", "13,500円"],
            ["コンビニ弁当のみ", "約600円", "約18,000円"],
            ["コンビニ弁当＋サラダ＋飲み物", "約900円", "約27,000円"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          コンビニ弁当は単体なら500〜650円程度ですが、栄養バランスを考えてサラダ・飲み物・副菜を追加すると<strong>1食800〜1,000円</strong>になることも珍しくありません。宅配弁当はおかず1品で栄養バランスが完成している点を考慮すると、総合的なコスパは宅配弁当のほうが優れています。特にヨシケイ（夕食ネット）のシンプルミール（1食450円・配達料原則無料・対象7都府県）は、コンビニ弁当より安い選択肢です。
        </p>

        {/* ===== 手軽さ ===== */}
        <SectionHeading id="convenience">手軽さ・利便性の比較</SectionHeading>

        <ComparisonTable
          headers={["項目", "宅配弁当", "コンビニ弁当"]}
          rows={[
            ["入手までの時間", "注文後2〜5日で届く（冷凍ストック）", "店舗に行けばすぐ入手"],
            ["調理時間", "電子レンジ5〜7分", "電子レンジ2〜3分（温め済みもあり）"],
            ["ストック性", "冷凍庫で6ヶ月〜1年保存可能", "当日中〜翌日まで"],
            ["買い出しの手間", "なし（自宅に届く）", "店舗に行く必要あり"],
            ["メニュー選択", "事前にネットで選ぶ（100種類以上）", "店頭の在庫から選ぶ"],
            ["深夜・早朝の利用", "ストックがあればいつでも", "24時間営業のコンビニなら可能"],
            ["洗い物", "容器は燃えるゴミ（洗い物なし）", "容器は各自治体の分別に従う"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          <strong>即時性ではコンビニ弁当が圧勝</strong>です。今すぐ食べたい、ストックがない、という状況ではコンビニが適しています。しかし、日常的な食事として考えると、宅配弁当のストック性は非常に便利です。冷凍庫に10〜20食分をストックしておけば、帰宅後にレンジで温めるだけです。「疲れて料理もコンビニに行くのも面倒」という日にこそ真価を発揮します。
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="font-bold text-sm mb-2">賢い使い分けのコツ</p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            宅配弁当とコンビニ弁当は「二者択一」ではなく、使い分けが最適解です。平日の夕食は冷凍宅配弁当をストックしておき、急な外出時や休日のランチはコンビニを利用します。このハイブリッド方式なら、栄養管理と利便性を両立できます。
          </p>
        </div>

        {/* ===== 添加物 ===== */}
        <SectionHeading id="additives">添加物・安全性の比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          「コンビニ弁当は添加物が多くて体に悪い」という声を耳にしますが、実際のところはどうでしょうか。
        </p>

        <ComparisonTable
          headers={["項目", "宅配弁当", "コンビニ弁当"]}
          rows={[
            ["添加物の量", "比較的少ない（サービスによる）", "保存料・着色料・増粘剤など多め"],
            ["保存方法と添加物の関係", "冷凍保存のため保存料が不要", "常温・チルドのため保存料が必要"],
            ["食品表示", "公式サイトで全原材料公開", "パッケージに表示（店頭で確認）"],
            ["無添加への取り組み", "方針はサービスごとに異なる（各社の原材料表示を確認）", "ナチュラルローソン等は一部対応"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          宅配弁当が添加物を少なくできる理由は<strong>「冷凍」という保存方法</strong>にあります。-18℃以下で保存することで菌の繁殖を抑えられるため、保存料を使う必要がありません。コンビニ弁当は常温やチルドで陳列するため、保存料・pH調整剤などの添加物が必要になります。ただし、コンビニ弁当の添加物はすべて国の安全基準をクリアしたものであり、過度に心配する必要はありません。健康リスクとしては、添加物よりも<strong>栄養バランスの偏り（糖質・脂質過多、野菜不足）</strong>のほうが影響が大きいとされています。
        </p>

        {/* ===== 具体比較 ===== */}
        <SectionHeading id="specific">具体的なサービス比較（nosh・三ツ星 vs コンビニ3社）</SectionHeading>

        <SubHeading>nosh vs セブンイレブン</SubHeading>
        <ComparisonTable
          headers={["比較項目", "nosh", "セブンイレブン"]}
          rows={[
            ["1食あたり価格", "612〜719円（club最高ランク492円）", "400〜700円"],
            ["カロリー", "260〜400kcal（主菜の中央50%）", "500〜800kcal"],
            ["糖質", "30g以下", "70〜110g"],
            ["メニュー数", "100種類以上", "弁当20〜30種類（店舗により異なる）"],
            ["購入方法", "ネット注文→冷凍宅配", "店頭購入"],
            ["ご飯", "おかずのみ", "ご飯付き"],
          ]}
        />

        <SubHeading>三ツ星ファーム vs ローソン</SubHeading>
        <ComparisonTable
          headers={["比較項目", "三ツ星ファーム", "ローソン"]}
          rows={[
            ["1食あたり価格", "711〜927円", "400〜650円"],
            ["カロリー", "350kcal以下", "500〜800kcal"],
            ["糖質", "25g以下", "70〜110g"],
            ["たんぱく質", "15g以上", "15〜25g"],
            ["監修", "一流シェフ監修", "なし（ナチュラルローソンは一部管理栄養士監修）"],
            ["味の評価", "レストラン品質と高評価", "手頃で安定した味"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          価格だけを見るとコンビニ弁当のほうが手頃ですが、<strong>栄養管理のコスト</strong>を考慮すると印象が変わります。宅配弁当は管理栄養士がカロリー・糖質・塩分を計算済みなので、自分で栄養を気にしながらコンビニで選ぶ手間と比べると、時間的なコスパも含めて宅配弁当に軍配が上がります。
        </p>

        {/* ===== シーン別 ===== */}
        <SectionHeading id="recommend">シーン別おすすめ</SectionHeading>

        <div className="space-y-3 mb-6">
          {[
            { title: "ダイエット中の方 → 宅配弁当がおすすめ", text: "糖質・カロリーが管理された宅配弁当なら、メニューを選ぶだけで食事管理が完了します。nosh（糖質30g以下）、三ツ星ファーム（350kcal以下）が特におすすめです。", color: "bg-green-50" },
            { title: "一人暮らしの方 → 宅配弁当がおすすめ", text: "買い出し不要・調理不要・洗い物不要の三拍子。冷凍ストックできるため、急な予定変更にも対応可能です。", color: "bg-blue-50" },
            { title: "共働き世帯 → 宅配弁当がおすすめ", text: "帰宅後レンジで7分温めるだけで栄養バランスの良い食事が完成します。献立を考える負担がなくなります。", color: "bg-purple-50" },
            { title: "急な食事が必要なとき → コンビニ弁当がおすすめ", text: "外出先で食事が必要なとき、冷凍弁当のストックがないときは、24時間営業のコンビニが便利です。", color: "bg-amber-50" },
            { title: "昼食（ランチ）→ 使い分けがおすすめ", text: "職場にレンジがあれば冷凍弁当を持参する方法もあります（1食350〜600円で済む）。外出が多い日はコンビニで対応しています。", color: "bg-pink-50" },
          ].map((item) => (
            <div key={item.title} className={`${item.color} rounded-lg p-4`}>
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== 関連記事 ===== */}
        <SubHeading>関連記事</SubHeading>
        <div className="space-y-2 mb-6">
          {[
            { href: "/articles/nosh-reviews/", label: "nosh(ナッシュ)の口コミ・評判を徹底調査" },
            { href: "/articles/mitsuboshi-farm-reviews/", label: "三ツ星ファームの口コミ・評判を徹底調査" },
            { href: "/articles/hitorigurashi-osusume/", label: "一人暮らしにおすすめの宅食TOP5" },
            { href: "/articles/diet-osusume/", label: "ダイエット向け宅配弁当おすすめランキング" },
            { href: "/articles/souryou-yasui-ranking/", label: "送料が安い宅配弁当ランキング" },
            { href: "/articles/super-vs-takuhai-reitou-bento/", label: "スーパーの冷凍弁当 vs 宅配冷凍弁当の比較" },
          ].map((link) => (
            <div key={link.href}>
              <Link href={link.href} className="text-accent hover:text-accent-dark text-sm transition-colors">→ {link.label}</Link>
            </div>
          ))}
        </div>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        {faqData.map((faq) => (
          <FAQ key={faq.question} question={faq.question} answer={faq.answer} />
        ))}

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ</SectionHeading>

        <div className="bg-cream rounded-xl p-5 mb-6">
          <p className="font-bold text-sm mb-3">宅配弁当 vs コンビニ弁当 のまとめ</p>
          <div className="space-y-2 text-sm leading-relaxed">
            <p>
              <strong>栄養バランス</strong>は宅配弁当が圧勝。管理栄養士監修で糖質・カロリー・塩分がコントロールされており、コンビニ弁当の約3分の1の糖質量に抑えられています。
            </p>
            <p>
              <strong>価格</strong>はサービスによりますが、コンビニ弁当にサラダ・飲み物を追加すると宅配弁当と同程度かそれ以上になります。<Link href="/articles/yoshikei-reviews/" className="text-accent underline">ヨシケイ</Link>（夕食ネット）のシンプルミール（1食450円）ならコンビニ弁当より安く済みます。
            </p>
            <p>
              <strong>手軽さ</strong>は即時性ではコンビニが優位ですが、ストック性・買い出し不要という面では宅配弁当が優れています。日常的な食事管理なら宅配弁当、急な食事にはコンビニと使い分けるのがベストです。
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed">
          宅配弁当に興味を持った方は、まず<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark">noshの口コミ記事</Link>や<Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark">人気3社の比較記事</Link>をチェックしてみてください。初回割引やお試しプランを活用すれば、コンビニ弁当と同程度の価格で試すことができます。
        </p>
      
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

        <ServiceCaptureGrid ids={["nosh", "mitsuboshi", "yoshikei", "magokoro"]} label="この記事で取り上げている主なサービスの公式サイト" />{/* svc-cap-202610 */}
                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
