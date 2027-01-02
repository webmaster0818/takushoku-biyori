import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "冷凍庫が小さい家庭でも続けられる冷凍宅配弁当の選び方【2026年版】";
const ARTICLE_DESCRIPTION =
  "冷凍庫が小さい一人暮らし・共働き家庭に向けて、冷凍宅配弁当の選び方を解説します。各社公式の容器サイズと最小食数、食数別に計算した必要スペース、配送間隔、スキップの締切をまとめました。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/reitouko-chiisai-takuhai-bento/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "冷凍宅配弁当 冷凍庫 小さい, 宅食 一人暮らし 冷凍庫, 冷凍庫 容量 弁当, 冷凍弁当 サイズ, 宅配弁当 6食 おすすめ, 冷凍庫 入らない 宅食",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-05-28T00:00:00+09:00",
    modifiedTime: "2027-01-02T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "30L前後の冷凍庫でも冷凍宅配弁当は使える？",
    answer:
      "使えます。noshのメイン容器は横18×縦16.5×高さ4.5cm（公式）で、1食あたり約1.3Lの計算です。最小の6食プランなら約8L、10食プランなら約13Lになります。DELIPICKSは縦17.4×横14.4×高さ2.5cm（公式）で、1食あたり約0.6Lです。ただし、引き出しの高さや仕切り、ほかの冷凍食品の量によって入る数は変わります。申し込み前に、空いている場所の縦・横・高さを測り、容器の寸法と比べてください（各社公式・2027年1月2日確認。容量は当サイトの計算）。",
  },
  {
    question: "弁当を保管するスペースの目安は？",
    answer:
      "noshのメイン容器（横18×縦16.5×高さ4.5cm・公式）を例にすると、10食を平積みで重ねた場合は約18×16.5×45cm、5食ずつ2列なら約36×16.5×22.5cmのスペースが必要です。DELIPICKS（高さ2.5cm・公式）は5食重ねて高さ12.5cmと公式サイトのQ&Aに記載があります。実際には冷凍庫の引き出しのレイアウト次第で、平置きできなかったり立てかける必要が出るため、購入前に「縦に積めるか」「立てて入るか」を確認しておきましょう。容器の正確なサイズは商品により異なるため、各社公式サイトでの確認をおすすめします。",
  },
  {
    question: "冷凍庫が空かない時の対処法は？",
    answer:
      "(1)配送日の前日に冷凍庫を整理する、(2)食数の少ないプランを選ぶ（noshは6食、ワタミの宅食ダイレクトは7食が最小）、(3)締切までに次回のお届けをスキップする、または配送間隔を延ばす、(4)冷凍庫内で立てて収納できるか試す、(5)市販の冷凍食品を一時的に減らす、といった方法があります。それでも空かない場合は、家庭用の小型冷凍庫を別途用意する選択肢もあります。",
  },
  {
    question: "ご飯付きとおかずのみ、どちらが省スペース？",
    answer:
      "おかずのみのほうが、ご飯の分だけ冷凍庫の場所を取りません。たとえばDELIPICKSは、お弁当（おかず）とは別にご飯を追加する形で、ご飯を付けないこともできます（公式・2027年1月2日確認）。ご飯は自宅で炊くか、常温で保存できるパックご飯を備えると、冷凍庫をおかずの保管に使えます。",
  },
  {
    question: "配送をスキップしても料金は発生する？",
    answer:
      "定期申し込み型のサービスは、締切日までにマイページなどでスキップ・変更の手続きをすれば、その回の料金は発生しません。締切は、noshがお届け日の4〜5日前（地域により異なる）、三ツ星ファームがマイページに表示される変更締切日（お届け予定日の7日前、遠方地域は8日前に注文が確定）、ワタミの宅食ダイレクトの定期購入がお届け予定日の4〜6日前（地域により異なる）です（各社公式・2027年1月2日確認）。なお、ワタミの宅食ダイレクトの定期購入は3回以上のお届けが条件です。締切を過ぎると自動的に発送されてしまうため、冷凍庫に余裕がない時は早めにスキップ操作を行いましょう。スキップ操作の手順や締切日は各社公式サイトの「ご利用ガイド」を確認してください。",
  },
];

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
          <Link href="/articles/#guide" className="text-foreground/70 hover:text-accent transition-colors">選び方・使い方・サービス紹介</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">冷凍庫が小さい家庭の選び方</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "problem", label: "冷凍庫が小さいと起きる3つの問題" },
    { id: "size-guide", label: "容器サイズの目安と必要スペース" },
    { id: "rules", label: "冷凍庫が小さくても続けるための6つのルール" },
    { id: "service-tips", label: "サービス選びで重視すべき3ポイント" },
    { id: "storage", label: "冷凍庫の整理術（収納テクニック）" },
    { id: "alternatives", label: "それでも難しい場合の代替案" },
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

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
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

export default function ReitoukoChiisaiTakuhaiBentoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-05-28T00:00:00+09:00",
    dateModified: "2027-01-02T00:00:00+09:00",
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
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "冷凍庫が小さい家庭の選び方" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-reitouko.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-reitouko-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
            選び方ガイド
          </span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-05-28">公開: 2026年5月28日</time>
            <time dateTime="2027-01-02">更新: 2027年1月2日（公式で再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-xs leading-relaxed">
          <p className="font-bold mb-1">本記事の注意点</p>
          <p>
            容器サイズや配送間隔は各社で異なります。サービス名を挙げた容器サイズ・食数・締切・料金は2027年1月2日に各社公式サイトで確認した値で、必要スペースと容量（L）は公式の容器サイズから当サイトが計算したものです。ご利用前に、各社公式サイトにて最新情報をご確認ください。
          </p>
        </div>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「冷凍宅配弁当を始めたいけど、冷凍庫が小さくて入らない」「10食頼んだら冷凍庫がパンパンになった」——一人暮らしや、共働きで冷凍食品を多く備える家庭でよくある悩みです。
          </p>
          <p className="mb-3">
            冷凍庫が小さい場合は、<strong>容器サイズ・1回に届く食数・配送間隔</strong>の3点を申し込み前に確認することで、届いた分が入りきらない事態を避けやすくなります。
          </p>
          <p>
            この記事では、各社公式サイトで公開されている容器サイズ・プラン・配送条件をもとに、冷凍庫のスペースに合わせた選び方をまとめました。
          </p>
        </div>

        <TableOfContents />

        <SectionHeading id="problem">冷凍庫が小さいと起きる3つの問題</SectionHeading>

        <SubHeading>問題1: 10食プランが入らない</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          食数が多いプランほど1食あたりは安くなります。noshの通常価格は、6食プラン4,318円（1食約720円）、10食プラン6,206円（約621円）、12食プラン7,344円（612円）です（税込・送料別・公式 2027年1月2日確認）。一方、10食分の容器は約13Lの場所を取るため、<strong>冷凍庫が30L前後の冷蔵庫</strong>では、ほかの冷凍食品と合わせると入りきらないことがあります。
        </p>

        <SubHeading>問題2: 既存の冷凍食品と共存できない</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍ご飯のストック、市販冷凍食品、保冷剤、アイスなど、冷凍庫はすでに使われている場合が少なくありません。そこに宅配弁当を10食追加すると、ほかの食材の置き場所が足りなくなることがあります。
        </p>

        <SubHeading>問題3: 配送日に整理が間に合わない</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍便で届くため、受け取ったらすぐ冷凍庫に入れる必要があります。あらかじめスペースを空けておかないと、既存の冷凍食品を急いで処分することになりかねません。<strong>冷凍庫が小さい家庭ほど、配送日前の整理が重要</strong>です。
        </p>

        <SectionHeading id="size-guide">容器サイズの目安と必要スペース</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          容器サイズはサービスにより異なります。公式で確認できた例は、<strong>nosh＝横18×縦16.5×高さ4.5cm</strong>（メインプレート・<a href="https://nosh.jp/faq/answer/19" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ</a>）、<strong>DELIPICKS＝縦17.4×横14.4×高さ2.5cm</strong>（<a href="https://deli-picks.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式サイトのQ&A</a>）です（2027年1月2日確認）。下の表は、noshのプランごとに必要なスペースを容器サイズから計算し、公式が公開している配送用ダンボールの大きさと並べたものです。
        </p>

        <ComparisonTable
          headers={["noshのプラン", "1列に平積みした大きさ（計算）", "容器の合計容量（計算）", "届くダンボール（公式・高さ×幅×奥行）"]}
          rows={[
            ["6食", "約18×16.5×27cm", "約8L", "16.2×33.8×18.8cm"],
            ["8食", "約18×16.5×36cm", "約11L", "20.7×33.8×18.8cm"],
            ["10食", "約18×16.5×45cm", "約13L", "26.1×33.8×18.8cm"],
            ["12食", "約18×16.5×54cm", "約16L", "26.1×33.8×18.8cm"],
            ["20食（2回目以降）", "約18×16.5×90cm", "約27L", "25.2×38.6×33.8cm"],
          ]}
        />

        <p className="text-sm mb-6 leading-relaxed">
          平積みの大きさは1列に重ねた場合の計算です。高さが足りない引き出しでは、2列に分けるか立てて並べることになります。ダンボールの大きさは<a href="https://nosh.jp/shipping" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh公式の配送ページ</a>の記載で、商品の組み合わせによって別の大きさの箱で届く場合があります。
        </p>

        <SectionHeading id="rules">冷凍庫が小さくても続けるための6つのルール</SectionHeading>

        <SubHeading>ルール1: 食数の少ないプランを選ぶ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          1回に届く食数を減らすと、必要なスペースも減ります。最小の食数はサービスで異なり、noshは6食、ワタミの宅食ダイレクトは7食です（公式・2027年1月2日確認）。noshの場合、10食プランから6食プランに変えると必要な容量は約13Lから約8Lに減りますが、1食あたりは約621円から約720円に上がり、送料も配送ごとにかかります。
        </p>

        <SubHeading>ルール2: 食べる量に合わせて配送間隔を決める</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          同じ食数を食べる場合、<strong>少ない食数をこまめに届けてもらうほうが、一度に必要なスペースは小さくなります</strong>。noshは1・2・3週間に1回、三ツ星ファームは1・2・3・4週間に1回、ワタミの宅食ダイレクトの定期購入は7・14・28日ごとから選べます（公式・2027年1月2日確認）。たとえば6食プランの週1配送で、次の配送までに食べ切れば、冷凍庫に入れる弁当は6食以下になります。送料は配送ごとにかかるため、回数が増える分の負担も合わせて確認してください。
        </p>

        <SubHeading>ルール3: おかずのみのサービスを選ぶ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍庫が小さい家庭は、ご飯付き弁当よりも<strong>おかずのみのサービス</strong>のほうが、ご飯の分だけ場所を取りません。ご飯は食べる分だけ炊くか、常温保存のパックご飯を備えると、冷凍庫をおかずの保管に使えます。
        </p>

        <SubHeading>ルール4: 配送日に必ず冷凍庫を整理</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          配送日（前日でもOK）に必ず冷凍庫の整理タイムを取る習慣をつけましょう。古いアイスや冷凍ご飯を片付ける、保冷剤を入れすぎていれば減らす、などで置き場所を確保できます。
        </p>

        <SubHeading>ルール5: 配送をスキップする習慣をつける</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍庫に余裕がないと感じたら、次回配送のスキップをご活用ください。締切はサービスで異なり、noshはお届け日の4〜5日前、三ツ星ファームはマイページに表示される変更締切日（お届け予定日の7日前、遠方地域は8日前に注文が確定）です。配送予定日が近づいたらマイページで冷凍庫の状態と照らして判断する習慣をつけます。
        </p>

        <SubHeading>ルール6: 容器サイズが小さいサービスを選ぶ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          公式の寸法で比べると、10食分の容器は、nosh（高さ4.5cm）が約13L、DELIPICKS（高さ2.5cm）が約6Lです。同じ食数でも必要なスペースは2倍ほど違います（当サイトの計算）。申し込み前に公式サイトで容器の寸法を確認し、自宅の冷凍庫に合うものを選びましょう。
        </p>

        <SectionHeading id="service-tips">サービス選びで重視すべき3ポイント</SectionHeading>

        <SubHeading>ポイント1: 1回に届く最小の食数</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          まず、1回に届く最小の食数を確認します。noshは6・8・10・12・20食（4食プランは新規の申し込みを受け付けていません）、ワタミの宅食ダイレクトの「いつでも三菜」は7・10・14・20食です。DELIPICKSには5食のお試しセットがあり、注文しただけでは定期購入になりません（公式・2027年1月2日確認）。冷凍庫に入るかどうかを先に試したい場合の候補になります。
        </p>

        <SubHeading>ポイント2: 配送頻度を細かく選べるか</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          配送間隔の選択肢が多いサービスのほうが、冷凍庫の余裕に応じて柔軟に運用できます。配送頻度の変更がマイページで簡単にできることも重要です。
        </p>

        <SubHeading>ポイント3: 解約・スキップが手軽か</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍庫がいっぱいで次回配送を止めたい時、電話対応のみのサービスだと営業時間内に連絡しなければなりません。noshはマイページ（またはアプリ）からスキップや食数・配送間隔の変更ができ、締切はお届け日の4〜5日前です（公式FAQ・2027年1月2日確認）。三ツ星ファームは定期プランの停止を公式アプリ・公式LINE（24時間）・電話（9:00〜18:00・年末年始を除く）で受け付けています。マイページの変更締切日までの手続きが必要で、初回分は停止・キャンセルができません。締切と手続き方法は申し込み前に確認しておくと安心です。
        </p>

        <SectionHeading id="storage">冷凍庫の整理術（収納テクニック）</SectionHeading>

        <SubHeading>テクニック1: 縦置き収納を活用</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          引き出し型の冷凍庫であれば、宅配弁当の容器を<strong>横向きに並べるのではなく縦に立てて並べる</strong>と、見やすく省スペースになります。書類ボックスのように立てて並べると、上から一覧でき、取り出しやすくなります。
        </p>

        <SubHeading>テクニック2: 100均のブックスタンドで仕切る</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          100円ショップで売られている金属製のブックスタンドを冷凍庫内に入れて、仕切り代わりに使うと整理しやすくなります。「宅配弁当ゾーン」「冷凍ご飯ゾーン」「アイスゾーン」など分けると、配送日に「宅配弁当ゾーン」だけ空ければOKになります。
        </p>

        <SubHeading>テクニック3: 平らな保冷剤・ジップ袋を活用</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          かさばる保冷剤を平らなタイプに変える、冷凍ご飯はジップ袋で平らに冷凍するなど、既存の冷凍食品を平らにそろえて収納すると、隙間を減らせます。
        </p>

        <SubHeading>テクニック4: 配送前日のチェックを習慣化</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          配送予定日の前日に冷凍庫をチェックし、賞味期限が近い冷凍食品から食べる、不要なものを処分する、というルーチンを作ると、配送日にスムーズに収納できます。
        </p>

        <SectionHeading id="alternatives">それでも難しい場合の代替案</SectionHeading>

        <SubHeading>代替案1: 単発購入できるサービスを選ぶ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ワタミの宅食ダイレクトは、定期購入のほかに<strong>都度購入</strong>ができます。いつでも三菜の都度セットは7食4,023円・10食4,890円（税込・送料別）で、<strong>冷凍庫が空いたときに、その都度注文できます</strong>。はじめての方向けには、1回のみのお試し割（いつでも三菜10食3,990円・税込・送料別）もあります。送料は1回の注文につき本州・四国・九州990円、北海道1,320円、沖縄2,420円です（<a href="https://www.watami-takushoku-direct.jp/shop/pages/prices" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式の料金一覧</a>・2027年1月2日確認）。
        </p>

        <SubHeading>代替案2: 冷蔵タイプの宅配弁当を検討</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ワタミの宅食（冷蔵タイプ）など、冷蔵で届く宅配弁当を利用する方法もあります（日替わり5日間コースは土日祝休み、7日間コースは土日祝の分もお届け。日曜日の分は土曜日に届きます）。冷凍庫は使いません。ただし消費期限は短く、まごころ御膳・まごころ小箱はお届け当日の午後10時まで、まごころおかず・まごころ手鞠などは翌日の午後3時までです（<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ</a>・2027年1月2日確認）。冷凍宅配弁当のような保存の自由度はありません。
        </p>

        <SubHeading>代替案3: サブ冷凍庫の導入</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          長期的に冷凍宅配弁当を活用したい場合、家庭用の小型冷凍庫を別途導入する選択肢もあります。本体の費用・電気代・設置場所が必要です。条件を満たすと冷凍庫を借りられる、またはもらえる宅食もあり、<Link href="/articles/reitouko-rental-takushoku/" className="text-accent hover:text-accent-dark underline">冷凍庫をレンタル・プレゼントしてくれる宅食</Link>で条件を比較しています。
        </p>

        <SubHeading>代替案4: 冷凍庫を見直して買い替え</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷蔵庫の買い替えを予定している場合は、冷凍室の容量と引き出しの高さも確認しておくとよいでしょう。noshの10食分は約13Lの計算です。カタログの容量がすべて使えるわけではないため、引き出しの内寸で比べると確実です。
        </p>

        <p className="text-sm mb-6 leading-relaxed">
          関連記事として、<Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline">一人暮らしにおすすめの宅食ランキング</Link>でも冷凍庫サイズを考慮した選び方を解説しています。
        </p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ：冷凍庫が小さくても工夫次第で続けられる</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="text-sm leading-relaxed mb-4">
            冷凍庫が小さい家庭では、本記事で紹介した6つのルール（食数・配送間隔・おかずのみ・整理・スキップ・容器サイズ）を申し込み前に確認しておくと、冷凍宅配弁当を続けやすくなります。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            一人暮らしで30L前後の小型冷凍庫であっても、<strong>「6食プラン × 週1配送 × おかずのみ」</strong>の組み合わせで、次の配送までに食べ切れば、冷凍庫に入れる弁当は6食以下（noshの容器で約8L）に収まります。
          </p>
          <p className="text-sm leading-relaxed">
            「どうしても冷凍庫が足りない」という場合は、冷蔵タイプの宅配弁当の併用や、小型冷凍庫の導入もご検討ください。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/reitou-bento-mazui/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            冷凍弁当がまずい？原因と美味しく食べる7つのコツ
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            一人暮らしにおすすめの宅食ランキング
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/reitouko-rental-takushoku/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            冷凍庫をレンタル・プレゼントしてくれる宅食
          </Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">
              編
            </div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">
                宅配弁当・栄養食を専門とする編集チームです。各社公式情報をもとに、公平な比較情報の提供に努めます。
              </p>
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
