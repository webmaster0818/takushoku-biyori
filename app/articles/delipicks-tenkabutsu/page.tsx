import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "デリピックス（DELIPICKS）の添加物は？お弁当46品の原材料表示を集計｜保存料1品・甘味料4品【2026年11月】";
const ARTICLE_DESCRIPTION =
  "デリピックスに保存料は入っているのか。公式メニュー一覧のお弁当51セットの原材料表示を当サイトで書き出し、表示が完全な46品で添加物ごとの品数を集計しました。公式FAQの方針、ナッシュ・三ツ星ファーム・食宅便との比較も掲載しています（2026年11月29日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/delipicks-tenkabutsu/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "デリピックス 添加物, DELIPICKS 添加物, デリピックス 保存料, デリピックス 無添加, デリピックス 原材料, デリピックス 甘味料",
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
  { question: "デリピックスは無添加ですか？", answer: "無添加をうたうサービスではありません。原材料表示が完全な46品のうち44品に添加物の表示がありました。添加物の表示がなかったのはキーマカレー2品です（2026年11月29日・当サイト集計）。" },
  { question: "デリピックスに保存料は使われていますか？", answer: "公式FAQでは「調理してすぐに冷凍することで、保存料を使わずに品質を保持」と案内しています。46品の原材料表示では、保存料（ソルビン酸K）の表示は麻婆茄子の1品だけでした。公式FAQは、調味料や加工肉などにもともと含まれる場合があると注記しています。" },
  { question: "人工甘味料は使われていますか？", answer: "46品中4品に甘味料の表示があり、スクラロース・ステビア・ソルビット・カンゾウでした。" },
  { question: "原材料はどこで確認できますか？", answer: "公式サイトの各メニューの商品ページと、お弁当表面のラベルに記載されています。公式FAQは、詳細は各商品のラベルを確認するよう案内しています。" },
  { question: "賞味期限はどのくらいですか？", answer: "公式FAQでは、製造日から約1年で設定し、平均10か月前後の賞味期限で届けていると案内しています。お届け後14日間は保証の対象です。" },
];

const sections = [
  { id: "answer", label: "デリピックスの添加物の結論" },
  { id: "policy", label: "公式FAQの添加物の方針" },
  { id: "count", label: "添加物ごとの品数（46品の集計）" },
  { id: "detail", label: "保存料・甘味料・発色剤の中身" },
  { id: "compare", label: "ナッシュ・三ツ星ファーム・食宅便との比較" },
  { id: "howto", label: "原材料表示の確認方法" },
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
          <span className="text-foreground">デリピックスの添加物</span>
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



export default function DelipicksTenkabutsuPage() {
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
      { "@type": "ListItem", position: 3, name: "デリピックスの添加物" },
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
            DELIPICKS（デリピックス）は、公式FAQで「飲食店で用いられるような一般的な調味料を中心に使用」「調理してすぐに冷凍することで、<strong>保存料を使わずに品質を保持</strong>」と案内しています。一方で、無添加をうたうサービスではありません。
          </p>
          <p className="mb-3">
            当サイトでは、2026年11月29日に公式メニュー一覧に掲載されているお弁当51セットの商品ページを開き、原材料表示を書き出しました。表示が最後まで掲載されていた46品で、どの添加物が何品に表示されているかを数えています。
          </p>
          <p>添加物の安全性や良し悪しを判断するものではありません。原材料表示の事実を並べています。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">デリピックスの添加物（要点）</p>
          <p className="text-sm leading-relaxed mb-4">46品のうち44品に添加物の表示がありました。多かったのは調味料（アミノ酸等）とpH調整剤（各40品）です。保存料の表示は1品、甘味料は4品で、2026年11月25日に同じ方法で集計したナッシュ（保存料43%・甘味料56%）より少ない結果でした。公式FAQの「保存料を使わず」という方針と、原材料表示はおおむね一致しています。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 集計でわかったこと</p>
              <ul className="space-y-1 list-disc list-inside"><li>保存料の表示は46品中1品</li><li>甘味料の表示は46品中4品</li><li>キーマカレー2品は添加物の表示なし</li><li>全メニューの原材料を公式サイトで公開</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>無添加をうたうサービスではない</li><li>pH調整剤・調味料（アミノ酸等）は87%に表示</li><li>ベーコン入りの6品に発色剤の表示</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※メニュー・原材料は時期により変わります。最新の情報は公式サイトと届いた商品のラベルでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">デリピックスの添加物の結論</SectionHeading>
        <ComparisonTable
          headers={["確認したこと", "結果（2026年11月29日）"]}
          rows={[
            ["公式の「無添加」の表記", "なし（「一般的な調味料を中心に使用」と記載）"],
            ["保存料の方針（公式FAQ）", "調理してすぐに冷凍し、保存料を使わずに品質を保持"],
            ["集計したお弁当", "メニュー一覧の51セット（原材料表示が完全な46品で集計）"],
            ["添加物の表示がある品", "44品（96%）"],
            ["保存料", "1品（2%）"],
            ["甘味料", "4品（9%）"],
            ["添加物の表示がない品", "2品（キーマカレー2品）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://deli-picks.com/collection/" target="_blank" rel="noopener noreferrer" className="text-accent underline">メニュー一覧</a>の各商品ページ・<a href="https://delipicks.zendesk.com/hc/ja/articles/11620601705369" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問「添加物はどうなっていますか？」</a>（2026年11月29日確認）。原材料表示の「／」より後ろを添加物の欄として、当サイトが表示名で数えました。51セットのうち5品（ハンバーグ 飴色玉ねぎのシャリアピンソース・鶏のハンバーグ にんにくトマトソース・生姜焼き・牛バラ肉とにんにくの芽のオイスター炒め・カオマンガイ）は、商品ページの原材料欄が野菜名だけ、または「-」で、添加物の有無を判断できないため集計から外しています。</p>
        <p className="text-sm mb-6 leading-relaxed">結論として、デリピックスのお弁当にはpH調整剤・調味料（アミノ酸等）・酸味料などの一般的な食品添加物が表示されています。一方で、保存料と甘味料が表示されているメニューは少数でした。料金やお試しの条件は<Link href="/articles/delipicks-otameshi/" className="text-accent underline">DELIPICKS（デリピックス）のお試し・特徴まとめ</Link>で解説しています。</p>
        <SectionHeading id="policy">公式FAQの添加物の方針</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式FAQ「添加物はどうなっていますか？」の回答は、次の3点です。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>飲食店で用いられるような一般的な調味料を中心に使用している</li><li>調理してすぐに冷凍することで、保存料を使わずに品質を保持している</li><li>調味料や加工肉など、同社の調理工程の外でもともと含まれているケースがある（詳細は各商品のラベルで確認）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">このほか、公式のお知らせ（2024年3月29日）では、小林製薬の紅麹関連製品の自主回収を受けて全商品の添加物を確認し、一部商品に使われている「着色料（紅麹）」は同社の紅麹ではないと案内しています。今回の46品では、着色料（紅麹）の表示が3品にありました。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://delipicks.zendesk.com/hc/ja/articles/11620601705369" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「添加物はどうなっていますか？」</a>・<a href="https://delipicks.zendesk.com/hc/ja/articles/30556493765401" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式お知らせ「小林製薬社の「紅麹」は使用しておりません。」</a>（2026年11月29日確認）。</p>
        <SectionHeading id="count">添加物ごとの品数（46品の集計）</SectionHeading>
        <ComparisonTable
          headers={["添加物（表示名）", "お弁当（46品）"]}
          rows={[
            ["調味料（アミノ酸等）", "40品（87%）"],
            ["pH調整剤", "40品（87%）"],
            ["酸味料", "34品（74%）"],
            ["着色料", "33品（72%）"],
            ["加工でん粉", "32品（70%）"],
            ["増粘剤（増粘多糖類・糊料）", "31品（67%）"],
            ["酸化防止剤", "31品（67%）"],
            ["香料", "29品（63%）"],
            ["乳化剤", "27品（59%）"],
            ["リン酸塩", "10品（22%）"],
            ["発色剤（亜硝酸Na）", "6品（13%）"],
            ["甘味料", "4品（9%）"],
            ["保存料", "1品（2%）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※1品に複数の添加物が表示されるため、合計は品数を超えます。表示の全角・半角や異体字はそろえてから数えました。集計は当サイト。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>調味料（アミノ酸等）とpH調整剤は、それぞれ46品中40品に表示がありました</li><li>1品あたりに表示されている添加物の種類（上の13分類）は、中央値で7種類でした</li><li>添加物の表示がなかったのは「鶏ひき肉のキーマカレー タイム風味」「【数量限定 増量】豚とグリル野菜の具だくさんキーマカレー」の2品です</li></ul>
        <SectionHeading id="detail">保存料・甘味料・発色剤の中身</SectionHeading>
        <SubHeading>保存料（1品）</SubHeading>
        <ComparisonTable
          headers={["メニュー", "表示"]}
          rows={[
            ["山椒香る とろウマ麻婆茄子", "保存料（ソルビン酸K）"],
          ]}
        />
        <SubHeading>甘味料（4品）</SubHeading>
        <ComparisonTable
          headers={["メニュー", "表示"]}
          rows={[
            ["ご飯がすすむ豚しゃぶビビンバ風", "甘味料（カンゾウ）"],
            ["彩り野菜と豚バラ肉のレモン塩麹炒め", "甘味料（スクラロース）"],
            ["さんまの醤油漬け焼き とろとろ卵とじ", "甘味料（ステビア）"],
            ["白身魚の揚げ物 はまぐり出汁香るあんかけ仕立て", "甘味料（ソルビット、カンゾウ）"],
          ]}
        />
        <SubHeading>発色剤（6品）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">発色剤（亜硝酸Na）は、ハーブ香る鶏モモ肉のロースト・ギリシャ風グラタン（ムサカ）・フランス風グラタン（アッシェ・パルマンティエ）・鶏の赤ワイン煮込み（コック・オ・ヴァン）・牛バラ肉の中華炒め・2種のパスタ（桜海老とたらこ／バジルクリーム）の6品に表示がありました。パスタ以外の5品は原材料にベーコンを含み、公式FAQの「加工肉などにもともと含まれているケース」にあたると考えられます。</p>
        <p className="text-xs text-warm-gray mb-6">※表示名は原材料表示のまま（ソルビン酸K＝ソルビン酸カリウム）。集計は当サイト。</p>
        <SectionHeading id="compare">ナッシュ・三ツ星ファーム・食宅便との比較</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">2026年11月25日に、同じ方法でナッシュ（販売中のおかず79品）・三ツ星ファーム（137品）・食宅便（69品）の原材料表示も数えています。</p>
        <ComparisonTable
          headers={["添加物（表示名）", "デリピックス（46品）", "ナッシュ（79品）", "三ツ星ファーム（137品）", "食宅便（69品）"]}
          rows={[
            ["調味料（アミノ酸等）", "40品（87%）", "79品（100%）", "115品（84%）", "64品（93%）"],
            ["加工でん粉", "32品（70%）", "79品（100%）", "113品（82%）", "69品（100%）"],
            ["香料", "29品（63%）", "62品（78%）", "63品（46%）", "43品（62%）"],
            ["着色料", "33品（72%）", "58品（73%）", "86品（63%）", "50品（72%）"],
            ["甘味料", "4品（9%）", "44品（56%）", "8品（6%）", "18品（26%）"],
            ["保存料", "1品（2%）", "34品（43%）", "8品（6%）", "2品（3%）"],
            ["発色剤（亜硝酸Na）", "6品（13%）", "0品（0%）", "33品（24%）", "5品（7%）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※ナッシュは<Link href="/articles/nosh-tenkabutsu/" className="text-accent underline">ナッシュの添加物</Link>、三ツ星ファーム・食宅便は<Link href="/articles/mitsuboshi-tenkabutsu/" className="text-accent underline">三ツ星ファームの添加物</Link>の集計（いずれも2026年11月25日取得）。デリピックスは2026年11月29日取得。取得日が異なるため、メニューの入れ替わりによる差が含まれます。集計は当サイト。</p>
        <p className="text-sm mb-6 leading-relaxed">調味料（アミノ酸等）や着色料が多くのメニューに表示されている点は4社で共通しています。デリピックスは保存料の割合が4社で最も低く、甘味料も三ツ星ファームと同程度の少なさでした。不使用の範囲を公式に示している宅配弁当は<Link href="/articles/mutenka-takuhai-bento/" className="text-accent underline">無添加の宅配弁当・冷凍宅食5社</Link>で比べられます。</p>
        <SectionHeading id="howto">原材料表示の確認方法</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>公式サイトのメニュー一覧から各お弁当を開くと、原材料・栄養成分・アレルギーが表示されます</li><li>届いたお弁当の表面のラベルにも記載があり、公式FAQはこちらの確認を案内しています</li><li>アレルギーについて、公式FAQは「アレルゲン原材料を取り除いたお料理を提供していない」「アレルギーをお持ちの方は原則として利用を控えるよう」案内しています（<a href="https://delipicks.zendesk.com/hc/ja/articles/11620774782873" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ</a>）</li><li>食品表示基準では、原材料と添加物を「／」などで区切り、それぞれ重量の多い順に表示します</li></ul>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">デリピックスは無添加をうたっていませんが、公式FAQで保存料を使わない方針を示しています。原材料表示が完全な46品では、保存料の表示は1品、甘味料は4品でした。一方、調味料（アミノ酸等）とpH調整剤は46品中40品に表示があります。</p>
        <p className="text-sm mb-6 leading-relaxed">気になる添加物がある場合は、注文前に公式サイトの各メニューの原材料表示を確認し、届いたお弁当のラベルもご確認ください。メニューの栄養成分は<Link href="/articles/delipicks-menu/" className="text-accent underline">デリピックスのメニュー一覧</Link>で集計しています。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/delipicks-otameshi/" className="text-accent hover:text-accent-dark transition-colors">DELIPICKS（デリピックス）のお試し・特徴まとめ</Link></li>
            <li><Link href="/articles/delipicks-menu/" className="text-accent hover:text-accent-dark transition-colors">デリピックスのメニュー一覧</Link></li>
            <li><Link href="/articles/delipicks-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">DELIPICKS（デリピックス）の解約方法と締切</Link></li>
            <li><Link href="/articles/nosh-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">ナッシュの添加物</Link></li>
            <li><Link href="/articles/mitsuboshi-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの添加物</Link></li>
            <li><Link href="/articles/mutenka-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">無添加の宅配弁当・冷凍宅食5社</Link></li>
            <li><Link href="/articles/delipicks-mazui/" className="text-accent hover:text-accent-dark transition-colors">デリピックスはまずい？公式レビューの集計</Link></li>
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
