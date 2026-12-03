import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "配食サービスと介護保険の関係は？厚生労働省の資料でわかる「総合事業」の配食と、利用前に市区町村へ確認すること";
const ARTICLE_DESCRIPTION =
  "配食サービスは介護保険で使える？厚生労働省の資料では、市町村が行う介護予防・日常生活支援総合事業の「その他生活支援サービス」に栄養改善を目的とした配食が含まれます。対象者・費用の決まり方・相談先を出典どおりに整理しました（2026年12月4日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/haishoku-kaigo-hoken/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "配食サービス 介護保険, 宅配弁当 介護保険, 配食サービス 総合事業, 配食 要支援, 配食サービス 自治体, 高齢者 配食 補助",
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
  { question: "配食サービスは介護保険で使えますか？", answer: "厚生労働省の資料では、市町村が行う介護予防・日常生活支援総合事業の「その他生活支援サービス」に、栄養改善を目的とした配食が含まれています。実際に配食を行っているか、対象者や利用料は市区町村ごとに異なるため、市区町村の窓口か地域包括支援センターで確認してください。" },
  { question: "対象になるのはどんな人ですか？", answer: "総合事業のサービス・活動事業の対象者は、要支援認定を受けた人、基本チェックリストに該当した人（事業対象者）、継続利用要介護者（一部サービスに限る）です（介護保険法施行規則第140条の62の4）。配食がどの対象者向けかは市区町村によります。" },
  { question: "利用料はいくらですか？", answer: "厚生労働省の資料では、多様なサービス・活動の基準や費用は「サービス・活動の内容に応じて市町村が定める」とされています。全国一律の金額はないため、お住まいの市区町村の案内を確認してください。" },
  { question: "どこに相談すればいいですか？", answer: "市区町村の介護保険・高齢者福祉の窓口か、地域包括支援センターです。担当のケアマネジャーがいる場合は、ケアマネジャーにも相談できます。" },
  { question: "ワタミの宅食やまごころケア食などの民間サービスも対象になりますか？", answer: "民間サービスが市区町村の事業として使えるかは、市区町村ごとの契約や補助の仕組みによるため、当サイトでは判定できません。市区町村の窓口でご確認ください。" },
];

const sections = [
  { id: "answer", label: "配食サービスと介護保険の関係" },
  { id: "sogo", label: "総合事業の「その他生活支援サービス」とは" },
  { id: "taisho", label: "対象になる人" },
  { id: "hiyou", label: "基準・費用は市町村が定める" },
  { id: "soudan", label: "利用したいときの相談先と確認すること" },
  { id: "minkan", label: "民間の宅食サービスを使う場合" },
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
          <span className="text-foreground">配食サービスと介護保険</span>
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



export default function HaishokuKaigoHokenPage() {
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
      { "@type": "ListItem", position: 3, name: "配食サービスと介護保険" },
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
            「配食サービスは介護保険で使えるの？」という疑問に対して、この記事では<strong>厚生労働省が公開している資料に書かれている範囲だけ</strong>で答えます。
          </p>
          <p className="mb-3">
            厚生労働省の資料では、配食は市町村が行う「介護予防・日常生活支援総合事業（総合事業）」の中に位置づけられています。ただし、実際に配食を事業として行っているか、どんな人が対象で利用料がいくらかは、お住まいの市区町村によって異なります。当サイトは個別の自治体の制度を判定できないため、最後は市区町村の窓口か地域包括支援センターでの確認が必要です（2026年12月4日確認）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">配食サービスと介護保険（要点）</p>
          <p className="text-sm leading-relaxed mb-4">厚生労働省の資料では、総合事業の「その他生活支援サービス」が「要支援者等に対し、栄養改善を目的とした配食や一人暮らし高齢者等への見守りを提供」するものと説明されています。対象は要支援認定を受けた人や基本チェックリストの該当者などで、多様なサービスの基準・費用は市町村が定めます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 資料で確認できること</p>
              <ul className="space-y-1 list-disc list-inside"><li>総合事業の中に「栄養改善を目的とした配食」がある</li><li>対象は要支援者・事業対象者など</li><li>相談先は市町村や地域包括支援センター</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 市区町村ごとに異なること</p>
              <ul className="space-y-1 list-disc list-inside"><li>配食を事業として行っているか</li><li>対象者の条件・利用料・回数</li><li>民間の宅食をその枠で使えるか</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">配食サービスと介護保険の関係</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">介護保険には、要介護・要支援の認定を受けた人が使う全国共通の介護サービスのほかに、市町村が地域の実情に応じて行う「地域支援事業」があります。厚生労働省の資料では、予防給付のうち訪問介護・通所介護が、市町村が地域の実情に応じた取組ができる地域支援事業へ移行し（平成29年度末までに移行完了）、財源構成は給付と同じ（国・都道府県・市町村・1号保険料・2号保険料）と説明されています。</p>
        <p className="text-sm mb-6 leading-relaxed">この地域支援事業の一つが「介護予防・日常生活支援総合事業（総合事業）」で、配食はその中の「その他生活支援サービス」に含まれています。つまり、配食サービスは介護保険制度の財源を使う市町村の事業の中に位置づけがある、というのが資料から言えることです。一方で、要介護認定を受けた人が使う訪問介護などと同じように、全国どこでも同じ条件で配食を頼めるという説明は資料にありません。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/12300000/001531681.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">介護予防・日常生活支援総合事業について（令和７年８月更新）</a> スライド「総合事業と生活支援サービスの充実」（掲載ページ <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000192992.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">介護予防・日常生活支援総合事業</a>・2026年12月4日確認）</p>
        <SectionHeading id="sogo">総合事業の「その他生活支援サービス」とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の資料は、総合事業のサービス・活動事業（第一号事業）を4つに分けて説明しています。配食が出てくるのは「その他生活支援サービス」です。</p>
        <ComparisonTable
          headers={["事業", "資料の説明"]}
          rows={[
            ["訪問型サービス", "要支援者等に対し、掃除、洗濯等の日常生活上の支援を提供"],
            ["通所型サービス", "要支援者等に対し、機能訓練や集いの場など日常生活上の支援を提供"],
            ["その他生活支援サービス", "要支援者等に対し、栄養改善を目的とした配食や一人暮らし高齢者等への見守りを提供"],
            ["介護予防ケアマネジメント", "要支援者等に対し、総合事業によるサービス等が適切に提供できるようケアマネジメント"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">資料の別のスライドでは、その他生活支援サービスは「①栄養改善を目的とした配食や、②住民ボランティア等が行う見守り、③訪問型サービス、通所型サービスに準じる自立支援に資する生活支援（訪問型サービス・通所型サービスの複合的提供等）からなる」とされています。資料に書かれている目的は「栄養改善」で、単に食事を届けることだけを目的にした説明にはなっていません。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/12300000/001531681.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">介護予防・日常生活支援総合事業について</a> スライド「介護予防・日常生活支援総合事業の概要」「多様なサービス・活動の分類」（2026年12月4日確認）</p>
        <SectionHeading id="taisho">対象になる人</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">総合事業のサービス・活動事業の対象者は、介護保険法施行規則第140条の62の4にもとづき、次のように示されています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>要支援認定を受けた者</li><li>基本チェックリスト該当者（事業対象者）</li><li>継続利用要介護者（一部サービスに限る）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">資料の注記では、事業対象者は「要支援者に相当する状態等の者を想定」、基本チェックリストは「支援が必要だと市町村や地域包括支援センターに相談に来た者に対して、簡便にサービスにつなぐためのもの」と説明されています。要介護認定を受けている人が配食を使えるかどうかは、「一部サービスに限る」とあるだけで、配食が含まれるかは資料からは読み取れません。お住まいの市区町村に確認してください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/12300000/001531681.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">介護予防・日常生活支援総合事業について</a> スライド「介護予防・日常生活支援総合事業の概要」（2026年12月4日確認）</p>
        <SectionHeading id="hiyou">基準・費用は市町村が定める</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">資料の「多様なサービス・活動の分類」では、従来の介護事業者によるサービス（従前相当サービス）は国が定める基準・額を例にするのに対し、多様な主体によるサービス・活動（サービス・活動A〜D）は「サービス・活動の内容に応じて市町村が定めるもの」「サービス・活動の内容に応じて市町村が定める額」とされています。</p>
        <p className="text-sm mb-6 leading-relaxed">また、総合事業と生活支援サービスの充実を説明するスライドには、多様な担い手による多様なサービスについて「多様な単価、住民主体による低廉な単価の設定、単価が低い場合には利用料も低減」と書かれています。配食の利用料や1食あたりの自己負担は、全国一律の金額ではなく、市区町村ごとに決まる仕組みだと読み取れます。</p>
        <p className="text-sm mb-6 leading-relaxed">当サイトでは、各市区町村の配食サービスの金額や条件は集めていません。金額を比較する場合は、お住まいの市区町村の案内を確認してください。</p>
        <SectionHeading id="soudan">利用したいときの相談先と確認すること</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">資料では、基本チェックリストは市町村や地域包括支援センターに相談に来た人をサービスにつなぐためのものとされています。配食について知りたい場合は、まず次の窓口に相談するのが近道です。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お住まいの市区町村の介護保険・高齢者福祉の担当窓口</li><li>お住まいの地域を担当する地域包括支援センター</li><li>すでに担当のケアマネジャーがいる場合はケアマネジャー</li></ul>
        <SubHeading>相談するときに確認しておきたいこと</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>その市区町村で、総合事業や独自事業として配食を行っているか</li><li>対象になる条件（要支援認定・事業対象者・年齢・一人暮らし等）</li><li>1食あたりの自己負担と、利用できる回数・曜日</li><li>食事制限（減塩・たんぱく質調整など）やきざみ食に対応しているか</li><li>見守り（安否確認）を兼ねているか</li></ul>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の配食ガイドラインは、配食を利用する人が注文時に身体の状況や食事療法の指導の有無を事業者に伝えることを勧めています。医師から食事の指導を受けている場合は、そのことも伝えてください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10900000/001622055.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">地域高齢者等の健康支援を推進する配食事業の栄養管理に関するガイドライン</a>（掲載ページ <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158814.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">配食事業の栄養管理</a>・2026年12月4日確認）</p>
        <SectionHeading id="minkan">民間の宅食サービスを使う場合</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の資料は、総合事業の担い手としてNPO・民間企業・協同組合なども挙げています。ただし、どの民間サービスがどの市区町村の事業として使えるかは、市区町村ごとの契約や補助の仕組みによるため、当サイトでは判定できません。</p>
        <p className="text-sm mb-6 leading-relaxed">市区町村の制度を使わずに民間の宅食を申し込む場合は、各社の公式サイトに書かれた料金で利用することになります。高齢の家族向けのサービスは<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当の比較</Link>、やわらかい食事が必要な場合は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>、宅食という言葉の定義は<Link href="/articles/takushoku-towa/" className="text-accent underline">宅食とは</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の資料では、配食は介護保険制度の地域支援事業である「介護予防・日常生活支援総合事業」の「その他生活支援サービス」に位置づけられ、要支援者等に栄養改善を目的とした配食を提供するものと説明されています。対象者は要支援認定を受けた人や事業対象者などで、多様なサービスの基準・費用は市町村が定めます。</p>
        <p className="text-sm mb-6 leading-relaxed">配食を行っているかどうかや利用料は市区町村によって異なります。利用を考えている場合は、市区町村の窓口か地域包括支援センターに相談してください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当の比較</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/takushoku-towa/" className="text-accent hover:text-accent-dark transition-colors">宅食とは</Link></li>
            <li><Link href="/articles/takushoku-life-hyouban/" className="text-accent hover:text-accent-dark transition-colors">宅食ライフの評判</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食 高齢者向けメニュー</Link></li>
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
