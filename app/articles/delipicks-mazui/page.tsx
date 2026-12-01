import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "デリピックスはまずい？公式レビュー16万件超を47メニューで集計｜評価が低いメニューと理由【2026年12月】";
const ARTICLE_DESCRIPTION =
  "デリピックス（DELIPICKS）はまずいのか、公式サイトに載っている47セットの平均評価（レビュー計167,103件）を集計しました。中央値は4.09、4.0以上は31セット。評価が低いメニューの理由も公式レビューの原文で確認しています（2026年12月1日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/delipicks-mazui/";
const OFFICIAL_URL = "https://deli-picks.com/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "デリピックス まずい, DELIPICKS まずい, デリピックス 口コミ, デリピックス 評判, デリピックス 評価, デリピックス おいしい, デリピックス レビュー",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-01T00:00:00+09:00",
    modifiedTime: "2026-12-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "デリピックスはまずいですか？", answer: "公式サイトに掲載された47セットの平均評価は中央値4.09（★5段階）で、31セットが4.0以上です（2026年12月1日当サイト集計）。全体として「まずい」という評価は少数ですが、焼きそばやカツレツなど評価が3点台のメニューもあります。" },
  { question: "いちばん評価が高いメニューは何ですか？", answer: "2026年12月1日時点では「ハンバーグ 飴色玉ねぎのシャリアピンソース」で、平均4.53・レビュー13,670件です。" },
  { question: "公式サイトのレビューは誰が書いていますか？", answer: "公式の商品ページには、レビューごとに投稿日と★の数が表示されています。当サイトが取得したデータでは、引用したレビューはいずれも定期便の利用者による投稿として登録されていました。" },
  { question: "口コミの★は信用できますか？", answer: "公式サイトに掲載された評価のため、掲載方法は運営会社が決めています。当サイトは評価の数字をそのまま集計し、内容の真偽は確認していません。レビュー件数が数十件のメニューは、平均が変わりやすい点にご注意ください。" },
];

const sections = [
  { id: "answer", label: "デリピックスはまずい？公式レビューの集計結果" },
  { id: "bunpu", label: "評価の分布とジャンル別の傾向" },
  { id: "low", label: "評価が低いメニュー5つ" },
  { id: "high", label: "評価が高いメニュー5つ" },
  { id: "good-reviews", label: "デリピックス（DELIPICKS）の良い口コミ・評判（出典付き）" },
  { id: "bad-reviews", label: "デリピックス（DELIPICKS）の悪い口コミ・評判（出典付き）" },
  { id: "erabikata", label: "「まずい」を避けるメニューの選び方" },
  { id: "faq", label: "よくある質問（FAQ）" },
  { id: "summary", label: "まとめ" },
];

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-accent transition-colors">ホーム</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">デリピックスはまずい？公式レビューの集計</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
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

type SourcedReviewItem = { text: string; meta?: string; sourceName: string; sourceUrl: string };

function SourcedReview({ review, tone }: { review: SourcedReviewItem; tone: "good" | "bad" }) {
  return (
    <div className={`${tone === "good" ? "bg-green-50" : "bg-red-50"} rounded-lg p-3 text-sm leading-relaxed`}>
      <p className="mb-1.5">「{review.text}」{review.meta ? `（${review.meta}）` : ""}</p>
      <p className="text-xs text-warm-gray">
        出典:{" "}
        <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent">{review.sourceName}</a>
      </p>
    </div>
  );
}

function OfficialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a>
      <p className="text-[10px] text-gray-400 mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
    </div>
  );
}

/* ---------- 口コミ（公開レビュー・投稿からの引用・原文ママ・出典明記） ---------- */

const goodReviewCategories: { title: string; reviews: SourcedReviewItem[] }[] = [
  {
    title: "ハンバーグとソースの味",
    reviews: [
      { text: "機械で成形した味気ないハンバーグかと思っていたんですがそんな事はなくて、味も濃すぎなくて美味しかったです。", meta: "★4・2026年11月23日投稿・ハンバーグ 飴色玉ねぎのシャリアピンソース", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/TF1ea1j5HrweeQr1bEcH/" },
      { text: "今迄お弁当のハンバーグで期待外れのことが多かったのですが子のハンバーグはお店の味がしておいしかったです。", meta: "★4・2026年11月28日投稿・ハンバーグ 自家製赤ワインソース", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/cofilti23akg00cbh5e0/" },
      { text: "安定のハンバーグにシャリアピンソースがおいしい。玉ねぎとニンニクのソースなので和風感もありご飯に合います。副菜のじゃがいものソテーも風味豊かでおいしい。", meta: "★4・2026年11月14日投稿", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/TF1ea1j5HrweeQr1bEcH/" },
    ],
  },
  {
    title: "副菜・家族での評価",
    reviews: [
      { text: "こちらのお料理は、やはりソースが素晴らしいと思います。 副菜もハーブが効いていて家では真似のできない仕上がりです。", meta: "★5・2026年11月28日投稿・ハンバーグ 自家製赤ワインソース", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/cofilti23akg00cbh5e0/" },
      { text: "全部美味しかった！と6歳の子供が喜んでいました。", meta: "★4・2026年11月24日投稿", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/cofilti23akg00cbh5e0/" },
      { text: "大人でもこどもでも食べやすいです。米を炊かなくていいので助かります", meta: "★5・2026年11月7日投稿・太麺中華焼きそば 海老の旨塩あん仕立て", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/d9oqpei9io6g00fpusog/" },
    ],
  },
];

const badReviewCategories: { title: string; reviews: SourcedReviewItem[]; comment: string }[] = [
  {
    title: "麺・肉の食感",
    reviews: [
      { text: "大きめの具材と味付けは満足だったのですが、麺がふにゃふにゃで残念な感じでした。", meta: "★3・2026年11月15日投稿・太麺中華焼きそば 海老の旨塩あん仕立て", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/d9oqpei9io6g00fpusog/" },
      { text: "豚肉がパサついた感じがしました", meta: "★3・2026年6月5日投稿・オーブンで仕立てたポークカツレツ", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/d6q18vq9io6g00br3r70/" },
    ],
    comment: "焼きそばについては、公式レビューにも「茹で麺だから当然だが」「麺に焼き目の香ばしさがない」という声があり、焼いた麺の食感を期待すると差を感じやすいメニューです。食感を重視する方は、レビュー件数が多く評価の高いハンバーグや煮込み系から試すと選び方の参考になります。",
  },
  {
    title: "量・解凍",
    reviews: [
      { text: "美味い、もう少しボリュームがあればリピートしたい。", meta: "★5・2026年11月18日投稿・ハンバーグ 飴色玉ねぎのシャリアピンソース", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/TF1ea1j5HrweeQr1bEcH/" },
      { text: "電子レンジでなかなか芯までハンバーグが温まらない", meta: "★5・2026年11月11日投稿", sourceName: "DELIPICKS公式 商品ページのレビュー", sourceUrl: "https://deli-picks.com/products/TF1ea1j5HrweeQr1bEcH/" },
    ],
    comment: "量については、評価の高いメニューにも「もう少し欲しい」という声があります。温めムラは加熱時間で変わるため、商品ごとに記載された温め方を確認してください。",
  },
];

export default function DelipicksMazuiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-01T00:00:00+09:00",
    dateModified: "2026-12-01T00:00:00+09:00",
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      { "@type": "ListItem", position: 3, name: "デリピックスはまずい？公式レビューの集計" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">口コミ・評判</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-12-01">公開: 2026年12月1日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            フレンチシェフ監修の冷凍弁当<strong>デリピックス（DELIPICKS）</strong>は、公式サイトの各メニューに利用者のレビュー（★5段階）と平均評価を載せています。「まずい」という評判が本当かどうかを、この公式の数字で確かめました。
          </p>
          <p className="mb-3">
            2026年12月1日に公式のメニュー一覧からお弁当51セットの平均評価と件数を取得し、当サイトで集計しています。レビューが0件の4セットを除く47セット、レビューは合計167,103件です。味についての記述は、公式に掲載されたレビューにもとづきます（試食にもとづく評価ではありません）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">デリピックスはまずい？（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式に掲載された47セットの平均評価は、中央値4.09（★5段階）、レビュー件数で重み付けすると4.18です。4.0以上が31セット、3.8未満は3セットでした。「まずい」という評価は全体では少数で、評価が低いのは中華麺・カツレツなど特定のメニューに集中しています。低評価の理由は、麺のやわらかさ、肉の硬さ、副菜の酸味など、食感や好みに関するものが中心でした。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 公式レビューで評価が高い点</p>
              <ul className="space-y-1 list-disc list-inside"><li>ハンバーグ系は平均4.4以上・レビュー1万件前後</li><li>ソースや副菜の味を評価する声が多い</li><li>47セット中31セットが平均4.0以上</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 公式レビューで指摘が多い点</p>
              <ul className="space-y-1 list-disc list-inside"><li>焼きそばは麺がやわらかいという声が多い</li><li>量が少ないと感じる人がいる</li><li>副菜の酸味・味付けは好みが分かれる</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">DELIPICKS 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">デリピックスはまずい？公式レビューの集計結果</SectionHeading>
        <ComparisonTable
          headers={["項目", "集計結果"]}
          rows={[
            ["集計したお弁当セット", "47セット（レビュー0件の4セットを除く）"],
            ["レビューの合計", "167,103件"],
            ["平均評価の中央値", "4.09（★5段階）"],
            ["レビュー件数で重み付けした平均", "4.18"],
            ["平均4.0以上のセット", "31セット（66%）"],
            ["平均3.8未満のセット", "3セット"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://deli-picks.com/collection/" target="_blank" rel="noopener noreferrer" className="text-accent underline">DELIPICKS公式 メニュー一覧</a>に掲載された各セットの平均評価・レビュー件数（2026年12月1日取得・当サイト集計）。平均評価は公式の表示値で、当サイトによる味の評価ではありません。集計データは当サイトで保存しています（delipicks-ratings-20261201.tsv）。</p>
        <p className="text-sm mb-6 leading-relaxed">件数の多いハンバーグ系が平均を引き上げているため、重み付けした平均（4.18）は中央値（4.09）より高くなっています。メニュー全体で見ると「まずい」と評価されるセットは少数ですが、平均3.8未満のセットも3つあり、メニューによって評価に差があります。</p>
        <SectionHeading id="bunpu">評価の分布とジャンル別の傾向</SectionHeading>
        <ComparisonTable
          headers={["平均評価", "セット数"]}
          rows={[
            ["4.4以上", "2セット"],
            ["4.2〜4.39", "8セット"],
            ["4.0〜4.19", "21セット"],
            ["3.8〜3.99", "13セット"],
            ["3.8未満", "3セット"],
          ]}
        />
        <ComparisonTable
          headers={["ジャンル（公式の分類）", "セット数", "平均評価の中央値", "最低〜最高"]}
          rows={[
            ["洋食", "20セット", "4.10", "3.24〜4.53"],
            ["和食", "8セット", "4.08", "3.89〜4.34"],
            ["フレンチ", "6セット", "4.09", "3.86〜4.42"],
            ["中華", "10セット", "4.02", "3.71〜4.19"],
            ["エスニック", "3セット", "3.92", "3.80〜4.06"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※ジャンルは公式データの分類（Western・Japanese・French・Chinese・Ethnic）を当サイトで日本語にしたものです（2026年12月1日取得）。</p>
        <p className="text-sm mb-6 leading-relaxed">中央値はどのジャンルも4前後で、ジャンルによる大きな差はありません。ただし中華とエスニックは、中央値がやや低めです。中華には評価が低めの焼きそば2種が含まれています。</p>
        <SectionHeading id="low">評価が低いメニュー5つ</SectionHeading>
        <ComparisonTable
          headers={["メニュー（公式の商品名）", "平均評価", "レビュー件数"]}
          rows={[
            ["オーブンで仕立てたポークカツレツ 彩り野菜のサルサソース", "3.24", "66件"],
            ["太麺中華焼きそば 海老の旨塩あん仕立て", "3.71", "502件"],
            ["鶏肉と生姜の薬膳スープ仕立て", "3.73", "15件"],
            ["スパイス香る 揚げ茄子の入ったラムキーマカレー", "3.80", "278件"],
            ["有頭海老と魚介の旨みあふれる シーフードパエリア", "3.85", "761件"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://deli-picks.com/collection/" target="_blank" rel="noopener noreferrer" className="text-accent underline">DELIPICKS公式 メニュー一覧</a>・各商品ページ（2026年12月1日取得）。</p>
        <p className="text-sm mb-6 leading-relaxed">平均評価がもっとも低いのは「オーブンで仕立てたポークカツレツ 彩り野菜のサルサソース」（3.24・66件）でした。公式の商品ページに載っている直近のレビューでは、カツレツの硬さ・パサつき、サルサソースと副菜の酸味が重なる点が挙げられています。2番目の「太麺中華焼きそば 海老の旨塩あん仕立て」は、麺がやわらかい、焼き目の香ばしさがないという指摘が多く、あんや具材の味付けは評価されています。</p>
        <SectionHeading id="high">評価が高いメニュー5つ</SectionHeading>
        <ComparisonTable
          headers={["メニュー（公式の商品名）", "平均評価", "レビュー件数"]}
          rows={[
            ["ハンバーグ 飴色玉ねぎのシャリアピンソース", "4.53", "13,670件"],
            ["ハンバーグ 自家製赤ワインソース-ヴァンルージュ-", "4.42", "9,733件"],
            ["味わいほっこり 牛肉とごぼうの時雨煮", "4.34", "7,135件"],
            ["牡蠣ときのこの贅沢味噌グラタン", "4.33", "369件"],
            ["じっくり煮込んだビーフシチュー 赤ワイン仕立て", "4.31", "5,722件"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://deli-picks.com/collection/" target="_blank" rel="noopener noreferrer" className="text-accent underline">DELIPICKS公式 メニュー一覧</a>・各商品ページ（2026年12月1日取得）。</p>
        <p className="text-sm mb-6 leading-relaxed">上位はハンバーグ2種が占め、どちらもレビューが1万件前後あります。もっとも評価が高い「ハンバーグ 飴色玉ねぎのシャリアピンソース」は13,670件で平均4.53でした。レビューの件数が多いほど、平均評価は少数の極端な意見に左右されにくくなります。</p>

        <SectionHeading id="good-reviews">デリピックス（DELIPICKS）の良い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式の商品ページに掲載されているレビュー（定期便の利用者による投稿）から、評価の高い2メニューの声を原文のまま引用します（2026年12月1日取得）。</p>
        {goodReviewCategories.map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2">
              {category.reviews.map((review, i) => (
                <SourcedReview key={i} review={review} tone="good" />
              ))}
            </div>
          </div>
        ))}

        <SectionHeading id="bad-reviews">デリピックス（DELIPICKS）の悪い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">評価の低い2メニューと、評価の高いメニューに付いた注意点のレビューを原文のまま引用します（2026年12月1日取得）。</p>
        {badReviewCategories.map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2 mb-3">
              {category.reviews.map((review, i) => (
                <SourcedReview key={i} review={review} tone="bad" />
              ))}
            </div>
            <div className="bg-cream rounded-lg p-3 text-sm leading-relaxed">
              <p className="font-bold text-xs text-warm-gray mb-1">編集部の補足</p>
              <p>{category.comment}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="erabikata">「まずい」を避けるメニューの選び方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>初めての方は、レビュー件数が多く平均4.3以上のハンバーグ・時雨煮・ビーフシチューから選ぶと、評価が安定している</li><li>麺の食感を重視する方は、中華焼きそば2種のレビューを読んでから選ぶ</li><li>副菜の酸味（マリネ・サルサ）が苦手な方は、商品ページで副菜の内容を確認する</li><li>レビューが少ないメニュー（数十件）は、平均評価が今後変わりやすい</li></ul>
        <p className="text-sm mb-6 leading-relaxed">料金やお試しセットの内容は<Link href="/articles/delipicks-otameshi/" className="text-accent underline">デリピックスのお試し・特徴</Link>、全メニューの栄養値は<Link href="/articles/delipicks-menu/" className="text-accent underline">デリピックスのメニュー一覧</Link>、原材料と添加物の表示は<Link href="/articles/delipicks-tenkabutsu/" className="text-accent underline">デリピックスの添加物</Link>で扱っています。</p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">デリピックスの公式レビュー167,103件を47セットで集計すると、平均評価の中央値は4.09で、多くのメニューが4点前後の評価でした。評価が低いのは焼きそばとカツレツなど一部のメニューで、理由は食感や副菜の酸味が中心です。</p>
        <p className="text-sm mb-6 leading-relaxed">評価やメニューは入れ替わります。ご注文前に、公式サイトの商品ページで最新のレビューと内容をご確認ください。</p>

        <OfficialButton>DELIPICKS 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/delipicks-otameshi/" className="text-accent hover:text-accent-dark transition-colors">デリピックスのお試し・特徴</Link></li>
            <li><Link href="/articles/delipicks-menu/" className="text-accent hover:text-accent-dark transition-colors">デリピックスのメニュー一覧</Link></li>
            <li><Link href="/articles/delipicks-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">デリピックスの添加物</Link></li>
            <li><Link href="/articles/delipicks-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">デリピックスの解約方法</Link></li>
            <li><Link href="/articles/reitou-bento-mazui/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当はまずい？</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食料金白書</Link></li>
          </ul>
        </div>

        {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（試食にもとづくレビューは現在行っておらず、導入を準備しています）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
