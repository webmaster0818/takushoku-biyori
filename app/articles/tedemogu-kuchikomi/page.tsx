import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "TEDEMOGU（てでもぐ）の口コミ・評判は？手づかみ離乳食の冷凍宅配の料金・対象月齢を公式で確認【2026年12月】";
const ARTICLE_DESCRIPTION =
  "手づかみ離乳食の冷凍宅配「TEDEMOGU（てでもぐ）」の口コミ・評判を出典付きで紹介。9か月頃〜の豆腐ハンバーグ・12か月頃〜の軟飯おにぎり、1袋1,580円〜、送料1,100円、送料込みの1個あたり、クーポン、発送日数、年末年始の発送の注意を2026年12月27日の公式情報で確認しました。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/tedemogu-kuchikomi/";
const OFFICIAL_URL = "https://t.felmat.net/fmcl?ak=E11250A.1.Y1548170.B1357443";
const OFFICIAL_IMP = "https://t.felmat.net/fmimp/E11250A.Y1548170.B1357443";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "TEDEMOGU 口コミ, てでもぐ 口コミ, てでもぐ 評判, 手づかみ食べ 離乳食 宅配, 手づかみ 離乳食 冷凍, 離乳食 宅配 冷凍, 離乳食後期 宅配",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-10-23T00:00:00+09:00",
    modifiedTime: "2027-01-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "TEDEMOGUは何か月から食べられますか？", answer: "公式FAQは手づかみ食べを「生後9か月頃からを目安」とし、「歯が5～8本で離乳食後期のメニューを噛んで飲み込むことができれば」としています。ぶた肉の豆腐ハンバーグとおやきは9か月頃から、とり肉・お魚の豆腐ハンバーグと軟飯おにぎりは12か月頃からが目安です（2026年12月27日確認）。" },
  { question: "TEDEMOGUは定期便の縛りがありますか？", answer: "通常は都度購入で、回数の縛りはありません。毎月届く定期購入を選ぶと10%OFFになり、公式は「スキップやキャンセルはいつでも可能です」としています。定期購入のスキップ・解約の締切日は公式に記載がありませんでした。退会はマイページからはできず、問い合わせフォームから依頼します。" },
  { question: "送料はいくらですか？", answer: "全国一律1,100円で、合計の購入金額が10,000円以上なら無料です（2026年12月27日の公式「配送・送料について」）。一部の離島（青ヶ島・利島・御蔵島・式根島・小笠原村）と日本国外には配送できません。" },
  { question: "注文から何日で届きますか？", answer: "公式の発送の目安は、月〜木曜の注文は翌日発送、金曜11:30までの注文は翌週月曜発送、金曜11:30以降〜日曜の注文は翌週火曜発送です。発送予定日が祝日のときは翌営業日の発送になります。特定商取引法の表記では「注文確定から3営業日」（長期連休の場合は遅れることがある）とされています。届く日は発送後にヤマト運輸の伝票番号から指定できます（2026年12月27日確認）。" },
  { question: "年末年始も届きますか？", answer: "公式の配送ページは、年末年始を営業日に含めておらず、長期連休をはさむ場合は翌営業日以降に順次出荷するとしています。2026年12月27日0時台の時点で、公式のお知らせに2026〜2027年の休業日の案内はありませんでした。前の年（2025〜2026年）は12月26日〜1月5日が休業で、12月25日正午以降の注文は1月6日からの出荷でした。急ぎの場合は、注文の前に問い合わせフォームか公式LINEで発送日を確かめてください。" },
  { question: "初回の割引やクーポンはありますか？", answer: "公式FAQでは、初回購入で500円OFF（クーポンコード welcome_tedemogu）、レビュー投稿で5%OFF（1回の注文につき1回まで）、誕生月500円OFF（誕生日の登録者にメールで配布）、LINE友だち登録で5%OFFが案内されています。公式コラムでは、献立PDFのメール受け取りに「初回10%OFFクーポン付き」とあります。クーポンの併用可否は公式に記載がありません（2026年12月27日確認）。" },
  { question: "アレルギーがあっても食べられますか？", answer: "そうざいは7大アレルゲン不使用の表示ですが、全商品に「同工場では、乳成分、卵、小麦、そば、落花生、えび、かにを使用」と表示されています。豆腐ハンバーグとおやき（まぐろ水煮由来）には大豆、きな粉おにぎりにはごま・大豆が含まれます（2026年12月27日に各商品ページで確認）。重いアレルギーがある場合は、医師に相談のうえ各商品ページの表示をご確認ください。" },
  { question: "Amazonや楽天でも買えますか？", answer: "公式サイトは自社の通販（shop.eatbyhand.co.jp）で販売しており、Amazon・楽天などほかの販路の案内は公式サイトに見当たりませんでした。検索結果にはTEDEMOGUの名前が入ったAmazonの商品ページも出ますが、販売元・価格・在庫は当サイトでは確認していません（2026年12月27日）。この記事の価格・クーポン・送料は、どれも公式通販で買う場合の条件です。" },
  { question: "ギフトにできますか？", answer: "公式FAQによると、ギフト箱（1個200円）を一緒にカートに入れて注文できます。包装紙やのしは使えません。住所が分からない相手には、デジタルギフトカード（1,000円〜・有効期限は発行から6か月）をメールやSNSで送れます（2026年12月27日確認）。" },
  { question: "味が薄い・食べないときはどうすればいい？", answer: "公式FAQは「月齢が高くなってくると、薄い味付けに満足できなくなるお子様もいらっしゃる」として、手持ちの調味料や好きな素材とあえるアレンジを案内しています。公式コラムは、加える食材の原材料・アレルゲンを確認し、初めての食材は少量から試すよう案内しています（2026年12月7日確認）。" },
  { question: "お弁当に入れたり、自然解凍で食べさせたりできますか？", answer: "公式FAQは、解凍したら時間を置かずに食べるよう案内し、お弁当など常温で置く使い方は、菌の繁殖や腐敗の危険があるため推奨できないとしています。解凍後の再冷凍もしないよう案内しています（2026年12月27日確認）。" },
  { question: "ハンバーグの肉が赤く見えるのは生焼けですか？", answer: "公式FAQは、豚肉の色素（ミオグロビン）が野菜にもともと含まれる亜硝酸塩と反応してピンク〜赤く見えることがあり、充分に加熱しているので食べて問題ないと説明しています。パッケージの「加熱しておりません」も、包装の直前に加熱していないという意味の表示です（2026年12月27日確認）。" },
  { question: "注文をキャンセルできますか？", answer: "注文の翌朝10時までに、問い合わせフォームかLINEで注文番号と名前を連絡すればキャンセルできます。それ以降は、不良品・品違い（到着から7日以内）を除き受け付けていません。食品のため返品はできません。" },
];

const sections = [
  { id: "about", label: "TEDEMOGU（てでもぐ）とは？基本情報" },
  { id: "age", label: "何か月から？商品別の対象月齢" },
  { id: "price", label: "料金・送料・定期購入" },
  { id: "good-reviews", label: "TEDEMOGUの良い口コミ・評判（出典付き）" },
  { id: "bad-reviews", label: "TEDEMOGUの悪い口コミ・評判（出典付き）" },
  { id: "allergy", label: "アレルゲン・温め方・保存" },
  { id: "comparison", label: "ほかの冷凍離乳食との比較" },
  { id: "recommend", label: "向いている家庭・向いていない家庭" },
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
          <span className="text-foreground">TEDEMOGU（てでもぐ）の口コミ・評判</span>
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

type SourcedReviewItem = { text: string; meta?: string; sourceName: string; sourceUrl: string };

function SourcedReview({ review, tone }: { review: SourcedReviewItem; tone: "good" | "bad" }) {
  return (
    <div className={`${tone === "good" ? "bg-green-50" : "bg-red-50"} rounded-lg p-3 text-sm leading-relaxed`}>
      <p className="mb-1.5">「{review.text}」{review.meta ? `（${review.meta}）` : ""}</p>
      <p className="text-xs text-warm-gray">
        出典:{" "}
        <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent">{review.sourceName}</a>
      </p>
    </div>
  );
}

function OfficialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a href={OFFICIAL_URL} target="_blank" rel="nofollow noopener sponsored" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a><img src={OFFICIAL_IMP} width={1} height={1} alt="" style={{ border: "none" }} />
      <p className="text-[10px] text-gray-400 mt-2">PR・本記事はアフィリエイト広告を含みます</p>
    </div>
  );
}

/* ---------- 口コミ（公開レビューからの引用・原文ママ・出典明記） ---------- */

const goodReviewCategories: { title: string; reviews: SourcedReviewItem[] }[] = [
  {
    title: "手に持っても崩れにくい形・硬さ",
    reviews: [
      { text: "赤ちゃんが握ってもすぐにぼろぼろくずれません。", meta: "10か月児が実食", sourceName: "らく食", sourceUrl: "https://www.rakusyoku.kintapi.com/tedemogu-review/" },
      { text: "手に持ってみました。大きすぎず、小さすぎず、やわらかすぎず、絶妙な形状です。", meta: "商品提供によるレビュー", sourceName: "ままとごはん", sourceUrl: "https://mamatogohan.net/tedemogu-review/" },
      { text: "ベタつきすぎず、ポロポロ崩れにくい設計。", meta: "離乳食・幼児食コーディネーター／1歳児が実食", sourceName: "さぶじの育児飯", sourceUrl: "https://sabuji-otokoikuji.com/tedemogu/" },
    ],
  },
  {
    title: "子どもが自分から食べる・準備が早い",
    reviews: [
      { text: "自ら積極的に食べていて嬉しかったです。", meta: "1歳児が実食", sourceName: "さぶじの育児飯", sourceUrl: "https://sabuji-otokoikuji.com/tedemogu/" },
      { text: "1分もかからず、あっという間に作れちゃいました！", meta: "商品提供によるレビュー", sourceName: "ままとごはん", sourceUrl: "https://mamatogohan.net/tedemogu-review/" },
    ],
  },
];

const badReviewCategories: { title: string; reviews: SourcedReviewItem[]; comment: string }[] = [
  {
    title: "送料・価格の負担",
    reviews: [
      { text: "正直、毎食これにするのは我が家には厳しいかな、と感じました。", meta: "1歳児の家庭", sourceName: "さぶじの育児飯", sourceUrl: "https://sabuji-otokoikuji.com/tedemogu/" },
      { text: "送料無料になる金額がもう少し安いとより買いやすくなります。", meta: "公式サイト掲載の購入者レビュー・2026年10月23日確認", sourceName: "TEDEMOGU公式 商品ページ", sourceUrl: "https://shop.eatbyhand.co.jp/products/assortment" },
      { text: "送料が辛いので、たくさんまとめ買いしたいと思います。", meta: "公式サイト掲載の購入者レビュー（記事の最終更新 2024年2月28日）・2026年12月7日確認", sourceName: "TEDEMOGU公式「TEDEMOGUに届いたお客様の声」", sourceUrl: "https://shop.eatbyhand.co.jp/blogs/news/review" },
    ],
    comment: "送料は全国一律1,100円で、無料になるのは合計の購入金額1万円以上です。全種セット（12月27日は8,406円の表示）でも届かないため、送料を抑えるなら5袋セット2つなど、1回の注文をまとめるのが現実的です（上の「送料込みの1個あたり」の表を参照）。毎食ではなく、外出の日や作り置きが切れた日の分として使う家庭が多い価格帯です。",
  },
  {
    title: "1個の大きさ・味の薄さが気になる場合",
    reviews: [
      { text: "届いてみると一個一個が大きめだったので納得しました。", meta: "公式サイト掲載の購入者レビュー（記事の最終更新 2024年2月28日）・2026年12月7日確認", sourceName: "TEDEMOGU公式「TEDEMOGUに届いたお客様の声」", sourceUrl: "https://shop.eatbyhand.co.jp/blogs/news/review" },
    ],
    comment: "このレビューは価格に納得した文脈ですが、1個の大きさは子どもによっては食べにくく感じることがあります。公式FAQは、つかんで口に入れて噛んで飲み込む一連の動作を「サポートしていただきながら、誤えん事故など無いよう、最後まで見守ってください」としており、公式コラムも、むせや食べにくそうな様子があれば形や硬さを見直すよう案内しています。味付けについては、公式FAQが「薄い味付けに満足できなくなるお子様もいらっしゃる」として、調味料や好きな素材とあえるアレンジを案内しています（2026年12月27日確認）。",
  },
  {
    title: "メニューが少ない・冷凍庫のスペース",
    reviews: [
      { text: "冷凍庫にかなりのスペース", meta: "1歳児の家庭", sourceName: "さぶじの育児飯", sourceUrl: "https://sabuji-otokoikuji.com/tedemogu/" },
    ],
    comment: "単品は7種類です（2026年12月27日）。パッケージの大きさは公式の商品ページでも記載が分かれています（約24×6.5×2cm／約30×21×3cm）。冷凍庫に余裕がない場合は、1〜2袋から始めてください。",
  },
  {
    title: "表示が分かりにくい・置き配不可",
    reviews: [
      { text: "パッケージ表記が分かりにくいところがあったところがイマイチでした。", meta: "10か月児の家庭", sourceName: "らく食", sourceUrl: "https://www.rakusyoku.kintapi.com/tedemogu-review/" },
      { text: "冷凍商品のため置き配が使えません", meta: "10か月児の家庭", sourceName: "らく食", sourceUrl: "https://www.rakusyoku.kintapi.com/tedemogu-review/" },
    ],
    comment: "パッケージの「加熱しておりません」という表示について、公式FAQは加熱調理済みであると説明しています。対象月齢は商品ページで確認できます。お届け日時は発送後に伝票番号から指定できます。",
  },
];

export default function TedemoguKuchikomiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-10-23T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      { "@type": "ListItem", position: 3, name: "TEDEMOGU（てでもぐ）の口コミ・評判" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-sango.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-sango-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">口コミ・評判</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <span>公開: <time dateTime="2026-10-23">2026年10月23日</time></span>
            <span>最終更新: <time dateTime="2026-12-27">2026年12月27日</time>（年末年始の発送、注文の手順、1個あたりの栄養成分を追加。全商品の通常・定期価格、送料、クーポン、アレルゲン、レビュー件数を公式サイトで再確認）</span>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / 
              <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※PR・本記事はアフィリエイト広告を含みます。</p>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            TEDEMOGU（てでもぐ）は、株式会社ハーシー（東京都目黒区）が販売する<strong>手づかみ食べ用の冷凍離乳食</strong>です。ひと口大の豆腐ハンバーグや軟飯おにぎりを、電子レンジで温めるだけで出せます。
          </p>
          <p className="mb-3">
            この記事では、赤ちゃんが実際に食べた家庭のレビュー記事から<strong>良い口コミ・悪い口コミを出典付きで</strong>紹介し、対象月齢・料金・送料・クーポン・発送日数・アレルゲン表示・温め方は、2026年12月27日に公式サイトで確認した値で整理しました。
          </p>
          <p>当サイトでは実食・試用はしていません。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">この記事の要点</p>
          <p className="text-sm leading-relaxed mb-4">TEDEMOGUは、離乳食後期から「自分で持って食べる」練習をさせたい家庭向けの冷凍離乳食です。口コミでは「握ってもすぐに崩れない」「子どもが自分から食べた」という評価が多く、気になる点としては「毎回送料がかかる」「メニューが少ない」が挙がっています。1袋1,580〜1,690円（10個または9個入り）で、送料は全国一律1,100円（1万円以上で無料）。送料込みの1個あたりは、1袋だけなら約279円、全種セット（12月27日の表示価格）なら約142円です（当サイト計算）。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>握ってもすぐ崩れない形・硬さ</li><li>子どもが自分から手を伸ばして食べたという声</li><li>電子レンジで1個40秒と手早い</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>送料1,100円（1万円未満の注文）</li><li>単品は7種類とメニューが少なめ</li><li>置き配不可・冷凍庫のスペースが要る</li><li>年末年始は発送が止まる期間がある（<a href="#nenmatsu" className="text-primary underline">年末年始の発送</a>）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray mb-4">※料金・送料・在庫は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="nofollow noopener sponsored" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">TEDEMOGU 公式サイトで最新の料金・商品を見る →</a><img src={OFFICIAL_IMP} width={1} height={1} alt="" style={{ border: "none" }} />
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        <SectionHeading id="about">TEDEMOGU（てでもぐ）とは？基本情報</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">
          公式サイトは「離乳食後期から楽しめる宅配ベビーフード」「0歳から安心して与えられる固形タイプ」と紹介しています。レシピは創業者が作り、「保育園で10年以上活躍されていて、乳幼児の食事に知見・経験のある管理栄養士の方に試作・監修いただきました」（公式FAQ）とのことです。
        </p>
        <ServiceCapture id="tedemogu" />
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["販売会社", "株式会社ハーシー（東京都目黒区）。2022〜23年のプレスリリースでは株式会社Eatbyhand"],
            ["商品", "単品7種（豆腐ハンバーグ3種・おやき・軟飯おにぎり3種）とセット"],
            ["表示", "そうざいは「調味料不使用」「7大アレルゲンフリー」、おにぎりは「卵不使用」など（商品ごとに異なる）"],
            ["製造", "マルヒ食品（宮城県・そうざい）、テイスティフーズ（佐賀県・おにぎり・JFS-B規格に適合）"],
            ["サイズ", "ハンバーグは1個 約3×3×1.5cm、おにぎりは1個35g"],
            ["購入方法", "都度購入が基本。毎月届く定期購入（10%OFF）も選べる"],
            ["配送", "冷凍・ヤマト運輸のクール便"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: TEDEMOGU公式サイト（会社概要・製造環境・よくある質問・各商品ページ、2026年10月23日確認）</p>

        <SectionHeading id="age">何か月から？商品別の対象月齢</SectionHeading>
        <p className="text-sm mb-4 leading-relaxed">
          公式FAQは、手づかみ食べを「生後9か月頃からを目安」とし、「歯が5～8本で離乳食後期のメニューを噛んで飲み込むことができれば」としています。商品ごとの目安は次のとおりです。
        </p>
        <ComparisonTable
          headers={["商品", "対象の目安"]}
          rows={[
            ["ぶた肉と野菜入り豆腐ハンバーグ・おやき（つかみ食べスタート2種セット）", "9か月頃〜"],
            ["とり肉と野菜入り豆腐ハンバーグ・お魚入り豆腐ハンバーグ", "12か月頃〜"],
            ["軟飯おにぎり3種（あおさとしらす／小松菜とかつおぶし／きな粉とすりごま）", "12か月頃〜"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          月齢の上限はなく、公式は「大人の方が召し上がっても問題ございません」としています。初めての方には、9か月頃からの2種が入った「つかみ食べスタート2種セット」が用意されています。
        </p>

        <SectionHeading id="price">料金・送料・定期購入</SectionHeading>
        <ComparisonTable
          headers={["商品", "内容量", "1袋", "3袋", "5袋", "定期（1袋）"]}
          rows={[
            ["豆腐ハンバーグ（ぶた肉・とり肉・お魚 各）・おやき", "10個（220g）", "1,690円", "4,550円", "7,080円", "1,521円"],
            ["軟飯おにぎり（3種 各）", "9個（315g）", "1,580円", "4,130円", "6,370円", "1,422円"],
            ["つかみ食べスタート2種セット", "2袋・20個", "3,130円", "−", "−", "2,817円"],
            ["手づかみそうざい4種セット", "4袋・40個", "6,210円", "−", "−", "5,589円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-4">
          ※税込。全商品の1袋・3袋・5袋・セットの価格と定期購入の価格を、2026年12月27日に公式の各商品ページで確認しました（12月17日から変化なし）。定期購入は3袋・5袋セットも10%OFFで、豆腐ハンバーグ・おやきは3袋4,095円・5袋6,372円、軟飯おにぎりは3袋3,717円・5袋5,733円です。商品代のみの1個あたりはハンバーグ約169円、おにぎり約176円（当サイト計算）。
        </p>
        <ComparisonTable
          headers={["セット", "内容", "通常価格", "12月27日の表示価格", "定期購入"]}
          rows={[
            ["手づかみそうざいと軟飯おにぎり全種セット", "全7種（そうざい10個×4袋＋おにぎり9個×3袋＝67個・1,825g）", "9,890円", "8,406円（セール表示）", "7,565円"],
            ["軟飯おにぎり3種セット", "3袋・27個", "4,130円", "4,130円", "3,717円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-4">※税込・公式の商品ページ（2026年12月27日確認。12月17日から変化なし）。全種セットは通常価格に取り消し線が引かれ、8,406円（1袋あたり1,201円）と表示されていました。定期購入の価格は表示価格の10%OFFです。セールの終了日は表示がないため、注文時に公式でご確認ください。</p>
        <SubHeading>送料込みの1個あたり（当サイト計算）</SubHeading>
        <ComparisonTable
          headers={["買い方の例", "商品代", "送料", "合計", "個数", "1個あたり"]}
          rows={[
            ["豆腐ハンバーグ1袋", "1,690円", "1,100円", "2,790円", "10個", "約279円"],
            ["つかみ食べスタート2種セット", "3,130円", "1,100円", "4,230円", "20個", "約212円"],
            ["豆腐ハンバーグ5袋セット", "7,080円", "1,100円", "8,180円", "50個", "約164円"],
            ["全種セット（12月27日の表示価格）", "8,406円", "1,100円", "9,506円", "67個", "約142円"],
            ["豆腐ハンバーグ5袋セット×2（1万円以上）", "14,160円", "無料", "14,160円", "100個", "約142円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-4">※価格・送料は2026年12月27日の公式表示（税込）をもとに当サイトが計算。クーポン・定期割引は含みません。送料無料の条件は合計の購入金額10,000円以上です。</p>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["送料", "全国一律1,100円。合計の購入金額10,000円以上で無料（一部離島・日本国外は配送不可）"],
            ["発送の目安", "月〜木曜の注文＝翌日発送／金曜11:30まで＝翌週月曜／金曜11:30以降〜日曜＝翌週火曜（土日祝・年末年始は発送休み。発送予定日が祝日なら翌営業日）"],
            ["定期購入", "1か月ごとのお届けで10%OFF（全商品・全セットが対象）。商品ページに「自動更新されます。スキップやキャンセルはいつでも可能です」"],
            ["キャンセル", "注文の翌朝10時までに問い合わせフォームかLINEで連絡（以降は不良品・品違いのみ）"],
            ["支払い", "クレジットカード（VISA・Master・AMEX・JCB・Diners Club・DISCOVER）・Apple Pay/Google Pay・PayPay・コンビニ前払い（5日以内）・銀行振込（7日以内）。前払いは入金確認後の発送"],
            ["お届け日時", "注文時の指定は不可。発送後に伝票番号からヤマト運輸のサイトで指定"],
            ["ギフト", "ギフト箱 1個200円（包装紙・のしは不可）、デジタルギフトカード 1,000円〜（有効期限6か月）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-4">※出典: 配送・送料について・ご利用ガイド・特定商取引法に基づく表記・よくある質問・トップページ・各商品ページ（2026年12月27日確認）。定期購入のスキップ・解約の締切日は公式に記載がありませんでした。</p>
        <SubHeading><span id="nenmatsu">年末年始の発送（2026〜2027年）</span></SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          公式の配送ページでは、営業日は「土・日・祝・年末年始を除く平日」で、長期連休をはさむ注文は<strong>翌営業日以降に順次出荷</strong>とされています。休業日はサイト上のお知らせで伝えるとしていますが、2026年12月27日0時台の時点で、<strong>2026〜2027年の年末年始の案内はまだ載っていませんでした</strong>。参考になるのは前の年のお知らせです。
        </p>
        <ComparisonTable
          headers={["項目", "2025〜2026年の公式お知らせ", "2026〜2027年"]}
          rows={[
            ["休業期間", "2025年12月26日〜2026年1月5日", "お知らせなし（12月27日時点）"],
            ["出荷の再開", "12月25日正午以降の注文は、1月6日から出荷", "お知らせなし（12月27日時点）"],
          ]}
        />
        <p className="text-sm mb-4 leading-relaxed">
          同じ日程とは限りませんが、年始に注文した分は休業明けの出荷になる可能性があります。届く日が決まっている場合は、注文の前に公式の問い合わせフォームかLINEで発送日を確かめてください。注文を取り消せるのは、注文の翌朝10時までです。
        </p>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://shop.eatbyhand.co.jp/pages/shipping-policy" target="_blank" rel="noopener noreferrer nofollow" className="underline">配送・送料について</a>・<a href="https://shop.eatbyhand.co.jp/blogs/news/%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E3%81%AE%E7%99%BA%E9%80%81%E3%81%AB%E9%96%A2%E3%81%97%E3%81%A6" target="_blank" rel="noopener noreferrer nofollow" className="underline">お知らせ「年末年始の発送に関して」（2025年12月9日公開・12月26日更新）</a>・ご利用ガイド（いずれも2026年12月27日確認）</p>
        <SubHeading>初めて注文するときの手順</SubHeading>
        <ComparisonTable
          headers={["順番", "すること", "気をつける点"]}
          rows={[
            ["1", "商品一覧から選び、1袋・3袋・5袋か、都度購入・定期購入かを決めてカートに入れる", "都度購入なら次回の自動注文はない"],
            ["2", "カートで個数を確認する。ギフト箱（200円）はここで追加できる", "合計1万円以上で送料が無料になる"],
            ["3", "配送先と支払い方法を入力し、決済画面でクーポンコードを入れる", "初回500円OFFは welcome_tedemogu。届け先と請求先が違うときは請求先も入力"],
            ["4", "「今すぐ支払う」で確定する。コンビニ払い・銀行振込は、届いたメールの案内に沿って支払う", "入金の確認後に発送。携帯キャリアのメールは届かないことがあり、案内は @komoju.com から届く"],
            ["5", "発送のメールに載る伝票番号で、ヤマト運輸のサイトから受け取り日時を指定する", "注文時の日時指定はできない"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 ご利用ガイド・よくある質問・各商品ページ（2026年12月27日確認）</p>
        <SubHeading>使えるクーポン（公式の案内）</SubHeading>
        <ComparisonTable
          headers={["クーポン", "内容", "受け取り方"]}
          rows={[
            ["初回購入", "500円OFF", "決済時にコード welcome_tedemogu を入力（初回のみ）"],
            ["レビュー投稿", "5%OFF", "購入後に届くメールから投稿（1回の注文につき1回まで・再購入時も対象）"],
            ["誕生月", "500円OFF", "子どもの誕生日を登録すると、誕生月にメールでコードが届く"],
            ["LINE友だち登録", "5%OFF", "友だち追加後の最初のメッセージでコードが届く"],
            ["献立PDFのメール受け取り", "初回10%OFF", "公式コラムのフォームでメールアドレスを登録"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 よくある質問「お得に購入できる方法はありますか？」・公式コラム「TEDEMOGUをアレンジして食べよう」（2026年12月27日確認）。クーポンの併用可否は公式に記載がありません。公式は「クーポン、割引は変更になったり、増えることがあります」としています。</p>
        <OfficialButton>TEDEMOGU 公式サイトで料金を確認する</OfficialButton>


        <SectionHeading id="good-reviews">TEDEMOGUの良い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">赤ちゃんが実際に食べた家庭のレビュー記事から、良い評判を出典付きで紹介します（引用は原文ママ・各記事には広告・商品提供の表記があります・2026年10月23日確認）。</p>
        <SubHeading>公式ショップの商品ページのレビュー件数（2026年12月27日）</SubHeading>
        <ComparisonTable
          headers={["商品ページ", "レビュー件数", "平均（5点満点）"]}
          rows={[
            ["つかみ食べスタート2種セット", "24件", "4.5"],
            ["手づかみそうざいと軟飯おにぎり全種セット", "20件", "4.3"],
            ["手づかみそうざい4種セット", "16件", "4.3"],
            ["お魚入り豆腐ハンバーグ", "10件", "4.5"],
            ["とり肉と野菜入り豆腐ハンバーグ", "5件", "4.4"],
            ["きな粉とすりごまの軟飯おにぎり", "5件", "4.4"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※公式ショップ（shop.eatbyhand.co.jp）の各商品ページに埋め込まれた評価データの値（2026年12月27日確認。12月17日から件数の増減なし）。ぶた肉の豆腐ハンバーグ・おやき・ほかのおにぎり2種・おにぎり3種セットのページには件数の表示がありませんでした。表示されている件数は合計80件で、1商品あたり最大24件と多くありません。公式FAQによるとレビューを投稿すると次回5%OFFのクーポンがもらえるため、評価は購入して投稿した人の範囲の数字として見てください。本文は転載していません。</p>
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

        <SectionHeading id="bad-reviews">TEDEMOGUの悪い口コミ・評判（出典付き）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">否定的な意見も出典付きで掲載しています。購入前にご確認いただきたい点です。</p>
        {badReviewCategories.map((category) => (
          <div key={category.title} className="mb-6">
            <SubHeading>{category.title}</SubHeading>
            <div className="space-y-2 mb-3">
              {category.reviews.map((review, i) => (
                <SourcedReview key={i} review={review} tone="bad" />
              ))}
            </div>
            <div className="bg-cream rounded-lg p-3 text-sm leading-relaxed">
              <p className="font-bold text-xs text-warm-gray mb-1">編集部の補足</p>
              <p>{category.comment}</p>
            </div>
          </div>
        ))}

        <SectionHeading id="allergy">アレルゲン・温め方・保存</SectionHeading>
        <ComparisonTable
          headers={["商品", "特定原材料（商品ページの表示）"]}
          rows={[
            ["お魚入り豆腐ハンバーグ", "大豆"],
            ["ぶた肉と野菜入り豆腐ハンバーグ", "豚肉・大豆"],
            ["とり肉と野菜入り豆腐ハンバーグ", "鶏肉・大豆"],
            ["北海道産じゃがいものおやき", "大豆（原材料のまぐろ水煮に大豆を含む）"],
            ["きな粉とすりごまおにぎり", "ごま・大豆"],
            ["あおさとしらす／小松菜とかつおぶしおにぎり", "なし（しらす・あおさには、ごく小さなえび・かに等が混ざる可能性の表示あり）"],
          ]}
        />
        <p className="text-sm mb-4 leading-relaxed">
          全商品に「同工場では、乳成分、卵、小麦、そば、落花生、えび、かにを使用」と表示されています（表の特定原材料とあわせて2026年12月27日に各商品ページで確認）。重いアレルギーがある場合は、医師に相談するよう公式も案内しています。
        </p>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["温め方", "凍ったまま皿に移し、ラップをして電子レンジ。そうざいは600Wで1個40秒、おにぎりは1個50秒（3個で2分）"],
            ["1食の目安", "おにぎり2〜3個、そうざい1〜2個"],
            ["保存・賞味期限", "−18℃以下で冷凍保存・製造から1年。開封後は密封して冷凍し早めに。解凍後は時間を置かずに食べ、再冷凍は不可"],
          ]}
        />
        <SubHeading>1個あたりの栄養成分（公式の商品ページ）</SubHeading>
        <ComparisonTable
          headers={["商品（1個）", "カロリー", "たんぱく質", "脂質", "炭水化物", "食塩相当量"]}
          rows={[
            ["ぶた肉の豆腐ハンバーグ", "26kcal", "2.8g", "1.1g", "1.1g", "0.04g"],
            ["とり肉の豆腐ハンバーグ", "26kcal", "3.2g", "1.0g", "1.1g", "0.04g"],
            ["お魚入り豆腐ハンバーグ", "32kcal", "3.7g", "1.0g", "1.6g", "0.07g"],
            ["じゃがいものおやき", "27kcal", "0.7g", "0.0g", "6.2g", "0.02g"],
            ["おにぎり（あおさとしらす）", "46kcal", "1.0g", "0.4g", "9.5g", "0.02g"],
            ["おにぎり（小松菜とかつおぶし）", "46kcal", "1.1g", "0.4g", "9.3g", "0.0g"],
            ["おにぎり（きな粉とすりごま）", "49kcal", "1.0g", "0.6g", "9.8g", "0.0g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          公式の1食の目安（おにぎり2〜3個、そうざい1〜2個）に当てはめると、おにぎりは92〜147kcal、そうざいは26〜64kcalです（当サイト計算）。おやきは野菜のおかずに見えますが、1個のたんぱく質は0.7gで、豆腐ハンバーグ（2.8〜3.7g）とは役割が違います。主食のおにぎり、たんぱく質のハンバーグ、野菜のおやきと分けて組み合わせると選びやすくなります。
        </p>
        <p className="text-xs text-warm-gray mb-6">※出典: TEDEMOGU公式 よくある質問・各商品ページ（2026年12月27日確認）</p>

        <SectionHeading id="comparison">ほかの冷凍離乳食との比較</SectionHeading>
        <ComparisonTable
          headers={["サービス", "対象", "料金の例（税込）", "購入方法"]}
          rows={[
            ["TEDEMOGU", "9か月頃〜（手づかみ食べ）", "1袋1,580〜1,690円（9〜10個）", "都度購入（定期10%OFFも可）"],
            ["the kindest", "かみかみ期（9〜11か月）など", "スターターセット5パウチ2,960円（初回15%OFFで2,516円）", "都度・定期"],
            ["First Spoon 赤ちゃんの給食 定期便", "5〜10か月", "4,500円（初回50%OFFで2,250円）", "月1回の定期便"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※各社公式サイトの表示（2026年10月23日確認）。First Spoon は税込・税抜の表記がありませんでした。TEDEMOGU は「手に持って食べる固形」、ほかの2社はスプーンで与えるパウチ・カップ型が中心で、用途が異なります。
        </p>

        <SectionHeading id="recommend">向いている家庭・向いていない家庭</SectionHeading>
        <SubHeading>TEDEMOGUが向いている家庭</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            <li>✓ 離乳食後期に、手づかみ食べの練習を始めたい</li>
            <li>✓ 手づかみ用のおやき・ハンバーグを作る時間がない</li>
            <li>✓ 調味料を使っていない、少量ずつ出せる冷凍ストックがほしい</li>
          </ul>
        </div>
        <SubHeading>TEDEMOGUが向いていない家庭</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            <li>✗ 離乳食初期・中期（ペースト状）のものを探している</li>
            <li>✗ 1回の注文が少量で、送料1,100円の負担が大きい</li>
            <li>✗ 卵・乳・小麦の重いアレルギーがあり、同じ工場での製造が気になる</li>
          </ul>
        </div>
        <p className="text-sm mb-6 leading-relaxed">
          1歳半を過ぎて幼児食に移ったら、<Link href="/articles/mogumo-kuchikomi/" className="text-accent hover:text-accent-dark underline">冷凍幼児食モグモの口コミ・評判</Link>もご覧ください。歯固め用のおやつは<Link href="/articles/mogumoguimo-kuchikomi/" className="text-accent hover:text-accent-dark underline">MOGUMOGUいもの記事</Link>で紹介しています。
        </p>


        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <div className="bg-cream rounded-xl p-6 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            TEDEMOGUは、<strong>手づかみ食べの練習に合わせて作られた冷凍離乳食</strong>です。実食した家庭の記事では「握っても崩れない」「自分から積極的に食べた」「1分もかからず準備できる」と評価されています。
          </p>
          <p>
            気になるのは、1万円未満の注文にかかる送料1,100円と、単品7種類というメニューの少なさです。まずは9か月頃からの「つかみ食べスタート2種セット」で子どもの反応を見て、続けるならまとめ買いや定期購入（10%OFF）で送料と単価を抑える流れが始めやすい方法です。
          </p>
        </div>

        <OfficialButton>TEDEMOGU 公式サイトで最新の料金・商品を見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/mogumo-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">モグモ（冷凍幼児食）の口コミ・評判</Link></li>
            <li><Link href="/articles/the-kindest-rinyushoku/" className="text-accent hover:text-accent-dark transition-colors">カインデスト（the kindest）の離乳食の料金・定期便の条件</Link></li>
            <li><Link href="/articles/mogumoguimo-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">MOGUMOGUいも（歯固め干し芋）の口コミ・評判</Link></li>
            <li><Link href="/articles/mogumogu-oyatsubin-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">MOGUMOGUおやつ便（子どものおやつ定期便）の口コミ・評判</Link></li>
            <li><Link href="/articles/sango-osusume/" className="text-accent hover:text-accent-dark transition-colors">産後におすすめの宅配弁当ランキング</Link></li>
            <li><Link href="/articles/mamano-kyushoku-reviews/" className="text-accent hover:text-accent-dark transition-colors">ママの休食の口コミ・評判</Link></li>
            <li><Link href="/articles/homeal-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ホーミール（homeal）の口コミ・評判</Link></li>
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
