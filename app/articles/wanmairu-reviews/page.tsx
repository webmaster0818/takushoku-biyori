import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "わんまいるの口コミ・評判は？まずいって本当？国産食材100%・湯煎解凍の実力を出典付きで検証";
const ARTICLE_DESCRIPTION =
  "わんまいるは「まずい」って本当？良い・悪い口コミを出典付きで検証。健幸ディナーの料金（定期5食6,280円）・送料込み1食・支払い手数料・献立25食の塩分と主菜の重さ・美食弁当との違いを2026年12月28日に公式で確認。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/wanmairu-reviews/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "わんまいる 口コミ, わんまいる 評判, わんまいる まずい, わんまいる 料金, わんまいる 健幸ディナー, 国産食材 宅配, 湯煎 冷凍弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-21T00:00:00+09:00",
    modifiedTime: "2026-12-28T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "わんまいるはまずいって本当？",
    answer:
      "公開レビューを確認すると、「がんもの煮付けは、正直まずいと思いました」（宅食グルメ掲載の口コミ）のような特定メニューへの否定評価は実在しますが、同じ媒体でも「まずいと感じたメニューはなかった」という声があり、実食メディアの総評は「ほっこりする美味しさ」など好意的な評価が優勢です。健康志向の控えめな塩加減のため、濃い味が好きな人には物足りない可能性があります。感じ方には個人差があるため、まずは少量で試すのが確実です。",
  },
  {
    question: "わんまいるはお試しできる？",
    answer:
      "少量の単発お試しセットは現在販売されていません。代わりに、健幸ディナー定期お届けコースの初回限定価格として、定期購入価格6,280円から500円引きの5,780円（税込・送料別・1週間分5食）が案内されています。過去に利用したことがある方は対象外です（2026年12月28日・公式の定期購入申込ページの画像表記で確認）。定期は回数の縛りがないため、初回で味を確かめてから続けるかを決められます。なお公式のお試しセット用のページ（/product-buy-form/otameshi）は、12月28日時点で定期購入の申込ページに転送されます。",
  },
  {
    question: "わんまいるは電子レンジで温められる？",
    answer:
      "メインの「健幸ディナー」は湯煎解凍または流水解凍が基本です（公式サイトにも湯せん・流水解凍と表記）。湯煎のほうが食材の味や食感が良く仕上がるためです。一方、電子レンジ解凍の「美食弁当（ワンプレートのトレータイプ）」も別商品として用意されています（2026年12月28日公式確認）。レンジ完結を優先する場合はトレータイプをご検討ください。",
  },
  {
    question: "わんまいるの賞味期限は？",
    answer:
      "賞味期限は商品ごとに異なり、公式サイトでは「表示ラベルをご確認ください」と案内されています。わんまいるでは賞味期限まで30日以上ある商品を届けるとしています（2026年12月28日公式確認）。主菜・副菜が1品ずつ個包装の冷凍で届くため、必要な分だけ取り出して解凍できます。解凍後の再冷凍はしないよう公式に注意書きがあります。",
  },
  {
    question: "わんまいるの配送エリアは？",
    answer:
      "全国配送可能です（一部離島を除く）。ヤマト運輸のクール宅急便で届きます。送料は本州・四国・九州で1,080円、北海道・沖縄で2,645円です（税込・公式のよくある質問・ご利用ガイド・定期商品ページで2026年12月28日に確認）。なお公式サイト内では、健幸ディナー・美食弁当の定期購入の申込ページの下部の注記に、別の金額（935円・北海道/沖縄2,500円、いずれも「税込」表記）が12月28日時点でも残っています。どちらが適用されるかは注文画面の金額でご確認ください。北海道・沖縄は送料が高いため、まとめ注文で1回あたりの負担を減らすことをおすすめします。",
  },
  {
    question: "わんまいるは解約金やペナルティはある？",
    answer:
      "ありません。公式サイトでは「定期期間の縛りは一切有りません」と案内されており、お届けのスキップも可能です。休止・解約はわんまいるサポートセンター（電話0120-548-113・平日10〜16時、メール、お問い合わせフォーム）で受け付けており、次回お届け予定日の6日前までに連絡が必要です（公式FAQ・定期商品ページで2026年12月28日に確認）。公式FAQでは、次回お届け予定の5日前に注文が自動的に確定すると案内されています。定期の申込ページのQ&Aだけは「お届け指定日の5日前までに連絡」と書かれていて日数が合わないため、早いほうの6日前までに連絡しておくと確実です。お届け間隔（7日ごと・14日ごと）の変更や休止の回数・期間に制限はなく、サポートセンターで受け付けています。",
  },
  {
    question: "わんまいるは楽天やAmazonでも買える？",
    answer:
      "公式サイトに今リンクが表示されているモールの店舗は「わんまいる楽天市場店」だけです（2026年12月28日確認）。Yahoo!店・Amazon店へのリンクは表示されていないため、出店が続いているかは公式サイトからは確認できません。ただし、定期お届けコースの会員価格（都度6,780円→定期6,280円）や初回限定5,780円は、公式サイトの会員特典・定期申込ページの案内です。楽天市場店の品ぞろえ・価格・送料は、店舗の商品ページでご確認ください。",
  },
  {
    question: "高齢の親に送ることはできる？",
    answer:
      "できます。公式FAQでは、送り主のクレジットカードで支払えること（子から親へ、親から子へなどの利用）が案内されています。健幸ディナーは湯せん・流水解凍、レンジで温めたい場合はトレー入りの美食弁当があります。献立は1週間に1種類のみで選べず、魚の頭・尾なども選べません。また公式FAQでは、糖尿病・腎臓病に対応した料理は用意していないとしています（いずれも2026年12月28日確認）。食べやすさについては、公式FAQで「通常食の咀嚼や嚥下（飲み込み）に問題がなければ食べられる」「固すぎるもの・飲み込みづらい食材は極力控えている（当社基準）」と案内されています。介護食（やわらか食・きざみ食）ではない点に注意してください。食事制限がある方は、主治医や管理栄養士に相談のうえでご検討ください。",
  },
  {
    question: "わんまいるにクーポンはある？",
    answer:
      "2026年12月28日に公式サイト（トップ・よくある質問・ご利用ガイド・定期購入の申込ページ・お友達紹介）を確認した範囲では、クーポンコードの案内は見当たりませんでした。公式で確認できた割引は、定期の初回限定価格（6,280円から500円引きの5,780円・過去に利用した方は対象外・申込ページの画像表記）と、わんまいる会員の定期価格（都度6,780円→6,280円）、購入金額の1%のポイント付与です。ほかに「お友達紹介キャンペーン」の公式ページがあり、紹介した人と、新しく定期を申し込んだ人の両方が3回分送料無料になります。申込時に備考欄へ紹介者のメールアドレスと名前を書くのが条件で、書き忘れると対象外、ほかのキャンペーンやクーポンとの併用はできません。一部の紹介記事にある「お誕生日クーポン」は、公式の確認した範囲では見当たりませんでした。",
  },
  {
    question: "わんまいるの会員登録は必要？会費はかかる？",
    answer:
      "定期お届けコースを申し込むには会員登録が必要です。会員の入会金・年会費は無料です。単品などは会員登録なしでも買えますが、ポイントは会員だけが対象です。ポイントは商品代の1%（送料・代引き手数料は除く）で、1ポイント＝1円として1円単位で使えます。定期購入でポイントを使いたい場合は、使いたいお届け日とポイント数をサポートセンターに伝える必要があります（公式のよくある質問で2026年12月28日に確認）。Amazon Payで支払うと会員登録が自動で行われます。",
  },
  {
    question: "年末年始もわんまいるは届く？",
    answer:
      "公式のお知らせ（2026年12月28日確認）では、サポートセンターの休業は2026年12月30日（水）〜2027年1月3日（日）で、休業中は問い合わせへの回答と注文内容の変更を受け付けないとしています。出荷業務（倉庫）は通常どおりで、商品は予定どおり届くと案内されています。休止・解約・お届け日の変更は休業前に済ませるのが確実です。次回お届け日・時間帯の変更はマイページからもできます（次回お届け日の6日前まで）。発送後のお届け日・時間帯の変更は、送り状番号を確認してヤマト運輸に連絡します。Webサイトからの注文は24時間受け付けています。",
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
        <li><span className="text-foreground">わんまいるの口コミ・評判</span></li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "わんまいるとは？基本情報まとめ" },
    { id: "features", label: "3つの特徴（国産食材・手作り・湯煎）" },
    { id: "good-reviews", label: "良い口コミ・評判（出典付き）" },
    { id: "bad-reviews", label: "悪い口コミ・評判（出典付き）" },
    { id: "mazui", label: "わんまいるはまずい？味の評判を検証" },
    { id: "price", label: "料金・送料を解説" },
    { id: "howto", label: "湯煎解凍の手順と美味しく食べるコツ" },
    { id: "recommend", label: "おすすめな人・おすすめしない人" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (<li key={s.id}><a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">{i + 1}. {s.label}</a></li>))}
      </ol>
    </nav>
  );
}

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead><tr className="bg-accent/10">{headers.map((h) => (<th key={h} className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap">{h}</th>))}</tr></thead>
        <tbody>{rows.map((row, i) => (<tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>{row.map((cell, j) => (<td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{cell}</td>))}</tr>))}</tbody>
      </table>
    </div>
  );
}

function FAQ({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="border border-warm-border rounded-lg mb-3 group">
      <summary className="flex items-center justify-between p-4 font-medium text-sm hover:bg-cream/50 transition-colors"><span>{question}</span><span className="faq-arrow text-warm-gray ml-2">&#9660;</span></summary>
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">{answer}</div>
    </details>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}

type SourcedReviewItem = {
  text: string;
  meta?: string;
  sourceName: string;
  sourceUrl: string;
};

function SourcedReview({
  review,
  tone,
}: {
  review: SourcedReviewItem;
  tone: "good" | "bad";
}) {
  return (
    <div
      className={`${tone === "good" ? "bg-green-50" : "bg-red-50"} rounded-lg p-3 text-sm leading-relaxed`}
    >
      <p className="mb-1.5">
        「{review.text}」{review.meta ? `（${review.meta}）` : ""}
      </p>
      <p className="text-xs text-warm-gray">
        出典:{" "}
        <a
          href={review.sourceUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="underline hover:text-accent"
        >
          {review.sourceName}
        </a>
      </p>
    </div>
  );
}

/* ---------- Review data（公開レビューからの引用・出典明記） ---------- */

const goodReviewCategories: {
  title: string;
  reviews: SourcedReviewItem[];
}[] = [
  {
    title: "手作り感のある家庭料理の味わい",
    reviews: [
      {
        text: "「わんまいる」はおばあちゃんやお母さんに作ってもらったお惣菜のようなほっこりする美味しさがあります。",
        meta: "女性・35歳の口コミ",
        sourceName: "宅食グルメ（Appliv）",
        sourceUrl: "https://meal.app-liv.jp/archive/139772/",
      },
      {
        text: "しっかりとした味付けで、とっても美味しかったです。ご飯がすすむお味でした。",
        meta: "宅食リスト編集長のお試しセット実食レビュー",
        sourceName: "宅食リスト",
        sourceUrl: "https://takusyokulist.com/wanmairu-review/",
      },
      {
        text: "健康のことを考えた控えめの塩加減ながらも、この美味しさを実現できているのは本当にすごいと思いました。",
        meta: "20代女性の実食レビュー",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40181/",
      },
    ],
  },
  {
    title: "湯煎解凍の仕上がりが良い",
    reviews: [
      {
        text: "鮭はパサついておらずホロホロとしていて、冷凍ではなかなか食べられない食感だと思いました",
        meta: "宅食グルメの実食レポート",
        sourceName: "宅食グルメ（Appliv）",
        sourceUrl: "https://meal.app-liv.jp/archive/139772/",
      },
      {
        text: "ジューシーな鶏肉と甘酸っぱい南蛮ソースが絶妙で、ボリュームも満点でとても美味しかったです。",
        meta: "20代女性の実食レビュー・チキン南蛮",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40181/",
      },
    ],
  },
];

const badReviewCategories: {
  title: string;
  reviews: SourcedReviewItem[];
  comment: string;
}[] = [
  {
    title: "価格が高め（公式料金で確認）",
    reviews: [],
    comment:
      "健幸ディナー5食セットは定期6,280円（1食約1,256円）＋送料1,080円と、冷凍宅配食の中では高価格帯です（2026年12月28日の公式サイト確認時点）。国産食材100%・手作り調理のコストを「健康への投資」と捉えられるかで評価が分かれます。食費最優先なら低価格帯サービスの方が向いています。",
  },
  {
    title: "湯煎解凍の手間がかかる",
    reviews: [
      {
        text: "食べる際には湯煎か流水で解凍する手間がかかる。",
        meta: "編集部によるデメリット評",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40181/",
      },
      {
        text: "電子レンジでチンするだけの冷凍宅配弁当と比較すると、どうしても致し方ない部分です。",
        meta: "宅食リスト編集長・湯煎と後片付けの手間について",
        sourceName: "宅食リスト",
        sourceUrl: "https://takusyokulist.com/wanmairu-review/",
      },
    ],
    comment:
      "湯煎・流水解凍は「味の仕上がり」とトレードオフの手間です。慣れれば主菜・副菜同時湯煎で10〜15分程度ですが、レンジ完結を求める人には不向きです。なお公式にはレンジ調理対応の「美食弁当（トレータイプ）」も別商品として用意されています（2026年12月28日確認）。",
  },
  {
    title: "献立は週替わりのおまかせで、苦手な品を外せない（公式の仕組みで確認）",
    reviews: [],
    comment:
      "健幸ディナーは毎週決まった献立（主菜1品＋副菜2品×5食）が届く仕組みで、公式FAQは「1週間に1種類のみのご用意」としています。苦手な食材やメニューを個別に外す・差し替える方法は、公式サイト（よくある質問・定期商品ページ）では案内されていません（2026年12月28日確認）。品不足などでメニューが変わる場合がある旨の注記もあります。初回分は定期商品ページに献立が載っているので申込前に確認できます。2回目以降の献立も、公式の献立ページ（onemile.jp/fs/kenko-dinner-menu）で5週先まで公開されています。12月28日の時点では1月22日お届け分まで載っていました。商品ページの『コチラ』から開くページは9〜10月分のままなので、献立ページのほうを見て、合わない週はスキップ（次回お届け予定日の6日前まで）で調整します。",
  },
];

export default function WanmairuReviewsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL,
    datePublished: "2026-04-21T00:00:00+09:00", dateModified: "2026-12-28T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: { "@type": "Organization", name: "宅食びより", url: "https://takushoku-biyori.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };
  const faqJsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u53e3\u30b3\u30df\u30fb\u8a55\u5224\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u308f\u3093\u307e\u3044\u308b\u306e\u53e3\u30b3\u30df\u30fb\u8a55\u5224\"}]}" }}
      />
      

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-atatame.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-atatame-m.webp)" }}>
        <Breadcrumbs />
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">口コミ・評判</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-21">公開: 2026年4月21日</time><time dateTime="2026-12-28">更新: 2026年12月28日（公式の献立25食の塩分・主菜の重さを集計し、紹介特典・モールの店舗・料金・送料を公式で再確認）</time><span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}
        {/* 料金早見表（h1直下・2026-11-28 公式で確認） */}
        <section className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">わんまいる「健幸ディナー」の料金早見表（税込・2026年12月28日 公式で確認）</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left">買い方</th>
                  <th className="border border-warm-border px-3 py-2 text-right">価格</th>
                  <th className="border border-warm-border px-3 py-2 text-right">1食あたり</th>
                  <th className="border border-warm-border px-3 py-2 text-right">送料込み1食（本州・四国・九州）</th>
                  <th className="border border-warm-border px-3 py-2 text-right">送料込み1食（北海道・沖縄）</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["定期 初回（1週間分・5食）", "5,780円", "1,156円", "約1,372円", "約1,685円"],
                  ["定期（1週間に1回・5食）", "6,280円", "1,256円", "約1,472円", "約1,785円"],
                  ["定期（2週間に1回・10食）", "12,560円", "1,256円", "約1,364円", "約1,521円"],
                  ["都度購入（5食）", "6,780円", "1,356円", "約1,572円", "約1,885円"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="border border-warm-border px-3 py-2">{r[0]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[1]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[2]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[3]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
            <li>1食は主菜1品＋副菜2品。初回は定期購入価格6,280円から500円引きで、過去に利用したことがある方は対象外です</li>
            <li>送料（1回のお届けごと）: 本州・四国・九州 1,080円、北海道・沖縄 2,645円。注文金額による送料無料の設定はありません</li>
            <li>定期は回数の縛りがなく、休止・解約は次回お届け予定日の6日前までにサポートセンターへ連絡します</li>
            <li>1食の塩分は0.9〜5.7g（平均約2.6g）、主菜は60〜380g（中央値140g）。公式の献立25食を当サイトで集計した値です（<a href="#nutrition" className="text-accent underline">週ごとの表</a>）</li>
            <li>お試しセット（少量の単発セット）は現在販売されていません</li>
            <li>支払いは代金引換（手数料330円／1万円以上440円）・クレジットカード・Amazon Pay・atone 翌月払い（請求手数料あり）など。銀行振込は定期購入に使えません（詳しくは<a href="#payment" className="text-accent underline">支払い方法と手数料</a>）</li>
          </ul>
          <p className="text-xs text-warm-gray">
            ※出典: わんまいる公式 <a href="https://www.onemile.jp/product/370" target="_blank" rel="noopener noreferrer" className="underline">定期お届けコース（1週間）</a>・<a href="https://www.onemile.jp/product/371" target="_blank" rel="noopener noreferrer" className="underline">（2週間）</a>・<a href="https://www.onemile.jp/product-buy-form/teiki-dinner" target="_blank" rel="noopener noreferrer" className="underline">定期購入の申込ページ</a>（初回価格は同ページの画像の表記）・<a href="https://www.onemile.jp/fs/q_a" target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>・<a href="https://www.onemile.jp/fs/info" target="_blank" rel="noopener noreferrer" className="underline">ご利用ガイド</a>。いずれも2026年12月28日確認。1食あたりは当サイトが食数で割って算出し、送料込み1食は1回のお届けにつき送料1回分（本州・四国・九州1,080円／北海道・沖縄2,645円）を足して食数で割った当サイトの計算です（2週間分10食は1回のお届けとして計算。代引き等の手数料は含みません）。
          </p>
        </section>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">「わんまいるって美味しいの？」「国産食材100%って本当？」「湯煎って面倒じゃない？」——冷凍宅食の中でも「味」と「素材」にとことんこだわるわんまいるです。</p>
          <p className="mb-3">この記事では、<strong>わんまいるの口コミ・評判を調査しました</strong>。国産食材100%・手作り調理の実力、湯煎解凍の手間、そして気になる料金まで詳しく解説します。</p>
          <p>「冷凍弁当の味に妥協したくない」「安心できる食材の宅食を探している」という方は、ぜひ参考にしてください。</p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">わんまいるが向いている方</p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm leading-relaxed mb-4">
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p><ul className="space-y-1 list-disc list-inside"><li>国産食材100%・調理工程で合成保存料・合成着色料不使用</li><li>手作り調理で家庭料理のような味わい（煮魚・煮物が特に好評）</li><li>湯煎解凍でしっとり美味しく仕上がる</li></ul></div>
            <div className="bg-cream rounded-lg p-3"><p className="font-bold text-warm-gray mb-2">△ 注意したい点</p><ul className="space-y-1 list-disc list-inside"><li>1食約1,256円〜（定期5食6,280円）と価格が高め</li><li>湯煎の手間がかかる（レンジで完結しない）</li><li>送料が高め（本州1,080円・北海道/沖縄2,645円）</li></ul></div>
          </div>
          <p className="text-xs text-warm-gray mb-4">※料金・送料・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。</p>
          <a href="https://t.felmat.net/fmcl?ak=H928D.1.V161884Z.B1357443" target="_blank" rel="nofollow noopener sponsored" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">わんまいる 公式サイトで最新の料金・お試しを見る →</a><img src="https://t.felmat.net/fmimp/H928D.V161884Z.B1357443" width={1} height={1} alt="" style={{ border: "none" }} />
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        <SectionHeading id="about">わんまいるとは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="wanmairu" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">わんまいるは、株式会社ファミリーネットワークシステムズが運営する冷凍おかず宅配サービスです。大阪に本社を置き、<strong>国産食材100%</strong>を掲げる数少ないサービスの1つです。石見ポーク、日南どり、北海道礼文島の真ほっけなど、ご当地のブランド食材を使ったメニューがあります（2026年10月27日の公式定期商品ページのメニュー例）。</p>

        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社ファミリーネットワークシステムズ"],
            ["創業・設立", "1988年9月1日創業・1993年9月設立（運営会社の会社概要）"],
            ["メイン商品", "健幸ディナー（冷凍おかずセット・週替わり5食＝主菜1品＋副菜2品×5食）"],
            ["メニュー", "8週間で主菜・副菜合わせて120種類の異なるおかず（公式）"],
            ["栄養の目安", "献立5食の平均で糖質30g以下・塩分3.5g未満・400kcal以下（公式FAQ）"],
            ["食材", "国産食材100%・調理工程で合成保存料・合成着色料不使用（公式FAQ）"],
            ["調理方法", "湯煎解凍 or 流水解凍"],
            ["配送", "ヤマト運輸クール宅急便（兵庫県神戸市の冷凍集約センターから発送）"],
            ["お届け時間帯", "午前中・14〜16時・16〜18時・18〜20時・19〜21時から選択（公式「わんまいるのはじめ方」・2026年12月28日確認）"],
            ["会員", "入会金・年会費無料。定期の申込みには会員登録が必要。ポイントは商品代の1%（会員のみ）"],
            ["送料", "本州・四国・九州1,080円、北海道・沖縄2,645円（公式FAQ・2026年12月28日確認）"],
            ["定期購入", "あり（1週間に1回1週間分／2週間に1回2週間分のコース。回数しばりなし・スキップ可）"],
            ["解約・休止", "いつでも可（回数しばりなし）・次回お届け予定日の6日前までにサポートセンターへ連絡（電話・メール・フォーム）"],
          ]}
        />

        <SectionHeading id="features">3つの特徴</SectionHeading>
        <div className="space-y-3 mb-6">
          {[
            { title: "国産食材100%のこだわり", text: "健幸ディナーは「国産食材100%」を掲げています。石見ポーク、日南どり、北海道礼文島の真ほっけなど、ご当地ブランド食材を使ったメニューも特徴です。公式FAQでは「調理工程で合成保存料・合成着色料は使用しておりません」としています（調味料（アミノ酸等）などの食品添加物を使う品目はあるため、気になる方は各商品の原材料表示をご確認ください）。", color: "bg-green-50" },
            { title: "得意料理ごとの専門調理会社に委託", text: "わんまいるは自社でセントラルキッチンを持たず、ホテルや百貨店などに納品している専門の食品製造会社に、それぞれが得意な料理を委託して製造しています。献立は管理栄養士が監修し、料理は「料理の匠」近藤先生が監修しています（公式）。口コミでは「家庭料理のような味わい」が評価されており、煮物や煮魚などの和食メニューが好評です。", color: "bg-amber-50" },
            { title: "湯煎・流水解凍で素材の味を活かす", text: "電子レンジではなく湯煎で解凍するのがわんまいるの特徴です。お鍋でお湯を沸かし、袋のまま温めるだけで、公式では最短5分の時短調理とされています。湯煎のほうが食材に均一に熱が伝わり、パサつきや加熱ムラが起きにくいため、出来立てのような味わいを楽しめます。副菜には流水解凍のものも多く含まれます。", color: "bg-blue-50" },
          ].map((item) => (
            <div key={item.title} className={`${item.color} rounded-lg p-4`}>
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="good-reviews">良い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">
          公開されている第三者メディアの実食レビュー・口コミ調査から、良い評判を出典付きで紹介します（引用は原文ママ。省略箇所は「（略）」で明示）。
        </p>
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

        <SectionHeading id="bad-reviews">悪い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">
          否定的な意見も出典付きで掲載しています。購入前にご確認いただきたい注意点です。
        </p>
        {badReviewCategories.map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2 mb-3">
              {category.reviews.map((review, i) => (
                <SourcedReview key={i} review={review} tone="bad" />
              ))}
            </div>
            <div className="bg-cream rounded-lg p-4 text-sm leading-relaxed">
              <p className="font-bold mb-1">編集部の見解</p>
              <p>{category.comment}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="mazui">わんまいるはまずい？味の評判を検証</SectionHeading>
        <p className="text-sm mb-4 leading-relaxed">
          「わんまいる まずい」と検索されることがあります。公開レビューを確認すると、<strong>「まずい」という声は特定メニューへの評価が中心で、全体の味評価はおおむね良好</strong>という構図でした。実例で検証します。
        </p>
        <SubHeading>「まずい」と言われた実例（特定メニュー）</SubHeading>
        <div className="space-y-2 mb-6">
          <SourcedReview
            review={{
              text: "がんもの煮付けは、正直まずいと思いました。",
              meta: "女性・39歳の口コミ",
              sourceName: "宅食グルメ（Appliv）",
              sourceUrl: "https://meal.app-liv.jp/archive/139772/",
            }}
            tone="bad"
          />
        </div>
        <SubHeading>一方で「まずくない」とする実食評価が多数</SubHeading>
        <div className="space-y-2 mb-6">
          <SourcedReview
            review={{
              text: "それほど多くのメニューを口にはしていませんが、まずいと感じたメニューはなかったです",
              meta: "女性・30歳・主婦",
              sourceName: "宅食グルメ（Appliv）",
              sourceUrl: "https://meal.app-liv.jp/archive/146721/",
            }}
            tone="good"
          />
          <SourcedReview
            review={{
              text: "『まずい』だなんて、そんなことは決してありません！",
              meta: "宅食リスト編集長の実食による検証結論",
              sourceName: "宅食リスト",
              sourceUrl: "https://takusyokulist.com/wanmairu-review/",
            }}
            tone="good"
          />
        </div>
        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">編集部の見解：「まずい」は一部メニューの外れ体験と薄味の好みに分解できる</p>
          <p>
            酷評は「がんもの煮付け」のような特定メニューへの外れ体験が中心で、同じ媒体でも全体評価は「ほっこりする美味しさ」など好意的な声が優勢です。健康志向の控えめな塩加減のため、濃い味・こってり系が好きな人には物足りない可能性があります。和食・煮物・魚料理を好む人ほど満足度が高い傾向です。感じ方には個人差があるため、まずは定期の初回分（1週間分5食）で味を確かめるのが確実です。
          </p>
        </div>

        <h3 id="nutrition" className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent scroll-mt-20">塩分と主菜の重さ：公式の献立25食を数えました</h3>
        <p className="text-sm mb-3 leading-relaxed">「薄味」「物足りない」という声が、数字ではどう見えるか。公式の献立ページに載っている健幸ディナー5週分・25食（2026年12月19日〜2027年1月22日お届け分）の表示を、当サイトで書き出して集計しました。</p>
        <ComparisonTable
          headers={["お届けの週", "1食の塩分", "塩分の平均", "主菜の重さ", "カロリーの平均"]}
          rows={[
            ["12月19日〜25日", "2.1〜2.7g", "2.4g", "60〜160g", "304kcal"],
            ["12月26日〜1月1日", "1.4〜4.4g", "2.9g", "140〜380g", "383kcal"],
            ["1月2日〜8日", "2.3〜4.1g", "2.9g", "110〜210g", "343kcal"],
            ["1月9日〜15日", "1.5〜2.9g", "2.1g", "70〜160g", "261kcal"],
            ["1月16日〜22日", "0.9〜5.7g", "2.5g", "60〜190g", "279kcal"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed"><strong>塩分は1食0.9〜5.7g、25食の平均は約2.6g</strong>でした。週の平均はどの週も、公式FAQの「献立5食の平均で塩分3.5g未満」に収まっています。ただ、1食で見ると3.5gを超える日が4食あります。石見ポークの豚丼の具（5.7g）、大山豚のチャンプルー（4.4g）、天津玉子の中華あんかけ（4.1g）、出雲おでん（3.9g）です。反対に2.0g以下は6食で、いちばん少ないのはチキンカツのセット（0.9g）でした。</p>
        <p className="text-sm mb-3 leading-relaxed"><strong>主菜の重さは60〜380g、真ん中の値は140g</strong>です。100gに届かない主菜は5品あり、ホッケ・メカジキ・まぐろ・さば・ぶりと、すべて魚でした。魚の日に少なく感じるなら、ご飯や汁物を足す前提で考えると合わせやすくなります。副菜は1品55〜100gで、多くが80gです。</p>
        <p className="text-sm mb-3 leading-relaxed">初回に届く献立は、12月28日の時点では12月26日週と同じ5食（赤カレイの揚げ浸し1.4g、出雲おでん3.9g、大山豚のチャンプルー4.4g、ビーフシチュー2.2g、桜島鶏のチリソース2.8g）です。塩分を控えている方は、申込前に商品ページで初回分を、2回目からは献立ページで先の週を見ておくと、合わない週をスキップできます。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: わんまいる公式 <a href="https://www.onemile.jp/fs/kenko-dinner-menu" target="_blank" rel="noopener noreferrer" className="underline">健幸ディナーの献立ページ</a>・<a href="https://www.onemile.jp/product/370" target="_blank" rel="noopener noreferrer" className="underline">定期お届けコース（1週間）</a>（2026年12月28日確認）。平均・中央値は当サイトの計算です。公式は2025年8月のお知らせで主菜・副菜の容量表記を外すとし、よくある質問でも「お届けの基準値は設定しておりません」としているため、重さは献立ページに今出ている表示の値で、約束された量ではありません（申込ページのQ&Aには「主菜約120g、副菜約80g前後」という平均の案内もあります）。北海道・東北・九州（福岡を除く）は日曜〜土曜のお届けです。献立は変更になる場合があります。</p>

        <SectionHeading id="price">料金・送料を解説</SectionHeading>
        <p className="text-xs text-warm-gray mb-4">
          ※本セクションの料金・送料・支払い手数料は2026年12月28日に編集部がわんまいる公式サイト（onemile.jp）で直接確認した金額（税込）です。最新の金額・キャンペーンは公式サイトでご確認ください。
        </p>
        <SubHeading>健幸ディナーの料金（2026年12月28日公式確認）</SubHeading>
        <ComparisonTable
          headers={["プラン", "セット内容", "価格（税込）", "1食あたり"]}
          rows={[
            ["定期（1週間に1回・1週間分）", "5食セット（主菜1品＋副菜2品）", "6,280円", "約1,256円"],
            ["定期（2週間に1回・2週間分）", "10食（5食セット×2）", "12,560円", "約1,256円"],
            ["都度注文", "5食セット", "6,780円", "約1,356円"],
            ["定期 初回限定（1週間分）", "5食セット（定期購入価格から500円引き・過去に利用した方は対象外）", "5,780円", "約1,156円"],
          ]}
        />
        <SubHeading>送料（2026年12月28日公式確認）</SubHeading>
        <ComparisonTable
          headers={["エリア", "送料（税込）"]}
          rows={[["本州・四国・九州", "1,080円"], ["北海道", "2,645円"], ["沖縄", "2,645円"]]}
        />
        <p className="text-sm mb-6 leading-relaxed">送料込みの実質1食単価は、定期購入（1週間に1回・5食）の場合<strong>本州・四国・九州で約1,472円、北海道・沖縄で約1,785円</strong>です（当サイト計算）。送料は注文数に関わらず1回のお届けごとに一律なので、2週間に1回・10食のコースにすると本州で約1,364円まで下がります。冷凍宅配食の中でも明確に高価格帯ですが、国産食材100%・手作り調理というクオリティを「健康への投資」として選ぶ層に支持されています。なお、編集部が主要18社の料金・送料を公式サイトで直接確認して送料込み1食実質単価に正規化した<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark underline">宅食料金白書2026</Link>も公開しているので、他社との価格感の比較に活用してください。</p>

        <div id="payment" className="scroll-mt-20" />
        <SubHeading>支払い方法と手数料（2026年12月28日公式確認）</SubHeading>
        <ComparisonTable
          headers={["支払い方法", "手数料（税込）", "注意点"]}
          rows={[
            ["代金引換", "1万円未満 330円／1万円以上 440円", "ご利用ガイドでは3万円以上は代引き不可"],
            ["クレジットカード", "なし", "VISA・Master・JCB・アメックス・ダイナース。1回払いのみ。請求確定は発送日"],
            ["Amazon Pay", "なし", "あとから他の支払い方法へ変えるには新たな申込みが必要"],
            ["atone 翌月払い（コンビニ／口座振替）", "請求手数料あり（下記）", "翌月にまとめて支払い。利用上限額あり"],
            ["銀行振込", "振込手数料は利用者負担", "定期購入には使えない。7日以内に入金が確認できないとキャンセル"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed">atone 翌月払いの請求手数料は、公式のご利用ガイドで「2026年8月ご利用分（9月ご請求）以降」として、コンビニ端末／銀行ATM（Pay-easy）249円、電子バーコード（コンビニ）249円、はがき請求書（コンビニ）349円、口座振替99円と案内されています。公式のよくある質問のページと定期購入の申込ページには、12月28日時点でも変更前の「請求手数料209円（2025年8月1日以降の新規登録者は口座振替も99円）」の記載が残っているため、実際の金額はatoneの請求内容でご確認ください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: わんまいる公式 <a href="https://www.onemile.jp/fs/info" target="_blank" rel="noopener noreferrer" className="underline">ご利用ガイド</a>・<a href="https://www.onemile.jp/fs/q_a" target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>（2026年12月28日確認）。手数料が掛からないのはクレジットカードとAmazon Payです。</p>

        <SubHeading>健幸ディナー・美食弁当・単品の違い（2026年12月28日公式確認）</SubHeading>
        <ComparisonTable
          headers={["買い方", "中身・温め方", "価格（税込）"]}
          rows={[
            ["健幸ディナー（定期）", "主菜1品＋副菜2品×5食（15袋）。湯せん・流水解凍。献立は週替わりのおまかせ", "1週間分5食 6,280円（初回5,780円）・2週間分10食 12,560円"],
            ["美食弁当（トレータイプ・定期）", "主菜1品＋副菜2品を1トレーに詰めた冷凍弁当（おかずのみ）。電子レンジ解凍。食材・調味料まで食品添加物無添加（公式の自社基準）", "定期一覧に 6,280円・12,560円の2コース。初回限定 1週間分5食 5,780円（6,280円から500円引き・申込ページの画像表記）"],
            ["単品（都度注文）", "惣菜・汁物などを1品から購入", "例: 12月28日の売れ筋5品は 354〜590円"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">美食弁当はトレー1食分が縦15cm×横20cm×厚み3.5cmで、1か月分の1食平均で「たんぱく質15g以上・糖質30g以下・塩分2.5g未満・300kcal以下」と案内されています。健幸ディナーは湯せん・流水解凍のぶん皿に盛り付けて食べる形、美食弁当はレンジで温めてトレーのまま食べられる形です。単品は定期と同時に申し込めず、定期の荷物に同梱したい場合は購入時の備考欄に「定期同梱希望」と書く案内です（出典: <a href="https://www.onemile.jp/product-buy-form/tray-type" target="_blank" rel="noopener noreferrer" className="underline">美食弁当の定期申込ページ</a>・<a href="https://www.onemile.jp/product/list/70_75" target="_blank" rel="noopener noreferrer" className="underline">美食弁当の定期一覧</a>・<a href="https://www.onemile.jp/product/370" target="_blank" rel="noopener noreferrer" className="underline">健幸ディナー定期商品ページ</a>・よくある質問、2026年12月28日確認）。</p>

        <SectionHeading id="howto">湯煎解凍の手順と美味しく食べるコツ</SectionHeading>
        <div className="space-y-3 mb-6">
          {[
            { step: "1", text: "大きめの鍋にたっぷりのお湯を沸かします。袋が浸かる量が目安です。" },
            { step: "2", text: "沸騰したら火を弱め、冷凍パックをそのまま入れます。主菜は5〜10分、副菜は3〜5分が目安です。" },
            { step: "3", text: "時間になったらパックを取り出し、お皿に盛り付けます。副菜は流水解凍のものもあるため、パッケージの表示を確認してください。" },
            { step: "4", text: "盛り付けたら完成です。湯煎後すぐに食べるのが最も美味しいタイミングです。" },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-3 text-sm">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent/10 text-accent font-bold flex-shrink-0">{item.step}</span>
              <p className="leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <p className="font-bold text-sm mb-2">時短のコツ</p>
          <p className="text-sm text-foreground/80 leading-relaxed">主菜と副菜を同時に湯煎すれば、1回のお湯で完結します。電気ケトルで先にお湯を沸かしてから鍋に移すと、沸騰までの時間を短縮できます。トータル10〜15分で食事の準備が完了します。</p>
        </div>

        <SectionHeading id="recommend">おすすめな人・おすすめしない人</SectionHeading>
        <SubHeading>おすすめな人</SubHeading>
        <div className="space-y-2 mb-6">
          {["国産食材・無添加にこだわりたい方", "冷凍弁当でも「味」を最重視する方", "家庭料理のような温かい味わいを求める方", "湯煎の手間が気にならない方（10〜15分程度）", "高齢のご両親への贈り物として"].map((t) => (
            <div key={t} className="flex items-start gap-2 text-sm"><span className="text-accent mt-0.5">●</span><span>{t}</span></div>
          ))}
        </div>
        <SubHeading>おすすめしない人</SubHeading>
        <div className="space-y-2 mb-6">
          {["コスパ重視の方（1食約1,256円〜は高め）", "電子レンジだけで完結させたい方", "北海道在住の方（送料が高額）", "メニューを自分で自由に選びたい方"].map((t) => (
            <div key={t} className="flex items-start gap-2 text-sm"><span className="text-red-400 mt-0.5">●</span><span>{t}</span></div>
          ))}
        </div>

        <SubHeading>関連記事</SubHeading>
        <div className="space-y-2 mb-6">
          {[
            { href: "/articles/wanmairu-menu/", label: "わんまいるのメニュー（5週分の献立・カロリー・糖質・塩分）" },
            { href: "/articles/wanmairu-kaiyaku/", label: "わんまいるの解約方法（お届け曜日別の締切）" },
            { href: "/articles/nosh-reviews/", label: "nosh(ナッシュ)の口コミ・評判" },
            { href: "/articles/mitsuboshi-farm-reviews/", label: "三ツ星ファームの口コミ・評判" },
            { href: "/articles/reitou-bento-mazui/", label: "冷凍弁当がまずい？美味しく食べるコツ" },
            { href: "/articles/souryou-yasui-ranking/", label: "送料が安い宅配弁当ランキング" },
            { href: "/articles/koureisha-osusume/", label: "高齢者におすすめの宅配弁当" },
            { href: "/articles/takushoku-ryokin-hakusho/", label: "実質単価で比較する宅配弁当" },
            { href: "/articles/reitou-bento-gift/", label: "冷凍弁当のギフト（のし・包装を3社で比較）" },
          ].map((link) => (
            <div key={link.href}><Link href={link.href} className="text-accent hover:text-accent-dark text-sm transition-colors">→ {link.label}</Link></div>
          ))}
        </div>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        {faqData.map((faq) => (<FAQ key={faq.question} question={faq.question} answer={faq.answer} />))}

        <SectionHeading id="summary">まとめ</SectionHeading>
        <div className="bg-cream rounded-xl p-5 mb-6">
          <p className="font-bold text-sm mb-3">わんまいる まとめ</p>
          <div className="space-y-2 text-sm leading-relaxed">
            <p>わんまいるは<strong>国産食材100%・手作り調理</strong>にこだわった、冷凍宅食の中でもプレミアムなサービスです。</p>
            <p>1食約1,256円〜（定期5食6,280円・送料込みは本州で約1,472円・2026年12月28日公式確認）と価格は高めですが、「ほっこりする美味しさ」といった出典付きの評価は他社にない魅力です。特に煮魚や煮物などの和食は、口コミで高い評価を得ています。</p>
            <p>湯煎解凍は慣れれば10〜15分で完了します。レンジ加熱とは仕上がりの差を実感できるはずです。最新のお試し・キャンペーン情報は公式サイトで確認のうえ、まずは1回分でその味を確かめてみてください。</p>
          </div>
        </div>
      
        <section className="my-12">
          <h2 className="font-display text-2xl font-bold mb-3 text-foreground">主要15社の数値比較表（1食あたり）</h2>
          <p className="text-warm-gray text-sm mb-4">
            主要宅食サービスのカロリー・糖質・タンパク質・塩分・価格を公式公開データから集約しています。1食あたりの栄養基準を公式に明記している社はその基準値（「以下」「以上」・コース別の場合は範囲）、メニューごとの値だけを公開している社（nosh・FIT FOOD HOME）は公式メニュー一覧の主菜の中央50%（四分位）の範囲を記載しています。
            最新情報は各公式サイトでご確認ください。
            <Link href="/methodology/" className="text-accent hover:underline">評価方法・データ源</Link>をご参照ください。
          </p>
          <p className="text-xs text-warm-gray mb-3">※ヨシケイ・コープデリの行は2026年10月16日に公式サイトで再確認した値です（表の下の注記にある両社の栄養値の記述より新しい情報です）。ヨシケイの1食はヨシケイ東京の冷凍弁当（シンプルミール3食1,290円＝430円・ベジミール2食1,490円＝745円）と、2025年9月のコース刷新後のミールキット等（2人用5日分の通常価格目安6,830〜9,200円÷10食＝約683〜920円）の範囲です。kcalの基準はバランスミール（1食400kcal以下）のみ公表されており、糖質・タンパク質・塩分は1食あたりの公表がないため「−」としています。コープデリは夕食宅配（舞菜）6コースの税込価格（舞菜ミニ弁当464円〜舞菜御膳・エネルギー塩分調整食842円）で、2食以上の同時注文で1食24円（税抜）引きになるのは舞菜弁当・舞菜おかず・舞菜しっかりおかず・舞菜御膳の4コースのみです。kcal・塩分は公式の献立表サンプル（2026年3月の1週間）の範囲で、糖質・タンパク質は公表がないため「−」としています。</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-warm-border bg-white rounded-lg overflow-hidden">
              <thead className="bg-cream">
                <tr>
                  <th className="border-b border-warm-border px-3 py-2 text-left text-xs font-bold text-foreground">サービス</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">kcal</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">糖質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">タンパク質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">塩分(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">1食(円)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">nosh（ナッシュ）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">612-719</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://mitsuboshifarm.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">三ツ星ファーム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">25以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">711-927</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=W3533K.1.T697112.B1357443" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウェルネスダイニング</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">233-307（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-24（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-13（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">752-1,165</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://magokoro-care-shoku.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">まごころケア食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300以下（たんぱく調整食は300以上）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下（糖質制限食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10以下（たんぱく調整食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">394-426</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.watami-takushoku.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ワタミの宅食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">250-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-35以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-20以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.5-4.0以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">470-790</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://shokutakubin.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">食宅便</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">245-310</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-24</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0未満（ケア系）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">690-740</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">Muscle Deli</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350-750</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-75以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-50以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,109-1,557</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=G5087Q.1.X89994P.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ヨシケイ</a><img src="https://t.felmat.net/fmimp/G5087Q.X89994P.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">400以下（バランスミールのみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">430-920</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.coopdeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">コープデリ</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">229-496</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.2-3.8</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">464-842</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.pal-system.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">パルシステム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-25</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">580-720</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ナッシュclub（割引）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">492〜（最高ランク）</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://tsurukame-kitchen.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">つるかめキッチン</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">240-300</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">13</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">663-787</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://store.tavenal.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">FIT FOOD HOME</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">310-420</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">16-27</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">18-28</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.4-2.1</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,188-1,308</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://gofood.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">GOFOOD</a>（2025年6月30日にサービス終了）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">200-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-40</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">サービス終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-2">※表の値は、以下の日付に各社の公式サイトで再確認したものです（再確認できなかった値は、後述のとおり2026年5月時点の公開データのままです）。1食価格のMuscle Deli・FIT FOOD HOME・つるかめキッチンは2026年10月14日に再確認しました（Muscle Deliは4プランの単品価格（税込）÷食数（LEAN 15食〜GAIN 5食）、FIT FOOD HOMEは1人前の単品価格（税込1,188円・角煮など一部1,308円。10個まとめ割は1,129円〜）、つるかめキッチンは定期コースの税込価格÷食数（送料無料・バランス栄養御膳21食663円〜たんぱく＆塩分制限7食787円））。栄養値は2026年10月14日に再確認しました（noshは公式基準「糖質30g・塩分2.5g以下」と公式メニュー一覧の主菜88品、まごころケア食は全6コースの基準（健康バランス300kcal以下・カロリー調整240kcal±10%ほか。たんぱく調整食のみ300kcal以上）、ワタミの宅食は各商品の基準（熱量250〜500kcal基準・糖質は手鞠20g/おかず30g/ダブル35g以下・食塩相当量1.5〜4.0g以下）、Muscle Deliは4プランの基準（LOW CARB〜GAIN）、つるかめキッチンは5コースの基準（糖質15g以下は糖質制限気づかい御膳）、FIT FOOD HOMEは公式ストアの主菜19品（複数人前のパックを除く））。2026年10月15日には、ウェルネスダイニングの糖質・たんぱく質（各コースの公式公表の平均値の範囲。基準があるのは糖質＆カロリー制限の糖質15g以下、たんぱく＆塩分調整のたんぱく質10g以下、脂質制限の糖質27g以下・たんぱく質9g以上。厳選栄養バランスは糖質の公表なし）と塩分（6コースの基準：2.0〜2.5g以下）、まごころケア食の塩分（6コースの基準。健康バランス・カロリー調整は2.5g以下、ほかは2.0g以下）を再確認しました。2026年10月16日に公式サイト（6コースの商品ページの栄養表示）で再確認したところ、まごころケア食は1食あたりの平均値を公表しておらず、コース別の基準のみを公表しています。糖質の基準があるのは糖質制限食（15g以下）、たんぱく質の基準があるのはたんぱく調整食（10g以下）のみで、ほかのコースは公表がないため、この2つのみをコース名付きで記載しています（以前の「30-40」「15-20」は公式で確認できない値のため削除しました）。食宅便の塩分の基準はケア系（塩分&カロリーケア・たんぱくケア）の2.0g未満のみで、おまかせコースには基準がありません（10月15日掲載の7品で1.5〜2.4g）。食宅便の糖質（公式の基準は低糖質セレクトの糖質10g以下のみ）、Muscle Deliの塩分、つるかめキッチンのたんぱく質、パルシステム・GOFOODの栄養値は公式で確認できず、5月時点の値のままです。2026年10月19日には、食宅便のkcal・たんぱく質を公式の定期便メニュー一覧（6コース・39品の栄養成分。kcalの基準を公表しているコースはなく、たんぱく質の基準はたんぱくケアの10.2g程度のみ）の最小〜最大に、ワタミの宅食のたんぱく質を各商品の公表値（まごころおかず15g基準・ワタミdeおいしい健康16.2g以上・まごころダブル20g以上。まごころ御膳・まごころ手鞠・まごころ小箱は公表なし）に更新しました。ワタミの宅食の1食価格は2026年10月13日に再確認しました（冷蔵7商品の5日間コースで宅配料込み470〜790円）。食宅便とまごころケア食の1食価格は2026年10月12日に再確認しました（食宅便は7食セット690〜740円、まごころケア食はお得便394〜426円、いずれも送料別）。三ツ星ファームの行は2026年10月9日に再確認し、kcal・糖質・タンパク質を三ツ星基準に、価格を通常の定期便の1食単価に更新しました。塩分は公式に基準の記載が見当たらないため「−」としています。nosh・ナッシュclub・ウェルネスダイニングの価格は2026年10月10日に再確認しました。noshは公式表記の1食単価、ウェルネスダイニングは全6コース・7〜21食の税込価格÷食数で算出し、塩分は各コースの公式基準に更新しています。ウェルネスダイニングのkcalは2026年12月24日に、各コースの公式公表の平均値の範囲（脂質制限は300kcal以下の基準のみ）に更新しました。2026年10月21日には、noshの1食価格（6食719円〜12食612円）、ナッシュclubの最安価格（税込492円）、公式メニュー一覧の主菜85品のkcal・タンパク質（中央50%：259〜396kcal・13.6〜19.3g）を再確認し、表の値と一致しています。最新情報は各公式サイトでご確認ください。</p>
        </section>

                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
