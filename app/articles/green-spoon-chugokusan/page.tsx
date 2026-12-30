import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "GREEN SPOON（グリーンスプーン）は中国産？全131商品の原材料表示を集計｜中国の表記は46商品・カテゴリ別の内訳";
const ARTICLE_DESCRIPTION =
  "グリーンスプーンの公式商品ページ131件の原材料欄を当サイトで集計しました。中国の表記がある商品は46件で、スープは18件中17件、サラダは全6件、スムージーは0件でした。表示の読み方（国内製造・又は表示）も消費者庁の資料で解説します（2026年12月30日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/green-spoon-chugokusan/";
const OFFICIAL_URL = "https://green-spoon.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "グリーンスプーン 中国産, GREEN SPOON 中国産, グリーンスプーン 産地, グリーンスプーン 原材料, グリーンスプーン 国産, グリーンスプーン 安全",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-07T00:00:00+09:00",
    modifiedTime: "2026-12-30T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "グリーンスプーンは中国産ですか？", answer: "中国産の原材料を使った商品があります。2026年12月30日に公式の商品ページ131件を当サイトで集計したところ、原材料欄に中国の表記がある商品は46件でした。" },
  { question: "中国の表記が多いのはどのカテゴリですか？", answer: "スープは18件中17件、サラダは6件すべてに中国の表記がありました。メインディッシュは49件中19件、ライス&パスタは8件中3件、デリ弁当は37件中1件、スムージーは13件中0件です。" },
  { question: "どの野菜が中国産ですか？", answer: "原材料欄で「（中国）」と書かれていた商品数が多いのは、キャベツ（8件）・れんこん（6件）・ブロッコリー・里芋・かぶ・たまねぎ（各3件）でした。" },
  { question: "デリ弁当は中国産を使っていないのですか？", answer: "そうとは言えません。デリ弁当の原材料欄は野菜の多くに産地が書かれていません。同じ料理のメインディッシュでは「れんこん（中国）」と書かれている例があります。" },
  { question: "「国内製造」と書いてあれば国産ですか？", answer: "消費者庁の説明では、「国内製造」は加工品を日本で作ったという意味で、中に使われた原料が国産という意味ではありません。" },
];

const sections = [
  { id: "answer", label: "GREEN SPOONに中国産の原材料はあるか" },
  { id: "category", label: "カテゴリ別：中国の表記がある商品の数" },
  { id: "yasai", label: "中国の表記が多い原材料" },
  { id: "yomikata", label: "原材料表示の読み方（国内製造・又は表示）" },
  { id: "deli", label: "デリ弁当に中国の表記が少ない理由" },
  { id: "promise", label: "公式の「食品づくりの約束」" },
  { id: "erabikata", label: "産地が気になる場合の選び方" },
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
          <span className="text-foreground">GREEN SPOONの原材料の産地</span>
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


export default function GreenSpoonChugokusanPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: "2026-12-30T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "GREEN SPOONの原材料の産地" },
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
            <time dateTime="2026-12-30">公開: 2026年12月7日／更新: 2026年12月30日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイト・官公庁のページで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            GREEN SPOON（グリーンスプーン）は、野菜を多く使った冷凍のおかず・スープ・スムージーなどを届けるサービスです。「中国産の野菜が使われているのか」を確かめたい方に向けて、当サイトは2026年12月30日に公式サイトの商品ページ131件を1件ずつ開き、原材料欄に書かれた産地・製造地を数えました。
          </p>
          <p className="mb-3">
            この記事の数字は、公式サイトの原材料表示を当サイトが集計した結果です。安全性の評価は行っていません。表示の読み方は消費者庁の資料にもとづいて説明します。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">GREEN SPOONの原材料の産地（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式の商品ページ131件のうち、原材料欄に「中国」の表記がある商品は46件でした（2026年12月30日・当サイト集計）。スープは18件中17件、サラダは6件すべて、メインディッシュは49件中19件、スムージーは0件です。表記の多い原材料はキャベツ・れんこん・ブロッコリー・里芋・かぶなどの野菜です。デリ弁当は37件中1件ですが、野菜の産地を書いていない原材料が多く、中国産を使っていないという意味ではありません。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 確認できたこと</p>
              <ul className="space-y-1 list-disc list-inside"><li>全商品の原材料欄に、主な原材料の産地・製造地が書かれている</li><li>スムージー13件には中国の表記がない</li><li>公式は「輸入品は国産品と同等品質の野菜のみ」と約束している</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>スープは18件中17件、サラダは全商品に中国の表記がある</li><li>産地の書かれていない原材料は、どこの国のものか分からない</li><li>原料事情で産地が変わることがある（商品の表示が優先）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">GREEN SPOON公式サイトで原材料を確認する →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">GREEN SPOONに中国産の原材料はあるか</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">あります。2026年12月30日に公式サイトに掲載されていた131商品のうち、原材料欄に「中国」と書かれた原材料を含む商品は<strong>46件（約35%）</strong>でした。内訳は次のとおりです。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>「キャベツ（中国）」のように中国だけが書かれた原材料を含む：37件</li><li>「ブロッコリー（エクアドル又は中国）」のように「又は」で中国が含まれる表記だけ：6件</li><li>「揚げなす（ベトナム製造又は中国製造）」のように、加工した原材料の製造地が中国：6件（うち3件は上の2つと重なり、製造地の表記だけで中国が出てくるのは水餃子の2件とスープ「Moment」のロマネスコの1件）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">中国以外では、ブロッコリーのエクアドル、バナナのエクアドル又はフィリピン、マンゴーのベトナム又はペルー、加工品のタイ製造・ベトナム製造などが見られました。肉や魚の加工品には「国内製造」の表記が多く、61商品に「国内製造」の原材料がありました。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: GREEN SPOON 公式 商品ページ131件の原材料欄（<a href="https://green-spoon.jp/products/delibento" target="_blank" rel="noopener noreferrer" className="text-accent underline">デリ弁当</a>・<a href="https://green-spoon.jp/products/maindish" target="_blank" rel="noopener noreferrer" className="text-accent underline">メインディッシュ</a>・<a href="https://green-spoon.jp/products/ricepasta" target="_blank" rel="noopener noreferrer" className="text-accent underline">ライス&パスタ</a>・<a href="https://green-spoon.jp/products/soup" target="_blank" rel="noopener noreferrer" className="text-accent underline">スープ</a>・<a href="https://green-spoon.jp/products/salad" target="_blank" rel="noopener noreferrer" className="text-accent underline">サラダ</a>・<a href="https://green-spoon.jp/products/smoothie" target="_blank" rel="noopener noreferrer" className="text-accent underline">スムージー</a>の各一覧から2026年12月30日に取得）。件数は当サイトが原材料欄（添加物を除く部分）の括弧内の国名を数えた値です。</p>
        <SectionHeading id="category">カテゴリ別：中国の表記がある商品の数</SectionHeading>
        <ComparisonTable
          headers={["カテゴリ", "商品数", "中国の表記あり", "主な原材料"]}
          rows={[
            ["スープ", "18", "17", "キャベツ・菜の花・小松菜・カリフラワー・ほうれん草（中国又はミャンマー）など"],
            ["サラダ", "6", "6（全商品）", "ブロッコリー（エクアドル又は中国）・キャベツ・れんこんなど"],
            ["メインディッシュ", "49", "19", "れんこん・ブロッコリー・キャベツ・たまねぎなど"],
            ["ライス&パスタ", "8", "3", "キャベツ・たまねぎ・スナップえんどう"],
            ["デリ弁当", "37", "1", "水餃子（中国製造）"],
            ["スムージー", "13", "0", "―（果物はバナナ〔エクアドル又はフィリピン〕・マンゴー〔ベトナム又はペルー〕などの表記）"],
            ["合計", "131", "46", "―"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト集計（2026年12月30日）。同じ料理名でデリ弁当とメインディッシュの両方にある7品は、原材料欄が別なのでそれぞれ1件として数えました。</p>
        <p className="text-sm mb-6 leading-relaxed">スープとサラダは、具材の野菜が主役の商品です。原材料欄の先頭近くに野菜が並び、その多くに産地が書かれているため、中国の表記がある商品の割合が高くなっています。一方、スムージーは果物と野菜を凍らせたもので、今回の集計では中国の表記はありませんでした。</p>
        <SectionHeading id="yasai">中国の表記が多い原材料</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">「（中国）」と単独で書かれていた原材料を、登場する商品数の多い順に並べました。</p>
        <ComparisonTable
          headers={["原材料", "商品数", "原材料", "商品数"]}
          rows={[
            ["キャベツ", "8", "かぼちゃ", "2"],
            ["れんこん", "6", "カリフラワー", "2"],
            ["ブロッコリー", "3", "小松菜", "2"],
            ["里芋", "3", "菜の花", "2"],
            ["かぶ", "3", "赤黄パプリカ", "2"],
            ["たまねぎ", "3", "たけのこ・とうもろこし・大根・にんじん・ニラ・スナップえんどう・赤パプリカ", "各1"],
            ["ピーマン3色ミックス", "2", "―", "―"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">「又は」で中国が含まれる表記では、ブロッコリー（エクアドル又は中国）が8商品、ほうれん草（中国又はミャンマー）が4商品、ロマネスコ（エクアドル又は中国）が2商品でした。加工した原材料では、揚げなす（ベトナム製造又は中国製造）が3商品、水餃子の製造地が中国の商品が2つ（デリ弁当とメインディッシュ）、ロマネスコ（中国製造）が1商品ありました。</p>
        <p className="text-xs text-warm-gray mb-6">※当サイト集計（2026年12月30日）。1つの商品に同じ原材料が2回出る場合も1商品として数えています。</p>
        <SectionHeading id="yomikata">原材料表示の読み方（国内製造・又は表示）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">消費者庁によると、国内で作られた加工食品は、重さの割合がいちばん多い原材料の産地を表示する義務があります（令和4年4月から完全実施）。2番目以降の原材料の産地表示は義務ではなく、メーカーの自主的な取り組みです。GREEN SPOONの原材料欄で野菜の産地が書かれているのは、この自主的な表示にあたるものが多いと考えられます。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>「国内製造」</strong>：その原材料（加工品）を日本で作ったという意味です。中に使われた肉や野菜が国産という意味ではありません</li><li><strong>「A国又はB国」</strong>：A国とB国以外の原材料は使われていません。過去の使用実績で多いほうの国が先に書かれます</li><li><strong>「○○製造」</strong>：加工品が作られた国です。原料の産地ではありません</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.caa.go.jp/policies/policy/food_labeling/quality/country_of_origin/" target="_blank" rel="noopener noreferrer" className="text-accent underline">消費者庁 新たな加工食品の原料原産地表示制度に関する情報</a>・<a href="https://www.caa.go.jp/policies/policy/food_labeling/quality/country_of_origin/assets/food_labeling_cms201_260323_02.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">加工食品の原料原産地表示制度（パンフレット）</a>（2026年12月7日確認）</p>
        <SectionHeading id="deli">デリ弁当に中国の表記が少ない理由</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">デリ弁当は37件中1件と、中国の表記が少なくなっています。ただし、これはデリ弁当に中国産の野菜が使われていないことを意味しません。デリ弁当の原材料欄は、野菜の多くに産地が書かれていないためです。</p>
        <p className="text-sm mb-6 leading-relaxed">たとえば「鱈と揚げなすのフルーツ黒酢あん」は、デリ弁当とメインディッシュの両方にあります。メインディッシュの原材料欄では「れんこん（中国）」と書かれていますが、デリ弁当の原材料欄では同じ料理の「れんこん」に産地が書かれていません（2026年12月30日時点）。デリ弁当で中国の表記がないのは、表示の書き方の違いによるものとみられます。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://green-spoon.jp/products/delibento" target="_blank" rel="noopener noreferrer" className="text-accent underline">GREEN SPOON デリ弁当</a>・<a href="https://green-spoon.jp/products/maindish" target="_blank" rel="noopener noreferrer" className="text-accent underline">メインディッシュ</a>の同名商品の原材料欄（2026年12月30日確認）</p>
        <SectionHeading id="promise">公式の「食品づくりの約束」</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">GREEN SPOONは公式サイトの「食品づくりの約束」で、野菜について「食品衛生法などの基準を満たした野菜を採用します」「輸入品は国産品と同等品質の野菜のみを取り扱います」と書いています。肉や魚については「産地・製造方法が明らかである肉や魚のみを使用します」としています。</p>
        <p className="text-sm mb-6 leading-relaxed">産地そのものを国内に限るという約束ではありません。輸入の野菜を使うことを前提に、品質の基準を設けている、という書き方です。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://green-spoon.jp/green-promise" target="_blank" rel="noopener noreferrer" className="text-accent underline">GREEN SPOON 食品づくりの約束</a>（2026年12月30日確認）</p>
        <SectionHeading id="erabikata">産地が気になる場合の選び方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>注文前に商品ページの原材料欄を見る</strong>：公式サイトの各商品ページに原材料が載っています。表示は製造時期で変わることがあり、公式は「サイト表記と製品表示に一部相違がある場合がございます」と注記しています</li><li><strong>カテゴリで選ぶ</strong>：今回の集計では、スムージーは中国の表記が0件、スープは18件中17件、サラダは全件でした</li><li><strong>産地の書かれていない原材料もある</strong>：表記がないことは「国産」の意味ではありません</li></ul>
        <p className="text-sm mb-6 leading-relaxed">料金や口コミは<Link href="/articles/green-spoon-kuchikomi/" className="text-accent underline">GREEN SPOONの口コミ・評判</Link>、解約の方法は<Link href="/articles/green-spoon-kaiyaku/" className="text-accent underline">GREEN SPOONの解約方法</Link>で扱っています。食材の産地を重視して選びたい方は<Link href="/articles/mutenka-takuhai-bento/" className="text-accent underline">無添加の宅配弁当</Link>の記事もご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">GREEN SPOONの公式商品ページ131件のうち、原材料欄に中国の表記がある商品は46件でした（2026年12月30日・当サイト集計）。スープは18件中17件、サラダは全商品、メインディッシュは約4割、スムージーは0件です。デリ弁当は表記が少ないものの、野菜の産地が書かれていない原材料が多い点に注意が必要です。</p>
        <p className="text-sm mb-6 leading-relaxed">原材料と産地は、原料事情や製造時期で変わることがあります。注文する前に、公式サイトの商品ページと届いた商品の表示をご確認ください。</p>

        <OfficialButton>GREEN SPOON公式サイトで原材料を確認する</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/green-spoon-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの口コミ・評判</Link></li>
            <li><Link href="/articles/green-spoon-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの解約方法</Link></li>
            <li><Link href="/articles/green-spoon-smoothie/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONのスムージー</Link></li>
            <li><Link href="/articles/mutenka-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">無添加の宅配弁当</Link></li>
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
