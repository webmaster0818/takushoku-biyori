import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ツクリオの添加物・保存料は？公式FAQ9問で確認した調味料・既製品・原材料表示の扱い【2026年11月】";
const ARTICLE_DESCRIPTION =
  "ツクリオ（旧つくりおき.jp）は保存料を使っているのか。公式FAQの回答を項目ごとに整理し、既製品に含まれる添加物の扱い、成分表示表の中身、調理日と消費期限を確認しました。シェフの無添つくりおき・デリピックス・ナッシュの方針とも比べています（2026年11月29日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/tsukurio-tenkabutsu/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ツクリオ 添加物, ツクリオ 保存料, ツクリオ 無添加, つくりおき.jp 添加物, つくりおき.jp 保存料, ツクリオ 原材料",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-11-29T00:00:00+09:00",
    modifiedTime: "2026-11-29T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "ツクリオは保存料を使っていますか？", answer: "公式FAQでは「保存料は用いてなく」と回答しています。ただし、調味料や加工肉など、同社の調理工程の外でもともと含まれている添加物はあると注記しています。" },
  { question: "ツクリオは無添加ですか？", answer: "完全な無添加ではありません。公式FAQでは、添加物は天然由来のものを除き使用していないとしたうえで、ハムなどの既製品は無添加ではないものを使う場合があると回答しています。" },
  { question: "原材料はどこで確認できますか？", answer: "毎回お届けする成分表示表（または容器シール）に、原材料と産地・栄養成分・アレルギー28品目が記載されます。公式FAQは週のメニューページにもPDFで掲載すると案内していますが、2026年11月29日に当サイトが確認した12月7日〜13日週のメニューページには、PDFへのリンクは見当たりませんでした。" },
  { question: "遺伝子組み換え食品は使っていますか？", answer: "公式FAQでは「原則用いておりません」と回答しています。醤油や油の原料、食肉の飼料までは管理が難しく、品質担保はできていないとも記載しています。" },
  { question: "日持ちはどのくらいですか？", answer: "冷蔵で届き、消費期限は通常「お届け日を含めて4日間」です。一部「お届け日を含めて5日間」の商品が届く場合があります（公式の週のメニューページ）。" },
];

const sections = [
  { id: "answer", label: "ツクリオの添加物・保存料の結論" },
  { id: "faq-list", label: "公式FAQ9問の回答（2026年11月29日確認）" },
  { id: "label", label: "成分表示表に書かれていること" },
  { id: "cook", label: "調理日と消費期限" },
  { id: "compare", label: "シェフの無添つくりおき・デリピックス・ナッシュとの比較" },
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
          <span className="text-foreground">ツクリオの添加物</span>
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



export default function TsukurioTenkabutsuPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-11-29T00:00:00+09:00",
    dateModified: "2026-11-29T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "ツクリオの添加物" },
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
            <time dateTime="2026-11-29">公開: 2026年11月29日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            ツクリオ（旧つくりおき.jp）は、作り置きのおかずを冷蔵で毎週届けるサービスです。公式FAQでは、調味料は「基本的にご家庭にある調味料のみ」、<strong>保存料は用いていない</strong>、添加物も天然由来のものを除き使用していない、と回答しています。
          </p>
          <p className="mb-3">
            ただし、ハムや調味料などの既製品については、無添加ではないものを使う場合があるとも明記しています。当サイトでは2026年11月29日に、添加物・原材料・産地・調理日にかかわる公式FAQ9問と、12月7日〜13日週のメニューページを確認し、内容を項目ごとに整理しました。
          </p>
          <p>添加物の安全性や良し悪しを判断するものではありません。公式の回答の内容を並べています。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">ツクリオの添加物（要点）</p>
          <p className="text-sm leading-relaxed mb-4">ツクリオのキッチンで行う調理では、保存料を使わず、添加物も天然由来のもの以外は使っていません。一方で、ハムなどの加工品や市販の調味料に含まれる添加物は残ります。原材料は毎回届く成分表示表で確認する仕組みです。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 公式で確認できたこと</p>
              <ul className="space-y-1 list-disc list-inside"><li>保存料は使用していない</li><li>調味料は家庭にあるものが基本</li><li>原材料と産地を成分表示表に記載</li><li>配達当日（一部は前日夜）に調理</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>既製品は無添加ではないものもある</li><li>メニューごとの原材料は事前に公開されていない</li><li>消費期限はお届け日を含めて4日間</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※内容は時期により変わります。最新の情報は公式サイトと届いた成分表示表でご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ツクリオの添加物・保存料の結論</SectionHeading>
        <ComparisonTable
          headers={["確認したこと", "公式FAQの回答（2026年11月29日）"]}
          rows={[
            ["保存料", "用いていない"],
            ["添加物", "天然由来のものを除き使用していない（調味料や加工肉など、同社の調理工程の外でもともと含まれる場合がある）"],
            ["調味料", "基本的に家庭にある調味料のみ"],
            ["ハム・調味料などの既製品", "無添加ではないものを使う場合がある（法令基準にのっとって安全性が担保されたもののみ）"],
            ["遺伝子組み換え食品", "原則用いていない（醤油・油の原料や食肉の飼料までは担保できていない）"],
            ["原材料の確認方法", "毎回届く成分表示表（または容器シール）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式FAQ <a href="https://www.tsukurioki.jp/help/%E8%AA%BF%E5%91%B3%E6%96%99%E3%81%AF%E3%81%A9%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E3%82%82%E3%81%AE%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B%E3%81%BE%E3%81%9F-%E6%B7%BB%E5%8A%A0%E7%89%A9%E3%82%84%E4%BF%9D%E5%AD%98%E6%96%99%E3%81%AF%E4%BD%BF%E7%94%A8%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「調味料はどのようなものを使っていますか？また、添加物や保存料は使用されていますか？」</a>・<a href="https://www.tsukurioki.jp/help/%E4%BD%BF%E7%94%A8%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%83%8F%E3%83%A0%E3%82%84%E8%AA%BF%E5%91%B3%E6%96%99%E3%81%AF%E7%84%A1%E6%B7%BB%E5%8A%A0%E3%81%A7%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「使用しているハムや調味料は無添加ですか？」</a>・<a href="https://www.tsukurioki.jp/help/%E9%81%BA%E4%BC%9D%E5%AD%90%E7%B5%84%E3%81%BF%E6%8F%9B%E3%81%88%E9%A3%9F%E5%93%81%E3%81%AF%E4%BD%BF%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「遺伝子組み換え食品は使いますか？」</a>・<a href="https://www.tsukurioki.jp/help/%E6%88%90%E5%88%86%E8%A1%A8%E7%A4%BA%E3%81%AF%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「成分表示はされていますか？」</a>（2026年11月29日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">「保存料不使用」は、ツクリオのキッチンで行う調理についての回答です。既製品に含まれる添加物まで含めて「無添加」というわけではない点は、公式FAQ自身が書き分けています。料金や口コミは<Link href="/articles/tsukurioki-jp-kuchikomi/" className="text-accent underline">ツクリオ（旧つくりおき.jp）の口コミ・評判</Link>で解説しています。</p>
        <SectionHeading id="faq-list">公式FAQ9問の回答（2026年11月29日確認）</SectionHeading>
        <ComparisonTable
          headers={["公式FAQ", "回答の要旨"]}
          rows={[
            ["添加物や保存料は使用されていますか？", "家庭にある調味料のみが基本。保存料は不使用、添加物も天然由来以外は不使用（既製品にもともと含まれる場合あり）"],
            ["ハムや調味料は無添加ですか？", "既製品は無添加ではないものも使う場合がある。法令基準で安全性が担保されたもののみ"],
            ["遺伝子組み換え食品は使いますか？", "原則不使用。醤油・油の原料や食肉の飼料までは品質担保できていない"],
            ["材料の産地はどこですか？", "毎週、国内・海外を問わず取り寄せており、産地の偏りはない"],
            ["成分表示はされていますか？", "原材料と産地・栄養成分（エネルギー・たんぱく質・脂質・炭水化物・食塩相当量）・アレルギー28品目を記載"],
            ["アレルギーには対応していますか？", "特定原材料8品目と推奨20品目を成分表示表に記載"],
            ["調理はいつ行なっていますか？", "通常品は配達当日（日中配達は前日の夜）、パワーシールは配達の前々日"],
            ["どんな場所で調理していますか？", "都内の自社専用キッチンと、業務提携するパートナー企業のキッチン"],
            ["衛生対策・食中毒対策は？", "専用の作業着・検温などの健康チェック、専門の検査機関での微生物検査"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 上記のほか公式FAQ <a href="https://www.tsukurioki.jp/help/%E6%9D%90%E6%96%99%E3%81%AE%E7%94%A3%E5%9C%B0%E3%81%AF%E3%81%A9%E3%81%93%E3%81%A7%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「材料の産地はどこですか？」</a>・<a href="https://www.tsukurioki.jp/help/%E3%82%A2%E3%83%AC%E3%83%AB%E3%82%AE%E3%83%BC%E3%81%AB%E3%81%AF%E5%AF%BE%E5%BF%9C%E3%81%97%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「アレルギーには対応していますか？」</a>・<a href="https://www.tsukurioki.jp/help/%E8%AA%BF%E7%90%86%E3%81%AF%E3%81%84%E3%81%A4%E8%A1%8C%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「調理はいつ行なってますか？」</a>・<a href="https://www.tsukurioki.jp/help/%E8%A1%9B%E7%94%9F%E5%AF%BE%E7%AD%96-%E9%A3%9F%E4%B8%AD%E6%AF%92%E5%AF%BE%E7%AD%96%E3%81%AA%E3%81%A9%E3%82%92%E3%81%A9%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E8%A1%8C%E3%81%A3%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">「衛生対策、食中毒対策などをどのように行っていますか」</a>（2026年11月29日確認）。要旨は当サイトがまとめました。</p>
        <SectionHeading id="label">成分表示表に書かれていること</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ツクリオは、メニューごとの原材料をウェブサイトでは公開しておらず、毎回のお届けに同梱する成分表示表（週によっては容器シール）で確認する仕組みです。記載内容は次のとおりです。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>使用している原材料と産地</li><li>栄養成分（エネルギー・たんぱく質・脂質・炭水化物・食塩相当量）</li><li>アレルギー表示（特定原材料8品目＋表示が推奨される20品目の計28品目）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">公式FAQは、紙の成分表示表を週のメニューページにもPDFで掲載すると案内しています。当サイトが2026年11月29日に確認した<a href="https://www.tsuklio.com/menu/20261207" target="_blank" rel="noopener noreferrer" className="text-accent underline">12月7日〜13日週のメニューページ</a>には、メニュー名・温め方・消費期限の案内はありましたが、PDFへのリンクは見当たりませんでした。注文前に原材料を確認したい場合は、公式の問い合わせ窓口に確認するのが確実です。</p>
        <SectionHeading id="cook">調理日と消費期限</SectionHeading>
        <ComparisonTable
          headers={["項目", "通常品（東京23区）", "パワーシール（沖縄・離島など一部を除く全国）"]}
          rows={[
            ["調理日", "配達当日（日中配達は前日の夜）", "配達の前々日"],
            ["届き方", "配送パートナーが保冷バッグで配達", "ヤマト運輸のクール宅急便で密閉容器を配送"],
            ["消費期限", "お届け日を含めて4日間（一部5日間の商品あり）", "同左"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式FAQ「調理はいつ行なってますか？」・<a href="https://www.tsuklio.com/menu/20261207" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 12月7日〜13日週のメニューページ</a>「お日持ちについて」「パッケージについて」（2026年11月29日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当と違い、冷蔵のまま届いて数日で食べきる前提のサービスです。冷凍できないメニューは、メニューページと製品ラベルに「冷凍不可」と表示されます（公式FAQ）。冷蔵と冷凍の日持ちの違いは<Link href="/articles/souzai-takuhai/" className="text-accent underline">惣菜の宅配（冷蔵と冷凍の違い）</Link>で比べています。</p>
        <SectionHeading id="compare">シェフの無添つくりおき・デリピックス・ナッシュとの比較</SectionHeading>
        <ComparisonTable
          headers={["項目", "ツクリオ", "シェフの無添つくりおき", "デリピックス", "ナッシュ"]}
          rows={[
            ["届き方", "冷蔵", "冷蔵", "冷凍", "冷凍"],
            ["保存料", "不使用（公式FAQ）", "不使用（無添加調理）", "不使用の方針（表示は46品中1品）", "おかず79品中34品に表示"],
            ["添加物の方針", "天然由来以外は不使用（既製品は除く）", "にがり等の豆腐に必要なもの以外は不使用", "一般的な調味料が中心（加工品由来は含む）", "使用しない28成分を公開"],
            ["原材料の確認", "届く成分表示表", "注文内容の確認ページ・マイページ", "公式の商品ページ・ラベル", "公式のメニュー詳細・パッケージ"],
            ["日持ち", "お届け日を含め4日間", "お届け日を含め4日間（一部3日間）", "製造日から約1年", "製造日から365日（おかず）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※ツクリオは2026年11月29日、デリピックスは同日、シェフの無添つくりおきは2026年11月28日、ナッシュは2026年11月25日の公式情報と当サイトの集計。詳細は<Link href="/articles/chef-mutenka-tsukurioki-kuchikomi/" className="text-accent underline">シェフの無添つくりおきの口コミ・評判</Link>・<Link href="/articles/delipicks-tenkabutsu/" className="text-accent underline">デリピックスの添加物</Link>・<Link href="/articles/nosh-tenkabutsu/" className="text-accent underline">ナッシュの添加物</Link>をご覧ください。</p>
        <p className="text-sm mb-6 leading-relaxed">冷蔵の2社はどちらも保存料を使わない方針で、使う添加物の範囲はシェフの無添つくりおきのほうが狭く定められています。料金はツクリオのほうが低く、同じ4人前×3食で1回あたり約3,900円の差があります（<Link href="/articles/tsukurioki-takuhai/" className="text-accent underline">作り置き惣菜の宅配2社の比較</Link>）。</p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ツクリオは公式FAQで、保存料を使わず、添加物も天然由来のもの以外は使わないと回答しています。一方で、ハムや市販の調味料などの既製品には添加物を含むものがあり、完全な無添加ではありません。</p>
        <p className="text-sm mb-6 leading-relaxed">原材料と産地は毎回届く成分表示表に記載されます。気になる食材や添加物がある場合は、届いた成分表示表を確認し、注文前に知りたいときは公式の問い合わせ窓口でご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/tsukurioki-jp-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ツクリオ（旧つくりおき.jp）の口コミ・評判</Link></li>
            <li><Link href="/articles/tsukurio-coupon/" className="text-accent hover:text-accent-dark transition-colors">ツクリオ（旧つくりおき.jp）のクーポン・初回割引</Link></li>
            <li><Link href="/articles/tsukurioki-takuhai/" className="text-accent hover:text-accent-dark transition-colors">作り置き惣菜の宅配2社を比較</Link></li>
            <li><Link href="/articles/chef-mutenka-tsukurioki-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">シェフの無添つくりおきの口コミ・評判</Link></li>
            <li><Link href="/articles/delipicks-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">デリピックスの添加物</Link></li>
            <li><Link href="/articles/mutenka-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">無添加の宅配弁当・冷凍宅食5社</Link></li>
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
