import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "健康ごちそう便 by ナッシュの料金・送料・メニュー｜全26種の栄養成分を集計し、送料込みの1食を計算";
const ARTICLE_DESCRIPTION =
  "ナッシュの「健康ごちそう便」は、ごはん付きで塩分2.5g以下・食物繊維6g以上の冷凍弁当です。8・10・12食の価格（1食612〜644円）と地域別の送料から送料込みの1食を計算し、全26種の栄養成分を集計しました（2026年12月31日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/kenko-gochisoubin/";
const OFFICIAL_URL = "https://nosh.jp/gochiso";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "健康ごちそう便, 健康ごちそう便 ナッシュ, 健康ごちそう便 料金, 健康ごちそう便 口コミ, ナッシュ 高齢者, ごはん付き 冷凍弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-07T00:00:00+09:00",
    modifiedTime: "2026-12-31T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "健康ごちそう便とnoshは何が違いますか？", answer: "健康ごちそう便はナッシュ株式会社のサービスで、1つの容器に主菜・ごはん・副菜2品が入ったごはん付きの冷凍弁当です。全メニューを塩分2.5g以下・食物繊維6g以上で設計していると案内されています。" },
  { question: "料金はいくらですか？", answer: "1食あたり8食プラン644円・10食プラン620円・12食プラン612円（税込）で、別に送料が地域により1,023〜1,713円かかります（2026年12月31日確認）。" },
  { question: "電話で注文できますか？", answer: "できます。カスタマーサポート（050-3148-7149・9:00〜20:30・年末年始を除く）で担当者が手続きします。電話注文の支払いは後払いのみです。" },
  { question: "介護保険は使えますか？", answer: "公式FAQでは、健康ごちそう便は介護保険サービスの対象外と案内されています。" },
  { question: "解約金はかかりますか？", answer: "継続回数の制限や解約金はありません。お休みする「停止」と会員情報を消す「解約」があり、どちらも次回お届けの変更締切日までに手続きします。" },
];

const sections = [
  { id: "answer", label: "健康ごちそう便とは" },
  { id: "ryokin", label: "料金と送料込みの1食" },
  { id: "club", label: "ごちそう便 clubの割引" },
  { id: "menu", label: "全26種の栄養成分（当サイト集計）" },
  { id: "teiki", label: "注文・変更・停止・解約" },
  { id: "haisou", label: "支払い・届け方・保存" },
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
          <span className="text-foreground">健康ごちそう便</span>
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


export default function KenkoGochisoubinPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: "2026-12-31T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "健康ごちそう便" },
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
            <time dateTime="2026-12-07">公開: 2026年12月7日</time>
            <time dateTime="2026-12-31">更新: 2026年12月31日（公式サイトで再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「健康ごちそう便 by ナッシュ」は、冷凍宅配食のnoshを運営するナッシュ株式会社が提供する、ごはん付きの冷凍弁当の定期便です。1つの容器に主菜・ごはん・副菜2品が入り、公式サイトでは全メニューを「塩分2.5g以下・食物繊維6g以上」で設計していると案内されています。
          </p>
          <p className="mb-3">
            この記事では、2026年12月31日に公式サイトで確認した料金・送料・定期便の条件を整理し、送料込みの1食あたりとメニュー26種の栄養成分を当サイトで計算・集計しました。試食にもとづく評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">健康ごちそう便の要点</p>
          <p className="text-sm leading-relaxed mb-4">健康ごちそう便は、ごはん付きの冷凍弁当を1〜3週間ごとに届ける定期便です。1食は8食プラン644円・10食620円・12食612円（税込）で、送料は地域により1,023〜1,713円です。関東の12食プランなら送料込みで1食約709円（当サイト計算）。メニュー26種はすべて塩分2.5g以下・食物繊維6g以上で、当サイトの集計では塩分1.3〜2.2g、たんぱく質11.2〜24.1gでした。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>ごはんが付いていて、1食が1つの容器で完結する</li><li>電話で注文でき、インターネットが苦手でも申し込める</li><li>累計の購入数に応じて1食の価格が下がる（ごちそう便 club）</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>送料が地域により1,023〜1,713円かかる</li><li>変更・スキップの締切はお届け日の4〜5日前</li><li>電話注文の支払いは後払いのみ（請求書は商品と一緒に届く）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">健康ごちそう便の公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">健康ごちそう便とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">健康ごちそう便は、「主菜・ごはん・副菜×2」を1つの容器に詰めた冷凍弁当です。レンジで約5分温めて食べ、容器は紙素材で燃えるゴミとして捨てられます。公式サイトによると、メニューは和・洋・中の全26種で、専属シェフと管理栄養士が「塩分2.5g以下・食物繊維6g以上」の基準で設計しています。</p>
        <p className="text-sm mb-6 leading-relaxed">公式サイトは「年齢を重ねても、あきらめない食卓」と案内しており、FAQでは施設や高齢者住宅への配達（クール便の受け取りと冷凍庫での保管ができる場合）にも対応しています。なお、介護保険サービスの対象ではありません。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ごちそう便 公式トップ</a>・<a href="https://nosh.jp/gochiso/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2026年12月31日確認）</p>
        <SectionHeading id="ryokin">料金と送料込みの1食</SectionHeading>
        <ComparisonTable
          headers={["プラン", "1食（税込）", "初回特別価格（税込）", "送料込みの1食：関西", "送料込みの1食：関東", "送料込みの1食：北海道"]}
          rows={[
            ["8食", "644円", "457.1円", "約772円", "約790円", "約858円"],
            ["10食", "620円", "470.6円", "約722円", "約737円", "約791円"],
            ["12食", "612円", "487.0円", "約697円", "約709円", "約755円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ごちそう便 公式トップ（プラン・食数選択）</a>・<a href="https://nosh.jp/gochiso/shipping" target="_blank" rel="noopener noreferrer" className="text-accent underline">全国送料一覧</a>（2026年12月31日確認）。送料込みの1食は、通常の1食価格に送料（関西1,023円・関東1,166円・北海道1,713円、8・10・12食セット）を食数で割って足した当サイトの計算です。初回特別価格は初回1,500円OFFを反映した公式表示です。</p>
        <p className="text-sm mb-6 leading-relaxed">送料は地域で決まり、8・10・12食セットは関西の1,023円が最も安く、北海道の1,713円が最も高い設定です。FAQと送料一覧には20食のセット（送料1,243〜1,992円）もありますが、公式トップのプラン表には20食の価格は載っていません。</p>
        <p className="text-sm mb-6 leading-relaxed">クーポンは初回1,500円・2回目1,000円・3回目500円OFFで、有効期限は初回購入日から12週間です。nosh本体の料金と比べたい場合は<Link href="/articles/nosh-ryoukin-souryou/" className="text-accent underline">noshの料金・送料</Link>をご覧ください。</p>
        <SectionHeading id="club">ごちそう便 clubの割引</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">「ごちそう便 club」は、累計の購入数に応じて1食の価格が下がる仕組みです。累計10食ごとにランクが上がり、1食あたり約4円ずつ安くなります。スキップや停止をしてもランクは保持されます（退会すると失われます）。</p>
        <ComparisonTable
          headers={["ランク（累計購入数）", "8食プラン（税込）", "10食プラン（税込）", "12食プラン（税込）"]}
          rows={[
            ["ランク1（0食）", "644円", "620円", "612円"],
            ["ランク4（30食）", "631円", "607円", "599円"],
            ["ランク29（280食）", "519円", "499円", "492円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso/club" target="_blank" rel="noopener noreferrer" className="text-accent underline">ごちそう便 club</a>（2026年12月31日確認）。公式は「あなたが『1食492円』で手にしていただくこと」を目指すと案内しており、これは12食プランのランク29の価格です。12食プランで毎回届けると、累計280食に達するのは24回目のお届けです（当サイト計算）。</p>
        <SectionHeading id="menu">全26種の栄養成分（当サイト集計）</SectionHeading>
        <ComparisonTable
          headers={["項目", "最小", "最大", "平均"]}
          rows={[
            ["塩分（食塩相当量）", "1.3g", "2.2g", "約1.9g"],
            ["食物繊維", "6.0g", "8.8g", "6.6g"],
            ["エネルギー", "244kcal", "429kcal", "約318kcal"],
            ["たんぱく質", "11.2g", "24.1g", "16.4g"],
            ["糖質", "20.5g", "33.5g", "27.6g"],
            ["脂質", "6.2g", "27.0g", "14.0g"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso/menu" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ごちそう便 メニュー一覧</a>（2026年12月31日確認・26件を当サイト集計）</p>
        <p className="text-sm mb-6 leading-relaxed">26種すべてが公式の基準（塩分2.5g以下・食物繊維6g以上）の範囲に入っていました。たんぱく質が多いのは「豚の旨み生姜焼き」（24.1g・429kcal）、「ふっくら鯛つみれの野菜あんかけ」（22.4g）、「ふわふわ海老しんじょの野菜あん」（21.2g）で、塩分が少ないのは「豚の旨み生姜焼き」（1.3g）と「とろ〜り出汁絡むふんわり鶏団子」（1.4g）でした。300kcal未満のメニューは26種中14種です。</p>
        <p className="text-sm mb-6 leading-relaxed">2026年12月31日の時点では「デミグラスソースのとんかつ」（244kcal・塩分1.9g）と「ふぐと野菜の甘酢あん」（245kcal・塩分2.2g）が新メニューとして表示されています。</p>
        <SectionHeading id="teiki">注文・変更・停止・解約</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>注文：Web（食数と届ける間隔を選ぶ）または電話（050-3148-7149・9:00〜20:30・年末年始を除く）。電話では担当者が代わりに手続きする</li><li>届ける間隔：1週間・2週間・3週間ごと</li><li>メニュー：初回は自分で選ぶ（Webでは辛いもの・固いものを避けた人気メニューが自動で入る）。2回目以降は「おまかせ」にもできる</li><li>変更・スキップの締切：お届け日の4〜5日前（地域により異なる）。締切日の前日にメールまたはSMSで知らせが届く</li><li>やめ方：お休みする「停止」（ランクは維持・保有クーポンは無効）と、会員情報を消す「解約」の2つ。キャンセル料・解約金はない</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ごちそう便 よくあるご質問</a>・<a href="https://nosh.jp/gochiso" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ</a>（2026年12月31日確認）</p>
        <SectionHeading id="haisou">支払い・届け方・保存</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>支払い：クレジットカード・後払い（コンビニなど）。電話注文は後払いのみ</li><li>後払いを選ぶと請求書が商品と一緒に届く。本人に請求が行かないようにするにはクレジットカードを指定する</li><li>決済：締切日の翌日（新規・再開の注文は注文と同時）</li><li>配送時間帯：午前中・14-16時・16-18時・18-20時・19-21時</li><li>賞味期限：製造から約6ヶ月〜1年</li><li>容器：横18cm×縦16.5cm×高さ4.5cm</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/gochiso/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ごちそう便 よくあるご質問</a>（2026年12月31日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">年末年始は、公式のお知らせでカスタマーサポートが2026年12月30日〜2027年1月1日に休業すると案内されています。離れて暮らす家族に届ける場合の選び方は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向けの宅配弁当</Link>、ごはん付きの冷凍弁当を各社で比べたい場合は<Link href="/articles/gohan-tsuki-reitou-bento/" className="text-accent underline">ごはん付きの冷凍弁当</Link>をご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">健康ごちそう便は、ごはん付きで塩分2.5g以下・食物繊維6g以上の冷凍弁当を1〜3週間ごとに届ける、ナッシュの定期便です。1食612〜644円に地域別の送料がかかり、関東の12食プランなら送料込みで約709円（当サイト計算）。電話でも注文でき、累計の購入数で価格が下がります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金・送料・メニューは変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>健康ごちそう便の公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">noshの口コミ・評判</Link></li>
            <li><Link href="/articles/nosh-ryoukin-souryou/" className="text-accent hover:text-accent-dark transition-colors">noshの料金・送料</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向けの宅配弁当</Link></li>
            <li><Link href="/articles/gohan-tsuki-reitou-bento/" className="text-accent hover:text-accent-dark transition-colors">ごはん付きの冷凍弁当</Link></li>
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配</Link></li>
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
