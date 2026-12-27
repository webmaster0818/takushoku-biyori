import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "nosh(ナッシュ)の口コミ・評判は？まずいって本当？良い・悪い評価を出典付きで中立検証【2026年12月最新】";
const ARTICLE_DESCRIPTION =
  "nosh(ナッシュ)は「まずい」って本当？良い・悪い口コミを出典付きで検証。料金（税込612円〜・club最安492円）と送料込み1食の目安、置き配不可・締切4〜5日前など受け取りと解約の注意点も公式で確認しました。【2026年12月更新】";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/nosh-reviews/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "nosh 口コミ, nosh 評判, ナッシュ 口コミ, ナッシュ 評判, nosh まずい, ナッシュ まずい, nosh 料金, nosh 送料, nosh メリット デメリット, 宅配弁当 口コミ",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-15T00:00:00+09:00",
    modifiedTime: "2026-12-28T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "noshの最低注文回数は？1回だけでも解約できる？",
    answer:
      "noshには最低注文回数の縛りはありません。初回1回だけ注文して解約することも可能です。解約はマイページから完了し、解約金・違約金はかかりません。なお、変更・スキップ・停止・解約はお届け予定日の4〜5日前（地域により異なる）が締切で、初回購入分はキャンセルできません（公式FAQ・2026年12月28日確認）。ただし、解約するとnosh clubのランクが失効するため、一時的に不要な場合は「スキップ」や「停止」を利用するのがおすすめです（公式サイトによると、スキップ・停止は何回行ってもランクは保持されます）。",
  },
  {
    question: "noshの賞味期限はどれくらい？",
    answer:
      "noshは冷凍でのお届けで、賞味期限は商品パッケージに記載されています（公式FAQでは製造から約6か月〜1年程度、短いものでも賞味期限まで1か月程度の余裕があるものをお届けすると案内されています）。冷凍保存（-18℃以下）が必要で、一度解凍したものは再冷凍せずその日のうちに食べきってください。冷凍庫にストックしておけば、忙しい日にいつでもすぐ食べられます。正確な期限は届いた商品の表示をご確認ください。",
  },
  {
    question: "noshの配送頻度は変更できる？",
    answer:
      "はい、1週間に1回・2週間に1回・3週間に1回のパターンから選べます。マイページからいつでも変更可能で、次回配送のスキップ（1回飛ばし）も簡単にできます。旅行や出張で不在の時はスキップを活用すれば、食材を無駄にすることがありません。",
  },
  {
    question: "noshはダイエットに効果がある？",
    answer:
      "noshの全メニューは糖質30g以下・塩分2.5g以下に設計されており、糖質を抑えた食事管理に向いています。ただし、noshはおかずのみ（ご飯なし）なので、主食を別途用意する必要があります。ダイエット目的なら、ご飯の量を少なめにするなど主食で調整すると管理しやすくなります。食事管理に加えて適度な運動を取り入れることが大切です。効果には個人差があるため、体調に合わせて利用してください。",
  },
  {
    question: "noshはお試しで1回だけ頼める？",
    answer:
      "noshにお試しプランはなく、定期購入のみのサービスです（公式FAQ「お試しについて」）。ただし継続回数の縛りや解約金はないため、1回目が届いたあと、次回お届け予定日の4〜5日前（地域で異なる）までにマイページで停止または解約すれば、実質1回だけの利用にできます。初回分はキャンセルできない点と、停止すると保有クーポン（2回目1,000円・3回目500円OFF）が無効になる点に注意してください（2026年12月8日確認）。",
  },
  {
    question: "noshは置き配や宅配ボックスで受け取れる？",
    answer:
      "受け取れません。公式FAQでは、クール便（冷凍）で届けるため置き配・宅配ボックスへの配送には対応しておらず、対面での受け取りが必要と案内されています。不在時は不在連絡票から再配達を依頼します。保管期限を過ぎて返送された商品は廃棄となり、返金・再送はありません。クレジットカードかd払いで支払っている場合は、ヤマト運輸の営業所止めも利用できます（2026年12月8日確認）。",
  },
  {
    question: "noshは楽天市場やAmazonで買える？",
    answer:
      "公式サイトで案内されている申込み方法は、公式サイトの「今すぐ始める」、公式アプリ、カスタマーサポートへの電話注文です。楽天市場やAmazonでの販売については、公式サイト・公式FAQに案内がありません（2026年12月8日確認）。初回クーポンやnosh clubの割引は公式の定期購入で案内されているものです。",
  },
  {
    question: "糖尿病でもnoshを利用できる？",
    answer:
      "公式FAQでは、全メニューを糖質30g以下で作っており糖尿病の方からの注文も多い一方、「あくまで一般食であり、医薬品的な効果・効能を持つものではありません」とし、血糖値の改善・治療は医師などに相談するよう案内しています（2026年12月28日確認）。食事制限の指示を受けている方は、主治医に相談してから利用を検討してください。",
  },
  {
    question: "苦手な食材を避けて注文できる？",
    answer:
      "できます。マイページの「食材フィルタ」に苦手な食材を登録すると、その食材を含まないメニューから選べます。「おまかせ」設定の場合も、登録した食材を含まないメニューが自動で選ばれます（その食材のエキス・成分を含むメニューも除外）。除外が多いと選べるメニューが減り、同じメニューが続くことがあります。アレルギーの除去を保証するものではありません（公式FAQ・2026年12月8日確認）。",
  },
  {
    question: "noshのアレルギー対応は？",
    answer:
      "noshはメニューごとにアレルギー情報を公式サイト・アプリで公開しています。注文時にアレルゲンでフィルタリングして該当メニューを除外することが可能です。ただし、同じ製造ラインで複数のメニューを製造しているため、完全なアレルゲン除去食ではありません。公式FAQでは「アレルギーによって重篤な症状が出る方は、ご利用をお控えいただくようお願いいたします。」と案内されています（2026年12月28日確認）。",
  },
  {
    question: "noshの支払い方法は？手数料はかかる？",
    answer:
      "公式FAQで案内されている支払い方法は、クレジットカード（VISA・Mastercard・American Express・JCB・Diners Club）、コンビニ後払い、Apple Payの3つです。手数料がかかるのはコンビニ後払いだけで、決済ごとに249円です。後払いの請求書ハガキは商品に同梱されず、発送から1週間ほど後に届け先の住所へ郵送されます。決済は変更締切日の翌日早朝に行われ、新規注文と再開注文は注文と同時に決済されます（2026年12月28日確認）。",
  },
  {
    question: "選んだメニューが販売終了になったらどうなる？",
    answer:
      "公式FAQによると、新商品の発売に合わせて一部メニューが販売終了になることがあり、カートに販売終了メニューが入っていた場合はお届け対象外となって代替商品が入ります。マイページの「お届け設定」で「優先代替商品」を優先度1〜5まで登録しておくと、販売終了時に自分の希望するメニューが入ります（2026年12月28日確認）。",
  },
  {
    question: "noshで注文と違うメニューが届くことはある？",
    answer:
      "公式FAQで説明されている理由は2つあります。1つは、カートのメニューが販売終了になり、代替商品に置き換わった場合です。「優先代替商品」を登録しておけば、自分で選んだ品が代わりに入ります。もう1つは、2回目以降のメニューを変更しないまま締切を過ぎた場合で、前回と同じメニューが届きます。どちらにも当てはまらず中身が違うときは、カスタマーサポート（050-3101-6850・9:00〜20:30）に連絡します。2026年12月30日〜2027年1月1日は電話がつながりません（2026年12月28日確認）。",
  },
  {
    question: "noshの添加物や原材料はどこで確認できる？",
    answer:
      "公式FAQでは、原材料・栄養価はメニュー一覧で各メニューの写真を選ぶと確認でき、各商品のパッケージにも記載していると案内されています（2026年12月28日確認）。使われている添加物はメニューごとに違うため、気になる場合は注文前にメニューごとの原材料表示を見て選ぶのが確実です。当サイトでおかずの原材料表示を集計した記事もあります（関連記事「noshの添加物」）。",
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
          <span className="text-foreground">nosh(ナッシュ)の口コミ・評判</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "nosh(ナッシュ)とは？基本情報まとめ" },
    { id: "good-reviews", label: "noshの良い口コミ・評判（出典付き）" },
    { id: "bad-reviews", label: "noshの悪い口コミ・評判（出典付き）" },
    { id: "mazui", label: "noshはまずい？味の評判を検証" },
    { id: "merits", label: "口コミから分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット3つ" },
    { id: "price", label: "noshの料金・送料を解説" },
    { id: "delivery-cancel", label: "受け取り方・締切・支払い方法" },
    { id: "recommend", label: "noshがおすすめな人・おすすめしない人" },
    { id: "comparison", label: "nosh vs 三ツ星ファーム vs ウェルネスダイニング 簡易比較" },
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

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star-filled" : "star-empty"}>
          &#9733;
        </span>
      ))}
    </span>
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
    title: "温めるだけで手軽・生活の負担が減った",
    reviews: [
      {
        text: "温めるだけなので簡単だし、お昼ご飯をしっかり摂れるようになったので、体のだるさが軽減しました。",
        meta: "49歳・会社員",
        sourceName: "アシタマガジン（マイナビ出版）",
        sourceUrl: "https://book.mynavi.jp/ashita_magazine/nosh-review/",
      },
      {
        text: "レンジで温めるだけというのはすごく便利ですね。（略）ナッシュにしてから負担感が大幅に減りました。",
        meta: "2年間利用者インタビュー",
        sourceName: "マイナビ農業",
        sourceUrl: "https://agri.mynavi.jp/2025_02_05_297732/",
      },
      {
        text: "何より食べた後の洗い物をしなくて良いのがありがたいです。",
        meta: "2年間利用者インタビュー",
        sourceName: "マイナビ農業",
        sourceUrl: "https://agri.mynavi.jp/2025_02_05_297732/",
      },
    ],
  },
  {
    title: "糖質・塩分控えめなのに味がしっかりしている",
    reviews: [
      {
        text: "塩分が控えめなのに料理の味付けがしっかりしていて、味気無さを感じたことが一度もありませんでした。",
        meta: "40歳・会社員",
        sourceName: "アシタマガジン（マイナビ出版）",
        sourceUrl: "https://book.mynavi.jp/ashita_magazine/nosh-review/",
      },
      {
        text: "ちゃんとおいしくて、糖質＆塩分控えめとは思えない",
        meta: "実食レビュー",
        sourceName: "ROOMIE",
        sourceUrl: "https://www.roomie.jp/2023/06/1006852/",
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
    title: "メニューによって当たり外れがある",
    reviews: [
      {
        text: "副菜に関しては苦手なものが多く、残すことも多々あった。",
        meta: "30歳・会社員",
        sourceName: "アシタマガジン（マイナビ出版）",
        sourceUrl: "https://book.mynavi.jp/ashita_magazine/nosh-review/",
      },
      {
        text: "白湯ソースのベチャベチャ感が苦手で、リピートはしないと決めました。",
        meta: "31歳・自営業",
        sourceName: "アシタマガジン（マイナビ出版）",
        sourceUrl: "https://book.mynavi.jp/ashita_magazine/nosh-review/",
      },
      {
        text: "バターチキンカレーのライスはベタっとしていて、苦手な人もいると思われました",
        meta: "実食レビュー",
        sourceName: "ROOMIE",
        sourceUrl: "https://www.roomie.jp/2023/06/1006852/",
      },
    ],
    comment:
      "noshは約100種類のメニューがあるため、口に合うもの・合わないものの差は出やすい構造です。対策としては、アプリの人気ランキングやレビューを参考に評価の高いメニューから試し、合わなかったメニューは次回から外すのが現実的です。メニューを自分で選べるのはnoshの強みなので、「外れを繰り返し引く」ことは避けやすいサービスと言えます。",
  },
  {
    title: "冷凍庫のスペースを圧迫する",
    reviews: [
      {
        text: "冷凍庫のスペースをある程度確保しておかなければならないので、他の冷凍食品やアイスクリームを購入するのを控えるようにしていました。",
        meta: "44歳・自営業",
        sourceName: "アシタマガジン（マイナビ出版）",
        sourceUrl: "https://book.mynavi.jp/ashita_magazine/nosh-review/",
      },
    ],
    comment:
      "noshの容器はおおむね横18cm×縦16.5cm×高さ4.5cm前後で、10食分を保管するには冷凍庫の1段分近いスペースが必要です。一人暮らし用の小型冷蔵庫の場合は、6食プランを選ぶ・配送間隔を短くして少量ずつ受け取る、といった工夫で対応できます。",
  },
  {
    title: "自炊と比べるとコストはかかる",
    reviews: [
      {
        text: "自炊と比較してしまうと、やはりコストパフォーマンスはあまり良くありません。",
        meta: "2年間利用者インタビュー",
        sourceName: "マイナビ農業",
        sourceUrl: "https://agri.mynavi.jp/2025_02_05_297732/",
      },
    ],
    comment:
      "1食あたり税込612円〜（12食プラン・通常時）に加えて送料がかかるため、自炊よりは確実に高くつきます。比較対象を「自炊」ではなく「コンビニ弁当＋栄養面の手間」「外食」に置くと評価が変わる価格帯です。継続利用ならnosh clubの割引（最安で1食税込492円）で差は縮まります。",
  },
];

/* ---------- Page Component ---------- */

export default function NoshReviewsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-15T00:00:00+09:00",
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
        name: "nosh(ナッシュ)の口コミ・評判",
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
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-reitou-a.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-reitou-a-m.webp)" }}>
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
            <time dateTime="2026-04-15">公開: 2026年4月15日</time>
            <time dateTime="2026-12-28">更新: 2026年12月28日（料金・送料・締切・支払い方法を公式で再確認し、プレミアム／ボリュームメニューの追加料金と年末年始の注意を追記）</time>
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

        {/* 料金早見表（h1直下・2026-12-28 公式で確認） */}
        <section className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">nosh(ナッシュ)の料金早見表（税込・2026年12月28日 公式で確認）</p>
          <div className="table-wrapper mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left whitespace-nowrap">プラン</th>
                  <th className="border border-warm-border px-3 py-2 text-right">通常 1食</th>
                  <th className="border border-warm-border px-3 py-2 text-right">通常 合計</th>
                  <th className="border border-warm-border px-3 py-2 text-right">初回特別価格 1食</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["6食", "719円", "4,318円", "469.7円"],
                  ["8食", "644円", "5,157円", "457.1円"],
                  ["10食", "620円", "6,206円", "470.6円"],
                  ["12食", "612円", "7,344円", "487.0円"],
                  ["20食（2回目から選択可）", "612円", "12,240円", "—"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="border border-warm-border px-3 py-2 whitespace-nowrap">{r[0]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[1]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[2]}</td>
                    <td className="border border-warm-border px-3 py-2 text-right">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="text-sm leading-relaxed list-disc list-inside space-y-1 mb-3">
            <li>新規クーポン: 1回目1,500円・2回目1,000円・3回目500円OFF（初回特別価格は1回目の割引を適用した1食あたりの価格です）</li>
            <li>送料（4〜12食・クール便込み）: 関西1,023円〜北海道1,713円。全12地域は<a href="#price" className="text-accent underline">送料の表</a>をご覧ください</li>
            <li>継続割引 nosh club: 最安1食492円（12食プラン・累計280食以上）</li>
            <li>お試しプランはなく、定期購入のみです（回数の縛り・解約金はなし）。4食プランは現在新規申込みを受け付けていません</li>
            <li>送料込みの1食は、関東の10食プランで約737円・12食プランで約709円です（<a href="#shipping-included" className="text-accent underline">地域×プランの表</a>）</li>
            <li>冷凍のクール便のため、置き配・宅配ボックスは使えず対面での受け取りです（<a href="#delivery-cancel" className="text-accent underline">受け取りと締切</a>）</li>
            <li>支払いはクレジットカード・コンビニ後払い（1回249円の手数料）・Apple Pay。決済は変更締切日の翌日早朝です（<a href="#payment" className="text-accent underline">支払い方法</a>）</li>
            <li>「プレミアム」「ボリューム」の印が付いたメニューは、上の価格に1食130〜500円の追加料金がかかります（<a href="#premium" className="text-accent underline">追加料金の表</a>）</li>
          </ul>
          <p className="text-xs text-warm-gray">
            ※出典: <a href="https://nosh.jp/" target="_blank" rel="noopener noreferrer" className="underline">nosh公式トップ</a>（注文欄・クーポン表示）、<a href="https://nosh.jp/faq/answer/19" target="_blank" rel="noopener noreferrer" className="underline">公式FAQ（料金）</a>、<a href="https://nosh.jp/shipping" target="_blank" rel="noopener noreferrer" className="underline">全国送料一覧表（2026年07月27日改訂版）</a>、<a href="https://nosh.jp/club" target="_blank" rel="noopener noreferrer" className="underline">nosh club</a>、<a href="https://nosh.jp/faq/answer/128" target="_blank" rel="noopener noreferrer" className="underline">公式FAQ（お試し・停止/解約）</a>。いずれも2026年12月28日確認。価格・クーポンは変更される場合があります。
          </p>
        </section>

        {/* Lead */}
        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「nosh(ナッシュ)って実際どうなの？」「まずいって口コミは本当？」——累計販売食数1.5億食を突破した人気の冷凍宅配弁当サービスnosh。ネット上には良い評判も悪い評判もあふれていて、どの情報を参考にすべきか判断しにくい状況です。
          </p>
          <p className="mb-3">
            この記事では、<strong>公開されている実在のレビュー記事・公式情報を出典付きで整理</strong>し、noshの良い口コミ・悪い口コミの両方を中立に検証しました。「まずい」と言われる理由についても解説します。
          </p>
          <p>
            さらに、<strong>料金プラン・地域別送料・nosh club割引</strong>の仕組みまで詳しく解説します。noshが自分に合うかどうか、この記事で判断できます。
          </p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">noshが向いている方</p>
          <p className="text-sm leading-relaxed mb-4">
            noshは、<strong>「メニューの豊富さと、糖質30g以下・塩分2.5g以下の設計を手軽に続けたい人」</strong>に向いた冷凍宅配弁当です。口コミでは「温めるだけの手軽さ」「糖質・塩分控えめなのに味がしっかりしている」という評価が目立つ一方、メニューによる当たり外れ・冷凍庫スペース・自炊比のコストは注意点として挙がっています。「まずい」という声もありますが評価は分かれており、味の感じ方には個人差があります（<a href="#mazui" className="text-accent underline">検証セクションへ</a>）。
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>メニュー約100種類で飽きにくい</li>
                <li>全メニュー糖質30g・塩分2.5g以下の設計</li>
                <li>アプリで注文・スキップ・解約まで完結</li>
                <li>レンジで温めるだけで、容器は紙製で片付けが楽</li>
              </ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>送料が地域・プランで変わる</li>
                <li>メニューによって味の当たり外れがある</li>
                <li>まとめ買い前提で冷凍庫スペースが要る</li>
                <li>おかずのみでご飯は付かず、量は少なめという声がある</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray mb-2">
            ※口コミの傾向は <a href="https://ferme-du-soleil.co.jp/column/nosh-kuchikomi/" target="_blank" rel="noopener noreferrer nofollow" className="underline">たくしょく畑</a>・<a href="https://www.ozmall.co.jp/healthcare/food/article/40170/" target="_blank" rel="noopener noreferrer nofollow" className="underline">OZmall</a>・<a href="https://online.tipness.co.jp/feature/home_meal/nosh/" target="_blank" rel="noopener noreferrer nofollow" className="underline">HAPPINESS! magazine</a>・<a href="https://www.tori-den.com/blog/nosh-menu/" target="_blank" rel="noopener noreferrer nofollow" className="underline">とりでん</a> の公開記事を当サイトが要約したものです（2026年11月28日確認）。
          </p>
          <p className="text-xs text-warm-gray mb-4">
            ※料金・送料・キャンペーンは時期により変動します。最新の正確な金額は公式サイトでご確認ください。
          </p>
          <a
            href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443"
            target="_blank"
            rel="nofollow noopener sponsored"
            className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition"
          >
            nosh（ナッシュ）公式サイトで最新の料金・お試しを見る →
          </a>
          <img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} />
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        {/* ===== 基本情報 ===== */}
        <SectionHeading id="about">nosh(ナッシュ)とは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="nosh" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          nosh(ナッシュ)は、ナッシュ株式会社（大阪市北区）が運営する冷凍宅配弁当サービスです。「手軽に健康的な食事を」というコンセプトで急成長し、<strong>累計販売食数は1.5億食を突破しています</strong>（2025年12月時点・公式発表）。冷凍宅配弁当業界ではトップクラスの知名度を誇ります。
        </p>

        <SubHeading>noshの基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "ナッシュ株式会社（2016年設立・大阪市北区）"],
            ["メニュー数", "約100種類（公式表記・2026年12月28日確認。毎週新メニューが登場）"],
            ["糖質", "全メニュー30g以下"],
            ["塩分", "全メニュー2.5g以下"],
            ["配送", "ヤマト運輸のクール宅配便（冷凍）。一部地域は佐川急便・業者は選べない。置き配・宅配ボックス不可（対面受け取り）（公式FAQ・2026年12月28日確認）"],
            ["配送間隔", "1週/2週/3週に1回"],
            ["解約", "マイページから可能（回数縛りなし）"],
            ["特徴", "自分でメニューを選べる / アプリ対応 / nosh club割引"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式サイト（2026年10月9日確認）。最新情報は公式サイトでご確認ください。
        </p>

        <SubHeading>料金プラン概要（1食あたり・税込）</SubHeading>
        <ComparisonTable
          headers={["プラン", "1食あたり（税込）", "初回特別価格（税込・1回目1,500円OFF適用）"]}
          rows={[
            ["6食プラン", "719円", "469.7円"],
            ["8食プラン", "644円", "457.1円"],
            ["10食プラン", "620円", "470.6円"],
            ["12食プラン", "612円", "487.0円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          通常価格は12食プランが1食あたり最安の<strong>税込612円</strong>（10食プランは620円）。公式サイトでは、<strong>1回目1,500円OFF・2回目1,000円OFF・3回目500円OFF</strong>（3回の合計3,000円）のクーポンが案内されています（2026年12月28日確認）。さらにnosh clubの継続割引で、最安<strong>1食税込492円</strong>（12食プラン・最高ランク時。10食プランは499円）まで下がります。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式サイトの表示価格（通常価格・初回特別価格・クーポンとも2026年12月28日確認）。初回特別価格は、公式サイトの注文欄に表示される1回目（1,500円OFF適用）の1食あたり税込価格です。価格・クーポン内容は変更される場合があります。最新の合計金額は公式サイトでご確認ください。
        </p>

        <SubHeading>noshの3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            {
              title: "全メニュー糖質30g以下・塩分2.5g以下",
              text: "公式サイトによると、全メニューが糖質30g以下・塩分2.5g以下で設計されています。糖質や塩分が気になる方でも、メニュー選びでいちいち数値を気にせず注文できるのが強みです。栄養素はアプリ・公式サイトでメニューごとに確認できます。",
            },
            {
              title: "約100種類のメニューから自由に選べる",
              text: "和洋中のメインディッシュに加え、スイーツやパンも選べます。新メニューが継続的に追加されるため飽きにくく、「今日はハンバーグ」「明日はチキン南蛮」と自分好みのメニューを組み合わせて注文できます。コース固定型のサービスと違い、苦手な食材を避けやすいのも利点です。",
            },
            {
              title: "スマホアプリで注文管理が完結",
              text: "iOS・Android対応の公式アプリがあり、メニューの選択・変更・スキップ・解約まですべてアプリで完結します。栄養素の確認、お気に入り登録、配送スケジュール管理もワンストップです。「来週は旅行だからスキップ」といった柔軟な使い方ができます。",
            },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== 良い口コミ ===== */}
        <SectionHeading id="good-reviews">noshの良い口コミ・評判（出典付き）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          公開されている第三者メディアのレビュー記事・利用者インタビューから、良い評判を出典付きで紹介します（引用は原文ママ。省略箇所は「（略）」で明示）。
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
        <SectionHeading id="bad-reviews">noshの悪い口コミ・評判（出典付き）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          良い口コミだけでなく、否定的な意見も出典付きで掲載しています。購入前にご確認いただきたい注意点です。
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
        <SectionHeading id="mazui">noshはまずい？味の評判を検証</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">
          「nosh まずい」と検索されることがありますが、公開レビューを確認する限り、<strong>「まずい」という評価と「美味しい」という評価は両方実在し、感じ方が分かれている</strong>のが実態です。両方の声と、まずいと言われる理由を整理します。
        </p>

        <SubHeading>「まずい」と言われる主な理由3つ</SubHeading>
        <div className="space-y-3 mb-6">
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">1. 解凍時の水っぽさ</p>
            <p className="mb-1.5">
              180食以上を実食したレビューサイトfood
              lineは「チンしたら水溜りにどっぷり食材が浸かっているメニューもありました」と報告しています。冷凍弁当の特性として、解凍時に水分（ドリップ）が出やすいメニューがあるのは事実です。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://foodline.jp/nosh-how-to-make-bad_watery-taste-delicious"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                food line
              </a>
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">2. 薄味に感じる人がいる</p>
            <p className="mb-1.5">
              全メニューが塩分2.5g以下の設計のため、「普段から濃い味に慣れていると、ナッシュは薄味に感じやすいみたいですね」（food
              line）という指摘があります。濃い味・こってり系が好きな人には物足りない可能性があります。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://foodline.jp/nosh-how-to-make-bad_watery-taste-delicious"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                food line
              </a>
              ・
              <a
                href="https://nosh.jp/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                nosh公式（栄養設計）
              </a>
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-sm leading-relaxed">
            <p className="font-bold mb-1">3. メニューによる当たり外れ・食感の変化</p>
            <p className="mb-1.5">
              フィットネスクラブ・ティップネス運営のHAPPINESS!
              magazineは「副菜が水っぽい」「冷凍解凍で食感が落ちる」といった指摘が散見されるとまとめています。約100種類あるため、口に合わないメニューに当たることは避けられません。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://online.tipness.co.jp/feature/home_meal/nosh/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                HAPPINESS! magazine
              </a>
            </p>
          </div>
        </div>

        <SubHeading>一方で「美味しい」という評価も多い</SubHeading>
        <div className="space-y-2 mb-6">
          <SourcedReview
            review={{
              text: "ちゃんとおいしくて、糖質＆塩分控えめとは思えない",
              meta: "実食レビュー",
              sourceName: "ROOMIE",
              sourceUrl: "https://www.roomie.jp/2023/06/1006852/",
            }}
            tone="good"
          />
          <SourcedReview
            review={{
              text: "副菜は多種多彩。味付けもメリハリがあって、食べていて楽しい",
              meta: "実食レビュー",
              sourceName: "ROOMIE",
              sourceUrl: "https://www.roomie.jp/2023/06/1006852/",
            }}
            tone="good"
          />
        </div>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">編集部の見解：noshが「まずい」は一部メニュー・一部の人の感想</p>
          <p className="mb-2">
            水っぽさや薄味の指摘は実在しますが、「冷凍とは思えない」という好意的な評価も同じだけ実在します。<strong>濃い味が好きな人・ご飯付きのがっつり弁当を求める人には合いにくく</strong>、糖質・塩分控えめの食事を手軽に続けたい人には評価が高い、という傾向です。
          </p>
          <p>
            なお、水っぽさは「表示時間より30秒ほど短めに温める」「冷蔵庫で半解凍してから温める」ことで軽減できるというレビュー（
            <a
              href="https://foodline.jp/nosh-how-to-make-bad_watery-taste-delicious"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline hover:text-accent"
            >
              food line
            </a>
            ）もあります。まずは初回クーポンで評価の高い人気メニューから試すのが失敗しにくい方法です。※レンジでの温め時間については、ワット数やメニューに応じて異なります。
          </p>
        </div>

        {/* ===== メリット ===== */}
        <SectionHeading id="merits">口コミから分かるメリット5つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          口コミや公開情報から見えてくるnoshのメリットを5つにまとめました。
        </p>

        {[
          {
            num: 1,
            title: "メニュー選びが楽しく、飽きない",
            text: "約100種類のメニューから自分で選べるのは、コース固定型のサービスにはないnoshの大きな魅力です。新メニューが継続的に追加されるため、長く続けても選択肢が尽きにくい構造です。人気ランキングやジャンル別フィルターがあり、苦手な食材を避けて注文できます。",
          },
          {
            num: 2,
            title: "アプリの完成度が高く、管理がストレスフリー",
            text: "noshのスマホアプリは宅配弁当サービスの中でも使いやすさに定評があります。メニューの選択・変更・スキップ・プラン変更・解約まで、すべてアプリ内で完結。栄養素（カロリー・糖質・たんぱく質・塩分・脂質）の確認もワンタップです。他社は電話でしか変更できないケースもあるため、この利便性は大きなアドバンテージです。",
          },
          {
            num: 3,
            title: "nosh club割引で続けるほどお得になる",
            text: "nosh独自の継続割引制度「nosh club」は、累計購入数に応じて割引率が上がる仕組みです。10食ごとにランクが上がり、最高ランクでは10食プランが1食あたり税込499円（12食プランなら492円）まで下がります。特別な手続きは不要で自動で適用されます。公式サイトによると、スキップ・停止は何回行ってもランクは保持されるため、一時的に不要な時は解約ではなく停止を選ぶのがコツです（ただし停止から1年以内に再申込がないと会員資格を失い、停止中はクーポンが無効になる点は公式規約・FAQに明記されています）。会員資格については、nosh club の公式ページ（nosh.jp/club）をご覧ください。",
          },
          {
            num: 4,
            title: "糖質・塩分管理が無理なく続けられる",
            text: "全メニュー糖質30g以下・塩分2.5g以下という設計は、食事管理をしたい方にとって大きな安心材料です。「メニューを選ぶたびに数値を気にする」というストレスがなく、何を選んでも設計基準内です。",
          },
          {
            num: 5,
            title: "解約・スキップが簡単で始めやすい",
            text: "noshは回数縛りがなく、解約もマイページ・アプリから手続きできます。この「辞めやすさ」があるからこそ気軽に始められます。スキップ・停止ならnosh clubランクも維持されるので、生活リズムに合わせた柔軟な使い方が可能です。",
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
        <SectionHeading id="demerits">注意すべきデメリット3つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          メリットだけでなく、注意が必要な点もあわせてご説明します。
        </p>

        {[
          {
            num: 1,
            title: "送料が地域によって大きく変わる",
            text: "noshの製造拠点は関西のため、送料は関西が最安（4〜12食で1,023円）、関東は1,166円、北海道は1,713円と地域差があります（2026年12月28日確認・公式送料一覧より）。10食を月2回配送なら送料だけで関西2,046円〜北海道3,426円になります。対策としては「10食プランでまとめ買いして配送回数を減らす」のが最も有効です。",
          },
          {
            num: 2,
            title: "おかずのみでご飯が付かない",
            text: "noshはおかず（主菜1品＋副菜3品）のセットで、ご飯やパンは付きません。ボリュームを求める方、特に男性は物足りなさを感じる可能性があります。ただし、これはnoshに限らず冷凍宅配弁当のほとんどがおかずのみです。ご飯を別途炊く、パックご飯を用意するなどの工夫が必要です。糖質を抑えたい方には、むしろおかずのみの方が管理しやすい面もあります。量が気になる場合は、追加料金（1食130円または350円）のかかる「ボリュームメニュー」もあります。公式FAQでは、通常メニューの重量は平均240g、ボリュームメニューは製品重量300gを目指したメニューと案内されています。また公式トップの改善履歴には、2024年7月31日に「価格据え置きで平均6.6%増量」した旨が載っています（いずれも2026年12月28日確認）。",
          },
          {
            num: 3,
            title: "冷凍庫のスペースを確保する必要がある",
            text: "10食分を保管するには、冷凍庫の1段分近いスペースが必要です。口コミでも「他の冷凍食品やアイスクリームを購入するのを控えるようにしていた」（アシタマガジン掲載の利用者の声）という指摘がありました。一人暮らし用の小型冷蔵庫の方は、6食プランにする・配送頻度を調整するなど、冷凍庫の容量を確認してからプランを選びましょう。公式FAQによると、メインプレートの容器は横18cm×縦16.5cm×高さ4.5cmです。届く段ボールは公式の送料ページで、6食・8食・12食（10食も同じ箱）・20食の4種類が案内されています。いちばん大きい12食用で高さ26.1×幅33.8×奥行18.8cm、20食は100サイズ（高さ25.2×幅38.6×奥行33.8cm）です（いずれも2026年12月28日確認）。",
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
        <SectionHeading id="price">noshの料金・送料を解説</SectionHeading>

        <SubHeading>プラン別料金表（1食あたり・税込）</SubHeading>
        <ComparisonTable
          headers={["プラン", "通常時", "備考"]}
          rows={[
            ["6食プラン", "719円", "少量から試したい人向け"],
            ["8食プラン", "644円", "バランス型"],
            ["10食プラン", "620円", "nosh club最安時499円"],
            ["12食プラン", "612円", "通常価格で最安・nosh club最安時492円"],
            ["20食プラン", "612円", "2回目以降の配送で選択可（12,240円）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式サイト（<a href="https://nosh.jp/faq/answer/19" target="_blank" rel="noopener noreferrer" className="underline">公式FAQ（noshの費用について）</a>・2026年12月28日確認）。価格は変更される場合があるため、最新の合計金額は公式サイトでご確認ください。
        </p>

        <h3 id="premium" className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent scroll-mt-20">追加料金がかかるメニュー（プレミアム・ボリューム）</h3>
        <p className="text-sm mb-3 leading-relaxed">
          上の1食価格は通常メニューだけで組んだときの金額です。メニュー一覧で「プレミアム」「ボリューム」の印が付いた品を選ぶと、1食ごとに追加料金が乗ります。公式のメニュー一覧（2026年12月28日）に出ていた品を当サイトで数えました。
        </p>
        <ComparisonTable
          headers={["印", "追加料金（1食）", "品数", "例"]}
          rows={[
            ["プレミアム", "+500円", "3品", "香りポン酢のふぐ鍋仕立て・牛肉あふれるハッシュドビーフ・黒毛和牛のやみつきガーリックソース"],
            ["プレミアム", "+250円", "6品", "ふっくらうなぎのひつまぶし・銀鮭と彩り野菜のガーリックトマト・海老クリームハンバーグ など"],
            ["ボリューム", "+350円", "3品", "欧風カレーのごちそうハンバーグ・濃厚デミソースのBIGハンバーグ など"],
            ["ボリューム", "+130円", "8品", "チキン南蛮とタラのよくばりプレート・【増量】鶏もも肉の炭火焼き など"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed">
          プレミアムも糖質30g以下・塩分2.5g以下の基準は同じです。ただしカロリーには幅があり、ふぐ鍋仕立ては120kcal、ハッシュドビーフは770kcalでした。正月向けの数量限定2品（ぶりと鶏つくねの祝い膳、中華と洋食のごちそう膳。各8,000食・+250円）は、12月28日の時点でどちらも<strong>完売</strong>しています。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式<a href="https://nosh.jp/menu" target="_blank" rel="noopener noreferrer" className="underline">メニュー一覧</a>・<a href="https://nosh.jp/premium" target="_blank" rel="noopener noreferrer" className="underline">プレミアムメニュー</a>（2026年12月28日確認）。追加料金が税込か税抜かは、この2ページに表示がありません。品数は完売の2品を除いた数で、メニューは入れ替わります。
        </p>

        <SubHeading>地域別送料（税込・全12地域）</SubHeading>
        <ComparisonTable
          headers={["地域", "4〜12食", "20食"]}
          rows={[
            ["北海道", "1,713円", "1,992円"],
            ["北東北（青森・秋田・岩手）", "1,628円", "1,661円"],
            ["南東北（宮城・山形・福島）", "1,529円", "1,551円"],
            ["関東（茨城・栃木・群馬・埼玉・千葉・神奈川・東京・山梨）", "1,166円", "1,386円"],
            ["信越（新潟・長野）", "1,188円", "1,408円"],
            ["北陸（富山・石川・福井）", "1,089円", "1,309円"],
            ["中部（静岡・愛知・三重・岐阜）", "1,089円", "1,309円"],
            ["関西（大阪・京都・滋賀・奈良・和歌山・兵庫）", "1,023円", "1,243円"],
            ["中国（岡山・広島・山口・鳥取・島根）", "1,089円", "1,298円"],
            ["四国（香川・徳島・愛媛・高知）", "1,089円", "1,298円"],
            ["九州（福岡・佐賀・長崎・熊本・大分・宮崎・鹿児島）", "1,188円", "1,408円"],
            ["沖縄", "1,623円", "1,918円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          <strong>送料のポイント：</strong>関西が最安、北海道が最も高くなります。送料は毎回かかるので、<strong>「送料込みの1食あたり」で考えることが重要です</strong>。10食プラン（関東）なら送料込みで1食あたり約737円、関西なら約723円です（プラン合計6,206円＋送料で試算）。まとめ買いで配送回数を減らすほど送料負担は下がります。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式サイト「全国送料一覧表」（2026年07月27日改訂版・2026年12月28日確認・クール宅急便料金込み）。4〜12食は同一料金です。4食プランは現在新規申込みを受け付けていません。配送曜日・地域により配送業者が変わる場合があります。なお公式トップの取り組み紹介には「北海道・沖縄へ配送ルートを刷新し、平均230円値下げ」（2025年9月1日完了の表示）とあります。
        </p>

        <h3 id="shipping-included" className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent scroll-mt-20">送料込みの1食あたり（関東・関西・北海道×プラン）</h3>
        <ComparisonTable
          headers={["プラン（合計・税込）", "関東", "関西", "北海道"]}
          rows={[
            ["6食（4,318円）", "約914円", "約890円", "約1,005円"],
            ["8食（5,157円）", "約790円", "約772円", "約859円"],
            ["10食（6,206円）", "約737円", "約723円", "約792円"],
            ["12食（7,344円）", "約709円", "約697円", "約755円"],
            ["20食（12,240円・2回目から）", "約681円", "約674円", "約712円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          通常価格（クーポン・nosh club割引なし）のプラン合計に、1回分の送料を足して食数で割った当サイトの計算です（1円未満は四捨五入）。送料は4〜12食が関東1,166円・関西1,023円・北海道1,713円、20食が関東1,386円・関西1,243円・北海道1,992円です。同じ食数を食べるなら、<strong>1回あたりの食数を増やして配送回数を減らすほど送料込みの1食は下がります</strong>。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※プラン合計は<a href="https://nosh.jp/faq/answer/19" target="_blank" rel="noopener noreferrer" className="underline">公式FAQ（noshの費用について）</a>、送料は<a href="https://nosh.jp/shipping" target="_blank" rel="noopener noreferrer" className="underline">全国送料一覧表</a>（いずれも2026年12月28日確認）。ほかの地域は上の送料表の金額で同じように計算できます。初回は1回目1,500円OFFのクーポンで下がり、2回目以降はnosh clubのランクに応じて下がります。
        </p>

        <SubHeading>nosh club割引の仕組み</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          nosh clubは、累計購入数に応じて割引率がアップする継続割引制度です。10食ごとにランクが上がり、最高ランク（累計280食以上）で<strong>10食プランが1食あたり税込499円（12食プランは492円）</strong>になります。会費・申込手続きは不要で、自動的に適用されます。
        </p>
        <p className="text-xs text-warm-gray mb-4">
          ※退会・会員資格を喪失した場合は除きます。会員資格については、<a href="https://nosh.jp/club" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh club（公式）</a>をご覧ください。
        </p>
        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">nosh club活用のポイント</p>
          <ul className="list-disc list-inside space-y-1">
            <li>「解約」するとランクが失効するが、「停止」「スキップ」は何回行ってもランクは保持される（公式サイトより）</li>
            <li>10食プランを続ければ着実にランクが上がり、長期利用ほど1食単価が下がる</li>
            <li>最安時は10食プランで1食税込499円です。送料込みでも関東で約616円/食の水準</li>
            <li>停止から1年以内に再申込がないと会員資格を失います。停止中はクーポンも無効（公式規約・FAQより）。手続きの違いは<a href="#delivery-cancel" className="text-accent underline">スキップ・停止・解約の表</a>をご覧ください</li>
          </ul>
        </div>

        <SubHeading>月額コストシミュレーション（関東・通常価格）</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          公式の1食あたり価格と送料をもとに、編集部が利用頻度別に試算しました。
        </p>
        <ComparisonTable
          headers={["利用パターン", "食数/月", "食材費（試算）", "送料", "月額合計", "1食あたり"]}
          rows={[
            ["月1回（8食）", "8食", "5,157円", "1,166円", "6,323円", "790円"],
            ["月1回（10食）", "10食", "6,206円", "1,166円", "7,372円", "737円"],
            ["月2回（10食×2）", "20食", "12,412円", "2,332円", "14,744円", "737円"],
            ["月3回（10食×3）", "30食", "18,618円", "3,498円", "22,116円", "737円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※公式FAQ記載のプラン合計（8食5,157円・10食6,206円）と関東送料1,166円で編集部が試算しています（2026年12月28日確認）。nosh club割引適用で下がります。正確な請求額は公式サイトでご確認ください。
        </p>

        {/* ===== 受け取り・締切・支払い（2026-12-18 公式FAQで確認） ===== */}
        <SectionHeading id="delivery-cancel">受け取り方・スキップ/停止/解約の締切・支払い方法</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">
          noshは冷凍のクール便で届く定期配送です。始める前に知っておきたい「受け取り」と「止め方」の条件を、公式FAQの記載から整理しました。
        </p>

        <SubHeading>受け取り：対面のみ・置き配と宅配ボックスは不可</SubHeading>
        <ul className="text-sm leading-relaxed list-disc list-inside space-y-1.5 mb-4">
          <li>クール便（冷凍）のため、<strong>置き配・宅配ボックスへの配送には対応していません</strong>。対面での受け取りが必要です</li>
          <li>不在のときは不在連絡票が入るので、再配達を依頼します</li>
          <li><strong>配送業者の保管期限を過ぎて返送された商品は廃棄となり、返金・再送はされません</strong></li>
          <li>受け取れる日が限られる人は、配送日・時間帯（午前中／14-16時／16-18時／18-20時／19-21時）をマイページで変えられます。ヤマト運輸の営業所止めも使えます。ただし公式FAQでは営業所止めは「クレジットカード」か「d払い」を選んでいる場合のみとされ、コンビニ後払いでは使えません（なお、公式FAQの支払い方法一覧に載っているのはクレジットカード・コンビニ後払い・Apple Payで、d払いは載っていません）</li>
          <li>配送はヤマト運輸のクール宅急便（一部地域は佐川急便）で、業者は選べません</li>
        </ul>

        <SubHeading>締切：お届け日の4〜5日前（地域で異なる）</SubHeading>
        <p className="text-sm mb-3 leading-relaxed">
          メニュー・プラン・配送間隔の変更、スキップ、停止、解約は、どれも<strong>お届け予定日の4〜5日前</strong>が締切です（地域で異なるため、正確な日はマイページの配送スケジュールに表示されます）。メールアドレスを登録していると締切日の前日に確認メールが届きます。締切を過ぎた分はカスタマーサポートに連絡しても変更できず、停止・解約は次の配送分からの扱いになります。<strong>初回分はキャンセルできず、配送日時やお届け先も変えられません</strong>。何も変えなければ、前回と同じメニューが次回も届きます。
        </p>
        <ComparisonTable
          headers={["手続き", "何が止まるか", "nosh clubランク", "注意点"]}
          rows={[
            ["スキップ", "指定した配送日の1回分だけ", "保持", "次の配送からは通常どおり届く"],
            ["停止", "定期配送のすべて（マイページは使える）", "保持（再開時もそのまま）", "保有クーポンは無効になる。停止から1年以内に再開しないと会員資格を失う"],
            ["解約", "定期配送＋アカウント削除", "失効", "マイページにログインできなくなり、注文履歴・領収書も見られなくなる（領収書は手続き前に保存）"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed">
          回数の縛りや解約金はありません。「しばらく要らない」ならスキップか停止、「もう使わない」なら解約、と使い分けるとランクとクーポンを無駄にしにくくなります。電話・問い合わせフォームで停止を頼む場合は、締切日の20時までの連絡が案内されています。
        </p>
        <p className="text-sm mb-2 leading-relaxed">
          <strong>年末年始：</strong>カスタマーサポートの電話は2026年12月30日（水）〜2027年1月1日（金）は終日つながりません。マイページ・アプリでの変更は締切（お届け予定日の4〜5日前）までにできますが、1月3日〜6日ごろに届く予定の人は、この3日間に締切が重なります。電話で相談したいことがあるなら12月29日までに済ませておくと安心です。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式FAQ「<a href="https://nosh.jp/faq/answer/33" target="_blank" rel="noopener noreferrer" className="underline">配送について</a>」（宅配ボックスや置き配・受け取れず返送になった場合・配送業者・営業所止め）、「<a href="https://nosh.jp/faq/answer/128" target="_blank" rel="noopener noreferrer" className="underline">定期配送の解約について／お試しについて</a>」、「<a href="https://nosh.jp/faq/answer/10" target="_blank" rel="noopener noreferrer" className="underline">変更の締切日について</a>」、「<a href="https://nosh.jp/faq/answer/44" target="_blank" rel="noopener noreferrer" className="underline">配送日時の変更・2回目からの注文方法</a>」、<a href="https://nosh.jp/club" target="_blank" rel="noopener noreferrer" className="underline">nosh club</a>、公式サイトのカスタマーサポート欄（2026年12月28日確認。停止後の会員資格の期限は nosh club 会員規約・2026年12月8日確認）。
        </p>

        <h3 id="payment" className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent scroll-mt-20">支払い方法と決済のタイミング</h3>
        <ComparisonTable
          headers={["支払い方法", "手数料", "注意点"]}
          rows={[
            ["クレジットカード（VISA・Mastercard・American Express・JCB・Diners Club）", "なし", "ヤマト運輸の営業所止めが使える"],
            ["コンビニ後払い", "決済ごとに249円", "請求書ハガキは商品に同梱されず、発送から1週間ほど後に届け先の住所へ郵送（別住所には送れない）。営業所止めは使えない。ギフト注文も使えない"],
            ["Apple Pay", "なし", "—"],
          ]}
        />
        <p className="text-sm mb-3 leading-relaxed">
          決済は<strong>変更締切日の翌日早朝</strong>に行われます（新規注文と再開注文は注文と同時）。つまり締切を過ぎると、その回の代金が確定すると考えておくとわかりやすいです。手数料を避けたいなら、カードかApple Payを選びます。
        </p>

        <SubHeading>販売終了メニュー・ギフト・友達紹介</SubHeading>
        <ul className="text-sm leading-relaxed list-disc list-inside space-y-1.5 mb-3">
          <li><strong>販売終了メニュー：</strong>新商品の発売に合わせて一部メニューが販売終了になることがあり、カートに入っていた場合はお届け対象外となって代替商品が入ります。マイページの「お届け設定」で「優先代替商品」を優先度1〜5まで登録しておくと、希望のメニューが代わりに入ります</li>
          <li><strong>ギフト：</strong>すでにnoshを注文している人が、1回のみの単発で別の住所へ送れます（請求は注文者・納品書は同封されない・定期のスケジュールには影響しない）。新規注文時とコンビニ後払いを選んでいる場合は使えません。届け先にはnoshからの連絡が行かないため、事前に伝えておく必要があります</li>
          <li><strong>友達紹介：</strong>マイページのバナーから発行したURLで友人が注文すると、双方にクーポンが付きます（紹介人数の上限なし）。クーポンの金額は公式FAQに記載がないため、マイページの表示で確かめてください</li>
        </ul>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: nosh公式FAQ「<a href="https://nosh.jp/faq/answer/40" target="_blank" rel="noopener noreferrer" className="underline">お支払い方法について</a>」（支払い方法・決済のタイミング・コンビニ後払い）、「<a href="https://nosh.jp/faq/answer/116" target="_blank" rel="noopener noreferrer" className="underline">注文内容の確認・変更について</a>」（優先代替商品）、「<a href="https://nosh.jp/faq/answer/33" target="_blank" rel="noopener noreferrer" className="underline">配送について</a>」（noshをプレゼントできるか・営業所止め）、「<a href="https://nosh.jp/faq/answer/124" target="_blank" rel="noopener noreferrer" className="underline">プラン内容・価格について</a>」（お友達紹介クーポン）。いずれも2026年12月28日確認。
        </p>

        {/* ===== おすすめな人・おすすめしない人 ===== */}
        <SectionHeading id="recommend">noshがおすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>noshがおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "一人暮らしで自炊の時間がない・面倒な人",
              "糖質・塩分を抑えた食事を手軽に続けたい人",
              "自分でメニューを選びたい人（コース制が嫌な人）",
              "アプリで手軽に管理したい人",
              "長期利用で割引を受けたい人（nosh club活用）",
              "解約・スキップの手軽さを重視する人",
              "関西・関東在住の人（送料が比較的安い）",
              "コンビニ弁当やカップ麺から卒業したい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>noshをおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "北海道・沖縄など送料が高い地域で、送料負担を抑えたい人",
              "濃い味・こってり系が好きで、薄味だと物足りない人",
              "ボリューム重視でご飯付きのがっつり弁当を求める人",
              "冷凍庫のスペースに余裕がない人",
              "医師から厳密な食事制限（腎臓病・糖尿病等）を指示されている人 → ウェルネスダイニングがおすすめ",
              "メニューを選ぶのが面倒で「おまかせ」がいい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">&#10007;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== 簡易比較 ===== */}
        <SectionHeading id="comparison">nosh vs 三ツ星ファーム vs ウェルネスダイニング 簡易比較</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          noshと主要な競合サービスを簡単に比較してみましょう。より詳しい比較は
          <Link
            href="/articles/nosh-vs-mitsuboshi-vs-wellness/"
            className="text-accent hover:text-accent-dark underline"
          >
            【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
          </Link>
          の記事で解説しています。各社の口コミは<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline">三ツ星ファームの口コミ・評判</Link>・<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判</Link>でも出典付きで整理しています。
        </p>

        <ComparisonTable
          headers={["項目", "nosh", "三ツ星ファーム", "ウェルネスダイニング"]}
          rows={[
            ["1食あたり最安（税込）", "612円〜（club最安492円）", "711円〜", "約752円〜（税込÷食数）"],
            ["メニュー数", "約100種類", "125種類以上", "100種類（お任せ）"],
            ["メニュー選択", "自由に選べる", "自由に選べる", "管理栄養士のお任せ"],
            ["糖質", "30g以下（全メニュー）", "25g以下あり", "15g以下コースあり"],
            ["アプリ", "あり（高機能）", "あり", "あり（iOS・配送スキップ等。2026年10月14日確認）"],
            ["解約のしやすさ", "◎（マイページ・4〜5日前まで）", "○（アプリ・LINE・電話・7日前まで）", "○（フォーム・電話・7日前まで）"],
            ["継続割引", "nosh club（最安492円/食）※1", "長期継続応援プラン（回数約束あり）", "なし（定期14・21食は送料無料）"],
            ["向いている人", "自由度・手軽さ重視", "味・クオリティ重視", "食事制限・高齢者"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※1　退会・会員資格を喪失した場合は除きます。会員資格については、<a href="https://nosh.jp/club" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh club（公式）</a>をご覧ください。<br />
          ※各社公式サイトの公開情報をもとに編集部が作成しています（nosh・三ツ星ファームは2026年10月9日、ウェルネスダイニングは2026年10月10日に確認）。最新情報は各公式サイトでご確認ください。
        </p>

        <div className="table-wrapper mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-accent/10">
                <th className="border border-warm-border px-3 py-2 text-left font-bold">項目</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">nosh</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">三ツ星ファーム</th>
                <th className="border border-warm-border px-3 py-2 text-left font-bold">ウェルネスダイニング</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["総合おすすめ度", 5, 4, 4],
                ["コスパ", 5, 3, 3],
                ["味", 4, 5, 3],
                ["メニュー自由度", 5, 4, 2],
                ["健康管理", 4, 3, 5],
                ["使いやすさ", 5, 3, 3],
              ].map(([label, n, m, w], i) => (
                <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                  <td className="border border-warm-border px-3 py-2 font-medium">{label as string}</td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={n as number} /></td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={m as number} /></td>
                  <td className="border border-warm-border px-3 py-2"><StarRating count={w as number} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray mb-6">※星評価は編集部の独自評価です。</p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：noshはこんな人におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">nosh(ナッシュ)の総合評価（編集部独自評価）</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ["総合おすすめ度", 5],
                  ["味", 4],
                  ["コスパ", 5],
                  ["メニュー自由度", 5],
                  ["使いやすさ（アプリ）", 5],
                  ["健康管理", 4],
                  ["解約のしやすさ", 5],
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
            noshは<strong>「メニューの自由度」「アプリの使いやすさ」「解約のしやすさ」「継続割引」</strong>のバランスが良い冷凍宅配弁当です。特に一人暮らしの20代〜40代、糖質・塩分を抑えたい方、忙しくて自炊できない方に向いています。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            「まずい」という口コミは一部メニューの水っぽさや薄味設計に起因するもので、評価は分かれています。濃い味・大盛り志向の方には合いにくい一方、「糖質＆塩分控えめとは思えない」という好意的なレビューも実在します。
          </p>
          <p className="text-sm leading-relaxed">
            まずは<strong>1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円）のクーポン</strong>を活用して、人気メニュー中心に試してみるのが失敗しない第一歩です。合わなければマイページから解約でき、回数縛りもありません。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link
            href="/articles/nosh-vs-mitsuboshi-vs-wellness/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/hitorigurashi-osusume/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            一人暮らしにおすすめの宅食TOP5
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
            href="/articles/green-spoon-kuchikomi/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            GREEN SPOONの口コミ・評判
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
            <li><Link href="/articles/nosh-niteru-takushoku/" className="text-accent hover:text-accent-dark transition-colors">ナッシュに似てる宅食は？nosh の基準で6社のメニューを集計</Link></li>
            <li><Link href="/articles/nosh-osusume-menu/" className="text-accent hover:text-accent-dark transition-colors">ナッシュのおすすめメニュー（公式の人気No.1〜20と目的別）</Link></li>
            <li>
              <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">
                【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
              </Link>
            </li>
            <li>
              <Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">
                冷凍弁当は「送料込みの実質単価」で比較
              </Link>
            </li>
            <li>
              <Link href="/articles/nosh-vs-watami/" className="text-accent hover:text-accent-dark transition-colors">
                nosh vs ワタミの宅食｜違いと選び方
              </Link>
            </li>
            <li>
              <Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                ダイエット向け宅配弁当のおすすめ
              </Link>
            </li>
            <li>
              <Link href="/articles/tsukurioki-jp-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">
                つくりおき.jpの口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/green-spoon-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">
                GREEN SPOON(グリーンスプーン)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】三ツ星ファームの口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】まごころケア食の口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年】一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5
              </Link>
            </li>
            <li><Link href="/articles/nosh-ryoukin-souryou/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の料金・送料の仕組みをわかりやすく解説</Link></li>
            <li><Link href="/articles/nosh-shiharai-houhou/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の支払い方法（クレジットカード・コンビニ後払い・Apple Pay）</Link></li>
            <li><Link href="/articles/oisix-vs-nosh/" className="text-accent hover:text-accent-dark transition-colors">オイシックス vs nosh(ナッシュ)比較｜ミールキットと冷凍弁当はどっちが向いている？</Link></li>
            <li><Link href="/articles/nosh-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の添加物（おかず79品の原材料表示を集計）</Link></li>
            <li><Link href="/articles/nosh-shoumi-kigen/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の賞味期限（全102メニューの表示を確認）</Link></li>
            <li><Link href="/articles/allergy-taiou-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">アレルギー対応の宅配弁当（12社の公式FAQで比較）</Link></li>
          </ul>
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
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ナッシュclub（割引）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">492-714</td></tr>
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
      {/* coop-link-202609: クリックが出ている生協系の記事へ寄せる（GSC実測にもとづく内部リンクの配分見直し） */}
      <div className="my-8 rounded-lg border border-gray-200 bg-white p-5">
        <p className="mb-2 text-xs font-medium text-gray-500">生協の宅配弁当を個別に読む</p>
        <ul className="space-y-1 text-sm">
          <li>
            <Link href="/articles/ouchi-coop-kuchikomi/" className="text-emerald-700 underline hover:opacity-80">
              おうちコープ「マイシィ」の口コミ・評判は？まずいって本当？
            </Link>
          </li>
          <li>
            <Link href="/articles/coopdeli-kuchikomi/" className="text-emerald-700 underline hover:opacity-80">
              コープデリ夕食宅配「舞菜」の口コミ・評判と料金
            </Link>
          </li>
          <li>
            <Link href="/articles/reitou-bento-mazui/" className="text-emerald-700 underline hover:opacity-80">
              冷凍宅配弁当は本当にまずい？主要15社を数値で比較
            </Link>
          </li>
        </ul>
      </div>


      </article>
    </>
  );
}
