import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ワタミの宅食の高齢者向けメニューは？小箱・手鞠など7商品の量・塩分・ごはんの量を公式で比較【2026年12月】";
const ARTICLE_DESCRIPTION =
  "ワタミの宅食の高齢者向けメニューを、公式の商品ページで比較。食が細い方向けの「まごころ小箱」（ごはん約110g・食塩2.0g以下）や小箱（小）（1食470円）など7商品の熱量・食塩・品目数・価格を一覧にしました（2027年1月1日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/watami-koureisha-menu/";
const OFFICIAL_URL = "https://www.watami-takushoku.co.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ワタミの宅食 高齢者, ワタミの宅食 高齢者 メニュー, ワタミ 高齢者 宅配弁当, ワタミの宅食 高齢者向け, まごころ小箱, ワタミの宅食 少なめ, ワタミの宅食 やわらか",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-01T00:00:00+09:00",
    modifiedTime: "2027-01-01T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "ワタミの宅食で高齢者向けのメニューはどれですか？", answer: "公式が「高齢者の方や、小食の方に」と案内しているのは「まごころ小箱」です。4種類の惣菜とごはん約110gで、350kcal基準・食塩相当量2.0g以下、やわらかめな食材を使っています。" },
  { question: "量をもっと少なくできますか？", answer: "「まごころ小箱（小）」があります。3種類の惣菜とごはん約80gで、食塩相当量1.5g以下、5日間コースで2,350円（1食470円・税込）です（2027年1月1日確認）。" },
  { question: "きざみ食やムース食はありますか？", answer: "2027年1月1日時点の公式の商品一覧（お弁当・お惣菜）には、きざみ食やムース食はありません。公式のよくある質問でも、流動食や病人向けの商品は用意がないと案内しています。" },
  { question: "届いたお弁当は翌日でも食べられますか？", answer: "商品によって違います。まごころ御膳・小箱・小箱（小）の消費期限は届いた日の午後10時まで、まごころおかず・手鞠・ダブルは翌日の午後3時までです（公式のよくある質問・2027年1月1日確認）。" },
  { question: "塩分が少ないのはどの商品ですか？", answer: "5日間コース平均の基準値で、小箱（小）が1.5g以下、小箱・手鞠・おいしい健康が2.0g以下です。" },
  { question: "土日も届けてもらえますか？", answer: "7日間コースを選べる地域があります。小箱を7日間コースで頼むと土日祝日は御膳が届き、小箱（小）は土日祝日は選べません。お届け先によって異なるため、公式サイトで郵便番号を入れて確認してください。" },
];

const sections = [
  { id: "answer", label: "ワタミの宅食の高齢者向けメニュー" },
  { id: "hikaku", label: "7商品の量・塩分・品目数の比較" },
  { id: "erabikata", label: "食べる量・体の状態別の選び方" },
  { id: "ryoukin", label: "1日2食にした場合の月額の目安" },
  { id: "todokekata", label: "届け方と高齢の方に関わる注意点" },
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
          <span className="text-foreground">ワタミの宅食の高齢者向けメニュー</span>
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


export default function WatamiKoureishaMenuPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-01T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "ワタミの宅食の高齢者向けメニュー" },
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
            <time dateTime="2026-12-01">公開: 2026年12月1日</time>
            <time dateTime="2027-01-01">更新: 2027年1月1日（商品・価格・消費期限を公式で再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷蔵のお弁当を毎日届ける<strong>ワタミの宅食</strong>には、公式が「高齢者の方や、小食の方に」と案内している<strong>まごころ小箱</strong>をはじめ、量や塩分の異なる7つの商品があります。
          </p>
          <p className="mb-3">
            この記事では、2027年1月1日に公式の商品一覧と各商品ページを確認し、熱量・食塩相当量・品目数・ごはんの量・容器の大きさを1つの表にまとめました。食べる量や体の状態に合わせて選ぶための目安として、当サイトで並べ替えと月額の計算をしています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">ワタミの宅食の高齢者向けメニュー（要点）</p>
          <p className="text-sm leading-relaxed mb-4">公式が高齢者・小食の方向けと案内しているのは「まごころ小箱」（4種類の惣菜とごはん約110g・350kcal基準・食塩2.0g以下・やわらかめな食材）です。それでも多い方には「まごころ小箱（小）」（ごはん約80g・食塩1.5g以下・1食470円）があります。7商品のうち食塩相当量が2.0g以下の商品は4つです。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 高齢の方に向く点</p>
              <ul className="space-y-1 list-disc list-inside"><li>小箱は「やわらかめな食材」と公式が明記</li><li>量が少ない小箱（小）は食塩1.5g以下</li><li>配達料込みの価格・手渡しが基本</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>きざみ・ムースなどの介護食は商品一覧にない</li><li>ごはん付きは小箱・小箱（小）・御膳の3つ</li><li>消費期限が短い（小箱・小箱（小）・御膳は当日午後10時、手鞠・おかず・ダブルは翌日午後3時まで）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">ワタミの宅食 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ワタミの宅食の高齢者向けメニュー</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食の商品一覧（お弁当・お惣菜）には、7つの日替わり商品が載っています。このうち公式が高齢の方に向けて説明しているのは「まごころ小箱」で、商品ページには「やわらかめな食材で、高齢者の方や、小食の方に」と書かれています。</p>
        <p className="text-sm mb-6 leading-relaxed">ただし、商品一覧にはきざみ食やムース食のような、かむ力・飲み込む力に合わせて形を変えた食事はありません。かむこと・飲み込むことに不安がある場合は、介護食を扱うサービスも比べてください（<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>）。</p>
        <SectionHeading id="hikaku">7商品の量・塩分・品目数の比較</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">熱量が少ない順に並べました。熱量・食塩相当量は公式の「5日間コース平均」の基準値です。</p>
        <ComparisonTable
          headers={["商品", "構成", "熱量（kcal）", "食塩相当量", "品目数（毎日）", "ごはん", "1食（5日間コース）"]}
          rows={[
            ["まごころ小箱（小）", "3種類の惣菜＋ごはん", "250以上", "1.5g以下", "10品目以上", "約80g", "470円"],
            ["まごころ小箱", "4種類の惣菜＋ごはん", "350基準", "2.0g以下", "15品目以上", "約110g", "620円"],
            ["まごころ手鞠", "主菜＋副菜3種（ごはんなし）", "250基準", "2.0g以下", "15品目以上", "なし", "590円"],
            ["おいしい健康（糖尿病診療ガイドラインに配慮したお惣菜）", "お惣菜（ごはんなし）", "300基準", "2.0g以下", "20品目以上", "なし", "690円"],
            ["まごころ御膳", "主菜＋副菜3種＋ごはん", "500基準", "2.5g以下", "15品目以上", "約150g", "710円"],
            ["まごころおかず", "主菜＋副菜4種（ごはんなし）", "400基準", "3.0g以下", "20品目以上", "なし", "690円"],
            ["まごころダブル", "主菜2種＋副菜3種（ごはんなし）", "500基準", "4.0g以下", "20品目以上", "なし", "790円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧（お弁当・お惣菜）</a>・各商品ページ（2027年1月1日確認）。価格は税込・宅配料込みで、お届け先により商品・価格が異なります。熱量・食塩相当量は5日間コースの平均の基準値で、日ごとに変わります。手鞠・おかず・ダブルは、ごはん（約150g）と合わせると約500・650・750kcalになると公式に記載されています。</p>
        <SubHeading>容器の大きさと温め時間</SubHeading>
        <ComparisonTable
          headers={["商品", "容器外寸（タテ×ヨコ）", "600Wの温め時間の目安"]}
          rows={[
            ["まごころ小箱（小）・まごころ手鞠", "約15.8×18.8cm", "小箱（小）約1分20秒・手鞠 約50秒"],
            ["まごころ小箱・まごころおかず・おいしい健康", "約16.7×22.7cm", "小箱 約1分40秒・おかず 約1分20秒・おいしい健康 約1分50秒"],
            ["まごころ御膳・まごころダブル", "約18.2×24.4cm", "御膳 約2分10秒・ダブル 約1分50秒"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 各商品ページ（2027年1月1日確認）。おかず・ダブル・おいしい健康はカップのお惣菜を取り出してから温めるよう案内されています。</p>
        <SectionHeading id="erabikata">食べる量・体の状態別の選び方</SectionHeading>
        <ComparisonTable
          headers={["こんな方", "候補になる商品", "根拠（公式の記載）"]}
          rows={[
            ["食が細くなった・量を少なくしたい", "まごころ小箱", "4種類の惣菜とごはん約110g・350kcal基準・やわらかめな食材"],
            ["小箱でも多い", "まごころ小箱（小）", "3種類の惣菜とごはん約80g・250kcal以上・食塩1.5g以下"],
            ["塩分を控えたい", "小箱（小）・小箱・手鞠・おいしい健康", "食塩相当量1.5〜2.0g以下（5日間コース平均）"],
            ["血糖値が気になり、食事管理を指導されている", "おいしい健康", "日本人の食事摂取基準（2020年度版）をもとに管理栄養士が設計・糖尿病診療ガイドラインに配慮"],
            ["ごはんは自宅で炊く・量を自分で決めたい", "まごころ手鞠・まごころおかず", "おかずのみ（ごはんなし）"],
            ["しっかり食べられる", "まごころ御膳・まごころおかず", "御膳は500kcal基準・ごはん約150g、おかずはたんぱく質15g基準"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイトが公式の商品説明をもとに整理したものです。持病がある方、医師から食事療法を指導されている方は、商品選びについてかかりつけ医にご相談ください。</p>
        <p className="text-sm mb-6 leading-relaxed">まごころダブルは食塩相当量が4.0g以下と7商品で最も多く、塩分を控えたい方には向きません。反対に、量が少ない小箱（小）は食塩も1.5g以下と最も少なくなっています。減塩の宅配弁当をほかの会社と比べる場合は<Link href="/articles/genenshoku-takuhai/" className="text-accent underline">減塩食の宅配</Link>をご覧ください。</p>
        <SectionHeading id="ryoukin">1日2食にした場合の月額の目安</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">昼と夕の2食をワタミの宅食にする場合の目安です。平日5日間コースを4週続けたとして計算しました。</p>
        <ComparisonTable
          headers={["商品", "1日1食・4週（20食）", "1日2食・4週（40食）"]}
          rows={[
            ["まごころ小箱（小）", "9,400円", "18,800円"],
            ["まごころ小箱", "12,400円", "24,800円"],
            ["まごころ手鞠", "11,800円", "23,600円"],
            ["おいしい健康（糖尿病診療ガイドラインに配慮したお惣菜）", "13,800円", "27,600円"],
            ["まごころ御膳", "14,200円", "28,400円"],
            ["まごころおかず", "13,800円", "27,600円"],
            ["まごころダブル", "15,800円", "31,600円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 公式の5日間コース価格（税込・宅配料込み・2027年1月1日確認）×4週（×2食）。同じ商品を2食続ける前提で、実際には昼と夕で商品を組み合わせられます。お届け先により価格が異なります。</p>
        <p className="text-sm mb-6 leading-relaxed">例えば昼を小箱（小）、夕を御膳にすると、4週で23,600円です。料金や初回のお試しは<Link href="/articles/watami-takushoku-otameshi/" className="text-accent underline">ワタミの宅食のお試し</Link>、全体の評判は<Link href="/articles/watami-reviews/" className="text-accent underline">ワタミの宅食の口コミ・評判</Link>で扱っています。</p>
        <SectionHeading id="todokekata">届け方と高齢の方に関わる注意点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>エリア内は「まごころスタッフ」による手渡しが基本で、不在時は保冷ボックスを利用できる</li><li>冷蔵で届き、電子レンジで温めて食べる。消費期限は、御膳・小箱・小箱（小）が届いた日の午後10時、おかず・手鞠・ダブルが翌日の午後3時まで</li><li>週1日から、1日単位でも注文できる（曜日を選べるコースは、多くの商品で週1〜4日の場合に1食あたり40円高くなる）</li><li>注文の締切はお届け開始日の前週水曜日。締切後の変更・キャンセルは、お届け日2日前の午後5時までに電話で連絡する（平日9〜17時）</li><li>小箱を日替わり7日間コースで頼むと、小箱が届くのは平日のみで、土日祝日は御膳が届く。小箱（小）は土日祝日は選べない</li><li>エリア外は冷凍惣菜の「ワタミの宅食ダイレクト」のみ（別サービス）</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>・各商品ページ（2027年1月1日確認）。手渡し・保冷ボックスは<Link href="/articles/nosh-vs-watami/" className="text-accent underline">nosh・ワタミの比較</Link>でも扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍で全国に届くワタミの宅食ダイレクトのメニューは<Link href="/articles/watami-direct-menu/" className="text-accent underline">ワタミの宅食ダイレクトのメニュー</Link>、他社の高齢者向けサービスとの比較は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当の比較</Link>をご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食で高齢の方に向く商品は、公式が高齢者・小食の方向けと案内する「まごころ小箱」と、さらに量の少ない「まごころ小箱（小）」です。塩分を控えるなら食塩2.0g以下の4商品から選べます。きざみ・ムースなどの介護食はありません。</p>
        <p className="text-sm mb-6 leading-relaxed">商品や価格はお届け先によって異なります。ご注文前に、公式サイトで郵便番号を入力し、最新の商品と価格をご確認ください。</p>

        <OfficialButton>ワタミの宅食 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/watami-reviews/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の口コミ・評判</Link></li>
            <li><Link href="/articles/watami-takushoku-otameshi/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食のお試し</Link></li>
            <li><Link href="/articles/koureisha-shokujiryou/" className="text-accent hover:text-accent-dark transition-colors">高齢者の食事量と宅配弁当（まごころシリーズ6商品の1食の量）</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-nagoya/" className="text-accent hover:text-accent-dark transition-colors">名古屋市の高齢者向け宅配弁当（ワタミの宅食の担当営業所）</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当の比較</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配</Link></li>
            <li><Link href="/articles/watami-direct-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食ダイレクトのメニュー</Link></li>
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
