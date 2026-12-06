import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "GREEN SPOON（グリーンスプーン）のおすすめメニュー｜全126品の栄養成分を集計し、高たんぱく・減塩・食物繊維・低糖質の目的別に整理";
const ARTICLE_DESCRIPTION =
  "グリーンスプーンの公式商品ページ128件の栄養成分表示を当サイトで集計し、デリ弁当・メインディッシュ85品から、たんぱく質が多い・食塩が少ない・食物繊維が多い・糖質が少ないメニューを目的別に並べました（2026年12月7日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/green-spoon-osusume-menu/";
const OFFICIAL_URL = "https://green-spoon.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "グリーンスプーン おすすめメニュー, GREEN SPOON おすすめ, グリーンスプーン 人気メニュー, グリーンスプーン デリ弁当, グリーンスプーン メインディッシュ, グリーンスプーン カロリー",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-07T00:00:00+09:00",
    modifiedTime: "2026-12-07T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "グリーンスプーンで人気のメニューはどれですか？", answer: "公式サイトには人気順のランキングが見当たりません。この記事では、栄養成分（たんぱく質・食塩相当量・食物繊維・糖質）で目的別に並べています。" },
  { question: "たんぱく質が多いメニューは？", answer: "デリ弁当の「たっぷりチーズカレーのチキンステーキ」が30.1gで最多でした。メインディッシュでは「鶏むね肉と枝豆のさっぱり梅昆布和え」が18.2gです（2026年12月7日・当サイト集計）。" },
  { question: "デリ弁当とメインディッシュの違いは何ですか？", answer: "デリ弁当は主菜と2品の付け合わせ（温野菜サラダなど）を1皿にまとめたワンプレート、メインディッシュはおかず1品です。エネルギーの中央値はデリ弁当281kcal、メインディッシュ249kcalでした。" },
  { question: "塩分が少ないメニューは？", answer: "メインディッシュの「チーズとろけるズッキーニのトマト煮込みミートボール」が食塩相当量1.0gで最も少ない値でした。食塩相当量1.5g以下はデリ弁当・メインディッシュ85品中24品です。" },
];

const sections = [
  { id: "answer", label: "おすすめメニューの選び方" },
  { id: "category", label: "6カテゴリの違い（栄養成分の中央値）" },
  { id: "tanpaku", label: "たんぱく質が多いメニュー" },
  { id: "genen", label: "食塩相当量が少ないメニュー" },
  { id: "seni", label: "食物繊維が多いメニュー" },
  { id: "toushitsu", label: "糖質が少ないメニュー" },
  { id: "chuui", label: "選ぶときの注意" },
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
          <Link href="/articles/#guide" className="text-foreground/70 hover:text-accent transition-colors">選び方・使い方・サービス紹介</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">GREEN SPOONのおすすめメニュー</span>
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

function OfficialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a>
      <p className="text-[10px] text-gray-400 mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
    </div>
  );
}


export default function GreenSpoonOsusumeMenuPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: "2026-12-07T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "GREEN SPOONのおすすめメニュー" },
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
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">選び方・使い方・サービス紹介</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-12-07">公開: 2026年12月7日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            GREEN SPOON（グリーンスプーン）は、デリ弁当・メインディッシュ・ライス&パスタ・スープ・サラダ・スムージーの6カテゴリから好きな商品を選んで注文する冷凍宅配食です。公式サイトには人気順のランキングが見当たらないため、この記事では目的に合わせて選べるよう、栄養成分で並べました。
          </p>
          <p className="mb-3">
            当サイトは2026年12月7日に公式サイトの商品ページ128件を開き、栄養成分表示（1食分あたりの推定値）を集計しました。味の良し悪しの評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">GREEN SPOONのおすすめメニュー（要点）</p>
          <p className="text-sm leading-relaxed mb-4">1皿で食事がそろうのはデリ弁当（35品・中央値281kcal）、おかずだけを足したいならメインディッシュ（50品・中央値249kcal）です。デリ弁当・メインディッシュ85品のうち、たんぱく質が最も多いのは「たっぷりチーズカレーのチキンステーキ」（30.1g）、食塩相当量が最も少ないのは「チーズとろけるズッキーニのトマト煮込みミートボール」（1.0g）、糖質が最も少ないのは「ブラックペッパー香るローストチキンと彩り野菜のアヒージョ」（5.1g）でした（当サイト集計）。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 目的別の選び方</p>
              <ul className="space-y-1 list-disc list-inside"><li>たんぱく質15g以上：デリ弁当・メインディッシュ85品中15品</li><li>食塩相当量1.5g以下：85品中24品</li><li>食物繊維5g以上：85品中16品</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>たんぱく質が多いメニューは食塩相当量も多い傾向がある</li><li>メインディッシュはおかず1品で、ごはんは含まれない</li><li>栄養成分は推定値で、製造時期により変わることがある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">GREEN SPOON公式サイトでメニューを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">おすすめメニューの選び方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>1皿で食事を済ませたい</strong>：デリ弁当（主菜と2品の付け合わせを1皿にまとめたワンプレート）</li><li><strong>ごはんは自分で用意して、おかずを足したい</strong>：メインディッシュ</li><li><strong>軽めの食事や1品足したい</strong>：スープ・サラダ・スムージー</li></ul>
        <p className="text-sm mb-6 leading-relaxed">そのうえで、たんぱく質・食塩相当量・食物繊維・糖質のどれを重視するかで選ぶと、候補を絞りやすくなります。以下では、デリ弁当とメインディッシュの85品を目的別に並べました。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://green-spoon.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">GREEN SPOON 公式トップ</a>・<a href="https://green-spoon.jp/products/delibento" target="_blank" rel="noopener noreferrer" className="text-accent underline">デリ弁当</a>・<a href="https://green-spoon.jp/products/maindish" target="_blank" rel="noopener noreferrer" className="text-accent underline">メインディッシュ</a>（2026年12月7日確認）</p>
        <SectionHeading id="category">6カテゴリの違い（栄養成分の中央値）</SectionHeading>
        <ComparisonTable
          headers={["カテゴリ", "品数", "エネルギー（範囲・中央値）", "たんぱく質", "食塩相当量", "食物繊維", "糖質"]}
          rows={[
            ["デリ弁当", "35", "160〜416kcal・281kcal", "12.1g", "2.0g", "4.4g", "20.1g"],
            ["メインディッシュ", "50", "137〜370kcal・249kcal", "11.6g", "1.8g", "3.3g", "13.5g"],
            ["ライス&パスタ", "8", "200〜339kcal・271kcal", "9.3g", "1.6g", "3.4g", "25.8g"],
            ["スープ", "16", "81〜254kcal・172kcal", "5.1g", "1.6g", "3.8g", "13.7g"],
            ["サラダ", "4", "205〜247kcal・225kcal", "5.8g", "1.0g", "6.3g", "15.6g"],
            ["スムージー", "13", "110〜229kcal・158kcal", "2.1g", "0.0g", "2.8g", "34.2g"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト集計（2026年12月7日・公式の商品ページの栄養成分表示）。たんぱく質以降は中央値です。サラダは6品中、栄養成分の記載があった4品で集計しました。</p>
        <p className="text-sm mb-6 leading-relaxed">スムージーは食塩相当量がほぼ0gですが、果物を使うため糖質の中央値は34.2gと6カテゴリで最も多くなっています。サラダは食物繊維の中央値が最も多いカテゴリでした。</p>
        <SectionHeading id="tanpaku">たんぱく質が多いメニュー</SectionHeading>
        <ComparisonTable
          headers={["メニュー", "カテゴリ", "エネルギー", "たんぱく質", "食塩相当量"]}
          rows={[
            ["たっぷりチーズカレーのチキンステーキ", "デリ弁当", "397kcal", "30.1g", "3.3g"],
            ["香味野菜のこんがりチキンステーキ", "デリ弁当", "313kcal", "22.3g", "2.5g"],
            ["トマトガーリックチキンステーキ", "デリ弁当", "303kcal", "20.5g", "1.9g"],
            ["チーズとろける完熟トマトハンバーグ", "デリ弁当", "414kcal", "19.6g", "2.4g"],
            ["鶏むね肉と枝豆のさっぱり梅昆布和え", "メインディッシュ", "157kcal", "18.2g", "2.0g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">上位はチキンステーキ系のデリ弁当です。1位の「たっぷりチーズカレーのチキンステーキ」は食塩相当量が3.3gと、デリ弁当の中央値（2.0g）より多くなっています。カロリーを抑えながらたんぱく質をとりたい場合は、メインディッシュの「鶏むね肉と枝豆のさっぱり梅昆布和え」（157kcal・18.2g）が候補になります。たんぱく質の多い宅配弁当を各社で比べたい方は<Link href="/articles/kou-tanpaku-ranking/" className="text-accent underline">高たんぱくの宅配弁当</Link>をご覧ください。</p>
        <SectionHeading id="genen">食塩相当量が少ないメニュー</SectionHeading>
        <ComparisonTable
          headers={["メニュー", "カテゴリ", "エネルギー", "たんぱく質", "食塩相当量"]}
          rows={[
            ["チーズとろけるズッキーニのトマト煮込みミートボール", "メインディッシュ", "268kcal", "16.3g", "1.0g"],
            ["鶏肉と赤黄パプリカのカシューナッツ炒め", "メインディッシュ", "216kcal", "16.5g", "1.2g"],
            ["鶏もも肉とかぶの和風ゆずクリーム煮", "メインディッシュ", "139kcal", "11.4g", "1.3g"],
            ["完熟トマトとグリルズッキーニのチキンラタトゥイユ", "メインディッシュ", "209kcal", "13.6g", "1.3g"],
            ["たっぷり温野菜の濃厚デミグラスハンバーグ", "メインディッシュ", "241kcal", "12.2g", "1.3g"],
            ["ハーブ香る白身魚の贅沢タルタルソース", "メインディッシュ", "271kcal", "11.8g", "1.3g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">食塩相当量1.5g以下のメニューは85品中24品でした。上位はメインディッシュが占めていますが、メインディッシュはおかず1品なので、ごはんやみそ汁を足すと1食の食塩は増えます。デリ弁当では「鶏もも肉とほうれん草のきのこバターソース」と「ローズマリー香るキャベツとミートボールの白ワイン煮込み」が1.4gで最も少ない値でした。減塩を重視して各社を比べたい方は<Link href="/articles/genenshoku-takuhai/" className="text-accent underline">減塩食の宅配</Link>をご覧ください。</p>
        <SectionHeading id="seni">食物繊維が多いメニュー</SectionHeading>
        <ComparisonTable
          headers={["メニュー", "カテゴリ", "エネルギー", "食物繊維", "食塩相当量"]}
          rows={[
            ["とうもろこしとなすのメキシカンタコス", "デリ弁当", "291kcal", "7.0g", "2.0g"],
            ["濃厚スパイシーケイジャンチキン", "デリ弁当", "282kcal", "6.7g", "1.6g"],
            ["チーズとろける完熟トマトハンバーグ", "デリ弁当", "414kcal", "6.3g", "2.4g"],
            ["鶏むね肉と枝豆のさっぱり梅昆布和え", "メインディッシュ", "157kcal", "5.8g", "2.0g"],
            ["生姜香る和風おろしハンバーグ", "デリ弁当", "409kcal", "5.8g", "2.6g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">食物繊維5g以上のメニューは85品中16品で、付け合わせの野菜が付くデリ弁当が多く入りました。カテゴリ全体ではサラダ（中央値6.3g）が最も多く、スープでは「Yasashisa」が5.9gでした。</p>
        <SectionHeading id="toushitsu">糖質が少ないメニュー</SectionHeading>
        <ComparisonTable
          headers={["メニュー", "カテゴリ", "エネルギー", "糖質", "たんぱく質"]}
          rows={[
            ["ブラックペッパー香るローストチキンと彩り野菜のアヒージョ", "メインディッシュ", "256kcal", "5.1g", "8.8g"],
            ["鶏むね肉と枝豆のさっぱり梅昆布和え", "メインディッシュ", "157kcal", "6.5g", "18.2g"],
            ["しっとり蒸し鶏のねぎ塩レモンだれ", "メインディッシュ", "137kcal", "6.9g", "17.5g"],
            ["スパイス香るレモンガーリックグリルチキン", "メインディッシュ", "212kcal", "7.3g", "12.4g"],
            ["鰹出汁と厚揚げの豚そぼろゴーヤチャンプルー", "メインディッシュ", "239kcal", "7.9g", "13.8g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">糖質10g以下のメニューは85品中9品で、すべてメインディッシュでした。デリ弁当は付け合わせ（雑穀とコーンのカレー・さつまいもなど）が付くため、最も少ない「蒸し鶏と長ネギのさっぱり塩レモンだれ」でも11.2gです。糖質を控えた宅配弁当を各社で比べたい方は<Link href="/articles/toushitsu-seigen-osusume/" className="text-accent underline">糖質制限の宅配弁当</Link>をご覧ください。</p>
        <p className="text-xs text-warm-gray mb-6">※この記事の表はすべて、<a href="https://green-spoon.jp/products/delibento" target="_blank" rel="noopener noreferrer" className="text-accent underline">デリ弁当</a>・<a href="https://green-spoon.jp/products/maindish" target="_blank" rel="noopener noreferrer" className="text-accent underline">メインディッシュ</a>・<a href="https://green-spoon.jp/products/ricepasta" target="_blank" rel="noopener noreferrer" className="text-accent underline">ライス&パスタ</a>・<a href="https://green-spoon.jp/products/soup" target="_blank" rel="noopener noreferrer" className="text-accent underline">スープ</a>・<a href="https://green-spoon.jp/products/salad" target="_blank" rel="noopener noreferrer" className="text-accent underline">サラダ</a>・<a href="https://green-spoon.jp/products/smoothie" target="_blank" rel="noopener noreferrer" className="text-accent underline">スムージー</a>の商品ページの栄養成分表示（1食分あたり推定値）を2026年12月7日に当サイトが集計したものです。</p>
        <SectionHeading id="chuui">選ぶときの注意</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>栄養成分は公式の「推定値」で、公式は「製造時期により、サイト表記と製品表示に一部相違がある場合がございます」と注記している</li><li>メニューは入れ替わることがある。注文前に公式サイトで販売中か確認する</li><li>アレルギーは商品ページのアレルギー欄で確認する</li></ul>
        <p className="text-sm mb-6 leading-relaxed">料金・送料は<Link href="/articles/green-spoon-kuchikomi/" className="text-accent underline">GREEN SPOONの口コミ・評判</Link>、原材料の産地は<Link href="/articles/green-spoon-chugokusan/" className="text-accent underline">GREEN SPOONは中国産？原材料表示の集計</Link>、スムージーの詳細は<Link href="/articles/green-spoon-smoothie/" className="text-accent underline">GREEN SPOONのスムージー</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">GREEN SPOONのメニューは、1皿で完結するデリ弁当か、おかず1品のメインディッシュかを決めてから、重視する栄養成分で選ぶと絞りやすくなります。当サイトの集計（2026年12月7日）では、たんぱく質はチキンステーキ系のデリ弁当、食塩と糖質の少なさはメインディッシュが上位でした。</p>
        <p className="text-sm mb-6 leading-relaxed">メニューと栄養成分は変わることがあります。注文する前に、公式サイトの商品ページで最新の内容をご確認ください。</p>

        <OfficialButton>GREEN SPOON公式サイトでメニューを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/green-spoon-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの口コミ・評判</Link></li>
            <li><Link href="/articles/green-spoon-chugokusan/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの原材料の産地</Link></li>
            <li><Link href="/articles/green-spoon-smoothie/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONのスムージー</Link></li>
            <li><Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">高たんぱくの宅配弁当</Link></li>
            <li><Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark transition-colors">糖質制限の宅配弁当</Link></li>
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
