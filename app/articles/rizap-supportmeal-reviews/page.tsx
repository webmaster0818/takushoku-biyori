import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "ライザップ サポートミールの口コミ・評判【2026年最新】低糖質宅配の実力を徹底レビュー";
const ARTICLE_DESCRIPTION =
  "ライザップ サポートミールの口コミ・評判を調査しました。1食あたり糖質9.5〜12gという厳格な低糖質設計、料金(7食¥6,180/14食¥12,200・定期割引あり)、味・続けやすさ・解約条件を公式情報ベースで解説します。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/rizap-supportmeal-reviews/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "ライザップ サポートミール 口コミ, RIZAP サポートミール 評判, サポートミール 料金, ライザップ 弁当, 低糖質 宅配, RIZAP 低糖質 食事, サポートミール 解約, ダイエット 宅配弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-05-28T00:00:00+09:00",
    modifiedTime: "2026-12-29T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "ライザップ サポートミールは本当にダイエットに効果がありますか？",
    answer:
      "サポートミールは1食あたり糖質9.5〜12gに抑えた冷凍弁当です。RIZAPメソッドのノウハウを反映しており、糖質制限ダイエットを実践したい方には食事管理を一気に楽にしてくれる選択肢です。ただし「食べるだけで痩せる」サービスではなく、総摂取カロリーと運動を含めたライフスタイル全体の管理が前提です。",
  },
  {
    question: "1週間セットと2週間セットはどちらを選ぶべき？",
    answer:
      "1週間セット(7食)は通常価格6,180円、2週間セット(14食)は通常価格12,200円です(いずれも税込・2026年12月29日に公式サイトで確認)。商品代だけなら1食あたり単価はほぼ同等ですが、単品購入の送料(クール便800円)は1回1万円(税込)以上で無料になるため、単品購入では2週間セットは送料無料・1週間セットは送料800円がかかります(送料込みで1食約871円と約997円)。定期購入のクール便送料は600円で、同じく1回1万円(税込)以上は無料のため、送料込みの1食は1週間セットが約924円、2週間セットが約828円です。冷凍庫スペースに余裕があり継続前提なら2週間セットの方が受取回数が減って楽です。試したい方は1週間セットから始めるのが無難です。",
  },
  {
    question: "定期購入の縛りはありますか？解約はできますか？",
    answer:
      "公式サイトによると、定期購入は通常価格から5%OFFで、3回以上続けて利用することが前提です。お届け日の変更やお休み(スキップ)は次回お届け予定日の10日前までにマイページから、解約は10日前までにマイページ内のお問い合わせフォームまたは電話で連絡します。3回未満の解約について、商品ページと定期購入制度のご案内は「既購入分は通常購入価格との差額を支払う」としていますが、同じご案内の解約手続きの欄には「ご利用3回以内は受け付けない」とあり、表現が異なります(2026年12月29日確認)。申込前に公式サイトの「定期購入制度のご案内」を確認してください。",
  },
  {
    question: "サポートミールはRIZAPに通っていなくても買えますか？",
    answer:
      "はい、RIZAPのジムに通っていない一般の方でも、公式オンラインショップ(https://shop.rizap.jp/)から購入できます。ライザップ・パーソナルトレーニングを受けていなくても、メソッドに基づいた低糖質食を試せます。",
  },
  {
    question: "メニューはどんな種類がありますか？飽きませんか？",
    answer:
      "1週間セットはA・B・お肉・お魚、2週間セットはAB・AD・BDの組み合わせが用意されています(2026年12月29日・公式)。チーズハンバーグ、デミグラスソース、焼き魚、トマトソース、鶏肉料理など多彩なメニューがあり、洋食寄りの構成が中心です。最新のラインナップは公式サイトで確認してください。",
  },
];

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="breadcrumb-sep" />
        <li><Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link></li>
        <li className="breadcrumb-sep" />
        <li><span className="text-foreground">ライザップ サポートミールの口コミ・評判</span></li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "ライザップ サポートミールとは？基本情報" },
    { id: "price", label: "料金プランと定期購入の仕組み" },
    { id: "good-reviews", label: "サポートミールの良い口コミ・評判" },
    { id: "bad-reviews", label: "サポートミールの悪い口コミ・評判" },
    { id: "merits", label: "口コミと公式情報から分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット3つ" },
    { id: "recommend", label: "サポートミールがおすすめな人・おすすめしない人" },
    { id: "comparison", label: "nosh・三ツ星ファームとの比較" },
    { id: "faq", label: "よくある質問(FAQ)" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">{i + 1}. {s.label}</a>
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

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star-filled" : "star-empty"}>&#9733;</span>
      ))}
    </span>
  );
}

function CTAButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a>
      <p className="text-xs text-warm-gray mt-2">※公式サイトへ移動します</p>
    </div>
  );
}

export default function RizapSupportMealReviewsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-05-28T00:00:00+09:00",
    dateModified: "2026-12-29T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "ライザップ サポートミールの口コミ・評判" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-toushitsu.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-toushitsu-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-4">口コミ・評判</span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-05-28">公開: 2026年5月28日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link></span>
          </div>
          <div className="mt-3 text-xs text-warm-gray bg-yellow-50 border border-yellow-200 rounded p-2">
            <strong>リンクについて：</strong>当ページのRIZAPサポートミールへのリンクは公式サイトへの通常のリンクで、アフィリエイト広告ではありません。価格・プラン内容は変更される場合があるため、最新情報は必ず<a href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式サイト</a>でご確認ください。
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「RIZAPのジムは高いし通えないけど、メソッドに基づいた食事は試してみたい」「糖質を一気に絞れる宅配弁当を探している」——そんな方に注目されているのが、RIZAPプロデュースの低糖質冷凍宅配弁当<strong>サポートミール</strong>です。
          </p>
          <p className="mb-3">
            この記事では、<strong>ライザップ サポートミールの口コミ・評判を調査しました</strong>。1食あたり糖質9.5〜12gという厳格な低糖質設計を、公式情報ベースで解説します。
          </p>
          <p>
            <strong>料金は本当にお得か、定期購入の縛りはどうか、味と続けやすさ</strong>を公平に評価し、自分に合うかを判断できる内容にまとめました。
          </p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">RIZAPサポートミールが向いている方</p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm leading-relaxed mb-4">
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p><ul className="space-y-1 list-disc list-inside"><li>1食糖質9.5〜12gの厳格な低糖質設計（販売中の全セットで12g以下）</li><li>RIZAPメソッド準拠の栄養設計でタンパク質を意識した構成</li><li>主菜や副菜の味を評価する実食レビューがある</li></ul></div>
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-warm-gray mb-2">△ 注意したい点</p><ul className="space-y-1 list-disc list-inside"><li>1食800円台と宅配弁当としては価格が高め</li><li>糖質制限が不要な人やコスパ重視の人には割高</li><li>ごはんを減らす場合は、量が物足りない可能性がある</li></ul></div>
          </div>
          <p className="text-xs text-warm-gray mb-4">※料金・送料・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。</p>
          <a href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">RIZAPサポートミール 公式サイトで最新の料金・お試しを見る →</a>
        </div>

        <TableOfContents />

        <SectionHeading id="about">ライザップ サポートミールとは？基本情報</SectionHeading>
        <ServiceCapture id="rizap" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          サポートミールは、結果にコミットする®でおなじみの<strong>RIZAP(ライザップ)</strong>が監修・販売する低糖質冷凍宅配弁当です。RIZAPメソッドの食事管理ノウハウを反映し、1食あたりの糖質を厳格に設計。ジム会員でなくても、公式オンラインショップから誰でも購入できます。
        </p>

        <SubHeading>サポートミールの基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営", "RIZAP株式会社"],
            ["1食あたり糖質", "9.5〜12.0g(公式の推定値・販売中の7セットの範囲)"],
            ["セット種類", "1週間セット(7食)/2週間セット(14食)"],
            ["メニューパターン", "1週間: A・B・お肉・お魚 / 2週間: AB・AD・BD"],
            ["1週間セット価格", "通常6,180円(税込) / 定期5,871円"],
            ["2週間セット価格", "通常12,200円(税込) / 定期11,590円"],
            ["配送形態", "冷凍便(電子レンジ加熱)"],
            ["送料(全国一律・税込)", "クール便: 単品購入800円 / 定期購入600円(いずれも1回1万円以上は無料)"],
            ["パッケージサイズ", "1週セット:210×180mm / 2週セット:210×360mm"],
            ["定期購入条件", "原則3回以上の継続"],
            ["公式サイト", "https://shop.rizap.jp/"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: RIZAP公式オンラインショップ(商品ページ・ご利用ガイド・定期購入制度のご案内・特定商取引に関する表記、2026年12月23日確認)。最新情報は必ず公式サイトでご確認ください。</p>

        <SubHeading>サポートミールの3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            { title: "1食糖質9.5〜12gの厳格な低糖質設計", text: "販売中の7セットすべてで、1食あたりの糖質が12g以下です（公式の推定値）。nosh（30g以下）や三ツ星ファーム（25g以下・一部除く）の基準より低く、ウェルネスダイニングの糖質＆カロリー制限（15g以下）や食宅便の低糖質セレクト（10g以下）に近い水準です。厳しめに糖質を抑えたい方に適しています。" },
            { title: "RIZAPメソッド準拠の栄養設計", text: "結果にコミット®のRIZAPが培ったボディメイク食のノウハウが反映されています。タンパク質を意識した構成で、ダイエットだけでなくボディメイクにも活用しやすい設計です。" },
            { title: "オンラインで誰でも購入可能", text: "RIZAPジム会員でなくても、公式ショップから注文できます。パーソナルトレーニングと組み合わせなくても、食事メソッドだけ取り入れたい方に最適です。" },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="price">料金プランと定期購入の仕組み</SectionHeading>

        <SubHeading>料金体系(2026年12月29日・公式確認)</SubHeading>
        <ComparisonTable
          headers={["セット", "通常価格(税込)", "定期価格(税込)", "1食あたり目安(送料込み)"]}
          rows={[
            ["1週間セット(7食)", "6,180円", "5,871円", "通常約997円(送料800円) / 定期約924円(送料600円)"],
            ["2週間セット(14食)", "12,200円", "11,590円", "通常約871円 / 定期約828円(いずれも1万円以上で送料無料)"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: RIZAP公式オンラインショップ(商品ページ・ご利用ガイド「送料について」)。1食あたりは(価格＋送料)÷食数の当サイト計算。最新の価格・送料は公式サイトでご確認ください。</p>

        <p className="text-sm mb-6 leading-relaxed">
          サポートミールは、宅配弁当としては<strong>1食あたり800円台の中〜高価格帯</strong>に位置します。noshの612円〜（2026年12月23日・公式確認）と比べると割高ですが、どのセットを選んでも糖質が12g以下に収まる点が強みです。同じ水準の低糖質コースには食宅便の低糖質セレクト（10g以下）やウェルネスダイニングの糖質＆カロリー制限（15g以下）もあるため、価格と味の好みで比べて選んでください。
        </p>

        <SubHeading>定期購入のポイント</SubHeading>
        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-1">
            <li>定期購入は通常価格から5%OFF。クール便送料は600円で、1回1万円(税込)以上は無料(2週間セットは無料、1週間セットは600円)</li>
            <li><strong>原則3回以上の継続が条件</strong></li>
            <li>お届け日の変更・お休み(スキップ)は次回お届け予定日の10日前までにマイページから</li>
            <li>解約は次回お届け予定日の10日前までに、マイページ内のお問い合わせフォームまたは電話で連絡</li>
            <li>3回未満の解約は、商品ページと定期購入制度のご案内では「既購入分は通常購入価格との差額を支払う」、同じご案内の解約手続きの欄では「ご利用3回以内は受け付けない」と表現が異なるため、必ず公式の規約を確認</li>
          </ul>
        </div>

        <CTAButton href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx">サポートミール公式サイトを見る</CTAButton>

        <SectionHeading id="good-reviews">サポートミールの良い口コミ・評判</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          出典を確認できる公式のモニターアンケートと、第三者メディアの実食レビューをもとに整理しました。いずれも2026年12月29日に出典ページを確認しています。当サイトでは実食を行っていません。実食レビューには数年前のものやリニューアル前のセットのものが含まれ、現在のメニューと異なる場合があります。
        </p>

        <SubHeading>1. 継続意向と栄養バランスの満足度が高い</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          公式のモニターアンケート（2021年1〜2月・72名）では、「続けたい」と回答した人が96%、栄養バランスを「とてもバランスが良かった」「バランスが良かった」と回答した人が100%でした（<a href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">RIZAP公式の商品ページ</a>）。販売元による調査で、実施から時間が経過している点にはご留意ください。
        </p>

        <SubHeading>2. 主菜や副菜の味を評価する実食レビューがある</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          <a href="https://exidea.co.jp/blog/meal/home-meal/rizap/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">HonNeの実食レビュー</a>（リニューアル前の1週間セットA）は、チーズ入りハンバーグのやわらかさや、副菜の味とボリュームを評価しています。<a href="https://inaka-kurashi.co.jp/takushoku/rizapsupportmeal/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">おいしい宅食の1週間セットBの実食レビュー</a>も、味を良い点に挙げています。
        </p>

        <SubHeading>3. 量に満足した人が多い</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          同じ公式アンケートでは、ボリュームに「とても満足」「満足」と回答した人が89%でした。<a href="https://deliciousplus.jp/rizap-supportmeal-review/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">deliciousplusの実食レビュー</a>は、茶碗7分目のごはんと合わせて、レビュー担当者にはちょうどよい量だったと記しています。
        </p>

        <SubHeading>4. 冷凍庫に収納しやすい</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          <a href="https://deliciousplus.jp/rizap-supportmeal-review/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">deliciousplusの実食レビュー</a>は、容器が正方形で縦にも収納しやすく、14食を注文しても冷凍庫の半分ほどに収まりそうだと記しています。
        </p>

        <SectionHeading id="bad-reviews">サポートミールの悪い口コミ・評判</SectionHeading>

        <SubHeading>1. 価格が高い</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          <a href="https://exidea.co.jp/blog/meal/home-meal/rizap/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">HonNeの実食レビュー</a>と<a href="https://inaka-kurashi.co.jp/takushoku/rizapsupportmeal/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">おいしい宅食の1週間セットBの実食レビュー</a>は、いずれも価格の高さを指摘する口コミを紹介しています。2026年12月29日時点の公式価格では、商品代のみで1食871〜883円、定期購入で828〜839円です。
        </p>

        <SubHeading>2. 解凍にムラが出ることがある</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          <a href="https://inaka-kurashi.co.jp/takushoku/rizapsupportmeal/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">おいしい宅食の1週間セットBの実食レビュー</a>は、解凍に差があり、加熱の加減が難しいという口コミを紹介しています。<a href="https://oishi-takushoku.com/raizap-yaseta/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">おいしい宅食の1週間分の実食レビュー</a>も、卵や豆などの副菜が硬くなりやすかったと記しています。
        </p>

        <SubHeading>3. 食べ方によっては物足りない</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          <a href="https://oishi-takushoku.com/raizap-yaseta/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">おいしい宅食の1週間分の実食レビュー</a>は、ごはんや味噌汁があれば十分な量とする一方、ごはんを減らす場合は人によって物足りない可能性があるとしています。味付けについては、全体的に薄めと記しています。
        </p>

        <SectionHeading id="merits">口コミと公式情報から分かるメリット5つ</SectionHeading>

        {[
          { num: 1, title: "どのセットでも糖質が12g以下", text: "1食あたりの糖質は9.5〜12gで、nosh（30g以下）や三ツ星ファーム（25g以下・一部除く）の基準を下回ります。食宅便の低糖質セレクト（10g以下）、ウェルネスダイニングの糖質＆カロリー制限（15g以下）、ライフミールの糖質15g基準（掲載38品で6.6〜14.7g）と並ぶ、糖質を厳しめに抑えた選択肢です（食宅便・ウェルネスダイニング・ライフミールは2026年12月25日に公式サイトで確認）。" },
          { num: 2, title: "メイン料理の味付けが本格的", text: "チーズ入りハンバーグ、デミグラスソースハンバーグ、チキンのトマトソースがけなど、糖質制限中に選びにくいメニューも、糖質を抑えて用意されています。" },
          { num: 3, title: "セットの組み合わせを選べる", text: "セットA/B/AB/AD/BDなど複数のラインナップから自分の好みに合うメニューを選択可能。「全部和食」「全部洋食」と偏らず、バリエーション豊富に楽しめます。" },
          { num: 4, title: "RIZAPメソッドへの信頼感", text: "RIZAPの食事管理の考え方をもとに作られているため、食事の内容を自分で組み立てるのが難しい方の選択肢になります。" },
          { num: 5, title: "パッケージが小さめで冷凍庫を圧迫しにくい", text: "1週間セット210×180mm、2週間セット210×360mmと比較的コンパクト。家庭用冷凍庫でも複数週分をストックしやすいサイズ感です。" },
        ].map((merit) => (
          <div key={merit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">{merit.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{merit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{merit.text}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="demerits">注意すべきデメリット3つ</SectionHeading>

        {[
          { num: 1, title: "1食単価が高め(800円台)", text: "コスパを重視する方にとっては負担が大きくなります。「全食置き換え」よりも「夕食だけ」「平日5日だけ」など部分置き換えで運用すると財布へのダメージを抑えられます。" },
          { num: 2, title: "定期購入は3回継続条件", text: "定期割引を受けるには3回継続が原則です。試したい場合は都度購入で1セット試してから定期に移行するのが安全です。短期で離脱したい人は注意が必要です。" },
          { num: 3, title: "送料・配送条件は公式確認必須", text: "送料は全国一律で、クール便は単品購入800円・定期購入600円、いずれも1回1万円(税込)以上は無料です(2026年12月29日・公式)。1週間セットは1万円に届かないため送料がかかり、送料込みの1食は単品で約997円、定期で約924円になります。冷凍商品は代金引換を利用できません。" },
        ].map((demerit) => (
          <div key={demerit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">{demerit.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{demerit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{demerit.text}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="recommend">サポートミールがおすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>サポートミールがおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "糖質を本気で絞りたい人(ケトジェニック・厳しい糖質制限)",
              "RIZAPメソッドに興味があるが通うのは難しい人",
              "1食800円台の予算が許容できる人",
              "洋食系の味が好きな人",
              "ダイエットの結果を短期で出したい人",
              "食事管理のストレスから解放されたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>サポートミールをおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "1食あたりの予算を500〜600円に抑えたい人(→nosh, まごころケア食)",
              "ボリューム重視・大食いの男性(→マッスルデリGAIN)",
              "糖質制限ではなくバランス重視の食事をしたい人(→食宅便, 三ツ星ファーム)",
              "和食系メニューを多く食べたい人",
              "定期購入の縛りが嫌な人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">&#10007;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SectionHeading id="comparison">nosh・三ツ星ファームとの比較</SectionHeading>

        <ComparisonTable
          headers={["項目", "サポートミール", "nosh", "三ツ星ファーム"]}
          rows={[
            ["1食糖質", "9.5〜12g", "30g以下", "25g以下のメニューあり"],
            ["1食価格", "828〜883円", "612〜719円", "711〜927円"],
            ["メニュー選択", "セット制(複数組み合わせ)", "自由選択(100種類以上)", "自由選択(125種以上)"],
            ["味の傾向", "洋食寄り", "和洋中バランス", "シェフ監修のグルメ志向"],
            ["定期縛り", "原則3回継続", "なし(締切はお届け4〜5日前)", "なし"],
            ["ブランド", "RIZAPメソッド", "コスパ・自由度", "味のクオリティ"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※2026年5月時点の公開情報(サポートミールの糖質・価格・定期条件とnoshの価格は2026年12月23日に公式で再確認。1食価格は送料別)。最新の正確な価格・栄養成分は各公式でご確認ください。</p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-2">使い分けの目安</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>サポートミール:</strong> 厳しい糖質制限・RIZAPメソッド志向の方向け。</li>
            <li><strong>nosh:</strong> コスパ・縛りなしの自由度を重視する方向け。</li>
            <li><strong>三ツ星ファーム:</strong> 味のクオリティを最重視する方向け。</li>
          </ul>
        </div>

        <p className="text-sm mb-6 leading-relaxed">
          ダイエット向け宅配弁当を幅広く比較したい方は、<Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark underline">ダイエット向け宅配弁当のおすすめ</Link>もあわせてご覧ください。
        </p>

        <SectionHeading id="faq">よくある質問(FAQ)</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ:サポートミールはこんな人におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">ライザップ サポートミールの総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ["総合おすすめ度(糖質制限用途)", 5],
                  ["糖質量の低さ", 5],
                  ["味", 4],
                  ["コスパ", 3],
                  ["定期購入の柔軟性", 3],
                  ["ブランド信頼性", 5],
                ].map(([label, count], i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-white/50" : ""}>
                    <td className="border border-warm-border px-3 py-2 font-medium">{label as string}</td>
                    <td className="border border-warm-border px-3 py-2"><StarRating count={count as number} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            サポートミールは<strong>「糖質量を優先して絞りたい人」</strong>に向いた選択肢のひとつです。1食の糖質は9.5〜12gで、食宅便の低糖質セレクト（10g以下）やウェルネスダイニングの糖質＆カロリー制限（15g以下）と同じく、糖質を厳しめに抑えたい方の候補になります。
          </p>
          <p className="text-sm leading-relaxed">
            一方、価格重視・縛りなしを求めるならnoshの方が現実的です。自分の目的とライフスタイルに合うかを見極めて選びましょう。料金・プラン詳細は変更される可能性があるため、申込前に必ず<a href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式サイト</a>で最新情報をご確認ください。
          </p>
        </div>

        <CTAButton href="https://shop.rizap.jp/shop/pages/supportmeal_c.aspx">サポートミール公式サイトをチェック</CTAButton>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">ダイエットおすすめ宅配</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">糖質制限おすすめ宅配</Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">noshの口コミ・評判</Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark underline">糖質制限におすすめの宅配弁当</Link></li>
            <li><Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark underline">ダイエット向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark underline">実質単価で比較する宅配弁当</Link></li>
          </ul>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">編</div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">宅配弁当・栄養食を専門とする編集チームです。公開情報や利用者の口コミをもとに、公平な比較情報の提供に努めます。</p>
            </div>
          </div>
        </div>
              {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
