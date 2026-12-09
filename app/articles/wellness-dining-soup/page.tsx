import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ウェルネスダイニングのスープ「からだ想いスープ」とは｜7メニュー・栄養価・料金と送料込みの1食、おみおつけとの違いを公式で確認【2026年12月】";
const ARTICLE_DESCRIPTION =
  "ウェルネスダイニングの冷凍スープ「からだ想いスープ」（旧 野菜を楽しむスープ食）を公式で確認しました。塩分1.5g以下などの基準、7メニュー、平均栄養価、7・14・21食の料金と注文方法別の1食あたり、常温のおみおつけとの違いを整理しました（2026年12月10日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/wellness-dining-soup/";
const OFFICIAL_URL = "https://t.felmat.net/fmcl?ak=W3533K.1.T697112.B1357443";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ウェルネスダイニング スープ, からだ想いスープ, 野菜を楽しむスープ食, ウェルネスダイニング スープ 口コミ, ウェルネスダイニング スープ 料金, ウェルネスダイニング おみおつけ",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-10T00:00:00+09:00",
    modifiedTime: "2026-12-10T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "ウェルネスダイニングのスープはいくらですか？", answer: "からだ想いスープは7食5,378円・14食10,681円・21食15,973円（税込）です。定期の14食・21食は送料無料で、1食あたり約761〜763円です（当サイト計算・2026年12月10日確認）。" },
  { question: "「野菜を楽しむスープ食」と「からだ想いスープ」は同じ商品ですか？", answer: "公式サイトは、旧「野菜を楽しむスープ食」をリニューアルしたものが「からだ想いスープ」だと案内しています。容器型から袋タイプになり、カリウム500mg以下・塩分1.5g以下の基準は変わらないと説明されています。" },
  { question: "スープのメニューは選べますか？", answer: "選べません。7種類の固定メニューで、苦手な食材のお除きもできないと公式FAQで案内されています。" },
  { question: "スープのカロリーや塩分はどのくらいですか？", answer: "1食あたり平均114kcal、たんぱく質4.3g、食塩相当量1.3g、カリウム224mgです（公式の栄養価の目安）。基準は塩分1.5g以下・カリウム500mg以下・食物繊維7g以上です。" },
  { question: "賞味期限はどのくらいですか？", answer: "冷凍保存で商品到着後2か月以上です。パッケージに記載の賞味期限までに食べるよう案内されています。" },
];

const sections = [
  { id: "answer", label: "ウェルネスダイニングのスープとは" },
  { id: "menu", label: "7つのメニューと栄養価" },
  { id: "ryokin", label: "料金と送料込みの1食（当サイト計算）" },
  { id: "teiki", label: "注文・定期・保存のルール" },
  { id: "omiotsuke", label: "常温の「野菜を楽しむおみおつけ」との違い" },
  { id: "chuui", label: "公式内で表記が異なる点" },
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
          <span className="text-foreground">ウェルネスダイニングのスープ</span>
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
      <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer sponsored" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a>
      <p className="text-[10px] text-gray-400 mt-2">PR・本記事はアフィリエイト広告を含みます</p>
    </div>
  );
}


export default function WellnessDiningSoupPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-10T00:00:00+09:00",
    dateModified: "2026-12-10T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "ウェルネスダイニングのスープ" },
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
            <time dateTime="2026-12-10">公開: 2026年12月10日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※PR・本記事はアフィリエイト広告を含みます。商品の内容・栄養価・料金は公式サイトの掲載にもとづいています。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            ウェルネスダイニングのスープは、現在「<strong>からだ想いスープ</strong>」という名前で販売されている冷凍のスープ食です。商品ページの名称は「野菜を楽しむスープ食 ウェルネスセット」のままで、公式サイトは、容器型だった旧「野菜を楽しむスープ食」をレトルトカレーとほぼ同じ大きさの袋タイプにリニューアルしたと案内しています。
          </p>
          <p className="mb-3">
            この記事では、2026年12月10日に公式の商品ページ・スープ食のよくある質問・おみおつけの商品ページを確認し、メニュー・栄養価・料金・送料をまとめました。1食あたりは当サイトの計算です。試食にもとづく評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">からだ想いスープの要点</p>
          <p className="text-sm leading-relaxed mb-4">1袋あたり食物繊維7g以上・塩分1.5g以下・カリウム500mg以下を基準にした冷凍スープで、メニューは7種類（選べない固定メニュー）です。7食5,378円・14食10,681円・21食15,973円（税込）で、定期の14食・21食なら送料無料、1食あたり約761〜763円です。お味噌汁がよければ、常温保存の「野菜を楽しむおみおつけ」（1杯の食塩相当量0.6g）もあります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>食物繊維7g以上・塩分1.5g以下・カリウム500mg以下の基準</li><li>和風・中華・クリーム・トマトの7メニュー</li><li>袋タイプになり冷凍庫で場所を取りにくい</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>メニューは固定で、苦手な食材の除去はできない</li><li>1食あたり約114kcalで、主食やおかずは別に必要</li><li>定期7食は送料440円、都度注文は880円</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer sponsored" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">ウェルネスダイニング 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">PR・本記事はアフィリエイト広告を含みます</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ウェルネスダイニングのスープとは</SectionHeading>
        <ComparisonTable
          headers={["項目", "内容（2026年12月10日確認）"]}
          rows={[
            ["商品名", "からだ想いスープ（商品ページの名称は「野菜を楽しむスープ食 ウェルネスセット」）"],
            ["対象", "血糖値や血圧など、日ごろの食生活が気になる方向け。管理栄養士監修"],
            ["基準（1食あたり）", "食物繊維7g以上・塩分1.5g以下・カリウム500mg以下"],
            ["メニュー", "7種類（和食・洋食）。メニューは固定で選べない"],
            ["形状", "袋タイプ（旧「野菜を楽しむスープ食」は縦15cm・横18cm・高さ5.5cmの容器）"],
            ["食数", "7食・14食・21食"],
            ["配送", "冷凍・ヤマト運輸。注文から1週間前後"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/soup/products/s520/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「からだ想いスープ」商品ページ</a>・<a href="https://www.wellness-dining.com/faq/soup/" target="_blank" rel="noopener noreferrer" className="text-accent underline">スープ食 よくあるご質問</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">公式ページでは、食物繊維7.0gを「1皿で1/3日分を補える設計」と説明しています。日本人の食事摂取基準では1日20g前後が目標とされている、という説明にもとづく値です。塩分を控えても味がしっかりするよう、魚介・あごだし・かつおだしを使っていると案内されています。</p>
        <p className="text-sm mb-6 leading-relaxed">お弁当（おかず）の「気配り宅配食」とは別の商品です。気配り宅配食の口コミや6コースの料金は<Link href="/articles/wellness-dining-reviews/" className="text-accent underline">ウェルネスダイニングの口コミ・評判</Link>で整理しています。</p>
        <SectionHeading id="menu">7つのメニューと栄養価</SectionHeading>
        <ComparisonTable
          headers={["メニュー（公式の表記）", "味のベース"]}
          rows={[
            ["生姜香る和風だしのもち麦スープ", "和風"],
            ["あご出汁の野菜たっぷりちゃんぽんスープ", "あご出汁"],
            ["ふわとろ卵の中華風かきたまスープ", "中華"],
            ["ごろっと肉団子の塩こうじスープ", "塩こうじ"],
            ["ほっこりやさしい甘み かぼちゃのポタージュ", "ポタージュ"],
            ["エビとイカのクリーミーチャウダー", "クリーム"],
            ["トマトの旨味溶け込むミネストローネ", "トマト"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/soup/products/s520/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「からだ想いスープ」商品ページ（管理栄養士監修、こだわり抜いた7つのメニュー）</a>（2026年12月10日確認）。味のベースはメニュー名から当サイトが分けたものです。</p>
        <SubHeading>栄養価の目安（1食あたり・平均）</SubHeading>
        <ComparisonTable
          headers={["カロリー", "たんぱく質", "脂質", "炭水化物", "食塩相当量", "カリウム"]}
          rows={[
            ["114kcal", "4.3g", "4.7g", "17.8g", "1.3g", "224mg"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/soup/products/s520/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「からだ想いスープ」商品ページの「栄養価の目安（1食あたり）」</a>（2026年12月10日確認）。メニューごとの値は商品ページに掲載されていません。</p>
        <p className="text-sm mb-6 leading-relaxed">1食あたり平均114kcal・たんぱく質4.3gで、スープだけで1食分の主菜にはなりません。公式FAQも「おかずのみ」で、ご飯は自分で用意するよう案内しています。食事に1品足す、汁物を置き換えるといった使い方が前提です。医師から塩分やカリウムの制限を指示されている方は、指示された値と上の平均値を見比べ、主治医や管理栄養士にご相談ください。</p>
        <SectionHeading id="ryokin">料金と送料込みの1食（当サイト計算）</SectionHeading>
        <ComparisonTable
          headers={["食数", "価格（税込）", "1食あたり（お試し・送料無料）", "1食あたり（都度注文・送料880円）", "1食あたり（定期注文）"]}
          rows={[
            ["7食", "5,378円", "約768円", "約894円", "約831円"],
            ["14食", "10,681円", "約763円", "約826円", "約763円"],
            ["21食", "15,973円", "約761円", "約803円", "約761円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/soup/products/s520/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「からだ想いスープ」商品ページ</a>・<a href="https://www.wellness-dining.com/soup/products/s520/?repeat=1" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期注文のご案内（2回目以降の方）</a>（2026年12月10日確認）。お試し注文は初回送料無料、都度注文は送料880円（税込）、定期注文は14食・21食が送料無料・7食が送料半額の440円（税込）です。北海道・沖縄は追加送料がかかります。1食あたりは送料を足して食数で割った当サイトの計算です。</p>
        <p className="text-sm mb-6 leading-relaxed">定期の14食・21食なら送料込みでも1食あたり約761〜763円です。同じウェルネスダイニングの気配り宅配食（栄養バランス）21食は1食あたり約752円（<Link href="/articles/wellness-dining-reviews/" className="text-accent underline">口コミ記事の料金表</Link>）で、スープのほうがわずかに高い計算です。ほかの冷凍スープの定期便と比べたい場合は<Link href="/articles/reitou-soup-takuhai/" className="text-accent underline">冷凍スープの宅配の比較</Link>をご覧ください。</p>
        <SectionHeading id="teiki">注文・定期・保存のルール</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>注文：7食セットから。Web・電話で注文できる</li><li>定期のペース：毎週1回・2週間に1回・毎月1回のほか、10日に1回や2か月に1回なども相談できる</li><li>休止・解約：次回お届け予定日の1週間前までに電話・メールで連絡。契約期間の縛りはない</li><li>支払い：クレジットカード・Amazon Pay・代金引換（手数料330円）・後払い（手数料330円）</li><li>保存：冷凍庫（-18℃以下）で、商品到着後2か月以上</li><li>温め方：電子レンジ600Wで約5分（足りなければ30秒ずつ追加）</li><li>返品：お客様都合の返品・交換は原則不可</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/faq/soup/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「スープ食 よくあるご質問」</a>・<a href="https://www.wellness-dining.com/soup/products/s520/" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品ページ</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">お試し注文は「まずは1回試したい方」向けの注文方法で、7食・14食・21食のどれでも初回送料無料です（公式FAQ）。気配り宅配食のお試しや割引の使い方は<Link href="/articles/wellness-dining-coupon/" className="text-accent underline">ウェルネスダイニングのクーポン・割引</Link>で整理しています。</p>
        <SectionHeading id="omiotsuke">常温の「野菜を楽しむおみおつけ」との違い</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ウェルネスダイニングには、冷凍のスープとは別に、お湯を注ぐフリーズドライのお味噌汁「野菜を楽しむおみおつけ」もあります。</p>
        <ComparisonTable
          headers={["項目", "からだ想いスープ", "野菜を楽しむおみおつけ"]}
          rows={[
            ["種類", "冷凍スープ（電子レンジで温める）", "フリーズドライの味噌汁（常温・お湯を注ぐ）"],
            ["塩分", "1食あたり1.5g以下（平均1.3g）", "1杯あたり食塩相当量0.6g"],
            ["メニュー", "7種類", "7種類（なす・たまねぎ・キャベツ・ながねぎ・ほうれんそう・はくさい・しめじ）"],
            ["食数", "7食・14食・21食", "14食・28食・56食"],
            ["定期の送料", "14・21食は無料、7食は440円", "無料"],
          ]}
        />
        <SubHeading>おみおつけの料金（定期注文・税込）</SubHeading>
        <ComparisonTable
          headers={["食数", "価格（税込）", "1杯あたり（当サイト計算）", "都度注文の送料"]}
          rows={[
            ["14食", "2,970円", "約212円", "330円"],
            ["28食", "4,989円", "約178円", "550円"],
            ["56食", "8,553円", "約153円", "550円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/omiotsuke/products/o610/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「野菜を楽しむおみおつけ」商品ページ</a>（2026年12月10日確認）。14食セットはクロネコゆうパケットでのポスト投函（日時指定なし）で、代金引換は使えません。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫の空きが少ない方や、毎日の汁物の塩分を控えたい方にはおみおつけ、食物繊維や具材の量を重視する方にはからだ想いスープ、という分け方ができます。</p>
        <SectionHeading id="chuui">公式内で表記が異なる点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>容器の大きさ：スープ食のFAQは「縦15cm×横18cm×高さ5.5cm」のままだが、商品ページはリニューアル後を袋タイプと案内している</li><li>定期の送料：FAQは「12食セットで送料無料・8食セットは440円」、商品ページ（2回目以降の方向け）は「定期14食・21食は送料無料、定期7食は440円」</li><li>名称：商品ページのタイトルは「野菜を楽しむスープ食 ウェルネスセット」、本文とメニュー欄は「からだ想いスープ」</li></ul>
        <p className="text-sm mb-6 leading-relaxed">FAQの温め方（600Wで約5分）も、容器型のころの案内が残っている可能性があります。届いた商品のパッケージの表示と、注文画面の送料を確認してください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ウェルネスダイニングのスープは、食物繊維7g以上・塩分1.5g以下・カリウム500mg以下を基準にした冷凍の「からだ想いスープ」で、7メニュー・1食平均114kcalです。定期の14食・21食なら送料無料で1食あたり約761〜763円になります。塩分をさらに抑えた汁物がほしい場合は、常温の「野菜を楽しむおみおつけ」（1杯0.6g）もあります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金・送料・メニューは変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>ウェルネスダイニング 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark transition-colors">ウェルネスダイニングの口コミ・評判</Link></li>
            <li><Link href="/articles/wellness-dining-coupon/" className="text-accent hover:text-accent-dark transition-colors">ウェルネスダイニングのクーポン・割引</Link></li>
            <li><Link href="/articles/reitou-soup-takuhai/" className="text-accent hover:text-accent-dark transition-colors">冷凍スープの宅配の比較</Link></li>
            <li><Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">nosh・三ツ星ファーム・ウェルネスダイニングの比較</Link></li>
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
