import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "アレルギー対応の宅配弁当はある？12社の公式FAQで比べた対応の範囲｜差し替え・食材登録・同一ライン製造の注意";
const ARTICLE_DESCRIPTION =
  "アレルギーに対応する宅配弁当を、12社の公式FAQで確認しました。献立の差し替えができる手渡し型、登録した食材を除いて選べる冷凍型、個別対応のない型に分け、消費者庁の表示制度（令和8年4月時点）とあわせて整理しています（2026年12月4日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/allergy-taiou-takuhai-bento/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "アレルギー対応 宅配弁当, 宅食 アレルギー, 冷凍弁当 アレルギー, 宅配弁当 アレルギー 除去, 宅配弁当 特定原材料",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-04T00:00:00+09:00",
    modifiedTime: "2026-12-04T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "アレルギーに完全対応した宅配弁当はありますか？", answer: "当サイトが2026年12月4日に公式FAQを確認した12社には、完全対応と案内しているサービスはありませんでした。nosh・三ツ星ファーム・マッスルデリ・Dr.つるかめキッチン・ウェルネスダイニングは、公式FAQで完全対応ではないと明記しています。" },
  { question: "アレルギーの食材を抜いてもらえる宅配弁当はどこですか？", answer: "宅配クック123は献立にアレルギー食材が含まれるとき他のメニューへの差し替えが無料、宅食ライフはアレルギーへの無料の個別対応（一部店舗を除く）を案内しています。Dr.つるかめキッチンは主菜の食材のみ変更できます。いずれも事前の相談が必要です。" },
  { question: "冷凍弁当でアレルギーの食材を避けて注文できますか？", answer: "マッスルデリ（おまかせメニューコース）・三ツ星ファーム（公式アプリ）・nosh（食材フィルタ）は、食材を登録して該当メニューを避けられます。ただし3社とも同じ製造ラインで作っているため、確実には排除できないと案内しています。" },
  { question: "アレルギー表示はどこで確認できますか？", answer: "各社とも、商品ページやお届けする商品のラベル・帯・成分表示表で確認できると案内しています。ワタミの宅食はアレルギー表記を別紙で用意しており、まごころスタッフに申し出ると受け取れます。" },
  { question: "アレルギー表示の対象は何品目ですか？", answer: "消費者庁の令和8年4月時点の区分では、表示が義務の特定原材料が9品目（えび、カシューナッツ、かに、くるみ、小麦、そば、卵、乳、落花生）、表示が推奨される特定原材料に準ずるものが20品目です。カシューナッツは2026年4月1日に特定原材料に追加されました。" },
];

const sections = [
  { id: "answer", label: "12社のアレルギー対応の範囲" },
  { id: "types", label: "3つの型と向いている使い方" },
  { id: "line", label: "「同一ラインで製造」の注意書きについて" },
  { id: "hyouji", label: "アレルギー表示の制度（消費者庁）" },
  { id: "list", label: "公式FAQの品目一覧と現在の区分" },
  { id: "check", label: "注文前に確認すること" },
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
          <span className="text-foreground">アレルギー対応の宅配弁当</span>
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



export default function AllergyTaiouTakuhaiBentoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-04T00:00:00+09:00",
    dateModified: "2026-12-04T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "アレルギー対応の宅配弁当" },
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
            <time dateTime="2026-12-04">公開: 2026年12月4日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            食物アレルギーのある人が使える宅配弁当を探すとき、各社の「アレルギー対応」は中身が大きく異なります。献立を差し替えてくれるサービスもあれば、アレルギー表示を載せるだけで個別の対応はしないサービスもあります。また、当サイトが確認した12社のうち、<strong>アレルギーに完全対応していると案内しているサービスはありませんでした</strong>。
          </p>
          <p className="mb-3">
            この記事では、各社の公式FAQ・公式サイトの記載（2026年12月4日確認）をもとに、対応の範囲を3つの型に分けて整理しました。食物アレルギーの症状や食べてよいものの判断は人によって異なります。当サイトは安全性を保証するものではありませんので、利用前に必ず各社の表示と、必要に応じて医師の指示をご確認ください。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">アレルギー対応の宅配弁当（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式FAQを確認した12社は、①献立の差し替え・食材の変更を相談できる型（宅配クック123・宅食ライフ・Dr.つるかめキッチン）、②登録した食材を含むメニューを除いて選べる型（マッスルデリ・三ツ星ファーム・nosh）、③個別の対応はなく表示を見て選ぶ型（6社）に分かれました。どの社も完全対応とは案内しておらず、冷凍型の3社は同じ製造ラインでアレルギー品目を含む商品を作っていると明記しています。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 確認できたこと</p>
              <ul className="space-y-1 list-disc list-inside"><li>手渡し型の2社は献立の差し替えを無料で相談できる</li><li>冷凍型でも登録した食材を除いて選べるサービスがある</li><li>多くの社が原材料・アレルギー表示を商品ページやラベルに載せている</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意すること</p>
              <ul className="space-y-1 list-disc list-inside"><li>完全対応と案内しているサービスはない</li><li>同一ラインでの製造で混入の可能性が残る社がある</li><li>食材の登録が使えるコース・端末が限られる社がある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">12社のアレルギー対応の範囲</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">下の表は、当サイトが2026年12月4日に各社の公式FAQ・公式サイトで確認した内容を、当サイトの分類で3つの型に分けて並べたものです。「公式の対応」「公式の注意書き」は公式の記載を要約しています。</p>
        <ComparisonTable
          headers={["型（当サイトの分類）", "サービス", "届け方", "公式の対応", "公式の注意書き"]}
          rows={[
            ["差し替え・変更を相談できる", "宅配クック123", "常温・手渡し（店舗から配達）", "献立にアレルギー食材が含まれるとき、他のメニューへの差し替えが無料（事前に配達店舗へ相談）", "一部対応できない場合がある"],
            ["差し替え・変更を相談できる", "宅食ライフ（まごころ弁当）", "手渡し（店舗から配達）", "アレルギー・おかゆ・きざみ食に無料で個別対応", "一部店舗を除く"],
            ["差し替え・変更を相談できる", "Dr.つるかめキッチン", "冷凍・宅配便", "主菜（メインメニュー）の食材のみ変更できる", "アレルギーに完全対応した食事はない。副菜・調味料は対応外"],
            ["登録した食材を除いて選べる", "マッスルデリ", "冷凍・宅配便", "28品目のアレルギー情報をメニュー一覧に掲載。おまかせコースは購入時にアレルギー食材を登録でき、含むメニューを除いて届く", "完全対応ではない。同一ラインで製造。お好きなメニューコースは登録の対象外"],
            ["登録した食材を除いて選べる", "三ツ星ファーム", "冷凍・宅配便", "公式アプリで苦手・アレルギー食材を登録すると、該当メニューが表示され、欠品時の差し替えからも除外される（Webでは登録不可）", "完全対応ではない。全商品を同ラインで製造"],
            ["登録した食材を除いて選べる", "nosh（ナッシュ）", "冷凍・宅配便", "「食材フィルタ」に食材を登録できる", "完全対応ではない。全商品を同ラインで製造しており、登録しても確実には除けない"],
            ["個別の対応なし", "ウェルネスダイニング", "冷凍・宅配便", "アレルギーの完全対応はできないと案内", "—"],
            ["個別の対応なし", "食宅便", "冷凍・宅配便", "アレルギー対応はしていない。アレルギー成分は公式サイトに記載", "えび・かに・くるみ・小麦・そば・卵・乳・落花生を使う設備で製造"],
            ["個別の対応なし", "まごころケア食", "冷凍・宅配便", "アレルギーなどによるメニューの変更（抜き）は行っていない", "—"],
            ["個別の対応なし", "ワタミの宅食", "冷蔵・手渡し", "個別の事情に合わせた献立はない。アレルギー表記は別紙で用意（まごころスタッフに申し出）", "—"],
            ["個別の対応なし", "おいしいプラス", "冷凍・宅配便", "個別の対応は行っていない。原材料・アレルギー表記は商品ページと弁当の帯", "—"],
            ["個別の対応なし", "ツクリオ", "冷蔵・宅配便", "お届けする成分表示表に特定原材料8品目＋推奨20品目を表示", "—（公式FAQに除去・差し替えの案内なし）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123</a>、<a href="https://www.takushoku-life.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ（まごころ弁当）</a>、<a href="https://tsurukame-kitchen.com/shop/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">Dr.つるかめキッチン</a>、<a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">マッスルデリ</a>、<a href="https://faq.mitsuboshifarm.jp/%E8%8B%A6%E6%89%8B%E3%83%BB%E3%82%A2%E3%83%AC%E3%83%AB%E3%82%AE%E3%83%BC%E8%A8%AD%E5%AE%9A%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6" target="_blank" rel="noopener noreferrer" className="text-accent underline">三ツ星ファーム</a>、<a href="https://nosh.jp/faq/answer/107" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh（ナッシュ）</a>、<a href="https://www.wellness-dining.com/faq/kikubari/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング</a>、<a href="https://shokutakubin.com/shop/pages/faq.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">食宅便</a>、<a href="https://magokoro-care-shoku.com/faq.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころケア食</a>、<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食</a>、<a href="https://shop.oishiiplus.com/shop/pages/faqs" target="_blank" rel="noopener noreferrer" className="text-accent underline">おいしいプラス</a>、<a href="https://www.tsukurioki.jp/help/%E3%82%A2%E3%83%AC%E3%83%AB%E3%82%AE%E3%83%BC%E3%81%AB%E3%81%AF%E5%AF%BE%E5%BF%9C%E3%81%97%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">ツクリオ</a>（いずれも2026年12月4日確認）。DELIPICKSは公式ヘルプが当サイトから取得できなかったため、この表には含めていません。対応の内容は変わることがあるため、申し込む前に各社の公式サイトでご確認ください。</p>
        <SectionHeading id="types">3つの型と向いている使い方</SectionHeading>
        <SubHeading>差し替え・変更を相談できる型（3社）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123と宅食ライフは、地域の店舗からお弁当を手渡しで届けるサービスです。宅配クック123の公式FAQは、献立にアレルギー食材が含まれるときに他のメニューへ無料で差し替えられるとし、事前に配達店舗へ相談するよう案内しています。宅食ライフはアレルギー・おかゆ・きざみ食への無料の個別対応を掲げ、対象外の店舗があると注記しています。どちらも店舗ごとの対応になるため、申し込みの前に担当店舗で、どの食材をどこまで差し替えられるかを確かめる必要があります。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当のDr.つるかめキッチンは、アレルギーに完全対応した食事はないとしたうえで、主菜（メインメニュー）の食材に限って変更を受け付けています。副菜と調味料に使われる食材は対象外です。</p>
        <SubHeading>登録した食材を除いて選べる型（3社）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">マッスルデリ・三ツ星ファーム・noshは、アレルギーや苦手な食材を登録しておき、その食材を含むメニューを避けて選べる仕組みを用意しています。ただし条件があります。マッスルデリの登録が適用されるのは「おまかせメニューコース」だけで、自分でメニューを選ぶ「お好きなメニューコース」には適用されません。三ツ星ファームの登録は公式アプリからのみで、パソコン・ブラウザでは使えません。</p>
        <p className="text-sm mb-6 leading-relaxed">3社とも、公式FAQで「完全対応ではない」と明記し、アレルギーで重篤な症状が出る人には利用を控えるよう案内しています。登録はメニュー選びを助ける機能であり、混入を防ぐ機能ではありません。</p>
        <SubHeading>個別の対応なし・表示を見て選ぶ型（6社）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">ウェルネスダイニング・食宅便・まごころケア食・ワタミの宅食・おいしいプラス・ツクリオは、食材の除去や献立の差し替えを行っていません。そのかわり、原材料とアレルギーの表示を商品ページ・弁当の帯・成分表示表などで確認できます。ワタミの宅食は、アレルギー表記を別紙で用意しており、まごころスタッフに申し出ると受け取れます。</p>
        <SectionHeading id="line">「同一ラインで製造」の注意書きについて</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍型のマッスルデリ・三ツ星ファーム・noshは、アレルギー品目を含む商品と同じ製造ラインで全商品を作っているため、該当の食材を確実には排除できないと書いています。食宅便も、アレルギー対象の食材が入っていない商品でも、えび・かに・くるみ・小麦・そば・卵・乳・落花生を使用した設備で製造しているため完全には取り除けないと案内しています。</p>
        <p className="text-sm mb-6 leading-relaxed">消費者庁は、原材料として使っていなくても製造工程で特定原材料等が混入すること（コンタミネーション）があるとし、洗浄などの対策を徹底してもなお可能性を排除できない場合には、注意喚起の表示を推奨しています。宅配弁当を選ぶときは、原材料欄だけでなく、こうした注意書きも合わせて読むことが大切です。</p>
        <SectionHeading id="hyouji">アレルギー表示の制度（消費者庁）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">消費者庁によると、容器包装された加工食品には、特定原材料を含む旨の表示が義務づけられています。令和8年（2026年）4月時点の区分は次のとおりです。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>特定原材料（表示義務）9品目：えび、カシューナッツ、かに、くるみ、小麦、そば、卵、乳、落花生</li><li>特定原材料に準ずるもの（表示を推奨）20品目：アーモンド、あわび、いか、いくら、オレンジ、キウイフルーツ、牛肉、ごま、さけ、さば、大豆、鶏肉、バナナ、ピスタチオ、豚肉、マカダミアナッツ、もも、やまいも、りんご、ゼラチン</li></ul>
        <p className="text-sm mb-6 leading-relaxed">2026年4月1日に、カシューナッツが特定原材料に追加され、ピスタチオが特定原材料に準ずるものに追加されました。カシューナッツの表示には2年間の経過措置期間が設けられています。その前の2024年3月28日には、マカダミアナッツが準ずるものに加わり、まつたけが外れています。準ずるものの表示は任意のため、20品目すべてを表示しているかどうかは事業者ごとに異なります。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/" target="_blank" rel="noopener noreferrer" className="text-accent underline">消費者庁「食物アレルギー表示に関する情報」</a>・<a href="https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_260401_01.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">「アレルギー表示とは」（令和8年4月時点）</a>・<a href="https://www.caa.go.jp/policies/policy/food_labeling/food_sanitation/allergy/assets/food_labeling_cms204_260401_03.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">「アレルゲンを含む食品に関する表示について」（令和8年4月1日事務連絡）</a>（2026年12月4日確認）</p>
        <SectionHeading id="list">公式FAQの品目一覧と現在の区分</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">今回確認した12社のうち、公式FAQに表示品目の一覧を載せていたのはマッスルデリとツクリオの2社です。当サイトで、消費者庁の令和8年4月時点の区分と突き合わせると、次の違いがありました。</p>
        <ComparisonTable
          headers={["サービス", "公式FAQの品目一覧", "令和8年4月時点の区分との違い"]}
          rows={[
            ["マッスルデリ", "特定原材料8品目＋準ずるもの20品目（カシューナッツは準ずるものに分類）", "ピスタチオが一覧にない"],
            ["ツクリオ", "特定原材料8品目＋推奨20品目（カシューナッツは推奨に分類）", "ピスタチオ・マカダミアナッツが一覧になく、まつたけ（2024年3月に削除）が入っている"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://muscledeli.jp/shop/pages/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">マッスルデリ よくある質問</a>・<a href="https://www.tsukurioki.jp/help/%E3%82%A2%E3%83%AC%E3%83%AB%E3%82%AE%E3%83%BC%E3%81%AB%E3%81%AF%E5%AF%BE%E5%BF%9C%E3%81%97%E3%81%A6%E3%81%84%E3%81%BE%E3%81%99%E3%81%8B" target="_blank" rel="noopener noreferrer" className="text-accent underline">ツクリオ「アレルギーには対応していますか」</a>（2026年12月4日確認）。当サイトが公式FAQの文面と消費者庁の区分を比べたもので、実際の商品ラベルの表示を確認したものではありません。</p>
        <p className="text-sm mb-6 leading-relaxed">FAQの一覧は、制度の改正前の区分で書かれたままになっている可能性があります。ピスタチオやマカダミアナッツなど、新しく加わった品目にアレルギーがある場合は、FAQの一覧ではなく、各商品ページやお届けされる商品のラベル・成分表示表を確認するか、各社に問い合わせてください。</p>
        <SectionHeading id="check">注文前に確認すること</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式の案内から、注文前に確かめておきたい点をまとめました。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>商品ページ・ラベル・成分表示表で、原材料とアレルギー表示を1品ずつ確認する（献立が変わる週替わり・おまかせ型は毎回確認する）</li><li>公式FAQの「同一ラインで製造」「同じ設備で製造」などの注意書きを読み、混入の可能性があるかを確かめる</li><li>手渡し型（宅配クック123・宅食ライフ）は、差し替えできる食材と範囲を担当店舗に事前に相談する</li><li>食材の登録機能は、使えるコース・端末（アプリのみ等）を確認し、登録後も表示を確認する</li><li>医師から食事の指示を受けている場合は、その指示を優先し、判断に迷う場合は主治医に相談する</li></ul>
        <p className="text-sm mb-6 leading-relaxed">高齢の家族向けに、おかゆ・きざみ食などの個別対応も含めて探す場合は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>、添加物を避けたい場合は<Link href="/articles/mutenka-takuhai-bento/" className="text-accent underline">無添加の宅配弁当</Link>もあわせてご覧ください。無添加とアレルギー対応は別の基準です。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">アレルギー対応の宅配弁当は、献立の差し替えを相談できる手渡し型、登録した食材を除いて選べる冷凍型、個別の対応はなく表示を見て選ぶ型の3つに分かれます。当サイトが確認した12社に、完全対応と案内しているサービスはありませんでした。</p>
        <p className="text-sm mb-6 leading-relaxed">同じ製造ラインでの混入の可能性や、FAQの品目一覧と現在の表示制度の違いもあります。注文の前には、各社の公式サイトで最新の表示と注意書きを確認し、医師の指示がある場合はそれに従ってください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-life-hyouban/" className="text-accent hover:text-accent-dark transition-colors">宅食ライフの評判</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/mutenka-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">無添加の宅配弁当</Link></li>
            <li><Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の口コミ・評判</Link></li>
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの口コミ・評判</Link></li>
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
