import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "マッスルデリのクーポンは？新春1,000円OFFコード（1/14まで）・定期初回25%OFF・紹介クーポンの条件を公式で確認【2027年1月】";
const ARTICLE_DESCRIPTION =
  "マッスルデリの公式サイトで使える割引を確認しました。新春記念クーポン（コードMD2027NY・1,000円OFF・2027年1月14日23:59まで）、定期の初回25%OFFと継続割（最大20%OFF）、紹介クーポンとポイントの条件をまとめています（2027年1月1日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/muscle-deli-coupon/";
const OFFICIAL_URL = "https://muscledeli.jp/shop/information/mdnewyear27-anniversary_info";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "マッスルデリ クーポン, マッスルデリ クーポンコード, マッスルデリ 割引, マッスルデリ キャンペーン, マッスルデリ 初回, マッスルデリ 紹介",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-11-28T00:00:00+09:00",
    modifiedTime: "2027-01-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "マッスルデリのクーポンコードはありますか？", answer: "あります。2027年1月1日に、新春記念のクーポンコード「MD2027NY」（1,000円OFF）が公式に告知されました。2027年1月14日（木）23:59までの注文が対象です。税込3,000円以上の購入で使え、お一人様1回限り・公式ショップ限定です。利用中の定期便とセール品には使えません。2026年12月の10周年クーポン（20%OFF）は12月8日で終了しました。" },
  { question: "初回の割引はありますか？", answer: "定期購入の1回目は、初回お届け特典として一律25%OFFです（通常定期・継続割プランとも）。" },
  { question: "クーポンと定期の割引は併用できますか？", answer: "新春クーポンは、利用中の定期便には使えないと告知されています。新しく申し込む定期の1回目で使えるかは告知に記載がないため、注文画面でご確認ください。紹介クーポンは「他のクーポンと併用できません」「既に他の割引が適用されているプラン・サービスで使用することはできません」と公式FAQに記載されています。" },
  { question: "いちばん割引率が高いのはどれですか？", answer: "率がいちばん高いのは、定期の1回目の25%OFFです。2回目以降は継続割の最大20%OFF（24回継続割は2回目から、6回・12回継続割は回数を重ねると20%）が続きます。新春クーポンは定額の1,000円OFFなので、金額が小さい注文ほど割引率が高くなります。" },
  { question: "継続割を途中でやめるとどうなりますか？", answer: "契約回数（6回・12回・24回）に満たずに解約すると、直近でお届けした商品の送料を除いた1回分の商品代金が違約金として発生します（公式FAQ）。" },
];

const sections = [
  { id: "coupon", label: "いま使えるクーポンコード（新春記念・1/14まで）" },
  { id: "list", label: "マッスルデリの割引の一覧" },
  { id: "teiki", label: "定期の初回25%OFFと継続割" },
  { id: "compare", label: "新春クーポンと定期割引の比較（当サイト計算）" },
  { id: "shoukai", label: "紹介クーポンとポイント" },
  { id: "chuui", label: "使う前に確認したいこと" },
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
          <Link href="/articles/#otoku" className="text-foreground/70 hover:text-accent transition-colors">クーポン・お試しセット</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">マッスルデリのクーポン・割引</span>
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


export default function MuscleDeliCouponPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-11-28T00:00:00+09:00",
    dateModified: "2027-01-01T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "クーポン・お試しセット" },
      { "@type": "ListItem", position: 3, name: "マッスルデリのクーポン・割引" },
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
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">クーポン・お試しセット</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-11-28">公開: 2026年11月28日</time>
            <time dateTime="2027-01-01">更新: 2027年1月1日（新春クーポンに差し替え・割引とポイントの条件を公式で再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            マッスルデリの公式サイトでは、2027年1月1日から<strong>新春記念のクーポンコード「MD2027NY」（1,000円OFF・2027年1月14日23:59までの注文が対象）</strong>が告知されています。これとは別に、定期購入の初回25%OFF、続けるほど割引率が上がる定期継続割、会員が発行する紹介クーポンがあります。
          </p>
          <p>
            このページでは、公式のお知らせ・定期継続割プランのページ・よくあるご質問をもとに、それぞれの条件をまとめました。クーポンの1,000円OFFと定期の割引の大きさも、公式の料金例から当サイトで比べています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">マッスルデリの割引の要点</p>
          <p className="text-sm leading-relaxed mb-4">今使えるクーポンコードは新春記念の「MD2027NY」で、1,000円OFF・2027年1月1日〜1月14日23:59の注文が対象です（税込3,000円以上・お一人様1回・公式ショップ限定）。定期購入は1回目が一律25%OFF、2回目以降は通常定期10%OFF・継続割13〜20%OFF。紹介クーポンは他のクーポンと併用できません。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 使える割引</p>
              <ul className="space-y-1 list-disc list-inside"><li>新春クーポン MD2027NY（1,000円OFF・1月14日まで）</li><li>定期の1回目は一律25%OFF</li><li>定期24回継続割は2回目からずっと20%OFF</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>クーポンは利用中の定期便とセール品に使えない</li><li>新しく申し込む定期の1回目に使えるかは告知に記載がない</li><li>継続割は契約回数に満たずに解約すると違約金がかかる</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">マッスルデリ公式のキャンペーン告知を見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="coupon">いま使えるクーポンコード（新春記念・1/14まで）</SectionHeading>
        <ComparisonTable
          headers={["項目", "公式の告知（2027年1月1日掲載）"]}
          rows={[
            ["クーポンコード", "MD2027NY"],
            ["割引", "マッスルデリの商品が1,000円OFF（告知では「全ブランド1,000円OFF」）"],
            ["対象期間", "2027年1月1日（金）〜1月14日（木）23:59までの注文"],
            ["購入金額・回数", "税込3,000円以上の購入・お一人様1回限り"],
            ["使える場所", "マッスルデリ公式ショップ限定"],
            ["対象外", "利用中の定期便、セール品（すでに特別価格のため）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://muscledeli.jp/shop/information/mdnewyear27-anniversary_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">マッスルデリ公式 お知らせ「新春キャンペーン」</a>（2027年1月1日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">このほか、プロテインピザ大容量セットの特別価格（10食セット6,350円・20食セット12,310円、税込・送料別。2027年1月11日まで・先着100名・クーポン対象外）と、期間中の累計15,000円（税込）以上の購入とエントリーで焼酎セットが抽選で当たるキャンペーン（2027年1月31日まで・20歳以上）も告知されています。過去のキャンペーンは<a href="https://muscledeli.jp/shop/information_categories/md_campaign" target="_blank" rel="noopener noreferrer" className="text-accent underline">キャンペーン一覧</a>で確認できます（2026年11月25日〜12月8日の創業10周年20%OFF、2025年11月の創業9周年など）。</p>
        <SectionHeading id="list">マッスルデリの割引の一覧</SectionHeading>
        <ComparisonTable
          headers={["割引", "内容", "条件・注意（公式）"]}
          rows={[
            ["新春記念クーポン", "1,000円OFF（コード MD2027NY）", "2027年1月14日23:59までの注文・税込3,000円以上・1人1回・利用中の定期便とセール品は対象外"],
            ["定期の初回特典", "1回目のお届けが一律25%OFF", "通常定期・継続割プランとも"],
            ["通常定期", "2回目以降も毎回10%OFF", "縛りなし（初回利用後の解約も可能）"],
            ["定期6回継続割", "2〜6回目13%OFF → 7〜18回目15%OFF → 19回目以降20%OFF", "6回の受け取りが条件"],
            ["定期12回継続割", "2〜12回目15%OFF → 13回目以降20%OFF", "12回の受け取りが条件"],
            ["定期24回継続割", "2回目からずっと20%OFF", "24回の受け取りが条件"],
            ["紹介クーポン", "会員が家族・友人に配布できる割引クーポン", "他のクーポンと併用不可・既に他の割引が適用されているプランでは使えない"],
            ["ポイント", "1ポイント＝1円（紹介1人につき紹介者に2,500円分）", "1回の上限2,000ポイント・有効期限は最終付与日から60日"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://muscledeli.jp/shop/information/mdnewyear27-anniversary_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">新春キャンペーンのお知らせ</a>・<a href="https://muscledeli.jp/shop/pages/subscription-discount" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期継続割プラン</a>・<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>・各プランの商品ページ（2027年1月1日確認）。割引率はお届けごとの商品代金（税抜）に適用されます（公式）。</p>
        <SectionHeading id="teiki">定期の初回25%OFFと継続割</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">定期購入の1回目は、どのプランでも初回お届け特典として一律25%OFFです。2回目以降の割引率は、契約するプランで変わります。</p>
        <ComparisonTable
          headers={["プラン（公式の割引額比較）", "1食あたり", "1回のお届け", "3か月合計（6回）", "通常定期との差"]}
          rows={[
            ["通常定期（10%OFF）", "1,164円", "5,821円", "33,954円", "−"],
            ["定期6回継続割（13%OFFスタート）", "1,125円", "5,627円", "32,984円", "−970円"],
            ["定期12回継続割（15%OFFスタート）", "1,099円", "5,497円", "32,334円", "−1,620円"],
            ["定期24回継続割（ずっと20%OFF）", "1,035円", "5,173円", "30,714円", "−3,240円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://muscledeli.jp/shop/pages/subscription-discount" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 定期継続割プラン「割引額比較」</a>。MAINTAINプラン5食セット・隔週お届け×6回（約3か月）・税込。3か月合計は初回25%OFFの金額で計算されたもの（公式の注記）。送料は含みません。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>継続割の契約回数を受け取り終えると、同じ契約内容で自動更新されます</li><li>契約回数（6回・12回・24回）に満たずに解約すると、違約金（直近でお届けした商品の送料を除いた1回分の商品代金）が発生します</li><li>継続割プランを解約したあとに通常定期を始めても、継続割の割引率は引き継がれません</li><li>解約・違約金の詳しい条件は<Link href="/articles/muscle-deli-kaiyaku/" className="text-accent underline">マッスルデリの解約方法</Link>にまとめています</li></ul>
        <SectionHeading id="compare">新春クーポンと定期割引の比較（当サイト計算）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">MAINTAIN 5食セットの単品価格は6,469円（税込・送料別）です。1回分の支払いを、クーポンを使う場合と定期の割引で並べました。</p>
        <ComparisonTable
          headers={["買い方（MAINTAIN 5食セット1回分）", "割引", "1回分（税込・目安）", "回数の条件"]}
          rows={[
            ["単品（割引なし）", "なし", "6,469円", "なし"],
            ["単品＋新春クーポン MD2027NY", "1,000円OFF（約15%）", "約5,469円", "なし（1月14日まで・1人1回）"],
            ["定期の1回目", "25%OFF", "4,849円", "なし（通常定期）"],
            ["通常定期の2回目以降", "10%OFF", "5,821円", "なし"],
            ["定期24回継続割の2回目以降", "20%OFF", "5,173円", "24回の受け取り"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイトの計算。単品・定期の金額は公式の商品ページと割引額比較の値（2027年1月1日確認）で、クーポン適用後は1,000円を引いた目安です。送料は含みません。</p>
        <p className="text-sm mb-6 leading-relaxed">5食セット1回分で比べると、通常定期の1回目（25%OFF）のほうが新春クーポンより約620円安くなります。通常定期は回数の縛りがなく、初回のあとに解約できます。定期の手続きをせずに1回だけ試したい場合は、クーポンが合います。</p>
        <SectionHeading id="shoukai">紹介クーポンとポイント</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>紹介クーポン: マッスルデリに会員登録した方が、家族や友人に配布できる割引クーポン。マイページの＜お客様情報＞→＜ポイント・紹介クーポン＞から発行（有効期限あり）</li><li>使う側の注意: 他のクーポンと併用できない。特定の会員割引制度など、既に他の割引が適用されているプラン・サービスでは使えない。紹介者本人は使えない</li><li>紹介した側: クーポンが使われると、1人につき2,500円分のポイント（被紹介者の決済確定時に付与・今後変更の場合あり）</li><li>ポイント: 1ポイント1円。お試し購入・定期購入のどちらにも使えるが、1回の上限は2,000ポイント。有効期限は最終の付与日から60日間</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式 よくあるご質問（紹介クーポン・ポイント）</a>（2027年1月1日確認）。紹介クーポンの割引額は公式FAQに記載がありません。</p>
        <SectionHeading id="chuui">使う前に確認したいこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>送料は別: 5食1,200円・10食1,420円・15食1,420円（税込）、北海道・沖縄県は1,530円〜（公式FAQ）</li><li>定期1回目の変更: マイページからは変更できず、お届け予定日の8日前までの連絡が必要（公式FAQ）</li><li>配送日まで8日未満の注文は、注文時点で出荷準備に入るため変更・キャンセルできない（公式FAQ）</li><li>プランの違い（LEAN・MAINTAIN・GAIN・LOW CARB）は<Link href="/articles/muscle-deli-menu/" className="text-accent underline">マッスルデリのメニュー一覧</Link>で比べています</li></ul>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">マッスルデリで2027年1月1日時点に使えるクーポンコードは、新春記念の「MD2027NY」（1,000円OFF・1月14日23:59まで・税込3,000円以上・利用中の定期便とセール品は対象外）です。定期購入なら1回目は一律25%OFF、2回目以降は通常定期10%OFFか、回数の条件がある継続割（最大20%OFF）を選べます。</p>
        <p className="text-sm mb-6 leading-relaxed">クーポンの期間・条件は変わることがあります。ご利用前に、マッスルデリの公式サイトで最新の情報をご確認ください。</p>

        <OfficialButton>マッスルデリ公式のキャンペーン告知を見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/muscle-deli-reviews/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリの口コミ・評判</Link></li>
            <li><Link href="/articles/muscle-deli-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリの解約方法・違約金</Link></li>
            <li><Link href="/articles/muscle-deli-menu/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリのメニュー一覧</Link></li>
            <li><Link href="/articles/muscle-deli-nosh-hikaku/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリとnoshの比較</Link></li>
            <li><Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">高たんぱくの宅配弁当ランキング</Link></li>
            <li><Link href="/articles/nosh-coupon/" className="text-accent hover:text-accent-dark transition-colors">noshのクーポン・割引</Link></li>
            <li><Link href="/articles/wellness-dining-coupon/" className="text-accent hover:text-accent-dark transition-colors">ウェルネスダイニングのクーポン</Link></li>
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
