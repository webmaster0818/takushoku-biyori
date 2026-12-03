import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "後払いできる宅食は？冷凍弁当7社の後払いの種類と手数料を公式で比較｜手数料0円のサービスと使えない条件";
const ARTICLE_DESCRIPTION =
  "後払いで頼める宅食を、各社の公式FAQ・特定商取引法の表記で確認しました。ライフミール（GMO後払い・手数料0円）、三ツ星ファーム（248円）、nosh（249円）など7社の手数料と、限度額・使えない届け先などの条件をまとめています（2026年12月4日更新）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/takushoku-atobarai/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "宅食 後払い, 宅配弁当 後払い, 冷凍弁当 後払い, 宅食 コンビニ払い, 宅食 クレジットカードなし, NP後払い 宅食",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-04T00:00:00+09:00",
    modifiedTime: "2026-12-04T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "後払いできる宅食はどこですか？", answer: "当サイトが公式で確認したところ、ライフミール・ワタミの宅食ダイレクト・三ツ星ファーム・nosh・食楽膳・ウェルネスダイニング・マッスルデリで後払いを選べます。手数料は0〜370円（税込）で、1回の注文ごとにかかります。" },
  { question: "後払いの手数料が無料の宅食はありますか？", answer: "ライフミールのGMO後払いは、公式FAQで後払い手数料0円と案内されています（2026年12月4日確認）。ただし支払い期限を過ぎると、請求書の発行ごとに297円の回収事務手数料がかかります。" },
  { question: "クレジットカードがなくても宅食を頼めますか？", answer: "後払いを選べるサービスなら、カードがなくても注文できます。注文のたびに後払い会社の審査があり、結果によっては使えない場合があります。" },
  { question: "後払いの支払い期限はいつまでですか？", answer: "ライフミールとnoshは、請求書（払込票）の発行から14日以内と案内しています。ほかのサービスも請求書に期限が書かれているので確認してください。" },
  { question: "定期便でも後払いは使えますか？", answer: "多くのサービスで使えますが、手数料はお届けのたびにかかります。ワタミの宅食ダイレクトのように、後払いでは継続割が使えないサービスもあります。" },
];

const sections = [
  { id: "answer", label: "後払いできる宅食と手数料" },
  { id: "per-meal", label: "手数料は1食あたりいくらか" },
  { id: "joken", label: "後払いを使うときの条件" },
  { id: "lifemeal", label: "ライフミールのGMO後払い（手数料0円）" },
  { id: "other", label: "後払いが使えない・選べないケース" },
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
          <span className="text-foreground">後払いできる宅食</span>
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



export default function TakushokuAtobaraiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-04T00:00:00+09:00",
    dateModified: "2026-12-04T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "後払いできる宅食" },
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
            <time dateTime="2026-12-04">公開: 2026年12月4日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            クレジットカードを使いたくない、届いてから支払いたいという場合、宅食（冷凍弁当の宅配）の多くは<strong>コンビニや銀行で払える後払い</strong>を用意しています。ただし、後払いには1回ごとの手数料がかかることが多く、サービスによって0円から370円まで差があります。
          </p>
          <p className="mb-3">
            この記事では、当サイトが各社の公式FAQ・特定商取引法に基づく表記で確認した7社の後払いの種類と手数料、後払いを使うときの共通の条件をまとめました。確認日はサービスごとに表に記載しています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">後払いできる宅食（要点）</p>
          <p className="text-sm leading-relaxed mb-4">当サイトが確認した7社では、後払いの手数料はライフミールが0円、ワタミの宅食ダイレクト220円、三ツ星ファーム248円、nosh 249円、食楽膳283円、ウェルネスダイニング330円、マッスルデリ370円でした。手数料は1回の注文ごとにかかるため、1回に届く食数が多いほど1食あたりの負担は小さくなります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 後払いのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>クレジットカードがなくても注文できる</li><li>商品が届いてからコンビニ等で払える</li><li>ライフミールは手数料0円</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 後払いで注意すること</p>
              <ul className="space-y-1 list-disc list-inside"><li>多くは1回ごとに手数料がかかる</li><li>後払い会社の審査・限度額がある</li><li>割引プランや冷凍庫レンタルで選べないことがある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">後払いできる宅食と手数料</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">下の表は、手数料の安い順に並べています。手数料はいずれも税込で、1回の注文（1回のお届け）ごとにかかります。</p>
        <ComparisonTable
          headers={["サービス", "後払いの種類", "手数料（税込）", "公式での確認日"]}
          rows={[
            ["ライフミール", "GMO後払い（コンビニ・銀行）", "0円", "2026年12月4日"],
            ["ワタミの宅食ダイレクト", "後払い", "220円／1回の注文", "2026年11月19日"],
            ["三ツ星ファーム", "NP後払い（コンビニ・郵便局・銀行）", "248円／1回の注文", "2026年12月4日"],
            ["nosh（ナッシュ）", "コンビニ後払い", "249円／1決済", "2026年11月25日"],
            ["食楽膳", "後払い", "283円", "2026年11月29日"],
            ["ウェルネスダイニング", "後払い（コンビニ・郵便局など）", "330円", "2026年11月26日"],
            ["マッスルデリ", "GMO後払い", "370円", "2026年12月3日"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 各社の公式FAQ・特定商取引法に基づく表記。三ツ星ファームは<a href="https://mitsuboshifarm.jp/page/freezer/02/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のプランページ</a>、ライフミールは<a href="https://l-meal.com/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ</a>を2026年12月4日に確認。そのほかは表の確認日に当サイトの各記事で確認した値です。手数料は変わることがあるため、申し込む前に公式サイトでご確認ください。</p>
        <p className="text-sm mb-6 leading-relaxed">各サービスの支払い方法のくわしい説明は、<Link href="/articles/lifemeal-kuchikomi/" className="text-accent underline">ライフミール</Link>、<Link href="/articles/watami-direct-kaiyaku/" className="text-accent underline">ワタミの宅食ダイレクト</Link>、<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent underline">三ツ星ファーム</Link>、<Link href="/articles/nosh-shiharai-houhou/" className="text-accent underline">nosh（ナッシュ）</Link>、<Link href="/articles/shokurakuzen-kuchikomi/" className="text-accent underline">食楽膳</Link>、<Link href="/articles/wellness-dining-reviews/" className="text-accent underline">ウェルネスダイニング</Link>、<Link href="/articles/muscle-deli-reviews/" className="text-accent underline">マッスルデリ</Link>の記事で扱っています。</p>
        <SectionHeading id="per-meal">手数料は1食あたりいくらか</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">後払いの手数料は食数に関係なく1回ごとに同じ金額なので、1回に届く食数が多いプランほど、1食あたりの負担は小さくなります。主なサービスで計算すると次のとおりです。</p>
        <ComparisonTable
          headers={["サービス", "1回の手数料", "1食あたり（当サイト計算）"]}
          rows={[
            ["三ツ星ファーム", "248円", "7食なら約35円・14食なら約18円・21食なら約12円"],
            ["nosh（ナッシュ）", "249円", "6食なら約42円・12食なら約21円"],
            ["ウェルネスダイニング", "330円", "7食なら約47円・21食なら約16円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 手数料 ÷ 1回に届く食数（小数点以下四捨五入）。商品代金・送料は含みません。</p>
        <p className="text-sm mb-6 leading-relaxed">毎週届く定期便で後払いを使うと、手数料も毎週かかります。たとえばnoshの6食プランを毎週後払いで受け取ると、4週で手数料は996円です。毎回の手数料を避けたい場合は、クレジットカードなど手数料のかからない支払い方法を選ぶ方法もあります。</p>
        <SectionHeading id="joken">後払いを使うときの条件</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食の後払いは、各社が後払い決済の会社（GMOペイメントサービス、ネットプロテクションズ、SCOREなど）と提携して提供しています。公式FAQに書かれている条件には、次のような共通点があります。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>支払い期限は請求書（払込票）の発行から14日以内（ライフミール・nosh）</li><li>利用限度額は、他のお店での利用も含めた後払いの合計で55,000円（税込）まで（ライフミール・nosh）</li><li>注文のたびに後払い会社の審査があり、結果によっては使えない</li><li>運送会社留め・郵便局留めや、学校・病院・ホテルなど一時滞在先への届けでは使えない（ライフミール）</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://l-meal.com/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">ライフミール よくある質問「GMO後払い決済とは」</a>（2026年12月4日確認）、nosh 公式FAQ・特定商取引法に基づく表記（2026年11月25日確認）</p>
        <SectionHeading id="lifemeal">ライフミールのGMO後払い（手数料0円）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ライフミールの公式FAQは、支払い方法をクレジットカード（VISA・Mastercard・American Express・JCB・Diners Club）・GMO後払い・Amazon Payの3つとしています。GMO後払いは、商品の出荷後に払込票が別送され、コンビニか銀行で支払う方法で、後払い手数料は0円と書かれています。銀行振込の場合の振込手数料は利用者の負担です。</p>
        <p className="text-sm mb-6 leading-relaxed">支払い期限を過ぎると、請求書を発行するごとに297円（税込）の回収事務手数料がかかり、最大3回・合計891円（税込）になります。手数料0円でも、期限内に支払うことが前提です。ライフミールの料金や評判は<Link href="/articles/lifemeal-kuchikomi/" className="text-accent underline">ライフミールの口コミ・評判</Link>で扱っています。</p>
        <SectionHeading id="other">後払いが使えない・選べないケース</SectionHeading>
        <SubHeading>割引の条件として後払いが外れるもの</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食ダイレクトは、後払い・代金引換では定期購入の継続割を利用できません（2026年11月19日確認）。ライフミールの冷凍庫無料レンタルも、申し込みはクレジットカード決済が条件です（公式FAQ・2026年12月4日確認）。安くなるプランを使いたい場合は、支払い方法の条件も確認してください。</p>
        <SubHeading>そもそも後払いの案内がないサービス</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">冷蔵のお弁当を毎日手渡しで届けるワタミの宅食は、支払い方法が現金（まごころスタッフへの支払い）・口座振替・クレジットカード（公式サイトからの注文のみ）で、コンビニ払いや後払いの案内はありません（2026年12月1日確認）。くわしくは<Link href="/articles/watami-shiharai-houhou/" className="text-accent underline">ワタミの宅食の支払い方法</Link>で扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">送料を含めた1食あたりの料金は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>で比較しています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">後払いできる宅食は多く、当サイトが確認した7社では手数料が0〜370円（税込）でした。手数料0円はライフミールのGMO後払いで、ほかの6社は1回の注文ごとに220〜370円がかかります。1回に届く食数が多いほど、1食あたりの手数料は小さくなります。</p>
        <p className="text-sm mb-6 leading-relaxed">後払いには審査・限度額・使えない届け先などの条件があり、割引プランでは選べないこともあります。申し込む前に各社の公式サイトで最新の支払い条件をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/nosh-shiharai-houhou/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の支払い方法</Link></li>
            <li><Link href="/articles/watami-shiharai-houhou/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の支払い方法</Link></li>
            <li><Link href="/articles/lifemeal-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ライフミールの口コミ・評判</Link></li>
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食料金白書</Link></li>
            <li><Link href="/articles/souryou-yasui-ranking/" className="text-accent hover:text-accent-dark transition-colors">送料が安い宅配弁当</Link></li>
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
