import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "GREEN SPOON(グリーンスプーン)の口コミ・評判は？まずいって本当？良い・悪い評価を出典付きで中立検証【2026年12月】";
const ARTICLE_DESCRIPTION =
  "GREEN SPOON(グリーンスプーン)は「まずい」？公開レビューでは不満は一部メニューと薄味・加熱ムラが中心。定期の初回1食724円〜・送料1,089円、デリ弁当37品の量、返品・解約の締切、年末年始の休業、続けると付く特典を2026年12月28日に公式で確認。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/green-spoon-kuchikomi/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "GREEN SPOON 口コミ, グリーンスプーン 口コミ, グリーンスプーン 評判, GREEN SPOON まずい, グリーンスプーン まずい, GREEN SPOON 料金, グリーンスプーン 値段, 宅配食 口コミ, スープ 宅配",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-07-04T00:00:00+09:00",
    modifiedTime: "2026-12-28T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "GREEN SPOONに注文回数の縛りはある？1回だけ試せる？",
    answer:
      "頼めます。公式サイトは「1回だけのお試しOK！注文回数縛りなし」とし、公式FAQでは「定期購入1回目のお届け後、停止や解約が可能」と案内しています。ただし初回分は注文確定後の解約・キャンセル不可で、2回目の発送を止めるには次回お届け日の4〜8日前（地域により異なる変更締切日）までに手続きが必要です（公式トップ・特定商取引法に基づく表示・2026年12月28日確認）。",
  },
  {
    question: "GREEN SPOONは注文してから何日で届く？お届けの間隔は？",
    answer:
      "初回は注文から最短4日程度です（公式トップのFAQ）。特定商取引法に基づく表示では、代金決済日の翌々日を起点に最短4日後以降で受取日を指定できるとしています。2回目以降は選んだ頻度で届き、公式マガジン（2026年12月24日更新）では間隔は毎週・2週・3週・4週ごとから選べ、マイページで変更できると案内しています。2回目以降の代金は、変更締切日の翌日に決済されます（いずれも2026年12月28日確認）。",
  },
  {
    question: "届いた商品を返品できる？受け取れなかったら？",
    answer:
      "冷凍食品のため、自己都合の返品・交換はできません。締切までにスキップ・停止・解約をしなかった場合や、受け取りの遅れ・受け取り拒否で返送された場合も同じで、返送された商品は再配送されません。解凍・品質不良・パッケージ破損・数量不足などの不備は、連絡すれば交換か返金の案内があります（受け取りから7日以上たった場合などは対象外）（特定商取引法に基づく表示・2026年12月28日確認）。",
  },
  {
    question: "GREEN SPOONに解約料・違約金はかかる？",
    answer:
      "通常の定期便は、回数の約束も、停止・解約の違約金もありません（公式トップの注記・2026年12月28日確認）。ただし「14ヶ月で140食」を約束して割引を受ける特別プランは別です。お得に継続プランは、途中解約や140食に届かなかった場合に8,000円（税込）のプラン解約手数料、冷凍庫プレゼントプランは同じ場合に冷凍庫を17,800円（税込）で買い取る条件です（各プランの公式ページ・2026年12月28日確認）。どちらの特別プランも、継続特典プログラム「YASAI TABEYO PROGRAM」の割引と併用でき、合わせて10%の割引になると案内されています。解約の手順は「GREEN SPOONの解約方法」の記事にまとめています。",
  },
  {
    question: "GREEN SPOONのスムージーを作るのに必要なものは？",
    answer:
      "ミキサーかハンドブレンダーと、水などの水分です。届くのは凍った具材で、水分を加えて撹拌して作ります（公式の商品ページに「調理におすすめの水分」の記載あり）。どちらの器具もない場合は作れません。器具の条件や水分量は「GREEN SPOONのスムージー」の記事で公式FAQをもとに整理しています。",
  },
  {
    question: "GREEN SPOONの食材は国産？中国産は使っている？",
    answer:
      "中国産の原材料を使う商品があります。当サイトが2026年12月30日に公式の商品ページ131件の原材料欄を集計したところ、中国の表記がある商品は46件で、スムージーは0件でした。カテゴリ別の内訳は「GREEN SPOONは中国産？」の記事をご覧ください。",
  },
  {
    question: "GREEN SPOONの送料はいくら？",
    answer:
      "2025年9月の改定以降、北海道・沖縄を除く全国は全プラン一律税込1,089円です（北海道はS・M BOX税込1,573円/L BOX税込1,859円、沖縄はS・M税込2,541円/L税込3,289円）。送料は毎回かかるため、1回あたりの注文数を増やして配送回数を減らすと実質単価を抑えられます。最新の送料は公式サイトでご確認ください。",
  },
  {
    question: "GREEN SPOONは添加物を使っていない？",
    answer:
      "GREEN SPOONは独自ガイドライン「GREEN PROMISE」に基づき、保存料・甘味料・着色料・発色剤・漂白剤といった特定の添加物を使用しない方針を公表しています。また、HACCPやFSSC22000/JFS-B認証を取得した工場で製造されています。詳細な基準は公式サイトの記載をご確認ください。",
  },
  {
    question: "GREEN SPOONで苦手な食材や辛いメニューを避けられる？",
    answer:
      "避けやすくできます。公式マガジンによると「ニガテを登録」という設定があり、苦手な食材やメニュー、避けたい辛さを登録すると、次回以降に自動で選ばれる商品に反映されます。届くメニューは変更締切日までなら自分で選び直せます。アレルギーがある場合は登録だけに頼らず、各商品ページの原材料を確かめてください（2026年12月28日確認）。",
  },
  {
    question: "年末年始もGREEN SPOONは届く？",
    answer:
      "公式のお知らせ（2026年12月27日）では、2026年12月29日（火）〜2027年1月3日（日）が休業です。休業中の問い合わせには1月4日（月）から順に対応するとしています。配送を止めるという記載はありませんが、荷物の増加や渋滞で全国的に届くのが遅れる可能性があると案内されています。配送状況は、発送完了メールにある送り状番号を使って配送会社のサイトで確認できます（2026年12月28日確認）。",
  },
  {
    question: "GREEN SPOONにご飯（主食）は付く？",
    answer:
      "メインディッシュやデリ弁当はおかず中心の構成で、白ご飯は基本的に付きません（ライス&パスタカテゴリを除く）。別売でオーツ麦ブレッドやおにぎりの主食セットが用意されています。1食で満腹感を求める場合は、主食を別途用意するか、ライス&パスタ系メニューを組み合わせるのがおすすめです。",
  },
  {
    question: "GREEN SPOONのメニューカテゴリは？",
    answer:
      "デリ弁当・メインディッシュ・ライス&パスタ・スープ・サラダ・スムージーの6カテゴリで、公式サイトでは「全80種以上のメニュー」と案内されています（トップの定期プラン欄は「全40種以上」、公式マガジンの記事（2026年12月24日更新）は「100種類以上（2026年12月時点）」と、ページにより表記が異なります。2026年12月28日確認）。管理栄養士が栄養の組み合わせを考えたオリジナルレシピで、120種類以上の素材が使われています。",
  },
];

/* ---------- Helper Components ---------- */

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-accent transition-colors">
            ホーム
          </Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">GREEN SPOONの口コミ・評判</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "GREEN SPOON(グリーンスプーン)とは？基本情報まとめ" },
    { id: "good-reviews", label: "GREEN SPOONの良い口コミ・評判（出典付き）" },
    { id: "bad-reviews", label: "GREEN SPOONの悪い口コミ・評判（出典付き）" },
    { id: "mazui", label: "GREEN SPOONはまずい？味の評判を検証" },
    { id: "merits", label: "口コミから分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット4つ" },
    { id: "price", label: "GREEN SPOONの料金・送料・届け方と解約のルール" },
    { id: "recommend", label: "おすすめな人・おすすめしない人" },
    { id: "comparison", label: "nosh・三ツ星ファームとの簡易比較" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav
      aria-label="目次"
      className="bg-cream border border-warm-border rounded-xl p-5 mb-10"
    >
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="text-accent hover:text-accent-dark transition-colors"
            >
              {i + 1}. {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (
              <th
                key={h}
                className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}
                >
                  {cell}
                </td>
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
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">
        {answer}
      </div>
    </details>
  );
}

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20"
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">
      {children}
    </h3>
  );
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
    title: "野菜がゴロゴロで食べ応えがある・健康的",
    reviews: [
      {
        text: "ゴロゴロとたっぷり入った野菜がとてもうれしいです。食べ応えがあり、メインのおかずとしてしっかりと活躍しました。",
        meta: "OZmall編集部の実食レビュー",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40172/",
      },
      {
        text: "今のところ2種類食べて割とおいしいし野菜ゴロゴロしてる感じも健康的でいい。",
        meta: "宅食レビューブログ掲載のX（旧Twitter）投稿",
        sourceName: "日仏家族の宅食レビュー",
        sourceUrl: "https://takushoku-repo.com/greenspoon/",
      },
      {
        text: "風邪をひいたとき、冷凍庫にグリーンスプーンの野菜スープがあって大変幸せな気持ちに…",
        meta: "宅食レビューブログ掲載のX（旧Twitter）投稿",
        sourceName: "日仏家族の宅食レビュー",
        sourceUrl: "https://takushoku-repo.com/greenspoon/",
      },
    ],
  },
  {
    title: "味が本格的・見た目がおしゃれで気分が上がる",
    reviews: [
      {
        text: "ハンバーグは肉汁がジューシーでお肉がおいしい！ 最近の冷凍弁当にありがちな「つくね感」はないです。",
        meta: "40社実食ブログのレビュー",
        sourceName: "日仏家族の宅食レビュー",
        sourceUrl: "https://takushoku-repo.com/greenspoon/",
      },
      {
        text: "新登場のメインディッシュシリーズはどれも色鮮やかで見栄えが良く、味も本格的で非常に美味しいです",
        meta: "実食レビュー",
        sourceName: "LIVING SUPPLY（フードサプライ運営）",
        sourceUrl: "https://www.foodsupply.co.jp/media/green-spoon",
      },
      {
        text: "おしゃれなパッケージで、冷凍庫を開けるたびに「今日はどれにしようかな」と気分が盛り上がります。",
        meta: "OZmall編集部の実食レビュー",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40172/",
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
    title: "値段が高め・コスパ重視には向かない",
    reviews: [
      {
        text: "割引率が最も高い20食プランでも、1食あたりの通常価格は811円。（略）金額重視の人にはミスマッチ。",
        meta: "OZmall編集部の実食レビュー",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40172/",
      },
      {
        text: "おかず1品のみの提供で副菜がつかないため、1食トータルで考えるとボリューム・コスパはやや控えめ",
        meta: "料理家による8品実食レビュー",
        sourceName: "meal-navi",
        sourceUrl: "https://meal-navi.com/green-spoon-review/",
      },
    ],
    comment:
      "GREEN SPOONは1食税込724円〜（定期L BOX）と、冷凍宅配食の中では中〜高価格帯です。副菜付きの「弁当型」ではなく、ゴロゴロ野菜のおかず・スープ1品型が中心なので、価格を「1食の完成度」で見るか「野菜量と素材品質」で見るかで評価が変わります。食費最優先なら低価格帯サービスの方が向いています。",
  },
  {
    title: "量が控えめ・がっつり派には物足りない",
    reviews: [
      {
        text: "1食あたりの量が200～250g程度と控えめ。食べ盛りの10代やガッツリ食べたい人には物足りないと感じられる可能性が。",
        meta: "OZmall編集部の実食レビュー",
        sourceName: "OZmall",
        sourceUrl: "https://www.ozmall.co.jp/healthcare/food/article/40172/",
      },
    ],
    comment:
      "主食が付かないメニューが中心のため、成人男性や食べ盛りの世代は主食セット（オーツ麦ブレッド・おにぎり）やご飯を組み合わせる前提で考えましょう。逆に、軽めの夕食や置き換えを狙う人にはちょうど良い量という評価もあります。",
  },
  {
    title: "冷凍庫のスペースを取る",
    reviews: [
      {
        text: "一人暮らし用の冷蔵庫なら8食分と主食セットだけでも半分程度はスペースを取る",
        meta: "実食レビュー",
        sourceName: "LIVING SUPPLY（フードサプライ運営）",
        sourceUrl: "https://www.foodsupply.co.jp/media/green-spoon",
      },
    ],
    comment:
      "パウチ型（スープ・スムージー）は比較的かさばりにくいものの、8食以上をまとめて受け取ると小型冷凍庫では圧迫感があります。冷凍庫が小さい場合は、S BOX（8食）から始めて収納量を確認するのが安全です。",
  },
];

/* ---------- Page Component ---------- */

export default function GreenSpoonKuchikomiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-07-04T00:00:00+09:00",
    dateModified: "2026-12-28T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: {
      "@type": "Organization",
      name: "宅食びより",
      url: "https://takushoku-biyori.com",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: "https://takushoku-biyori.com/",
      },
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      {
        "@type": "ListItem",
        position: 3,
        name: "GREEN SPOONの口コミ・評判",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-eiyou.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-eiyou-m.webp)" }}>
        <Breadcrumbs />

        {/* Title */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
              口コミ・評判
            </span>
            <span className="text-[10px] text-gray-400">PR掲載も含みます</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
            {ARTICLE_TITLE}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-07-04">公開: 2026年7月4日</time>
            <time dateTime="2026-12-28">更新: 2026年12月28日（年末年始の休業・継続特典・苦手な食材の登録を追記し、料金・送料・返品と解約のルールを公式で再確認）</time>
            <span>
              編集:{" "}
              <Link href="/editorial/" className="text-accent hover:underline">
                宅食びより編集部
              </Link>{" "}
              /{" "}
              <Link href="/author/" className="text-accent hover:underline">
                編集部メンバー
              </Link>
            </span>
          </div>
        </header>
        </div>{/* /subhead */}

        {/* 「まずい」への答え（11/14 追加） */}
        <section className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-2">結論：「まずい」は一部メニューと薄味・加熱ムラへの声で、全体を否定する声は少数でした</p>
          <p className="text-sm leading-relaxed mb-4">
            公開されているレビューで「まずい」に触れた箇所を原文で確認しました（2026年11月14日）。当サイトは実食していません。
          </p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left whitespace-nowrap">出典</th>
                  <th className="border border-warm-border px-3 py-2 text-left">原文</th>
                  <th className="border border-warm-border px-3 py-2 text-left">読み取れること</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-warm-border px-3 py-2 whitespace-nowrap"><a href="https://meal-navi.com/green-spoon-review/" target="_blank" rel="noopener noreferrer nofollow" className="underline">meal-navi</a>（料理家が8品を実食・2026年11月2日更新）</td>
                  <td className="border border-warm-border px-3 py-2">「悪い評価の中では「具材（野菜）が硬かった（生煮え）」、「味が薄い」という声が目立ちました。」</td>
                  <td className="border border-warm-border px-3 py-2">不満は硬さと薄味。同記事は追加加熱や水の量の調整を対処法に挙げています</td>
                </tr>
                <tr>
                  <td className="border border-warm-border px-3 py-2 whitespace-nowrap"><a href="https://www.foodsupply.co.jp/media/green-spoon" target="_blank" rel="noopener noreferrer nofollow" className="underline">フードサプライ</a>（2026年11月9日更新）</td>
                  <td className="border border-warm-border px-3 py-2">「美味しくないと感じた人の意見としては、カロリーが抑えられているヘルシーな料理になっていることもあり、味付けが薄いと感じたようです。」</td>
                  <td className="border border-warm-border px-3 py-2">悪い口コミの中心は「値段が高い」で、味は好みが分かれるという整理</td>
                </tr>
                <tr>
                  <td className="border border-warm-border px-3 py-2 whitespace-nowrap"><a href="https://ameblo.jp/kappameal/entry-12862203037.html" target="_blank" rel="noopener noreferrer nofollow" className="underline">かっぱごはん</a>（個人ブログ・2024年8月）</td>
                  <td className="border border-warm-border px-3 py-2">「初めて美味しくないを通り越してまずいと思ってしまいました」（太刀魚とブロッコリーのレモンバターソテー）</td>
                  <td className="border border-warm-border px-3 py-2">同じ筆者は肉系の商品には「大満足」と書いており、外れは魚の1品</td>
                </tr>
                <tr>
                  <td className="border border-warm-border px-3 py-2 whitespace-nowrap"><a href="https://green-spoon.jp/" target="_blank" rel="noopener noreferrer" className="underline">公式</a></td>
                  <td className="border border-warm-border px-3 py-2">管理栄養士監修のオリジナルレシピ。1食分の食材と調味料が個包装で届き、レンジ5分で完成。公式マガジンでは、濃い味付けに頼らず素材の味を引き出す設計だと説明（2026年12月24日更新）</td>
                  <td className="border border-warm-border px-3 py-2">薄味は狙って作られた味です。調味料が別に入っているため、加熱や混ぜ方で味のなじみ方も変わります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm leading-relaxed mb-2">
            料金は定期BOXの<strong>初回が1食810円（S・8食）／745円（M・12食）／724円（L・20食）</strong>で、2回目以降はカテゴリによって異なり、上限はS 963円・M 886円・L 852円です。定期の送料は全国一律1,089円（北海道・沖縄を除く）。いずれも税込です。
          </p>
          <p className="text-xs text-warm-gray">
            ※出典: 各記事の本文、GREEN SPOON公式トップページの注記（2026年11月14日確認・11月28日、12月8日、12月28日に再確認し同じ表記）。公式トップには、12月28日の時点でも初回価格以外のキャンペーン（割引率の表示など）は見当たりませんでした。詳しくは<a href="#mazui" className="text-accent underline">「まずい」の検証</a>へ。
          </p>
        </section>

        {/* Lead */}
        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「GREEN SPOON(グリーンスプーン)って実際どうなの？」「まずいって口コミは本当？」——ゴロゴロ野菜のスープやメインディッシュで人気の冷凍宅配食GREEN SPOON。2024年に江崎グリコのグループ入りし、コンビニ販売も始まるなど注目度が高まっています。
          </p>
          <p className="mb-3">
            この記事では、<strong>公開されている実在のレビュー記事を出典付きで整理</strong>し、GREEN SPOONの良い口コミ・悪い口コミの両方を中立に検証します。「まずい」と言われる理由についても解説します。
          </p>
          <p>
            さらに、<strong>料金体系・送料・メニューカテゴリ・無添加方針</strong>まで詳しく解説します。GREEN SPOONが自分に合うかどうか、この記事で判断できます。
          </p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">GREEN SPOONが向いている方</p>
          <p className="text-sm leading-relaxed mb-4">
            GREEN SPOONは、<strong>「野菜量と素材の質を重視して、健康的な食事を手軽に続けたい人」</strong>に向いた冷凍宅配食です。口コミでは「野菜ゴロゴロで食べ応えがある」「見た目がおしゃれで気分が上がる」という評価が目立つ一方、価格の高さ・量の控えめさ・冷凍庫スペースは注意点として挙がっています。「まずい」という声は一部メニューへの評価が中心で、感じ方には個人差があります（<a href="#mazui" className="text-accent underline">検証セクションへ</a>）。
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>ゴロゴロ野菜で食べ応え・彩りがある</li>
                <li>管理栄養士監修＋特定添加物不使用の方針</li>
                <li>スープ/サラダ/スムージー等カテゴリが豊富</li>
              </ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>1食税込724円〜＋送料で価格は高め</li>
                <li>おかず1品型が中心で主食は付かない</li>
                <li>まとめ買い前提で冷凍庫スペースが要る</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray mb-4">
            ※料金・送料・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。
          </p>
          <a
            href="https://t.felmat.net/fmcl?ak=T11644V.1.Q160106K.B1357443"
            target="_blank"
            rel="nofollow noopener sponsored"
            className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition"
          >
            GREEN SPOON公式サイトで最新の料金・メニューを見る →
          </a>
          <img src="https://t.felmat.net/fmimp/T11644V.Q160106K.B1357443" width={1} height={1} alt="" style={{ border: "none" }} />
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        {/* ===== 基本情報 ===== */}
        <SectionHeading id="about">GREEN SPOON(グリーンスプーン)とは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="greenspoon" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          GREEN SPOON(グリーンスプーン)は、株式会社Greenspoon（2019年設立・東京都渋谷区）が運営する冷凍宅配食サービスです。パーソナルスムージーからスタートし、現在は<strong>デリ弁当・メインディッシュ・ライス&パスタ・スープ・サラダ・スムージーの6カテゴリ</strong>を展開。2024年6月に江崎グリコのグループ入りし（累計会員数15万人突破・当時の公式発表）、2025年11月にはセブン-イレブン約300店でのスープ販売も始まりました。
        </p>

        <SubHeading>GREEN SPOONの基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社Greenspoon（2019年設立・江崎グリコのグループ会社）"],
            ["サービス形態", "冷凍宅配食（サブスク・回数縛りなし）"],
            ["カテゴリ", "デリ弁当 / メインディッシュ / ライス&パスタ / スープ / サラダ / スムージー"],
            ["メニュー数", "全80種以上（公式表記に幅あり）・素材120種類以上"],
            ["監修", "管理栄養士監修のオリジナルレシピ"],
            ["添加物", "独自基準で保存料・甘味料・着色料・発色剤・漂白剤 不使用"],
            ["調理", "電子レンジ約5分（メニューによる）"],
            ["解約", "回数縛りなし・1回だけのお試しOK。初回分はキャンセル不可、2回目以降は次回お届け日の4〜8日前（地域別）までにマイページ等で手続き"],
            ["支払い", "クレジットカード・Amazon Pay・NP後払い・楽天ペイ"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式サイト・特定商取引法に基づく表示・運営会社サイト（2026年10月10日確認。支払い方法・解約条件は2026年12月8日と12月28日に特定商取引法に基づく表示で再確認し同じ）。江崎グリコのグループ入り・会員数・セブン-イレブン販売は2026年7月時点の確認です。
        </p>

        <SubHeading>料金プラン概要（定期BOX）</SubHeading>
        <ComparisonTable
          headers={["プラン", "食数", "初回の1食（全カテゴリ・税込）", "2回目以降の1食（カテゴリ別・税込）"]}
          rows={[
            ["S BOX", "8食", "810円", "〜963円"],
            ["M BOX", "12食", "745円", "〜886円"],
            ["L BOX", "20食", "724円", "〜852円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          定期プランは<strong>注文数が増えるほど1食単価が下がる仕組み</strong>で、2回目以降は8〜28食の範囲で自由に変更できます。公式トップの注記では、上の810円・745円・724円は<strong>初回の1食価格（カテゴリにかかわらず同額）</strong>で、2回目以降の通常価格はカテゴリによって異なり、上限はS BOX 963円・M BOX 886円・L BOX 852円（いずれも税込）です（2026年11月14日確認・12月8日と12月28日に再確認し同じ）。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式サイトの定期プラン料金データ（2026年10月10日確認・税込）とトップページの価格注記（2026年11月14日確認）。S BOXは8〜11食、M BOXは12〜19食、L BOXは20〜28食の範囲で、食数に応じてBOXが決まります。カテゴリごとの単品価格・最新のキャンペーンは公式サイトでご確認ください。
        </p>

        <SubHeading>デリ弁当（DELI BENTO）の中身・量・容器</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          デリ弁当は2025年12月19日に発売された、<strong>メイン・サイド・温野菜サラダの3つを1食にまとめた冷凍弁当</strong>です（公式の発売ページ）。ほかのカテゴリがパウチで届くのに対し、デリ弁当だけは<strong>モールド容器（横約20cm×縦約15cm×高さ約4cm）</strong>で届きます（公式FAQ）。白いご飯は入っておらず、サイドに大麦やマカロニを使う品があります。
        </p>
        <ComparisonTable
          headers={["項目", "デリ弁当（公式の表示）"]}
          rows={[
            ["構成", "メイン＋サイド＋温野菜サラダ（5種の野菜・ハーブソルト）"],
            ["品数", "37品（2026年12月28日 公式のデリ弁当一覧）"],
            ["1食の重さ", "210〜296g（中央値233g）"],
            ["エネルギー", "160〜416kcal（中央値270kcal）"],
            ["食塩相当量", "1.4〜3.3g（中央値2.0g）"],
            ["容器", "モールド容器 約20×15×4cm（パウチは約15×20.8×厚み4cm、ハンバーグのパウチは縦が約23.8cm）"],
            ["価格", "初回はカテゴリにかかわらず1食810円（S）／745円（M）／724円（L）。2回目以降はカテゴリ別（上限はS 963円・M 886円・L 852円）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※重さ・エネルギー・食塩相当量は、公式の商品ページの栄養成分表示（推定値）を当サイトが集計した値です（2026年12月18日に37品すべての商品ページを確認。12月28日の一覧も37品。12月16日発売の「香醋香る生姜とねぎの油淋鶏」は216g・267kcal・食塩1.6g）。容器サイズは公式トップのFAQと公式マガジン、価格は公式トップの注記（いずれも2026年12月28日確認・税込）。デリ弁当だけの2回目以降の価格は公式トップに個別の表示がないため、注文画面でご確認ください。
        </p>
        <p className="text-sm mb-6 leading-relaxed">
          メニューは毎月入れ替わります。公式のお知らせでは2026年8月〜11月に毎月「新メニュー発売」、12月2日には数量限定メニュー、11月18日にはプレミアムシリーズ「THE DISH」第3弾の発売が告知されています。12月16日にはスープ2品・メインディッシュ2品・デリ弁当1品の計5品が加わりました。公式は、同じメニューでもメインディッシュとデリ弁当では原材料の一部と商品名が異なるため、アレルギーがある場合は各商品ページで原材料を確かめるよう案内しています（2026年12月28日確認）。
        </p>

        <SubHeading>GREEN SPOONの3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            {
              title: "ゴロゴロ野菜×管理栄養士監修のレシピ",
              text: "公式サイトによると「カラダにいい栄養の組み合わせを管理栄養士がとことん考え抜いたオリジナルレシピ」で、急速冷凍した120種類以上の素材を使用しています。一般的な冷凍弁当と比べて野菜の存在感が強く、「野菜不足の解消」を軸に選ばれています。",
            },
            {
              title: "特定添加物不使用の「GREEN PROMISE」",
              text: "独自ガイドラインに基づき、保存料・甘味料・着色料・発色剤・漂白剤を使用しない方針を公表しています。HACCP・FSSC22000/JFS-B認証工場での製造など、素材と製造品質へのこだわりが明確です。",
            },
            {
              title: "弁当型に縛られない6カテゴリ構成",
              text: "「今日はスープだけ」「朝はスムージー」など、弁当型サービスではできない使い方が可能です。デリ弁当・メインディッシュからサラダ・スムージーまで、生活シーンに合わせて組み合わせられるのが独自の強みです。",
            },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== 良い口コミ ===== */}
        <SectionHeading id="good-reviews">GREEN SPOONの良い口コミ・評判（出典付き）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          公開されている第三者メディアの実食レビューから、良い評判を出典付きで紹介します（引用は原文ママ。省略箇所は「（略）」で明示）。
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

        {/* ===== 悪い口コミ ===== */}
        <SectionHeading id="bad-reviews">GREEN SPOONの悪い口コミ・評判（出典付き）</SectionHeading>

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

        {/* ===== まずい検証 ===== */}
        <SectionHeading id="mazui">GREEN SPOONはまずい？味の評判を検証</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">
          「GREEN SPOON まずい」と検索されることがあります。公開レビューを確認すると、<strong>「まずい」という強い評価は一部メニューに対するもので、全体評価はおおむね良好</strong>という構図でした。実例で検証します。
        </p>

        <SubHeading>「まずい」と言われる主な理由3つ</SubHeading>
        <div className="space-y-3 mb-6">
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">1. メニューによる当たり外れ（特に魚系の一部）</p>
            <p className="mb-1.5">
              1年以上利用しているブロガーは、魚系メニュー「太刀魚とブロッコリーのレモンバターソテー」について「初めて美味しくないを通り越してまずいと思ってしまいました」と率直に書いています。ただし同じ筆者は直後に「あくまで、私の味覚なので（略）合わなかっただけかもしれません」と留保し、<strong>通常のメニューは「冷凍されていたことを一瞬にして忘れてしまうような美味しさ」</strong>と評価しています。つまり「まずい」は特定メニューの外れ体験でした。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://ameblo.jp/kappameal/entry-12862203037.html"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                Amebaブログ「かっぱごはん」
              </a>
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">2. 素材活かしの薄味設計が濃い味好みに合わない</p>
            <p className="mb-1.5">
              「味つけが薄めなので好みが分かれるかも」（LIVING SUPPLYの口コミまとめ）という指摘があります。特定添加物不使用・素材重視の設計のため、濃い味・ジャンクな味を期待すると物足りなく感じる可能性があります。エスニック系など個性的な味付けのメニューも、好みが分かれる要素です。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://www.foodsupply.co.jp/media/green-spoon"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                LIVING SUPPLY
              </a>
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">3. 電子レンジの加熱ムラ</p>
            <p className="mb-1.5">
              料理家による8品実食レビュー（meal-navi）は、スープの調味料のかたまりが具材になじまない加熱ムラが「味が薄い」と感じる一因になると指摘しています。利用者からも「美味しいのとまずいのの差が激しいんだけど、（略）鍋に水分追加して煮るか、炊飯器で調理モードでほっておくとすっごく美味くなった」（meal-navi掲載のX投稿）と、<strong>加熱方法の工夫で改善した</strong>報告があります。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://meal-navi.com/green-spoon-review/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                meal-navi
              </a>
            </p>
          </div>
        </div>

        <SubHeading>一方で「美味しい」という評価も多い</SubHeading>
        <div className="space-y-2 mb-6">
          <SourcedReview
            review={{
              text: "味付けは確かにあっさり目になっていますが、ヘルシーで食べやすく、決して薄いとは感じませんでした",
              meta: "実食レビュー",
              sourceName: "LIVING SUPPLY（フードサプライ運営）",
              sourceUrl: "https://www.foodsupply.co.jp/media/green-spoon",
            }}
            tone="good"
          />
          <SourcedReview
            review={{
              text: "これまで40社の冷凍弁当を食べてきた自分たちもちょっと感動するレベル。",
              meta: "40社実食ブログのレビュー",
              sourceName: "日仏家族の宅食レビュー",
              sourceUrl: "https://takushoku-repo.com/greenspoon/",
            }}
            tone="good"
          />
        </div>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">編集部の見解：「まずい」は①一部メニュー②薄味の好み③加熱ムラの3因に分解できる</p>
          <p>
            強い酷評は特定メニュー（魚系など）への外れ体験が中心で、同じレビュアーが他メニューを高く評価しているケースが目立ちます。<strong>濃い味・大盛り志向の人には合いにくい</strong>一方、素材の味・野菜量を重視する人の満足度は高い傾向です。スープ系は加熱後によく混ぜる・鍋で温めるなどの工夫でムラが解消できるというレビューもあるため、初回は評判の良い定番メニューから試すのが失敗しにくい方法です。
          </p>
        </div>

        {/* ===== メリット ===== */}
        <SectionHeading id="merits">口コミから分かるメリット5つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          口コミや公開情報から見えてくるGREEN SPOONのメリットを5つにまとめました。
        </p>

        {[
          {
            num: 1,
            title: "野菜量の多さは冷凍宅配食でも屈指",
            text: "「ゴロゴロとたっぷり入った野菜」（OZmall）という評価に代表される通り、野菜の存在感が最大の強みです。急速冷凍した素材を使い、一般的な冷凍弁当で不足しがちな野菜をしっかり摂れる設計です。野菜不足を自覚している一人暮らし・共働き世帯に選ばれています。",
          },
          {
            num: 2,
            title: "特定添加物不使用×認証工場製造の安心感",
            text: "保存料・甘味料・着色料・発色剤・漂白剤を使わない独自基準「GREEN PROMISE」を公表し、HACCP・FSSC22000/JFS-B認証工場で製造しています。素材や添加物が気になる人にとって、方針が明文化されているのは選びやすいポイントです。",
          },
          {
            num: 3,
            title: "スープ・スムージーなど使い方の自由度が高い",
            text: "弁当型に限定されず、「夜はメインディッシュ、朝はスムージー、小腹にスープ」という使い分けが可能です。「風邪をひいたとき、冷凍庫にグリーンスプーンの野菜スープがあって大変幸せな気持ちに」（掲載X投稿）のように、体調が悪い時の備えとしても評価されています。",
          },
          {
            num: 4,
            title: "見た目・パッケージの楽しさで続けやすい",
            text: "「冷凍庫を開けるたびに『今日はどれにしようかな』と気分が盛り上がります」（OZmall）という声の通り、デザイン性の高さは継続のモチベーションになります。健康食の「我慢感」が薄いのは、食事管理を続けたい人には実利です。",
          },
          {
            num: 5,
            title: "回数縛りなしで試しやすい",
            text: "公式サイトに「1回だけのお試しOK！注文回数縛りなし」と明記されており、初回BOXを受け取ってから継続を判断できます。初回の特典は時期により変わるため、公式サイトでご確認ください。",
          },
        ].map((merit) => (
          <div key={merit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
              {merit.num}
            </span>
            <div>
              <p className="font-bold text-sm mb-1">{merit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{merit.text}</p>
            </div>
          </div>
        ))}

        {/* ===== デメリット ===== */}
        <SectionHeading id="demerits">注意すべきデメリット4つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          メリットだけでなく、注意が必要な点もあわせてご説明します。
        </p>

        {[
          {
            num: 1,
            title: "価格は高め＋送料が毎回かかる",
            text: "1食税込724円〜（定期L BOX）に加え、送料が全国一律税込1,089円（北海道・沖縄除く・2025年9月改定）かかります。L BOX（20食）なら送料負担は1食あたり約54円に抑えられますが、少量注文だと割高です。「金額重視の人にはミスマッチ」（OZmall）という指摘は妥当で、コスパ優先ならまごころケア食などの低価格帯が向きます。",
          },
          {
            num: 2,
            title: "主食なし・おかず1品型なので満腹感は組み立て式",
            text: "副菜付き弁当型ではないため、1袋で「定食」にはなりません。ご飯やパンを足す、スープを組み合わせるなど、満腹感は自分で組み立てる必要があります。量を重視する男性は物足りなさを感じやすい点は口コミの通りです。",
          },
          {
            num: 3,
            title: "冷凍庫スペースの確保が必要",
            text: "「一人暮らし用の冷蔵庫なら8食分と主食セットだけでも半分程度はスペースを取る」（LIVING SUPPLY）という報告の通り、まとめ買いには冷凍庫の空きが必須です。最初はS BOX（8食）で収納感覚を確かめてから増やすのが現実的です。目安として、公式の冷凍庫プレゼントプランで贈られる家庭用冷凍庫（内容量31L）には「パウチのみの場合23食分」が入ると案内されています（公式・2026年12月28日確認）。",
          },
          {
            num: 4,
            title: "パウチ品はお皿に移して温める＝洗い物が出る",
            text: "公式の使い方は「お気に入りのお皿に入れてレンジでチン」で、電子レンジでは必ず耐熱容器を使うよう注記されています。デリ弁当以外はパウチで届くため、食べるたびに耐熱の器を1枚使い、洗う手間がかかります（公式トップ・2026年12月28日確認）。デリ弁当はモールド容器で届きます。",
          },
        ].map((demerit) => (
          <div key={demerit.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
              {demerit.num}
            </span>
            <div>
              <p className="font-bold text-sm mb-1">{demerit.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{demerit.text}</p>
            </div>
          </div>
        ))}

        {/* ===== 料金・送料 ===== */}
        <SectionHeading id="price">GREEN SPOONの料金・送料・届け方と解約のルール</SectionHeading>

        <SubHeading>定期プラン（BOX別・税込）</SubHeading>
        <ComparisonTable
          headers={["プラン", "食数", "初回の1食", "初回の送料込み1食あたり（全国・試算）"]}
          rows={[
            ["S BOX", "8食", "810円", "約946円"],
            ["M BOX", "12食", "745円", "約836円"],
            ["L BOX", "20食", "724円", "約778円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式トップの注記（2026年12月28日確認）。送料込み単価は全国送料（税込1,089円）で編集部が試算しています。2回目以降は8〜28食で変更可能で、1食価格はカテゴリによって異なります（上限 S 963円・M 886円・L 852円、2026年12月28日 公式トップで確認）。最新は公式サイトでご確認ください。
        </p>

        <SubHeading>送料（2025年9月改定後・税込）</SubHeading>
        <ComparisonTable
          headers={["地域", "S・M BOX", "L BOX"]}
          rows={[
            ["全国（北海道・沖縄除く）", "1,089円", "1,089円"],
            ["北海道", "1,573円", "1,859円"],
            ["沖縄", "2,541円", "3,289円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          <strong>送料のポイント：</strong>送料は注文ごとにかかるため、<strong>1回の食数を増やして配送回数を減らす</strong>のが実質単価を下げるコツです。L BOX（20食）なら送料負担は1食あたり約54円です。S BOX（8食）だと約136円になります。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式トップの注記「定期購入の場合は、送料は全国一律990円(税込1,089円) (北海道/沖縄を除く)」と「特定商取引法に基づく表示」の送料の範囲（税込1,089円〜3,289円）を2026年12月28日に確認しています。北海道・沖縄の内訳は2026年7月確認値です（公式FAQがアクセス制限で今回は閲覧できず）。最新の送料は注文画面でご確認ください。
        </p>

        <SubHeading>届くまでの日数・スキップ／停止／解約・返品のルール</SubHeading>
        <ComparisonTable
          headers={["項目", "公式の案内（2026年12月28日確認）"]}
          rows={[
            ["初回が届くまで", "注文から最短4日程度。代金決済日の翌々日を起点に、最短4日後以降で受取日を指定"],
            ["お届けの間隔", "毎週・2週・3週・4週ごとから選択（マイページで変更可）"],
            ["年末年始（2026〜2027年）", "12月29日（火）〜1月3日（日）は休業。この間の問い合わせは1月4日から順次対応。配送会社の荷物が増えるため、全国的に届くのが遅れる可能性があると案内"],
            ["2回目以降の決済", "変更締切日の翌日に決済"],
            ["変更締切日", "次回お届け日の4〜8日前（地域で異なる。自分の締切日はマイページで確認）"],
            ["スキップ・停止・再開・解約", "2回目以降はマイページやFAQから手続き（初回分は注文確定後の解約・キャンセル不可）"],
            ["解約の窓口", "マイページ → HELP → FAQ の「スキップ・停止・解約はこちらから」、または問い合わせフォーム（電話希望は折り返し）"],
            ["自己都合の返品", "不可。締切までに手続きしなかった・受け取り拒否などで返送された商品は再配送なし"],
            ["商品に不備があったとき", "解凍・品質不良・破損・数量不足は連絡で交換か返金（受け取りから7日以上たった場合などは対象外）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式トップの注記とFAQ、特定商取引法に基づく表示、公式マガジン「GREEN SPOONの口コミは本当？」（2026年12月24日更新）、年末年始の営業は<a href="https://green-spoon.jp/news/287" target="_blank" rel="noopener noreferrer" className="underline">公式のお知らせ</a>（2026年12月27日）。いずれも2026年12月28日に確認しました。解約の手順と画面の流れは<Link href="/articles/green-spoon-kaiyaku/" className="text-accent underline">GREEN SPOONの解約方法と締切</Link>にまとめています。
        </p>

        <h3 id="tokuten" className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent scroll-mt-20">続けると付く特典（YASAI TABEYO PROGRAM）</h3>
        <p className="text-sm mb-3 leading-relaxed">
          定期で頼んだ食数の累計に応じてランクが上がり、特典が付きます。割引が始まるのは<strong>累計80食から</strong>です。8食を4週ごとに頼む使い方だと10回目、20食なら4回目の注文で届く計算になります。数えられるのは定期の食数だけで、単品購入は入りません。
        </p>
        <ComparisonTable
          headers={["累計の食数", "ランク", "主な特典"]}
          rows={[
            ["1食〜", "Green Starter", "スタート（特典の案内なし）"],
            ["30食〜", "Green Booster", "オリジナルボウル（耐熱の深皿・レンジと食洗機可）"],
            ["80食〜", "Green Harvester", "オリジナルトートバッグ、定期の注文が毎回5%OFF、ギフトの購入も5%OFF"],
            ["200食〜", "Green Hero", "定期の注文ごとに好きなメニューを1食プレゼント、シークレットプレゼント、不定期のイベントへの招待"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: GREEN SPOON公式<a href="https://green-spoon.jp/yasai-tabeyo-program" target="_blank" rel="noopener noreferrer" className="underline">YASAI TABEYO PROGRAM</a>・公式マガジン「はじめてのGREEN SPOON。」（2026年12月24日更新）。いずれも2026年12月28日確認。注文回数は当サイトの計算です。
        </p>

        {/* ===== おすすめな人・おすすめしない人 ===== */}
        <SectionHeading id="recommend">おすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>GREEN SPOONがおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "野菜不足を手軽に解消したい人",
              "添加物・素材の質にこだわりたい人",
              "スープ・スムージーなど弁当以外の形も使いたい人",
              "食事の見た目・気分の上がる体験も重視する人",
              "軽めの夕食・置き換えで体調管理をしたい人",
              "回数縛りなしでまず1回試したい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>GREEN SPOONをおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "食費を最優先で抑えたい人 → まごころケア食などがおすすめ",
              "ご飯付き・副菜付きの「1食完結型」が欲しい人 → nosh・食宅便がおすすめ",
              "がっつりボリューム重視の人",
              "濃い味・こってり系が好きな人",
              "冷凍庫のスペースに余裕がない人",
              "北海道・沖縄在住で送料負担を抑えたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">&#10007;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== 簡易比較 ===== */}
        <SectionHeading id="comparison">nosh・三ツ星ファームとの簡易比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          GREEN SPOONと人気の冷凍宅配弁当2社を比較しました。詳しくは
          <Link
            href="/articles/nosh-reviews/"
            className="text-accent hover:text-accent-dark underline"
          >
            noshの口コミ・評判
          </Link>
          もあわせてご覧ください。
        </p>

        <ComparisonTable
          headers={["項目", "GREEN SPOON", "nosh", "三ツ星ファーム"]}
          rows={[
            ["1食あたり最安（税込）", "724円〜（定期L BOX）", "612円〜", "711円〜"],
            ["形態", "おかず/スープ/スムージー等1品型", "副菜付き弁当型", "副菜付き弁当型"],
            ["強み", "野菜量・素材・無添加方針", "低糖質設計・アプリ・自由度", "味のクオリティ"],
            ["主食", "なし（主食セット別売）", "なし", "なし"],
            ["送料（全国・税込）", "1,089円（北海道・沖縄除く）", "地域別1,023円〜（2026年10月10日確認）", "990円"],
            ["回数縛り", "なし", "なし", "プランによる"],
            ["向いている人", "野菜・素材重視", "手軽さ・食事管理", "味重視"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※各社公式サイトの公開情報をもとに編集部が作成しています（GREEN SPOONは2026年10月10日、nosh・三ツ星ファームの料金は2026年10月9日、それ以外は2026年7月時点の確認）。最新情報は各公式サイトでご確認ください。
        </p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>
        <p className="text-sm mb-6 leading-relaxed">
          くわしくは <Link href="/articles/green-spoon-kaiyaku/" className="text-accent underline">GREEN SPOONの解約方法と締切</Link>・<Link href="/articles/green-spoon-smoothie/" className="text-accent underline">スムージー全13種と作り方</Link>・<Link href="/articles/green-spoon-chugokusan/" className="text-accent underline">中国産の表記がある商品の集計</Link> をご覧ください。
        </p>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：GREEN SPOONはこんな人におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="text-sm leading-relaxed mb-4">
            GREEN SPOONは、<strong>「野菜量」「素材・無添加方針」「カテゴリの自由度」</strong>で独自の強みを持つ冷凍宅配食です。公開レビューでは「野菜ゴロゴロで食べ応えがある」「冷凍と思えない美味しさ」という評価が目立ち、江崎グリコグループ入り・コンビニ展開など事業面の信頼材料も揃っています。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            「まずい」という口コミは、一部メニューの当たり外れ・薄味設計・加熱ムラに分解でき、多くは加熱の工夫やメニュー選びで対処可能です。一方、<strong>価格の高さと主食なしの構成は事実</strong>なので、コスパ・ボリューム最優先の人には向きません。
          </p>
          <p className="text-sm leading-relaxed">
            回数縛りはないので、まずは最初のBOXを1回試し、野菜量と味が自分に合うかを確かめるのが失敗しない始め方です。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link
            href="/articles/nosh-reviews/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            nosh(ナッシュ)の口コミ・評判
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/tsukurioki-jp-kuchikomi/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            つくりおき.jpの口コミ・評判
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/diet-osusume/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            ダイエット向け宅配弁当のおすすめ
          </Link>
        </div>

        {/* Author info */}
        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">
              編
            </div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">
                宅配弁当・栄養食を専門とする編集チームです。公開情報や利用者の口コミをもとに、公平な比較情報の提供に努めます。
              </p>
            </div>
          </div>
        </div>

        {/* Related articles */}
        <div className="mt-10 bg-cream rounded-xl p-6">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/green-spoon-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの解約方法と締切</Link></li>
            <li><Link href="/articles/green-spoon-smoothie/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONのスムージー全13種のカロリーと料金</Link></li>
            <li><Link href="/articles/reitou-soup-takuhai/" className="text-accent hover:text-accent-dark transition-colors">冷凍スープの宅配の比較（GREEN SPOONのスープ18品の栄養成分）</Link></li>
            <li><Link href="/articles/green-spoon-chugokusan/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONは中国産？全128商品の原材料表示の集計</Link></li>
            <li><Link href="/articles/green-spoon-osusume-menu/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONのおすすめメニュー（栄養成分で目的別に整理）</Link></li>
            <li>
              <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                nosh(ナッシュ)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/tsukurioki-jp-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">
                つくりおき.jp(現ツクリオ)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】三ツ星ファームの口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                ダイエット向け宅配弁当のおすすめ
              </Link>
            </li>
            <li>
              <Link href="/articles/reitou-bento-eiyou-baransu/" className="text-accent hover:text-accent-dark transition-colors">
                冷凍弁当の栄養バランスの考え方
              </Link>
            </li>
            <li>
              <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年】一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5
              </Link>
            </li>
          </ul>
        </div>
              {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
