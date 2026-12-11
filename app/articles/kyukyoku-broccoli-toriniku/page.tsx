import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "究極のブロッコリーと鶏胸肉（QBT）の料金と定期便｜送料込みの1食・栄養成分・解約の締切を公式で確認";
const ARTICLE_DESCRIPTION =
  "冷凍の宅配食「究極のブロッコリーと鶏胸肉（QBT）」の6・12・24個セットの料金と送料1,000円を足した1食あたり（約527〜847円・税込）、定期便の割引、栄養成分、スキップ・解約の締切を公式サイトで確認しました（2026年12月11日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/kyukyoku-broccoli-toriniku/";
const OFFICIAL_URL = "https://qbt-jp.com/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "究極のブロッコリーと鶏胸肉, QBT, 究極のブロッコリーと鶏胸肉 口コミ, 究極のブロッコリーと鶏胸肉 料金, 究極のブロッコリーと鶏胸肉 定期便, 鶏胸肉 ブロッコリー 冷凍",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-11T00:00:00+09:00",
    modifiedTime: "2026-12-11T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "究極のブロッコリーと鶏胸肉の料金はいくらですか？", answer: "1回だけの購入は6個セット4,080円・12個セット7,920円・24個セット15,360円（税込）で、別に送料1,000円（沖縄は1,600円）がかかります。定期便（継続コース）は初回から約12%引き、9回目以降は約24%引きです（2026年12月11日確認）。" },
  { question: "送料込みの1食あたりはいくらですか？", answer: "当サイトの計算では、1回だけの購入で約682〜847円、定期便の初回で約604〜764円、定期便の9回目以降で約527〜682円です。セットの個数が多いほど1食あたりの送料が下がります。" },
  { question: "1食の量と栄養成分を教えてください。", answer: "1食135gで、107kcal・たんぱく質19.9g・脂質1.6g・炭水化物4.3g・食塩相当量0.9gと公式に記載されています。ご飯や副菜は付いていません。" },
  { question: "定期便に回数の縛りはありますか？", answer: "公式では、定期便の回数の縛りや解約金はないと案内されています。お届けの間隔は1週間・2週間・1か月から選べ、スキップ・一時停止・解約はマイページから手続きします。" },
  { question: "定期便の変更・解約はいつまでにすればよいですか？", answer: "公式サイト内で表記が分かれており、トップページは「お届け日の4〜5日前」、よくある質問は「次回出荷予定日の3日前に注文が確定」、定期購入ポリシーは「お届け日の2〜5日前に注文確定・決済」としています。余裕を持って、お届け日の5日以上前に手続きすると確実です。" },
  { question: "賞味期限はどのくらいですか？", answer: "冷凍状態で約1年と案内されています。製造時期により異なるため、パッケージ裏面の表示を確認するよう案内されています。" },
];

const sections = [
  { id: "answer", label: "究極のブロッコリーと鶏胸肉とは" },
  { id: "eiyou", label: "1食の内容と栄養成分" },
  { id: "ryokin", label: "料金と送料込みの1食（当サイト計算）" },
  { id: "teiki", label: "定期便の割引と締切" },
  { id: "haisou", label: "配送・支払い・保存" },
  { id: "chuui", label: "申し込み前に確認したい点" },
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
          <span className="text-foreground">究極のブロッコリーと鶏胸肉</span>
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


export default function KyukyokuBroccoliToriniku() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-11T00:00:00+09:00",
    dateModified: "2026-12-11T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "究極のブロッコリーと鶏胸肉" },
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
            <time dateTime="2026-12-11">公開: 2026年12月11日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">究極のブロッコリーと鶏胸肉（QBT）は、味付けした鶏胸肉とブロッコリーを1パックに詰めた冷凍の宅配食です。公式オンラインストアで、6個・12個・24個のセットを1回だけの購入と定期便で販売しています。</p>
          <p className="mb-3">この記事では、2026年12月11日に公式オンラインストアで確認した料金・送料・定期便の条件を整理し、送料込みの1食あたりを当サイトで計算しました。試食にもとづく評価は行っていません。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">究極のブロッコリーと鶏胸肉の要点</p>
          <p className="text-sm leading-relaxed mb-4">1パック135gで、たんぱく質19.9g・107kcalの主菜1品です（ご飯・副菜なし）。送料は1回1,000円のため、送料込みの1食は6個セットの1回購入で約847円、24個セットの定期便9回目以降で約527円と、セットの大きさと継続回数で大きく変わります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>1食でたんぱく質19.9g、脂質1.6g・炭水化物4.3g（公式の栄養成分）</li><li>定期便は回数の縛りなし・初回から約12%引き</li><li>電子レンジで約2分温めるだけで、容器はそのまま捨てられる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>送料が1回1,000円（沖縄1,600円）かかり、少量セットほど割高</li><li>ご飯や副菜はなく、1食分の食事としては量が少ない（107kcal）</li><li>変更・解約の締切の表記が公式サイト内で分かれている</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">究極のブロッコリーと鶏胸肉 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">究極のブロッコリーと鶏胸肉とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式オンラインストアの特定商取引法に基づく表記では、販売責任者は株式会社DORAYAKI（東京都渋谷区）、運営事業者は株式会社Akariです。2026年11月20日のお知らせによると、ブランドと商標の権利はDORAYAKIが持ち、2025年3月からAkariがストアの運営を引き継いでいます。</p>
        <p className="text-sm mb-6 leading-relaxed">公式では「高たんぱく・低糖質」のボディメイク食として案内されており、トップページには、ブランド累計の販売食数が200万食を超えたこと（創業からの自社調べ）が掲載されています。商品は鶏胸肉とブロッコリーの組み合わせ1種類で、味を変えたい人向けに専用ソース2種（やみつきガーリック醤油・和風ピリ辛おろしポン酢、各6個セット360円）も販売されています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">究極のブロッコリーと鶏胸肉 公式トップ</a>・<a href="https://qbt-jp.com/collections/all" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>・<a href="https://qbt-jp.com/policies/legal-notice" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月11日確認）</p>
        <SectionHeading id="eiyou">1食の内容と栄養成分</SectionHeading>
        <ComparisonTable
          headers={["項目", "公式の記載"]}
          rows={[
            ["内容量", "135g（1食あたり）"],
            ["エネルギー", "107kcal"],
            ["たんぱく質", "19.9g"],
            ["脂質", "1.6g"],
            ["炭水化物", "4.3g"],
            ["食塩相当量", "0.9g"],
            ["原材料の産地", "鶏肉は国産、ブロッコリーはエクアドル産（今後変わる可能性があると案内）"],
            ["アレルギー表示（特定原材料等28品目）", "小麦・鶏肉・大豆"],
            ["パッケージの大きさ", "縦13〜18cm・横18〜25cm・高さ2.5〜3.5cm程度（小さい値は容器、大きい値は袋）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ（よくある質問・原材料）</a>・<a href="https://qbt-jp.com/products/%E7%A9%B6%E6%A5%B5%E3%81%AE%E3%83%96%E3%83%AD%E3%83%83%E3%82%B3%E3%83%AA%E3%83%BC%E3%81%A8%E9%B6%8F%E8%83%B8%E8%82%89-12%E5%80%8B%E3%82%BB%E3%83%83%E3%83%88" target="_blank" rel="noopener noreferrer" className="text-accent underline">12個セットの商品ページ</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">1パックは鶏胸肉とブロッコリーだけで、ご飯・副菜・汁物は含まれません。一般的な冷凍弁当（主菜と副菜がセットになったもの）と比べる場合は、1食分の食事というより「主菜1品」として考えるのが実態に近いといえます。主菜と副菜がそろった高たんぱくの冷凍弁当を比べたい場合は<Link href="/articles/kou-tanpaku-ranking/" className="text-accent underline">高たんぱく質の冷凍宅配弁当ランキング</Link>をご覧ください。</p>
        <SectionHeading id="ryokin">料金と送料込みの1食（当サイト計算）</SectionHeading>
        <ComparisonTable
          headers={["セット", "1回購入（税込）", "送料込みの1食", "定期便 初回", "送料込みの1食", "定期便 9回目以降", "送料込みの1食"]}
          rows={[
            ["6個セット", "4,080円", "約847円", "3,586円", "約764円", "3,091円", "約682円"],
            ["12個セット", "7,920円", "約743円", "6,960円", "約663円", "6,000円", "約583円"],
            ["24個セット", "15,360円", "約682円", "13,498円", "約604円", "11,636円", "約527円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/collections/all" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>・各セットの商品ページ（定期便の価格は商品ページで「継続コース」を選んだときの表示）・<a href="https://qbt-jp.com/policies/legal-notice" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月11日確認）。送料込みの1食は、セット価格に送料1,000円を足して個数で割った当サイトの計算です。沖縄は送料1,600円のため、1食あたり25〜100円高くなります。</p>
        <p className="text-sm mb-6 leading-relaxed">送料は1回のお届けごとに1,000円かかるため、6個セットでは1食あたり約167円、24個セットでは約42円を送料が占めます。たとえば同じ12個を「6個セットを2回」で買うと送料は2,000円かかりますが、12個セットなら1,000円です。公式の12個セットの商品ページでも、6個セット2つ分より初回で1,210円安いと案内されています。</p>
        <p className="text-sm mb-6 leading-relaxed">なお、6個セットの定期便初回の価格は、商品説明では3,585円、商品データ上は3,586円と1円の違いがありました。上の表では商品データの値を使っています。他社の冷凍弁当と送料込みの1食を比べたい場合は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食の料金白書</Link>をご覧ください。</p>
        <SectionHeading id="teiki">定期便の割引と締切</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">定期便（公式の名称は「継続コース」）は、続けた回数に応じて割引率が上がります。公式トップに掲載されている12個セットの1食あたりの価格は次のとおりです。</p>
        <ComparisonTable
          headers={["回数", "1食あたり（12個セット・税込・送料別）"]}
          rows={[
            ["1回目", "580円（通常660円から約12%引き）"],
            ["2回目", "570円"],
            ["3回目", "560円"],
            ["4回目", "550円"],
            ["5回目", "540円"],
            ["6回目", "530円"],
            ["7回目", "520円"],
            ["8回目", "510円"],
            ["9回目以降", "500円（約24%引き）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ（定期便特典）</a>（2026年12月11日確認）。専用ソースにも同じ割引率が適用されると案内されています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けの間隔：1週間・2週間・1か月から選ぶ（公式では「2週間に1回」の利用者が最も長く続けていると案内）</li><li>回数の縛り・解約金：なし</li><li>スキップ・一時停止・解約：マイページから手続き。操作が難しい場合はメール（support@qbt-jp.com）で相談できる</li><li>定期便の支払い方法：クレジットカード・PayPal</li></ul>
        <p className="text-sm mb-6 leading-relaxed">変更・解約の締切は、公式サイトの中で表記が分かれています。トップページは「お届け日の4〜5日前の操作が必要」、よくある質問は「次回出荷予定日の3日前に注文が確定」、定期購入ポリシーは「お届け日の2〜5日前（地域により異なる）に注文が確定し、決済」としています。確実に反映させるには、お届け日の5日以上前に手続きすることをおすすめします。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ（よくある質問）</a>・<a href="https://qbt-jp.com/policies/subscription-policy" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期購入ポリシー</a>・<a href="https://qbt-jp.com/policies/legal-notice" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月11日確認）</p>
        <SectionHeading id="haisou">配送・支払い・保存</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けまでの日数：通常は注文日から3〜5営業日（土日祝日を除く）。年末年始などの繁忙期や離島は日数が延びる場合がある</li><li>送料：1回1,000円（税込）、沖縄は1,600円</li><li>1回購入の支払い方法：クレジットカード・Amazon Pay・キャリア決済・PayPal・PayPay・メルペイ・あと払い（ペイディ）など。ペイディのコンビニ払いは手数料356円</li><li>保存：冷凍（-18℃以下）。賞味期限は冷凍で約1年（パッケージ裏面で確認）</li><li>温め方：袋に切り込みを入れ、電子レンジで約2分。公式では、冷蔵庫で約12時間解凍してから600Wで約40秒温める方法も案内されている</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ（よくある質問・調理方法）</a>・<a href="https://qbt-jp.com/policies/legal-notice" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫の空きが気になる場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>、冷凍弁当の温め方の注意点は<Link href="/articles/reitou-bento-atatame-kata/" className="text-accent underline">冷凍弁当の温め方</Link>もご覧ください。</p>
        <SectionHeading id="chuui">申し込み前に確認したい点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お客様都合の返品・交換・キャンセルは原則できない（不備・不良品は商品到着から7日以内に連絡）</li><li>定期便の締切は表記が分かれているため、早めに手続きする</li><li>1食107kcalのため、食事の置き換えに使う場合はご飯や野菜などを組み合わせる必要がある</li></ul>
        <p className="text-sm mb-6 leading-relaxed">また、2026年11月20日に、運営会社がお客様情報の漏えいの可能性についてお知らせを出しています。お知らせによると、過去に利用していた外部サービス「KARTE」への不正アクセスにより、2022年11月から2023年7月までに送信された情報（お名前・ご住所・電話番号・メールアドレス・会員ID、最大2,104件）が漏えいした可能性があり、クレジットカード情報とパスワードは含まれていないとされています。過去に購入したことがある方は、お知らせの内容と不審なメールへの注意をご確認ください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://qbt-jp.com/blogs/news/%E3%81%8A%E8%A9%AB%E3%81%B3%E3%81%A8%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-%E5%A4%96%E9%83%A8%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9-karte-%E3%81%B8%E3%81%AE%E4%B8%8D%E6%AD%A3%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9%E3%81%AB%E3%82%88%E3%82%8B%E3%81%8A%E5%AE%A2%E6%A7%98%E6%83%85%E5%A0%B1%E3%81%AE%E6%BC%8F%E3%81%88%E3%81%84%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6" target="_blank" rel="noopener noreferrer" className="text-accent underline">【お詫びとお知らせ】外部サービス「KARTE」及び「オープンロジ」への不正アクセスによるお客様情報の漏えいの可能性について（訂正版）</a>・<a href="https://qbt-jp.com/policies/legal-notice" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">ダイエットや筋トレ向けの宅配弁当を各社で比べたい場合は、<Link href="/articles/diet-osusume/" className="text-accent underline">ダイエット向けの宅配弁当</Link>や<Link href="/articles/muscle-deli-reviews/" className="text-accent underline">マッスルデリの口コミ・評判</Link>もご覧ください。</p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">究極のブロッコリーと鶏胸肉は、鶏胸肉とブロッコリーを1パック135g（たんぱく質19.9g・107kcal）に詰めた冷凍の宅配食です。料金は6個セット4,080円から（税込）で、送料1,000円を足した1食あたりは約527〜847円と、セットの大きさと定期便の回数で大きく変わります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金や送料、締切は変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>究極のブロッコリーと鶏胸肉 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">高たんぱく質の冷凍宅配弁当ランキング</Link></li>
            <li><Link href="/articles/muscle-deli-reviews/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリの口コミ・評判</Link></li>
            <li><Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark transition-colors">ダイエット向けの宅配弁当</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食の料金白書</Link></li>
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
