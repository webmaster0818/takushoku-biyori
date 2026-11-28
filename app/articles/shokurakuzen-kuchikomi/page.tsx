import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "食楽膳の口コミ・評判は？公式レビューと、プラス・レギュラー50品の栄養値・1食の料金を確認【2026年11月】";
const ARTICLE_DESCRIPTION =
  "SOMPOグループの冷凍おかず宅配「食楽膳」の口コミを、公式サイトのお客さまの声と商品レビューから原文で紹介します。プラス・レギュラー各25品の栄養値を当サイトで集計し、送料込みの1食の料金、定期の休止・終了方法も公式で確認しました（2026年11月29日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/shokurakuzen-kuchikomi/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "食楽膳 口コミ, 食楽膳 評判, 食楽膳 まずい, 食楽膳プラス, 食楽膳 お試し, 食楽膳 料金, SOMPO 宅配弁当",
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
  { question: "食楽膳はまずいですか？", answer: "公式サイトの商品レビュー（お試しセット7件・平均4.43）では「薄味だけど旨い」「お出汁の美味しさがよく表現されている」という声が多い一方、「味は普通」という声もあります。不満で多かったのは味より量で、レギュラーは「量が少ない」という声が複数ありました。" },
  { question: "食楽膳プラスとレギュラーの違いは？", answer: "プラスは1食280kcal以上・たんぱく質18g以上の高齢者の低栄養予防向け、レギュラーは主菜1品・副菜2品の軽めのセットです。当サイトの集計では、たんぱく質の中央値はプラス19.1g、レギュラー6.6gでした。" },
  { question: "お試しセットはありますか？", answer: "「食楽膳プラス＆レギュラー食べ比べ4食お試しセット」が税込2,460円（送料無料）で販売されています（2026年11月29日確認）。" },
  { question: "定期購入はいつでもやめられますか？", answer: "公式サイトでは、定期購入は解約金がかからず、いつでも終了できると案内しています。終了は次回お届け日の5営業日前までに電話で連絡します。お休み・変更はマイページから同じ締切でできます。" },
  { question: "ごはんは付いていますか？", answer: "付いていません。冷凍ごはんや冷凍おにぎりが別売りされています（公式よくあるご質問）。" },
];

const sections = [
  { id: "about", label: "食楽膳とは" },
  { id: "reviews", label: "口コミの掲載状況（公式のお客さまの声・商品レビュー）" },
  { id: "good", label: "良い口コミ" },
  { id: "bad", label: "気になる口コミ" },
  { id: "nutrition", label: "プラス・レギュラー50品の栄養値（当サイト集計）" },
  { id: "price", label: "料金と送料込みの1食の価格" },
  { id: "teiki", label: "定期購入の割引・休止・終了" },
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
          <span className="text-foreground">食楽膳の口コミ・評判</span>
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



export default function ShokurakuzenKuchikomiPage() {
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
      { "@type": "ListItem", position: 3, name: "食楽膳の口コミ・評判" },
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
            食楽膳（しょくらくぜん）は、SOMPOケアソリューションズ株式会社が販売する高齢者向けの冷凍おかず宅配です。たんぱく質を多くした「食楽膳プラス」、主菜1品・副菜2品の「レギュラー」、噛む力・飲み込む力に合わせた「ソフト」「ムース」「ピューレ」があります。
          </p>
          <p className="mb-3">
            このページでは、公式サイトの「お客さまからの声」と商品レビューを原文で紹介し、プラス・レギュラーの28食セットに掲載された各25品の栄養値を当サイトで集計しました。料金・送料・定期の条件は2026年11月29日に公式サイトで確認しています。
          </p>
          <p>なお、公式WEBショップはシステムメンテナンスで一時停止しており、2026年11月20日18時に再開しています（公式のお知らせ）。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">食楽膳の口コミ（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式の商品レビューでは「薄味だけど旨い」「スーパーの惣菜より美味しい」など味付けへの評価が多く、高齢の家族のために購入した人の声が目立ちます。気になる点として多かったのはレギュラーの量の少なさで、しっかり食べたい人には食楽膳プラス（1食の中央値363kcal・たんぱく質19.1g）が向いています。1食の価格は送料込みでレギュラー約427〜503円、プラス約627〜712円です。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良い口コミ・特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>塩分控えめでも味がしっかりしている</li><li>魚料理がおいしいという声が多い</li><li>プラスはボリュームがある</li><li>定期は解約金なし・いつでも終了</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 気になる口コミ・注意点</p>
              <ul className="space-y-1 list-disc list-inside"><li>レギュラーは量が少ないという声</li><li>ごはんは付かない</li><li>定期の終了は電話のみ</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="about">食楽膳とは</SectionHeading>
        <ComparisonTable
          headers={["項目", "内容（2026年11月29日確認）"]}
          rows={[
            ["販売業者", "SOMPOケアソリューションズ株式会社（東京都品川区）"],
            ["届き方", "冷凍（段ボールで梱包）"],
            ["主なシリーズ", "食楽膳プラス・レギュラー・ソフト・ムース・ピューレ"],
            ["セットの食数", "7・14・21・28食（選べるセットあり）、4食お試しセット"],
            ["ごはん", "付かない（冷凍ごはん等を別売り）"],
            ["支払い方法", "クレジットカード・代金引換（手数料330円）・後払い（283円）・楽天ペイ・Amazon Pay・ペイディ"],
            ["お届け", "注文受付から3日以内に発送。日時指定は注文翌日から4営業日以降"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://shokurakuzen-sompocarefoods.com/tokusho.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>・<a href="https://shokurakuzen-sompocarefoods.com/guide.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://shokurakuzen-sompocarefoods.com/faq.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2026年11月29日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">食楽膳プラスは、2022年に発売された「1食あたり280kcal以上、たんぱく質18g以上」の商品です（<a href="https://shokurakuzen-sompocarefoods.com/user_data/packages/raku2pc/news_img/sompocarenews_0425.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のニュースリリース</a>）。同リリースでは、食楽膳プラス『まろやか☆えびのチリソース麺』が農林水産省の大臣官房長賞を受賞したと発表しています。</p>
        <SectionHeading id="reviews">口コミの掲載状況（公式のお客さまの声・商品レビュー）</SectionHeading>
        <ComparisonTable
          headers={["掲載場所", "件数・評価（2026年11月29日）"]}
          rows={[
            ["公式「お客さまからの声」", "8件（年代・性別と利用形態のみ掲載・評価点なし）"],
            ["商品レビュー：4食お試しセット", "7件・平均4.43"],
            ["商品レビュー：レギュラー 選べる21食セット", "4件・平均4.00"],
            ["商品レビュー：食楽膳プラス 選べる21食セット", "2件・平均5.00"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://shokurakuzen-sompocarefoods.com/review.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">お客さまからの声</a>・<a href="https://shokurakuzen-sompocarefoods.com/products/700027/" target="_blank" rel="noopener noreferrer" className="text-accent underline">4食お試しセットの商品ページ</a>・<a href="https://shokurakuzen-sompocarefoods.com/products/500118/" target="_blank" rel="noopener noreferrer" className="text-accent underline">レギュラー 選べる21食セット</a>・<a href="https://shokurakuzen-sompocarefoods.com/products/500120/" target="_blank" rel="noopener noreferrer" className="text-accent underline">食楽膳プラス 選べる21食セット</a>のレビュー欄（2026年11月29日確認）。以下の引用は原文のまま、投稿者名は省略しています。</p>
        <SectionHeading id="good">良い口コミ</SectionHeading>
        <SubHeading>味付け（塩分控えめでも味がある）</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>「塩分控えめで、お出汁の美味しさがよく表現されています。特にプラスはたんぱく順が多めなのが気に入っています。」（お試しセット・★5）</li><li>「「薄味だけど旨い！」と本人も大満足！追加購入予定です♪」（お試しセット・★5）</li><li>「塩分控えめながら、調味料を工夫しているのか、薄すぎずしっかりと料理の味を感じられて良かったです。」（レギュラー 選べる21食・★5）</li><li>「買ってきたお惣菜は美味しくないので自分で作っていましたが、これは良いですね。味も濃すぎず丁度良いと思います♪」（お客さまからの声・60代女性）</li></ul>
        <SubHeading>魚料理・家族への利用</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>「味付けがやさしくて、特にお魚がおいしかったです。」（お試しセット・★4）</li><li>「魚料理などスーパーの惣菜では手に入れにくい食材が、美味しく調理されており、栄養バランスも考えられている為、安心して食べられ重宝しております。」（プラス 選べる21食・★5）</li><li>「義父は「介護の会社の食事なんて…」と嫌がっていましたが食べてもらうと「美味しい！他のも食べたい」と言って自身で温めて他のメニューも食べていました。」（お客さまからの声・40代女性）</li><li>「食楽膳プラスは選べる21食、最高に美味しいです！毎日楽しみです。」（プラス 選べる21食・★5）</li></ul>
        <SectionHeading id="bad">気になる口コミ</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>「レギュラーの方は量が少ない印象ですが、プラスはお勧めできるレベルと思います」（お試しセット・★4）</li><li>「味は普通ですが、量が少ないので、もう少し多目がよかったかな。」（お試しセット・★4）</li><li>「仕上がりが柔らかめなので、特にシニアや胃腸の悪い方におすすめです。でも残念ながら私は固いのが好きなので…」（お試しセット・★5）</li><li>「牛肉入りコロッケのブロッコリーが、いつもちゃんと解凍されていない。」（レギュラー 選べる21食・★3）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">不満の多くはレギュラーの量に関するものでした。レギュラーは主菜1品・副菜2品の軽めのセットで、次の節のとおり1食のエネルギーの中央値は153kcalです。しっかり食べたい人はプラス、少食の人や副菜を足したい人はレギュラー、という選び方が口コミとも合っています。</p>
        <SectionHeading id="nutrition">プラス・レギュラー50品の栄養値（当サイト集計）</SectionHeading>
        <ComparisonTable
          headers={["項目", "食楽膳プラス（25品）", "レギュラー（25品）"]}
          rows={[
            ["容量", "145〜300g（中央値210g）", "130〜165g（中央値145g）"],
            ["エネルギー", "280〜522kcal（中央値363kcal）", "83〜255kcal（中央値153kcal）"],
            ["たんぱく質", "18.0〜25.2g（中央値19.1g）", "3.4〜10.1g（中央値6.6g）"],
            ["食塩相当量", "0.9〜4.1g（中央値2.2g）", "0.8〜2.2g（中央値1.5g）"],
            ["食塩2.0g以下の品数", "11品", "23品"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://shokurakuzen-sompocarefoods.com/products/500136/" target="_blank" rel="noopener noreferrer" className="text-accent underline">食楽膳プラス 28食セット</a>・<a href="https://shokurakuzen-sompocarefoods.com/products/500135/" target="_blank" rel="noopener noreferrer" className="text-accent underline">レギュラー 28食セット</a>の商品ページ「セット内容」に掲載された各25品の栄養成分（2026年11月29日確認）。範囲・中央値・品数は当サイトが計算しました。</p>
        <p className="text-sm mb-6 leading-relaxed">食楽膳プラスの25品は、すべて「280kcal以上・たんぱく質18g以上」を満たしていました。一方で食塩相当量は25品中14品が2.0gを超え、最大は4.1gです。塩分を控えたい場合は、レギュラーや「塩分控えめセット」を選ぶか、商品ページの栄養成分で1品ずつ確認してください。減塩の宅配食は<Link href="/articles/genenshoku-takuhai/" className="text-accent underline">減塩食の宅配</Link>で比べています。</p>
        <SectionHeading id="price">料金と送料込みの1食の価格</SectionHeading>
        <ComparisonTable
          headers={["セット", "税込価格", "1食あたり", "送料込みの1食（本州・四国・九州）"]}
          rows={[
            ["4食お試しセット（プラス2食＋レギュラー2食）", "2,460円", "615円", "615円（送料無料）"],
            ["食楽膳プラス 14食", "9,170円", "655円", "712円"],
            ["食楽膳プラス 21食", "12,950円", "617円", "655円"],
            ["食楽膳プラス 28食", "16,750円", "598円", "627円"],
            ["レギュラー 14食", "6,240円", "446円", "503円"],
            ["レギュラー 21食", "8,950円", "426円", "464円"],
            ["レギュラー 28食", "11,150円", "398円", "427円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式の各商品ページ・<a href="https://shokurakuzen-sompocarefoods.com/guide.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド「送料について」</a>（2026年11月29日確認）。価格は1回購入・定期の初回とも同額（お肉・お魚・塩分控えめ・選べるセットも同額）。送料は1回800円（北海道1,380円・沖縄2,200円、麺類・サイドメニューのみは別料金）。1食あたりは当サイト計算・円未満四捨五入。</p>
        <p className="text-sm mb-6 leading-relaxed">食数が多いほど1食の価格は下がり、レギュラー28食は送料込みで1食約427円です。高齢者向けの宅配弁当の料金は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当おすすめランキング</Link>、やわらか食・ムース食は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配7社の比較</Link>で比べられます。</p>
        <SectionHeading id="teiki">定期購入の割引・休止・終了</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けサイクル：毎週・隔週・毎月○日・○日ごとから選択</li><li>割引：累計購入金額に応じた会員ランクで定期購入が最大10%OFF（2回目のお届けから反映・1回購入は対象外・1年購入がないとリセット）</li><li>変更・お休み：マイページから次回お届け日の5営業日前まで（何回でも可）</li><li>終了：次回お届け日の5営業日前までに電話（0120-640-407・平日10〜17時）。解約金はかからない</li><li>返品：お客さま都合の返品・交換は不可。品質の問題は到着後7日以内に電話で連絡</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://shokurakuzen-sompocarefoods.com/about_teiki.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期購入サービスについて</a>・<a href="https://shokurakuzen-sompocarefoods.com/about_rankup.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">ランクアップ制度について</a>・ご利用ガイド（2026年11月29日確認）。</p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">食楽膳の公式レビューでは、塩分控えめでも味がしっかりしている点や魚料理への評価が多く、高齢の家族のために使う人の声が中心でした。気になる点はレギュラーの量で、しっかり食べたい人は1食280kcal以上・たんぱく質18g以上の食楽膳プラスが合います。</p>
        <p className="text-sm mb-6 leading-relaxed">まずは4食お試しセット（2,460円・送料無料）でプラスとレギュラーを食べ比べられます。定期購入は解約金なしで終了できますが、終了の連絡は電話のみです。最新の料金・メニューは公式サイトでご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当おすすめランキング</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配7社を比較</Link></li>
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配</Link></li>
            <li><Link href="/articles/lifedeli-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ライフデリの口コミ・評判</Link></li>
            <li><Link href="/articles/kenko-chokkyubin-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">健康直球便の口コミ・評判</Link></li>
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
