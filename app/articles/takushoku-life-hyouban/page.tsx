import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "宅食ライフの評判は？ケアマネ調査の中身・料金・全138店舗の休日を公式で確認【2026年12月】";
const ARTICLE_DESCRIPTION =
  "高齢者向け配食サービス「宅食ライフ」の評判を公式情報で確認。トップの「ケアマネージャー331名調査」の中身、6種類のお弁当の料金（税込390円〜）、全138店舗の所在地と休日（日曜も営業は49店）を当サイトで集計しました（2026年12月31日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/takushoku-life-hyouban/";
const OFFICIAL_URL = "https://www.takushoku-life.com/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "宅食ライフ 評判, 宅食ライフ 口コミ, 宅食ライフ 料金, 宅食ライフ 店舗, 宅食ライフ メニュー, 宅食ライフ 高齢者, 宅食ライフ 配食サービス",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-01T00:00:00+09:00",
    modifiedTime: "2026-12-31T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "宅食ライフの評判は良いですか？", answer: "公式トップには「ケアマネージャー331名への第三者機関調査で高評価」とありますが、これはサービス情報を読んだうえでのWEB上の印象調査です（2024年4月実施）。利用者の評価ではないため、味は初回の無料試食（2食まで）で確かめることをおすすめします。" },
  { question: "宅食ライフの料金はいくらですか？", answer: "おかずのみの彩り旬菜が税込390円〜、ごはん付きの彩り旬菜プラスが税込450円〜、元気旬菜プラスが税込540円〜です。価格は店舗により異なり、宅配料は無料です（2026年12月1日確認）。" },
  { question: "日曜日も届けてもらえますか？", answer: "店舗によります。当サイトが公式の店舗検索で数えた138店のうち、日曜も営業しているのは49店でした。" },
  { question: "1食だけでも注文できますか？", answer: "できます。前日15時までに店舗へ電話で注文します。" },
  { question: "運営会社はどこですか？", answer: "公式サイトの会社案内によると、運営会社は株式会社シルバーライフです。公式サイトの関連サービスには「まごころ弁当」「配食のふれ愛」「まごころケア食」なども並んでいます。" },
];

const sections = [
  { id: "answer", label: "宅食ライフの評判と公式の評価の中身" },
  { id: "ryoukin", label: "お弁当6種類の料金" },
  { id: "tenpo", label: "全138店舗の所在地と休日（当サイト集計）" },
  { id: "tokucho", label: "注文・配達のしくみ" },
  { id: "chuui", label: "利用前に確認したいこと" },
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
          <span className="text-foreground">宅食ライフの評判</span>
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


export default function TakushokuLifeHyoubanPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-01T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      { "@type": "ListItem", position: 3, name: "宅食ライフの評判" },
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
            <time dateTime="2026-12-01">公開: 2026年12月1日</time>
            <time dateTime="2026-12-31">更新: 2026年12月31日（公式サイトで再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            <strong>宅食ライフ</strong>は、高齢の方向けのお弁当を店舗から毎日届ける配食サービスのチェーンです。1食から注文でき、宅配料は無料で、お弁当は手渡しを基本としています。
          </p>
          <p className="mb-3">
            この記事では、公式サイトを確認し、トップページにある評価の根拠、お弁当の料金、店舗の分布と休日をまとめました。店舗の数と休日は、公式の店舗検索に載っている全店舗を当サイトで数えています（2026年12月31日確認）。出典のない口コミは掲載していません（試食にもとづく評価も行っていません）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">宅食ライフの評判（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式トップの「ケアマネージャー331名への第三者機関調査で高評価」は、サービス情報を見たうえでのWEB上の印象調査で、実際に利用した人の評価ではありません。料金はおかずのみの「彩り旬菜」が税込390円〜、ごはん付きの「元気旬菜プラス」が税込540円〜（価格は店舗により異なる）。店舗は39都道府県に138店あり、日曜も営業している店舗は49店です。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 公式情報から分かる良い点</p>
              <ul className="space-y-1 list-disc list-inside"><li>1食から注文でき、宅配料は無料</li><li>きざみ・極小・とろみ付きなど5段階の形状に個別対応（一部店舗を除く）</li><li>初回は2食まで無料で試食できる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>日曜休みの店舗が86店</li><li>注文は前日15時までに店舗へ電話</li><li>届いたお弁当はその日のうちに食べる</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">宅食ライフ 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">宅食ライフの評判と公式の評価の中身</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食ライフの公式トップには「ケアマネージャー331名への第三者機関調査の結果、高齢者向け配食サービス部門で高評価を達成」と書かれています。注記に書かれている調査の条件は次のとおりです。</p>
        <ComparisonTable
          headers={["項目", "公式の注記"]}
          rows={[
            ["実施委託先", "日本ビジネスリサーチ"],
            ["調査期間", "2024年4月26日〜2024年4月27日"],
            ["調査方法", "サービス情報を閲覧した上でのWEB上印象調査"],
            ["調査対象", "高齢者向け配食サービスに興味があるケアマネージャー 331名"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ公式サイト トップ</a>（2026年12月1日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">この調査は、ケアマネージャーがサービスの説明を読んで受けた印象を聞いたもので、実際にお弁当を食べた人や利用者の家族の評価ではありません。味や配達の評判を知りたい場合は、無料の試食で確かめるのが確実です。</p>
        <p className="text-sm mb-6 leading-relaxed">公式トップの「お客様の声」のボタンは、関連サービス「まごころ弁当」のサイトのページにつながっています。宅食ライフだけの利用者の声は公式サイトに載っていないため、当サイトでは引用していません。</p>
        <SectionHeading id="ryoukin">お弁当6種類の料金</SectionHeading>
        <ComparisonTable
          headers={["メニュー", "内容（公式の説明）", "おかずのみ（税込）", "ごはん付き（税込）"]}
          rows={[
            ["彩り旬菜", "おかずのみ・少量サイズ", "390円〜", "—"],
            ["彩り旬菜プラス", "ごはん付き・少量サイズ", "—", "450円〜"],
            ["元気旬菜・元気旬菜プラス", "一般の高齢の方向け（和食中心）", "486円〜", "540円〜"],
            ["ムース食", "舌でつぶせる・飲み込みやすい", "583円〜", "637円〜"],
            ["糖質カロリー調整食", "糖質・カロリー計算が必要な方向け", "648円〜", "702円〜"],
            ["たんぱく調整食", "たんぱく質の摂取量に注意が必要な方向け", "756円〜", "810円〜（たんぱく調整米は864円〜）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ公式サイト</a>・<a href="https://www.takushoku-life.com/faq/" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>（2026年12月1日確認）。価格はいずれも「〜」の最低価格で、価格・容器は店舗により異なります。宅配料は無料です。</p>
        <p className="text-sm mb-6 leading-relaxed">公式のよくある質問によると、メニューは和食中心で、1食ごはん付きで400〜500kcalを目安に、1日15品目前後の食材を使っています。月に2〜3回は丼やカレーなどのメニューもあります。朝食はなく、昼食と夕食のみです。</p>
        <p className="text-sm mb-6 leading-relaxed">ごはん付きで税込540円〜という価格は、冷凍弁当を宅配便で届けるサービス（送料が別にかかる）と比べると、1食から頼める点と送料がかからない点が違います。各社の1食あたりの料金は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>で比べられます。</p>
        <SectionHeading id="tenpo">全138店舗の所在地と休日（当サイト集計）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式の店舗検索（7地域のページ）に載っている店舗を数えると、39都道府県に138店ありました。店舗が多い都道府県は次のとおりです。</p>
        <ComparisonTable
          headers={["都道府県", "店舗数"]}
          rows={[
            ["東京都", "16店"],
            ["大阪府", "12店"],
            ["神奈川県", "11店"],
            ["千葉県", "10店"],
            ["愛知県", "10店"],
            ["福岡県", "10店"],
          ]}
        />
        <ComparisonTable
          headers={["地域（公式の区分）", "店舗数"]}
          rows={[
            ["北海道", "5店"],
            ["東北", "3店"],
            ["東京都", "16店"],
            ["関東（東京都以外）", "32店"],
            ["北陸・中部", "21店"],
            ["関西", "26店"],
            ["中国・四国・九州", "35店"],
          ]}
        />
        <SubHeading>店舗の休日</SubHeading>
        <ComparisonTable
          headers={["休日の種類", "店舗数", "割合"]}
          rows={[
            ["日曜日が休み（年始の休みを含む）", "86店", "62%"],
            ["三が日のみ休み（日曜も営業）", "40店", "29%"],
            ["年中無休（休日なし）", "9店", "7%"],
            ["休日の記載なし", "3店", "2%"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ公式 店舗検索</a>の各地域ページ（2026年12月31日確認・当サイト集計）。休日の表記（「三が日・日曜日」「日曜、三が日」など）を当サイトで分類しました。集計データは当サイトで保存しています（takushoku-life-stores-20261231.tsv）。配達エリアは店舗ごとに異なり、同じ市内でも届かない地域があります。</p>
        <p className="text-sm mb-6 leading-relaxed">日曜日が休みの店舗が62%を占めます。毎日の食事をすべて頼みたい場合は、近くの店舗の休日を先に確認し、休みの日の食事を別に用意しておく必要があります。</p>
        <SectionHeading id="tokucho">注文・配達のしくみ</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>契約・登録は不要で、1食から注文できる</li><li>配達希望日の前日15時までに、各店舗へ電話で注文する（当日の配達はなく、翌日から）</li><li>ケアマネージャーや親族が代理で注文できる</li><li>ルート配送のため時間帯の指定はできない（おおよその時間は店舗に問い合わせる）</li><li>手渡しが基本。留守のときは、保冷剤と保冷バッグでドアノブや指定の場所に置くなど相談できる</li><li>回収容器は次回の配達時に回収する。電子レンジは600Wで蓋を開けて1分まで</li><li>安否確認サービスでは、配達員がアプリに入力した確認結果が家族のメールアドレスに通知される（提供状況は店舗に確認）</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ公式サイト</a>・<a href="https://www.takushoku-life.com/faq/" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>（2026年12月1日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">食べやすさについては、通常・一口大・刻み・極小・極小のとろみ付きの5段階に加え、アレルギーやおかゆにも無料で個別対応しています（一部店舗を除く）。お弁当は、株式会社シルバーライフの群馬工場・栃木工場（いずれも食品安全の国際規格FSSC 22000の認証を取得）で製造しています。</p>
        <SectionHeading id="chuui">利用前に確認したいこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けしたお弁当は翌日に残さず、当日の昼・夜に食べる（公式FAQ）</li><li>営業日・休業日・価格・容器は店舗ごとに異なる</li><li>初回は一度に2食まで無料で試食できる（専用フォームから申し込み）</li><li>大盛りは普通食なら可能、おかずの量を減らすこともできる</li></ul>
        <p className="text-sm mb-6 leading-relaxed">冷凍で全国に届く高齢者向けの宅配弁当と比べる場合は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当の比較</Link>、きざみ・ムースなどの介護食は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>、毎日手渡しのお弁当では<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・評判</Link>もご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食ライフの公式の「高評価」は、ケアマネージャーによるWEB上の印象調査です。料金は1食税込390円〜で宅配料は無料、39都道府県に138店があります。日曜休みの店舗が多いため、近くの店舗の休日と配達エリアを先に確認してください。</p>
        <p className="text-sm mb-6 leading-relaxed">料金・休日・対応内容は店舗ごとに異なります。ご利用前に、公式サイトの店舗情報で最新の内容をご確認ください。</p>

        <OfficialButton>宅食ライフ 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当の比較</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/magokoro-care-reviews/" className="text-accent hover:text-accent-dark transition-colors">まごころケア食の口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食料金白書</Link></li>
            <li><Link href="/articles/okihai-taiou-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">置き配に対応した宅配弁当</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/haishoku-kaigo-hoken/" className="text-accent hover:text-accent-dark transition-colors">配食サービスと介護保険の関係</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-sapporo/" className="text-accent hover:text-accent-dark transition-colors">札幌市の高齢者向け宅配弁当（宅食ライフ2店舗の配達エリア）</Link></li>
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
