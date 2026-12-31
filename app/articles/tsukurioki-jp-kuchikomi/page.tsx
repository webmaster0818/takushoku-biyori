import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

const AFF_URL = "https://t.felmat.net/fmcl?ak=W8657U.1.61304253.B1357443"; // felmat 8657 12/23
const AFF_IMP = "https://t.felmat.net/fmimp/W8657U.61304253.B1357443";

const ARTICLE_TITLE =
  "つくりおき.jp(現ツクリオ)の口コミ・評判は？まずいって本当？良い・悪い評価を出典付きで中立検証【2026年12月最新】";
const ARTICLE_DESCRIPTION =
  "ツクリオ（旧つくりおき.jp）はまずい？LiPro・HonNe等の口コミ記事では「まずい」は主な不満ではなく、不満は価格・配送枠・子どもの好み。公式は「大人も子供も食べられる薄味」。料金は4人前週3食10,690円（初回6,690円）・2人前週3食7,990円（税込・送料込）。年末年始の休みも確認。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/tsukurioki-jp-kuchikomi/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "つくりおき.jp 口コミ, つくりおき.jp 評判, つくりおき.jp まずい, ツクリオ 口コミ, ツクリオ 評判, つくりおき.jp 料金, つくりおき.jp エリア, 作り置き 宅配, 宅食 口コミ",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-07-04T00:00:00+09:00",
    modifiedTime: "2027-01-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "つくりおき.jp（ツクリオ）の料理はどれくらい日持ちする？",
    answer:
      "お届け日を含めて冷蔵で4日間です（一部に5日間の商品もあり、商品ラベルの消費期限で確認します）。パワーシールも、配達当日に受け取れば4日間です。食べきれない分は、「冷凍不可」の表示がないメニューなら容器のまま冷凍できます。公式は、食べる前に冷蔵庫で12〜24時間かけて解凍してから温める方法をすすめています（公式ヘルプ・利用ガイド・2026年12月24日確認）。",
  },
  {
    question: "つくりおき.jpの対応エリアは？",
    answer:
      "4人前プランは日本全国（沖縄・離島など一部地域を除く）で利用できます（公式ヘルプ「対応エリアはどこですか」・2026年12月24日確認）。2人前週3食プランは、東北〜関西の29都府県限定です。なお公式の「通常品とパワーシール、どちらで届きますか」では、パワーシール配送を「北海道・宮崎県・鹿児島県・沖縄県を除く43都府県」と案内しており、ページによって表記が異なります。お住まいの地域が対象かどうかは、公式サイト・LINEでの登録時に確認できます。",
  },
  {
    question: "つくりおき.jpの注文方法は？アプリはある？",
    answer:
      "注文はLINEで完結します。公式サイトからLINEの友だち登録をし、LINE上でプラン選択・お届け日の管理・お休み設定などの手続きを行う仕組みです。専用アプリはなく、普段使っているLINEで管理できる手軽さが特徴です。",
  },
  {
    question: "つくりおき.jpはスキップ（お休み）や解約はできる？",
    answer:
      "はい。公式サイトによると「お休み週の設定もできます」「休会や解約は無料」とされています。注文回数の縛りはありません。1週だけ休むときは、LINEの「注文スケジュール」で変更したい週を選び「お休み週登録をする」を押します。退会は、LINEで「5」と送り、自動メッセージのあとに「退会希望」とだけ送って、届いたURLから手続きします。どちらも締切はお届け前週の水曜23時59分で、1回だけ試す場合は初回お届け週の水曜23時59分までに手続きします（公式ヘルプ・2026年12月24日確認）。",
  },
  {
    question: "パワーシールとは何ですか？",
    answer:
      "パワーシールは、窒素充填によって食材の酸化を抑える密閉包装です。東京23区内などの通常便エリア（公式が委託する配達パートナーが保冷バッグで配達）の外では、パワーシール包装のうえヤマト運輸のクール宅急便（冷蔵）で届きます。公式サイトは「密閉包装で衛生的」「運搬時の異物混入や汁漏れの心配は不要」と説明しています。保存期間の目安は配達当日受け取りで冷蔵4日間です。調理日は、通常品が配達当日（8〜16時配達は前日夜）、パワーシールは配達の前々日です（公式よくあるご質問・2026年12月24日確認）。",
  },
  {
    question: "ツクリオの年末年始の配達は？",
    answer:
      "2026年12月31日（木）〜2027年1月5日（火）は、すべてのお届けが休みです。公式ヘルプでは、通常品は1月5日まで、パワーシールは1月7日（木）までを休止期間としています。1月6日〜8日の再開日は利用者ごとに異なるため、LINEの「注文スケジュール」で確認します。1月4日の週の変更・お休みの締切（2026年12月30日23時59分）は過ぎています（公式のお知らせ・ヘルプ・2026年12月24日確認）。",
  },
  {
    question: "ツクリオはメニューを選べる？アレルギー対応は？",
    answer:
      "メニューは週替わりのおまかせです。公式ヘルプは「お客さまご自身ではお選びいただけません」とし、食べられないものやアレルギーによるメニューの変更も受け付けていません。一方、年末年始のお知らせには「お好みメニュー変更機能」という名前が出てきますが、公開ページでは条件の説明を確認できませんでした。使えるかどうかはLINEで確認してください。アレルギーは、特定原材料など28品目を成分表示表か容器のシールに記載しています（2026年12月24日確認）。",
  },
  {
    question: "ツクリオは置き配や時間指定ができる？",
    answer:
      "時間帯は選べます。パワーシールは8〜12時・14〜16時・16〜18時・18〜20時・19〜21時、東京23区の通常品は16時以降の3枠が基本で、8〜10時（土日のみ）などの枠もあります。枠に空きがないと選べません。置き配は、通常品では選択肢がなく、パワーシールで依頼した場合は品質の保証ができないと案内されています（公式ヘルプ・2026年12月24日確認）。",
  },
  {
    question: "ツクリオは申し込んでから何日で届く？",
    answer:
      "月〜水曜日に手続きすると翌週、木〜日曜日だと翌々週のお届けです。注文は毎週水曜日に確定するため、水曜日の手続きなら最短で5日後の月曜日に届きます（公式ヘルプ・2026年12月24日確認）。",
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
          <span className="text-foreground">つくりおき.jpの口コミ・評判</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "about", label: "つくりおき.jp（ツクリオ）とは？基本情報まとめ" },
    { id: "good-reviews", label: "つくりおき.jpの良い口コミ・評判（出典付き）" },
    { id: "bad-reviews", label: "つくりおき.jpの悪い口コミ・評判（出典付き）" },
    { id: "mazui", label: "つくりおき.jpはまずい？味の評判を検証" },
    { id: "merits", label: "口コミから分かるメリット5つ" },
    { id: "demerits", label: "注意すべきデメリット3つ" },
    { id: "price", label: "つくりおき.jpの料金・配送を解説" },
    { id: "recommend", label: "おすすめな人・おすすめしない人" },
    { id: "comparison", label: "冷凍宅配弁当との違い（簡易比較）" },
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
    title: "味が家庭的で美味しい・ハズレがない",
    reviews: [
      {
        text: "え、全然美味しいやん！",
        meta: "3人家族・福岡在住の利用者インタビュー",
        sourceName: "つくりおき.jp公式 お客様インタビュー",
        sourceUrl: "https://www.tsukurioki.jp/interview/page4",
      },
      {
        text: "めちゃくちゃ美味しくてハズレがない",
        meta: "HonNe掲載のX（旧Twitter）投稿",
        sourceName: "HonNe（EXIDEA運営）",
        sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
      },
      {
        text: "どのおかずもおいしくて、捨ておかずみたいのがなく最高",
        meta: "高校生男子のいる家庭の声",
        sourceName: "HAPPINESS! magazine（ティップネス）",
        sourceUrl: "https://online.tipness.co.jp/feature/home_meal/ready-made/",
      },
    ],
  },
  {
    title: "家事の負担が減り、時間と気持ちの余裕が生まれる",
    reviews: [
      {
        text: "メイン作らなくていいってかなり楽",
        meta: "HonNe掲載のX（旧Twitter）投稿",
        sourceName: "HonNe（EXIDEA運営）",
        sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
      },
      {
        text: "これは“食事だけじゃなく、時間や気持ちの余裕も買っている”という感覚",
        meta: "利用者インタビュー",
        sourceName: "つくりおき.jp公式 お客様インタビュー",
        sourceUrl: "https://www.tsukurioki.jp/interview/page4",
      },
      {
        text: "どれ食べてもおいしい。自炊より遥かに多いレパートリー",
        meta: "利用経験者の声",
        sourceName: "LiPro（イード運営）",
        sourceUrl: "https://meals.iid.co.jp/tsukuriokijp-yameta/",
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
    title: "値段が高い・毎週の出費が気になる",
    reviews: [
      {
        text: "毎回の出費が痛い",
        meta: "1年利用レビュー",
        sourceName: "note（カッパパ）",
        sourceUrl: "https://note.com/kappapa_meallife/n/nb4a82d97eef3",
      },
    ],
    comment:
      "4人前・週3食で10,690円（税込・送料込）は、1人前あたり約891円です（公式表記・2026年12月24日確認）。冷凍弁当の最安クラス（400円前後）と比べると高めです。ただし「調理済みの手作りおかずが冷蔵で届き、買い物・調理・献立決めが丸ごと不要になる」対価と考えるかで評価が分かれます。外食や惣菜購入との比較なら妥当な価格帯です。",
  },
  {
    title: "子どもの好みに合うかは分かれる・量の使い勝手",
    reviews: [
      {
        text: "子どもが副菜をほぼ食べない、分量も多い",
        meta: "やめた理由の声",
        sourceName: "LiPro（イード運営）",
        sourceUrl: "https://meals.iid.co.jp/tsukuriokijp-yameta/",
      },
      {
        text: "シンプルな味が好きな子供には当たり外れある",
        meta: "HonNe掲載のX（旧Twitter）投稿",
        sourceName: "HonNe（EXIDEA運営）",
        sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
      },
      {
        text: "余った分をお弁当に回したいという点では少し足りない",
        meta: "利用者インタビュー内の感想",
        sourceName: "つくりおき.jp公式 お客様インタビュー",
        sourceUrl: "https://www.tsukurioki.jp/interview/page4",
      },
    ],
    comment:
      "メニューはおまかせ（週替わり）なので、子どもの好き嫌いが多い家庭では食べムラが出ることがあります。一方で「量が多い」という声は大人には利点にもなり、家族構成によって評価が変わるポイントです。4人前の内訳は「大人2名＋子供2名」想定と公式が明記しています。",
  },
  {
    title: "配送枠・曜日の融通が利きにくいことがある",
    reviews: [
      {
        text: "空きがない😭人気なのねぇ",
        meta: "配送枠についてのHonNe掲載X投稿",
        sourceName: "HonNe（EXIDEA運営）",
        sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
      },
      {
        text: "配達曜日が変えたい曜日に変えられない",
        meta: "やめた理由の声",
        sourceName: "LiPro（イード運営）",
        sourceUrl: "https://meals.iid.co.jp/tsukuriokijp-yameta/",
      },
    ],
    comment:
      "人気エリアでは希望の配送枠が埋まっていることがあります。冷蔵配送のため受け取りの制約が冷凍弁当より大きい点は、共働きで帰宅が遅い家庭では要確認です。パワーシール便（ヤマトのクール便）エリアでは時間帯指定の選択肢が変わるため、登録時に自宅エリアの配送条件をご確認ください。",
  },
];

/* ---------- Page Component ---------- */

export default function TsukuriokiJpKuchikomiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-07-04T00:00:00+09:00",
    dateModified: "2027-01-01T00:00:00+09:00",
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
        name: "つくりおき.jpの口コミ・評判",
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
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-tsukurioki.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-tsukurioki-m.webp)" }}>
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
            <time dateTime="2027-01-01">更新: 2027年1月1日（過ぎた年末の締切の記載を更新。2026年12月24日: 料金・配送・締切・年末年始を公式で確認）</time>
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

        {/* 結論：まずい？（2026-11-13 追加・出典と公式は同日確認） */}
        <div id="mazui-answer" className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white text-sm leading-relaxed">
          <p className="font-bold text-base mb-2">【結論】ツクリオ（旧つくりおき.jp）はまずい？</p>
          <p className="mb-3">
            確認した第三者の口コミ記事では、<strong>「まずい」は主な不満として挙がっていません</strong>。不満の中心は<strong>価格・配送枠（曜日）・子どもの好み</strong>で、味については「薄味」「大人には少し濃い」と家庭によって感じ方が分かれています。公式は味付けを「大人も子供も一緒に食べられる薄味」と案内しています。
          </p>
          <p className="font-bold mb-2">料金と量（公式・税込・送料込み）</p>
          <ComparisonTable
            headers={["プラン", "初回", "2回目以降", "1人前あたり", "品数"]}
            rows={[
              ["4人前×週3食", "6,690円", "10,690円", "891円（初回558円）", "主菜3・副菜5"],
              ["4人前×週5食", "12,960円", "16,960円", "848円（初回648円）", "主菜5・副菜6"],
              ["2人前×週3食", "初回価格の表示なし", "7,990円", "1,332円", "主菜3・副菜5"],
              ["2人前×週5食", "初回価格の表示なし", "11,990円", "1,199円", "主菜5・副菜6"],
            ]}
          />
          <p className="font-bold mb-2">申し込む前に確認したい条件（公式）</p>
          <ComparisonTable
            headers={["項目", "内容"]}
            rows={[
              ["値上げ", "4人前プランは2026年10月5日のお届け分から改定（週3食 9,990→10,690円、週5食 15,960→16,960円）。2人前は据え置き"],
              ["1パックの量", "週3食プランで主菜 約350〜600g・副菜 約160〜300g（目安）"],
              ["回数の縛り", "なし。解約手数料もなし。1回だけの利用もできる"],
              ["締切", "変更・お休み・退会ともお届け前週の水曜23時59分。決済後（木曜朝）のキャンセルは不可"],
              ["年末年始", "12月31日〜1月5日は全便休み（パワーシールは1月7日まで）。1月4日の週の変更は締切済み（12月30日）"],
              ["日持ち", "お届け日を含め冷蔵4日間。「冷凍不可」の表示がないメニューは容器のまま冷凍できる"],
              ["届く範囲", "4人前は全国（沖縄・離島など一部を除く）。2人前×週3食は29都府県"],
            ]}
          />
          <p className="font-bold mb-2">味についての記載（出典付き）</p>
          <ComparisonTable
            headers={["出典", "味についての記載"]}
            rows={[
              ["LiPro", "イード運営・2026年10月30日更新。「悪い口コミに「まずい」は挙がっていません。出ているのは大人からの「味が少し濃い」という評価です」。SNSでよく見られる不満は「味ではなく届く曜日と時間」"],
              ["HonNe", "EXIDEA運営。X（旧Twitter）の口コミを調べた結果として「まずいという声はほとんどなく」"],
              ["HAPPINESS!", "ティップネスのWebマガジン。「だしを中心とした優しい味付け」「子どもでも食べられるくらいの薄味」"],
              ["ツクリオ公式", "管理栄養士監修のレシピをもとにプロが手作り。「大人も子供も一緒に食べられる薄味」。公式ヘルプは「味の濃淡に対する感じ方は個人差がはげしい」とも説明。2027年1月4日の週の主菜は、さばの味噌煮・豚肉と茄子の黒酢炒め・鶏肉と長芋の南蛮揚げ（週5食はマカロニえびグラタン・家常豆腐が加わる）"],
            ]}
          />
          <p className="text-xs text-warm-gray">
            ※出典：
            <a href="https://meals.iid.co.jp/tsukuriokijp-yameta/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent">LiPro</a>・
            <a href="https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent">HonNe</a>・
            <a href="https://online.tipness.co.jp/feature/home_meal/ready-made/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent">HAPPINESS! magazine</a>・
            <a href="https://www.tsukurioki.jp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ツクリオ公式トップ</a>・
            <a href="https://www.tsuklio.com/service/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">料金・プラン</a>・
            <a href="https://www.tsukurioki.jp/help" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">公式ヘルプ</a>・
            <a href="https://www.tsuklio.com/news/20261126/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">年末年始のお知らせ</a>・
            <a href="https://www.tsuklio.com/news/20260918/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">価格改定のお知らせ</a>・
            <a href="https://www.tsuklio.com/menu/20270104/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">1月4日週のメニュー</a>
            （公式は2026年12月24日、口コミ記事は2026年11月13日確認・引用は原文ママ）。当サイトは実食していません。詳しくは<a href="#mazui" className="text-accent underline">味の評判の検証</a>へ。
          </p>
        </div>

        {/* Lead */}
        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「つくりおき.jpって実際どうなの？」「まずいって口コミは本当？」——プロが手作りした<strong>冷蔵の作り置きおかず</strong>を週1回届けてくれる人気サービス、つくりおき.jp。提供食数は3,500万食を突破し（公式サイトの表示・2026年12月24日確認）、<strong>2026年3月には「ツクリオ（Tsuklio）」へ名称変更</strong>されました。本記事では検索されることの多い旧名称「つくりおき.jp」で表記します。
          </p>
          <p className="mb-3">
            この記事では、<strong>公開されている実在のレビュー・利用者インタビューを出典付きで整理</strong>し、良い口コミ・悪い口コミの両方を中立に検証します。「まずい」と言われる理由についても解説します。
          </p>
          <p>
            さらに、<strong>料金プラン・対応エリア・冷蔵配送の仕組み（パワーシール）</strong>まで詳しく解説します。つくりおき.jpが自分の家庭に合うかどうか、この記事で判断できます。
          </p>
        </div>

        {/* 結論ボックス（ファーストビュー） */}
        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">つくりおき.jpが向いている方</p>
          <p className="text-sm leading-relaxed mb-4">
            つくりおき.jpは、<strong>「家族分の夕食作りを丸ごと手放したい共働き・子育て家庭」</strong>に向いたサービスです。冷凍弁当と違い、プロが手作りした家庭料理が冷蔵で届き、大皿に盛り替えて食卓に出せるのが最大の特徴です。口コミでは「ハズレがない美味しさ」「メインを作らなくていい楽さ」が高評価の一方、価格の高さ・子どもの好み・配送枠は注意点として挙がっています。「まずい」という声は少数派ですが、味の感じ方には個人差があります（<a href="#mazui" className="text-accent underline">検証セクションへ</a>）。
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 良いと評価されやすい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>手作りの家庭料理が冷蔵で届く（レンジ数分）</li>
                <li>買い物・献立決め・調理が丸ごと不要になる</li>
                <li>LINEだけで注文・お休み設定が完結</li>
              </ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>週7,990円〜（2人前3食）・4人前3食は10,690円と出費は大きめ</li>
                <li>冷蔵で4日間。冷凍できないメニューもある</li>
                <li>メニューはおまかせ・配送枠に限りあり</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray mb-4">
            ※料金・キャンペーン・対応エリアは時期により変動します。最新の正確な情報は公式サイトでご確認ください。
          </p>
          <a
            href={AFF_URL}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition"
          >
            つくりおき.jp（ツクリオ）公式サイトで最新の料金・エリアを見る →
          </a><img src={AFF_IMP} width={1} height={1} alt="" style={{ border: "none" }} />
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        {/* ===== 基本情報 ===== */}
        <SectionHeading id="about">つくりおき.jp（ツクリオ）とは？基本情報まとめ</SectionHeading>
        <ServiceCapture id="tsukurioki" />{/* svc-cap-202610 */}

        <p className="text-sm mb-6 leading-relaxed">
          つくりおき.jp（現ツクリオ）は、株式会社Antway（2018年創業・東京都千代田区）が運営する<strong>手作りおかずの週次宅配サービス</strong>です。栄養士が監修したレシピをプロの調理スタッフが手作りし、<strong>冷凍せず冷蔵のまま</strong>週1回届けるのが最大の特徴です。提供食数は公式サイトの表示で3,500万食を超え（2026年12月24日確認）、2026年3月17日にサービス名を「ツクリオ」へ変更しました（公式プレスリリースより）。
        </p>

        <SubHeading>つくりおき.jpの基本スペック</SubHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社Antway（2018年創業・東京都千代田区）"],
            ["サービス形態", "手作りおかずの週1回宅配（冷蔵・冷凍ではない）"],
            ["メニュー", "栄養士監修の週替わりおまかせ（主菜＋副菜）"],
            ["プラン", "2人前週3食 / 2人前週5食 / 4人前週3食 / 4人前週5食"],
            ["保存期間", "お届け日を含み冷蔵4日間（一部5日間）。「冷凍不可」以外は冷凍もできる"],
            ["配送", "通常便＝委託の配達パートナーが保冷バッグで配達（東京23区など）／パワーシール便＝ヤマト運輸のクール宅急便（公式・2026年12月24日確認）"],
            ["注文方法", "LINEで完結（友だち登録→注文・お休み設定）"],
            ["解約・休会", "無料（お休み週の設定も可能）"],
            ["対応エリア", "4人前プランは全国（沖縄・離島など除く）/ 2人前×週3食プランは29都府県"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: ツクリオ（旧つくりおき.jp）公式サイト・公式ヘルプ（2026年12月24日確認）。最新情報は公式サイトでご確認ください。
        </p>

        <SubHeading>料金プラン概要（税込・送料込）</SubHeading>
        <ComparisonTable
          headers={["プラン", "週あたり料金", "1食（人前）あたり目安"]}
          rows={[
            ["2人前×週3食", "7,990円", "1人前あたり1,332円"],
            ["2人前×週5食", "11,990円", "1人前あたり1,199円"],
            ["4人前×週3食", "10,690円", "1人前あたり891円"],
            ["4人前×週5食", "16,960円", "1人前あたり848円"],
          ]}
        />
        <p className="text-sm mb-2 leading-relaxed">
          公式ヘルプによると「料金は税込み、送料込みの価格です」「4人前の内訳は、大人2名子供2名です」と案内されています。<strong>1人前あたり848〜1,332円</strong>（4人前週5食が最安）で、買い物も調理も不要の手作りおかずが揃う計算です。公式トップでは4人前プランに初回限定価格（週3食6,690円・週5食12,960円）が表示されています（2026年12月24日確認）。
        </p>
        <p className="text-xs text-warm-gray mb-6">
          ※出典: ツクリオ公式ヘルプ「料金はいくらですか」・公式トップです（2026年12月24日確認）。価格・キャンペーンは変更される場合があるため、最新は公式サイトでご確認ください。
        </p>

        <SubHeading>つくりおき.jpの3つの特徴</SubHeading>
        <div className="space-y-3 mb-6">
          {[
            {
              title: "冷凍ではなく「冷蔵」の手作りおかず",
              text: "調理した料理が冷蔵のまま届くため、解凍の手間がかかりません。調理日は、東京23区の通常品が配達当日（8〜16時配達は前日夜）、それ以外の地域のパワーシールは配達の前々日です。食卓では大皿や食器に盛り替えて出せるので、「宅配感」が出にくく、家庭の夕食としてそのまま成立します。",
            },
            {
              title: "献立決め・買い物・調理・洗い物が丸ごと不要",
              text: "週3食または週5食分の主菜・副菜がまとめて届くため、平日の「今日の夕飯どうしよう」から解放されます。栄養士監修のレシピで、家庭では手間のかかる多品目のおかずが揃うのも利点です。",
            },
            {
              title: "LINEだけで注文からお休み設定まで完結",
              text: "専用アプリのインストールは不要で、LINEの友だち登録だけで注文・変更・お休み週の設定ができます。休会・解約も無料なので、「1週間だけ試す」「忙しい月だけ使う」という柔軟な使い方が可能です。",
            },
          ].map((item) => (
            <div key={item.title} className="bg-green-50 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== 良い口コミ ===== */}
        <SectionHeading id="good-reviews">つくりおき.jpの良い口コミ・評判（出典付き）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          公式の利用者インタビューと第三者メディアのレビュー記事から、良い評判を出典付きで紹介します（引用は原文ママ）。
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

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">補足：継続利用者の評価</p>
          <p>
            1年間利用したレビュー（
            <a
              href="https://note.com/kappapa_meallife/n/nb4a82d97eef3"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline hover:text-accent"
            >
              note・カッパパ
            </a>
            ）では「手作り感のある美味しい惣菜が冷蔵庫から取り出して温めるだけで食べられる」「一度使うと便利過ぎてやめられなくなる」と、利便性への評価が続いています。
          </p>
        </div>

        {/* ===== 悪い口コミ ===== */}
        <SectionHeading id="bad-reviews">つくりおき.jpの悪い口コミ・評判（出典付き）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          否定的な意見も出典付きで掲載しています。契約前にご確認いただきたい注意点です。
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
        <SectionHeading id="mazui">つくりおき.jpはまずい？味の評判を検証</SectionHeading>

        <p className="text-sm mb-4 leading-relaxed">
          「つくりおき.jp まずい」と検索されることがありますが、今回確認した複数の公開レビューでは、<strong>「まずい」という直球の評価はほとんど見つからず、味の評価はおおむね良好</strong>でした。実態を整理します。
        </p>

        <SubHeading>味の傾向：だし中心の「家庭料理」路線</SubHeading>
        <div className="space-y-3 mb-6">
          <div className="bg-cream rounded-lg p-4 text-sm leading-relaxed">
            <p className="mb-1.5">
              ティップネス運営のHAPPINESS! magazineは、つくりおき.jpの味を「だしを中心とした優しい味付け」「子どもでも食べられるくらいの薄味」と評しています。また1年利用者のレビューでは「めちゃくちゃ手が込んだ高級そうな料理はありません」（note・カッパパ）と、レストラン系ではなく<strong>家庭料理路線</strong>であることが指摘されています。
            </p>
            <p className="text-xs text-warm-gray">
              出典:{" "}
              <a
                href="https://online.tipness.co.jp/feature/home_meal/ready-made/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                HAPPINESS! magazine
              </a>
              ・
              <a
                href="https://note.com/kappapa_meallife/n/nb4a82d97eef3"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-accent"
              >
                note（カッパパ）
              </a>
            </p>
          </div>
        </div>

        <SubHeading>「合わない」と感じる人の特徴</SubHeading>
        <div className="space-y-2 mb-6">
          <SourcedReview
            review={{
              text: "ちょっと子供には味が濃いな〜",
              meta: "HonNe掲載のX（旧Twitter）投稿",
              sourceName: "HonNe（EXIDEA運営）",
              sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
            }}
            tone="bad"
          />
          <SourcedReview
            review={{
              text: "シンプルな味が好きな子供には当たり外れある",
              meta: "HonNe掲載のX（旧Twitter）投稿",
              sourceName: "HonNe（EXIDEA運営）",
              sourceUrl: "https://exidea.co.jp/blog/meal/home-meal/tsukurioki-jp/",
            }}
            tone="bad"
          />
        </div>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">編集部の見解：「まずい」は少数派です。分かれ目は「家庭の味の基準」</p>
          <p className="mb-2">
            興味深いのは、同じ子育て家庭でも「薄味」と感じる声と「子供には濃い」と感じる声の<strong>両方が実在する</strong>ことです。つくりおき.jpは大人も子どもも食べられる中間的な家庭料理の味付けのため、各家庭の普段の味の濃さを基準に、濃くも薄くも感じられるということです。
          </p>
          <p>
            また、退会理由を分析したLiProの記事でも、離脱の主因は味ではなく<strong>配送の融通性・受け取り制約</strong>と報告されています。「まずいから続かない」サービスではなく、「美味しいが、価格と受け取りの都合が合うか」で判断すべきサービスと言えます。
          </p>
        </div>

        {/* ===== メリット ===== */}
        <SectionHeading id="merits">口コミから分かるメリット5つ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          口コミや公開情報から見えてくるつくりおき.jpのメリットを5つにまとめました。
        </p>

        {[
          {
            num: 1,
            title: "「手作りの家庭料理」がそのまま食卓に出せる",
            text: "冷凍弁当と違い、プロが手作りした冷蔵のおかずが届くため、盛り替えれば家庭の夕食としてそのまま成立します。「え、全然美味しいやん！」（公式インタビュー）のように、宅配惣菜への先入観が覆されたという声が目立ちます。",
          },
          {
            num: 2,
            title: "夕食作りの工程が丸ごと消える",
            text: "献立決め・買い物・調理・(大部分の)洗い物が不要になります。「メイン作らなくていいってかなり楽」（HonNe掲載のX投稿）、「時間や気持ちの余裕も買っている」（公式インタビュー）と、時短を超えた精神的な余裕への評価が多いのが特徴です。",
          },
          {
            num: 3,
            title: "栄養士監修×週替わりで自炊よりレパートリーが広い",
            text: "「自炊より遥かに多いレパートリー」（LiPro掲載の声）という評価の通り、家庭では作りにくい多品目の主菜・副菜が毎週替わりで届きます。栄養士監修のため、栄養バランスを考える負担も減らせます。",
          },
          {
            num: 4,
            title: "LINE完結・休会解約無料で始めやすい",
            text: "LINEの友だち登録だけで始められ、「LINEポチで無限に休める。ほっといても勝手に届く」（LiPro掲載の声）という手軽さも評価されています。休会・解約は無料で、1週間から試せるため、お試しのハードルが低いサービスです。",
          },
          {
            num: 5,
            title: "パワーシールで全国配送に対応（4人前プラン）",
            text: "窒素充填のパワーシール包装＋ヤマトのクール便により、4人前プランは沖縄・離島などを除く全国で利用可能です。公式は「密閉包装で衛生的」「汁漏れの心配は不要」と説明しており、通常便エリア外でも品質を保った配送が受けられます。",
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
            title: "冷蔵で4日間。長く置くには冷凍が必要",
            text: "保存期間はお届け日を含み冷蔵4日間です。食べきれない分は冷凍できますが、「冷凍不可」と表示されたメニューもあります。冷凍弁当のように1ヶ月分をまとめ買いする使い方には向かないため、外食が多い週はお休み設定を活用することになります。",
          },
          {
            num: 2,
            title: "1人暮らし・少人数世帯には量が多く割高",
            text: "基本は4人前プラン（大人2名＋子供2名想定）で、2人前×週3食プランは29都府県限定です。1人暮らしなら、1食単位で管理できる冷凍宅配弁当（noshなど）の方が量・価格とも合理的です。世帯人数でサービスを選び分けましょう。",
          },
          {
            num: 3,
            title: "メニューは選べない（週替わりおまかせ）",
            text: "メニューは週替わりのおまかせで、noshのように1品ずつ選ぶことはできません。好き嫌いが多い家庭・アレルギー対応を細かくしたい家庭では、事前に週のメニュー公開を確認する運用が必要です。",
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

        {/* ===== 料金・配送 ===== */}
        <SectionHeading id="price">つくりおき.jpの料金・配送を解説</SectionHeading>

        <SubHeading>プラン別料金表（税込・送料込）</SubHeading>
        <ComparisonTable
          headers={["プラン", "週あたり", "月4週利用時", "1人前あたり目安"]}
          rows={[
            ["2人前×週3食", "7,990円", "31,960円", "1,332円"],
            ["2人前×週5食", "11,990円", "47,960円", "1,199円"],
            ["4人前×週3食", "10,690円", "42,760円", "891円"],
            ["4人前×週5食", "16,960円", "67,840円", "848円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※出典: ツクリオ公式ヘルプ「料金はいくらですか」（2026年12月24日確認・税込・送料込）。1人前あたりは公式トップの表記です。4人前プランは初回限定価格があります（上記）。変更・お休み・退会の締切は<strong>お届け前週の水曜23時59分</strong>（LINEで手続き）。締切後のキャンセルはできず代金が全額かかります。
        </p>

        <SubHeading>配送方法は2種類（エリアで自動決定）</SubHeading>
        <ComparisonTable
          headers={["配送方法", "対象", "特徴"]}
          rows={[
            ["通常便", "東京23区内など", "公式が委託する配達パートナーが保冷バッグで配送"],
            ["パワーシール便", "上記以外の対応エリア", "窒素充填の密閉包装＋ヤマトクール便（冷蔵）"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          いずれも<strong>冷蔵での配送</strong>で、保存期間はお届け日を含み4日間です。パワーシールは食材の酸化を抑える窒素充填包装で、公式は「運搬時の異物混入や汁漏れの心配は不要」と説明しています。再配達になると保存期間がその分短くなる点にご注意ください。
        </p>

        <SubHeading>コストの考え方</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          4人前×週3食（10,690円）を「食材費」として見ると高く感じますが、<strong>大人2人＋子供2人の3日分の夕食おかず（12人前）が調理済みで届く</strong>と考えると1人前約891円。惣菜の購入や外食（1人1,000円超）と比べれば妥当な水準です。一方、食費を最優先するなら自炊や冷凍弁当（
          <Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark underline">
            まごころケア食
          </Link>
          など1食400円前後〜）に軍配が上がります。
        </p>

        {/* ===== おすすめな人・おすすめしない人 ===== */}
        <SectionHeading id="recommend">おすすめな人・おすすめしない人</SectionHeading>

        <SubHeading>つくりおき.jpがおすすめな人</SubHeading>
        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "共働きで平日の夕食作りが負担になっている家庭",
              "子育て中で買い物・調理の時間を捻出しにくい家庭",
              "冷凍弁当の食感・解凍ムラが苦手な人",
              "「家庭料理の味」を宅配で再現したい人",
              "献立を考えること自体から解放されたい人",
              "LINEで手軽に管理したい人",
              "週単位でお休みしながら柔軟に使いたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SubHeading>つくりおき.jpをおすすめしない人</SubHeading>
        <div className="bg-red-50 rounded-xl p-5 mb-6">
          <ul className="space-y-2 text-sm">
            {[
              "1人暮らし・少食の2人世帯 → noshなど冷凍宅配弁当がおすすめ",
              "長期ストックできる食事を求める人 → 冷凍弁当がおすすめ",
              "食費を最優先で抑えたい人 → まごころケア食など低価格帯がおすすめ",
              "メニューを1品ずつ自分で選びたい人 → noshがおすすめ",
              "受け取り曜日・時間の自由度を最重視する人（配送枠に限りあり）",
              "糖質制限など数値基準の食事管理をしたい人",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">&#10007;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ===== 簡易比較 ===== */}
        <SectionHeading id="comparison">冷凍宅配弁当との違い（簡易比較）</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          つくりおき.jpは「冷蔵の家族向けおかず宅配」で、1人前ずつの冷凍宅配弁当とは設計思想が異なります。代表的な冷凍宅配弁当と比較しました。
        </p>

        <ComparisonTable
          headers={["項目", "つくりおき.jp", "nosh", "まごころケア食"]}
          rows={[
            ["形態", "冷蔵の手作りおかず（家族向け）", "冷凍弁当（1人前）", "冷凍弁当（1人前）"],
            ["1人前あたり目安", "848円〜（送料込）", "612円〜＋送料", "394円〜＋送料"],
            ["保存", "冷蔵4日間", "冷凍（数ヶ月）", "冷凍（3ヶ月以上）"],
            ["メニュー選択", "おまかせ（週替わり）", "自由に選べる", "おまかせ"],
            ["向く世帯", "3〜4人家族", "1〜2人", "1〜2人・シニア"],
            ["注文", "LINE", "アプリ/Web", "Web/電話"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">
          ※各社公式サイトの公開情報をもとに編集部が作成しています（ツクリオは2026年12月24日、noshは2026年10月9日、まごころケア食は2026年7月時点の確認）。最新情報は各公式サイトでご確認ください。
        </p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：つくりおき.jpはこんな家庭におすすめ</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="text-sm leading-relaxed mb-4">
            つくりおき.jp（現ツクリオ）は、<strong>「手作りの家庭料理を、作らずに食卓へ出す」</strong>という独自ポジションのサービスです。公開レビューでは「ハズレがない美味しさ」「夕食作りからの解放」への評価が一貫しており、「まずい」という評価は少数派でした。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            一方で、週7,990円〜（2人前3食）・4人前3食なら10,690円（税込送料込）という出費、冷蔵4日間の計画消費、おまかせメニューは合う・合わないが分かれるポイントです。<strong>3〜4人家族の共働き・子育て世帯なら価値を実感しやすく、1人暮らしなら冷凍宅配弁当の方が合理的</strong>です。
          </p>
          <p className="text-sm leading-relaxed">
            休会・解約は無料で1週間から試せるので、まずは1週間分を注文して、家族の口に合うか・受け取りが回るかを確認するのが失敗しない始め方です。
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
            href="/articles/green-spoon-kuchikomi/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            GREEN SPOONの口コミ・評判
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link
            href="/articles/mealkit-vs-reitou-bento/"
            className="text-accent hover:text-accent-dark underline font-medium text-sm"
          >
            ミールキット vs 冷凍弁当の選び方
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
            <li><Link href="/articles/tsukurio-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">ツクリオの添加物・保存料（公式FAQで確認）</Link></li>
            <li>
              <Link href="/articles/tsukurio-coupon/" className="text-accent hover:text-accent-dark transition-colors">
                ツクリオのクーポン・初回割引・友人紹介の特典
              </Link>
            </li>
            <li>
              <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                nosh(ナッシュ)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/green-spoon-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">
                GREEN SPOON(グリーンスプーン)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/mealkit-vs-reitou-bento/" className="text-accent hover:text-accent-dark transition-colors">
                ミールキット vs 冷凍弁当｜違いと選び方
              </Link>
            </li>
            <li>
              <Link href="/articles/yoshikei-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】ヨシケイの口コミ・評判を徹底調査
              </Link>
            </li>
            <li>
              <Link href="/articles/kyoudoki-yushoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">
                共働き家庭の夕食宅配の選び方
              </Link>
            </li>
            <li>
              <Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark transition-colors">
                【2026年最新】まごころケア食の口コミ・評判を徹底調査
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
