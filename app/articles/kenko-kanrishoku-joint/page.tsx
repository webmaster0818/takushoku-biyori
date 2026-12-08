import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "健康管理食ジョイントとは｜冷凍の健康管理食・やわらか食・たんぱく制限食の料金と送料、定期の条件を公式で確認";
const ARTICLE_DESCRIPTION =
  "健康管理食ジョイント（株式会社ジョイント・大阪府松原市）の冷凍弁当について、7種類のコースの定期セット料金（1食324〜594円・税込）と送料、送料込みの1食、スキップ・解約の締切を公式サイトで確認しました（2026年12月9日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/kenko-kanrishoku-joint/";
const OFFICIAL_URL = "https://www.food-joint.shop/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "健康管理食ジョイント, ジョイント 冷凍弁当, 健康管理食 ジョイント 口コミ, ジョイント やわらか食, ジョイント たんぱく制限食, 多幸源",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-09T00:00:00+09:00",
    modifiedTime: "2026-12-09T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "健康管理食ジョイントの料金はいくらですか？", answer: "定期セットの1食あたりは、ライトミール324円、ライトムース食約346円、健康管理食・健康管理食（カロリー）540円、やわらか食約572円、たんぱく制限食・ムース食594円です（いずれも税込・2026年12月9日確認）。" },
  { question: "送料はかかりますか？", answer: "北海道・沖縄以外は、1回の購入金額が5,000円（税込）以上なら無料、5,000円未満は550円です。北海道・沖縄は5,000円未満で2,178円、5,000円以上で1,628円です。" },
  { question: "定期便のスキップや解約はいつまでにすればいいですか？", answer: "次回お届け予定日の7日前までに、マイページで手続きします。" },
  { question: "賞味期限はどのくらいですか？", answer: "製造日から1年と案内されています。" },
  { question: "アレルギーには対応していますか？", answer: "全商品を同じラインで製造しているため完全には対応しておらず、重篤なアレルギーのある方は利用を控えるよう案内されています。" },
];

const sections = [
  { id: "answer", label: "健康管理食ジョイントとは" },
  { id: "course", label: "コースの種類" },
  { id: "ryokin", label: "定期セットの料金と送料込みの1食" },
  { id: "teiki", label: "定期便の条件（頻度・スキップ・解約）" },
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
          <span className="text-foreground">健康管理食ジョイント</span>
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


export default function KenkoKanrishokuJointPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-09T00:00:00+09:00",
    dateModified: "2026-12-09T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "健康管理食ジョイント" },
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
            <time dateTime="2026-12-09">公開: 2026年12月9日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            健康管理食ジョイントは、大阪府松原市の株式会社ジョイントが自社工場でつくる冷凍のお弁当を、公式オンラインストアで販売するサービスです。健康管理食のほか、やわらか食・ムース食・たんぱく制限食など、食べる力や食事の制限に合わせたコースがあります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月9日に公式オンラインストアで確認したセット料金・送料・定期便の条件を整理し、送料込みの1食あたりを当サイトで計算しました。試食にもとづく評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">健康管理食ジョイントの要点</p>
          <p className="text-sm leading-relaxed mb-4">定期セットの1食あたりは、ライトミールの324円からたんぱく制限食の594円まで（税込）です。送料は1回の購入金額が5,000円（税込）以上で無料（北海道・沖縄を除く）になるため、健康管理食は14食以上のセットなら送料込みでも1食540円です。スキップ・解約は次回お届け予定日の7日前までにマイページで行います。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>健康管理食・やわらか食・ムース食・たんぱく制限食など7種類のコースがある</li><li>5,000円（税込）以上で送料無料（北海道・沖縄を除く）</li><li>賞味期限は製造日から1年と長い</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>7食セットの多くは5,000円未満で、送料550円がかかる</li><li>北海道・沖縄は5,000円以上でも送料1,628円</li><li>アレルギーには完全対応していない（同じラインで製造）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">健康管理食ジョイント公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">健康管理食ジョイントとは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">販売しているのは株式会社ジョイント（大阪府松原市）で、公式オンラインストアの名称が「健康管理食ジョイント」です。電子レンジで温めるだけの冷凍のお弁当を、買い切りのセットと定期便で販売しています。公式トップでは、自社工場で製造していること、管理栄養士が献立を作成していること、「日本人の食事摂取基準2020年版」にもとづいて作っていることが案内されています。</p>
        <p className="text-sm mb-6 leading-relaxed">公式トップによると、商品は約160種類です。購入者向けに管理栄養士による無料の栄養相談の窓口も設けられています。なお、糖尿病・腎臓病など指定された病気の栄養相談は、主治医の治療方針を伝えたうえで受ける形と案内されています。食事の制限が必要な方は、まず主治医にご相談ください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.food-joint.shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康管理食ジョイント 公式トップ</a>・<a href="https://www.food-joint.shop/about/terms/" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表示</a>（2026年12月9日確認）</p>
        <SectionHeading id="course">コースの種類</SectionHeading>
        <ComparisonTable
          headers={["コース", "公式の説明（要約）", "1食あたり（公式表示・税込）"]}
          rows={[
            ["健康管理食", "野菜を多く使い、たんぱく質・脂質・炭水化物のバランスを考えた食事。健康管理の御膳は塩分2.5g以下", "540円〜"],
            ["健康管理食（カロリー）", "カロリー・糖質を制限した御膳。平均260kcal・糖質15g以下・食塩2.1g以下", "540円〜"],
            ["たんぱく制限食", "たんぱく質の調整に配慮した献立", "594円〜"],
            ["やわらか食", "見た目は普段の食事のまま、歯ぐきでつぶせる程度のやわらかさ（酵素は不使用）", "572円〜"],
            ["ムース食", "舌でつぶせるやわらかさ", "345円〜（ライトムース食）"],
            ["ライトミール", "朝食や軽食向けの軽い食事。和食と洋食がある", "324円〜"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.food-joint.shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康管理食ジョイント 公式トップ</a>（2026年12月9日確認）。カテゴリの名称は、公式トップとオンラインストアで「たんぱく制限食」「たんぱく調整食」のように表記が異なる場合があります。</p>
        <p className="text-sm mb-6 leading-relaxed">健康管理食の「10食買い切り選べるセット」（5,400円）では、チキンカツの香味ソース・さばの味噌煮・豆腐ハンバーグ麻婆ソースなど19品から10食を選べました（2026年12月9日時点・当サイトで数えた件数）。定期セットのおかずは日替わりで届くと案内されています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://ec.food-joint.shop/products/778" target="_blank" rel="noopener noreferrer" className="text-accent underline">【健康管理食】10食買い切り選べるセット</a>（2026年12月9日確認）</p>
        <SectionHeading id="ryokin">定期セットの料金と送料込みの1食</SectionHeading>
        <ComparisonTable
          headers={["コース", "食数", "セット価格（税込）", "1食あたり", "送料（北海道・沖縄以外）", "送料込みの1食（当サイト計算）"]}
          rows={[
            ["健康管理食", "7食", "3,780円", "約540円", "550円", "約619円"],
            ["健康管理食", "14食", "7,560円", "約540円", "無料", "約540円"],
            ["健康管理食", "21食", "11,340円", "約540円", "無料", "約540円"],
            ["健康管理食（カロリー）", "7食", "3,780円", "約540円", "550円", "約619円"],
            ["健康管理食（カロリー）", "14食", "7,560円", "約540円", "無料", "約540円"],
            ["健康管理食（カロリー）", "21食", "11,340円", "約540円", "無料", "約540円"],
            ["やわらか食", "7食", "4,007円", "約572円", "550円", "約651円"],
            ["やわらか食", "14食", "8,014円", "約572円", "無料", "約572円"],
            ["やわらか食", "21食", "12,020円", "約572円", "無料", "約572円"],
            ["たんぱく制限食", "7食", "4,158円", "約594円", "550円", "約673円"],
            ["たんぱく制限食", "14食", "8,316円", "約594円", "無料", "約594円"],
            ["たんぱく制限食", "21食", "12,474円", "約594円", "無料", "約594円"],
            ["ムース食", "7食", "4,158円", "約594円", "550円", "約673円"],
            ["ムース食", "14食", "8,316円", "約594円", "無料", "約594円"],
            ["ライトムース食", "7食", "2,419円", "約346円", "550円", "約424円"],
            ["ライトムース食", "14食", "4,838円", "約346円", "550円", "約385円"],
            ["ライトムース食", "21食", "7,258円", "約346円", "無料", "約346円"],
            ["ライトミール", "7食", "2,268円", "約324円", "550円", "約403円"],
            ["ライトミール", "14食", "4,536円", "約324円", "550円", "約363円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://ec.food-joint.shop/merchandises?merchandise_category_ids[]=8" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康管理食ジョイント オンラインストア（カテゴリ別の商品一覧）</a>・<a href="https://www.food-joint.shop/about/shipping-payment/" target="_blank" rel="noopener noreferrer" className="text-accent underline">送料とお支払い方法について</a>（2026年12月9日確認）。送料込みの1食は、セット価格に送料を足して食数で割った当サイトの計算です。北海道・沖縄は購入金額5,000円（税込）未満で2,178円、5,000円以上で1,628円の送料がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">送料は1回の購入金額で決まり、北海道・沖縄以外は5,000円（税込）以上で無料、5,000円未満は550円です。健康管理食・やわらか食・たんぱく制限食・ムース食は14食以上のセットで5,000円を超えるため、送料込みでもセット価格の1食あたりと同じになります。ライトミールは14食でも4,536円のため、送料がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">買い切り（定期ではない）のセットもあり、健康管理食は5食2,700円・10食5,400円、たんぱく制限食は5食2,970円・10食5,940円です。他社と送料込みの価格を比べたい場合は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食の料金白書</Link>をご覧ください。</p>
        <SectionHeading id="teiki">定期便の条件（頻度・スキップ・解約）</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けの頻度：毎週・2週間に1回・3週間に1回・1か月に1回から選べる</li><li>スキップ・お届け内容の変更：次回お届け予定日の7日前までにマイページで</li><li>解約：到着の7日前までにマイページで手続き</li><li>定期コース契約中の住所・クレジットカードの変更：電話で連絡が必要</li><li>ポイント：公式トップでは「定期のご利用で最大ポイント10%還元」（月28食以上購入のV.I.P会員の場合）と案内</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.food-joint.shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康管理食ジョイント 公式トップ（よくある質問・定期購入のメリット）</a>（2026年12月9日確認）</p>
        <SectionHeading id="haisou">配送・支払い・保存</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>配送：ヤマト運輸のクール宅急便（冷凍）。指定がない場合は、注文と入金の確認後5営業日以内の発送をめざすと案内</li><li>支払い：クレジットカード（VISA・Mastercard・JCB・Diners・AMEX・Discover）・Amazon Pay</li><li>賞味期限：製造日から1年</li><li>容器の大きさ：健康管理食・やわらか食・たんぱく制限食など＝高さ3.5cm・幅と奥行き17.5cm／ライトミール・ムース食＝高さ3.0cm・幅と奥行き12.1cm</li><li>アレルギー：全商品を同じラインで製造しているため完全には対応しておらず、重い症状のある方は利用を控えるよう案内</li><li>年末年始：2026年12月28日〜2027年1月3日は休業。12月24日正午までに確定した注文は年内（最終出荷12月25日）に発送</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.food-joint.shop/about/terms/" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表示</a>・<a href="https://www.food-joint.shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ（よくある質問・お知らせ）</a>（2026年12月9日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫の空きが気になる場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>、アレルギーの対応を各社で比べたい場合は<Link href="/articles/allergy-taiou-takuhai-bento/" className="text-accent underline">アレルギー対応の宅配弁当</Link>をご覧ください。</p>
        <SectionHeading id="chuui">申し込み前に確認したい点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お客様都合による返品・交換はできない（初期不良は商品到着後7日以内に連絡）</li><li>定期セットの商品ページには「北海道・沖縄県・離島への配送時に別途送料が発生」「追加送料は注文確定後に別途金額修正メールで連絡」とある</li><li>公式トップのクーポン案内（会員登録100円off・LINE友だち追加100円off）は、利用条件を注文画面で確認する</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.food-joint.shop/about/terms/" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表示</a>・<a href="https://ec.food-joint.shop/merchandises?merchandise_category_ids[]=8" target="_blank" rel="noopener noreferrer" className="text-accent underline">オンラインストアの各商品ページ</a>（2026年12月9日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">食事の制限がある方向けの宅配弁当は、<Link href="/articles/jinzobyo-takuhai-bento/" className="text-accent underline">腎臓病の方向けの宅配弁当</Link>や<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>でも各社を比べています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">健康管理食ジョイントは、大阪の株式会社ジョイントが製造・販売する冷凍弁当で、健康管理食からムース食・たんぱく制限食まで7種類のコースがあります。定期セットの1食は324〜594円（税込）で、5,000円以上の購入なら送料無料（北海道・沖縄を除く）です。</p>
        <p className="text-sm mb-6 leading-relaxed">料金や送料、商品の内容は変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>健康管理食ジョイント公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向けの宅配弁当</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/jinzobyo-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">腎臓病の方向けの宅配弁当</Link></li>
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
