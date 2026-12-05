import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "高齢者の食事量の目安は？食事摂取基準2025の推定エネルギー必要量と、宅配弁当の1食の量（kcal・ごはん量）を比べました";
const ARTICLE_DESCRIPTION =
  "65歳以上の1日の推定エネルギー必要量（食事摂取基準2025）を3食で割った目安と、ワタミの宅食6商品・宅配クック123の1食の熱量・ごはん量・価格を公式で確認して並べました（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/koureisha-shokujiryou/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "高齢者 食事量, 高齢者 食事量 目安, 高齢者 1食 カロリー, 高齢者 食が細い 宅配弁当, 小盛り 宅配弁当, 高齢者 ご飯 量",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-06T00:00:00+09:00",
    modifiedTime: "2026-12-06T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "高齢者の1食の食事量はどのくらいが目安ですか？", answer: "食事摂取基準2025の推定エネルギー必要量を3食で割ると、75歳以上・身体活動レベル「ふつう」で男性約750kcal、女性約583kcalです（当サイトの目安計算）。個人の過不足は体重の変化で確かめることが勧められています。" },
  { question: "食が細くなった親に向いている宅配弁当はありますか？", answer: "ワタミの宅食は、まごころ小箱（約350kcal・ごはん約110g）を「食が細くなった方向け」、まごころ小箱【小】（250kcal以上・ごはん約80g）を「『まごころ小箱』でも多いという方に」と案内しています（2026年12月6日確認）。" },
  { question: "75歳以上で外出が少ない場合の目安は？", answer: "身体活動レベル「低い」（自宅にいてほとんど外出しない人）は、75歳以上で男性1,850kcal、女性1,450kcal/日です。3食で割ると1食あたり約617kcal・約483kcalになります。" },
  { question: "宅配弁当の熱量は毎日同じですか？", answer: "献立によって変わります。ワタミの宅食は5日間コースの平均で基準値を示しており、宅配クック123の普通食は430〜600kcalの幅で示しています。" },
];

const sections = [
  { id: "answer", label: "高齢者の1日の食事量の目安" },
  { id: "eer", label: "推定エネルギー必要量（65歳以上）" },
  { id: "chuui", label: "目安を使うときの注意" },
  { id: "watami", label: "ワタミの宅食の1食の量" },
  { id: "cook123", label: "宅配クック123の1食の量" },
  { id: "erabikata", label: "量で宅配弁当を選ぶときの見方" },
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
          <Link href="/articles/#mokuteki" className="text-foreground/70 hover:text-accent transition-colors">目的別ガイド・ランキング</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">高齢者の食事量と宅配弁当</span>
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



export default function KoureishaShokujiryouPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-06T00:00:00+09:00",
    dateModified: "2026-12-06T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "目的別ガイド・ランキング" },
      { "@type": "ListItem", position: 3, name: "高齢者の食事量と宅配弁当" },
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
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">目的別ガイド・ランキング</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-12-06">公開: 2026年12月6日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて公的機関・各社の公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            高齢の家族の食事量が「多すぎないか」「足りているか」を考えるときの手がかりになるのが、厚生労働省の「日本人の食事摂取基準（2025年版）」に載っている推定エネルギー必要量です。
          </p>
          <p className="mb-3">
            この記事では、65歳以上の推定エネルギー必要量を当サイトで3食に割った目安と、2026年12月6日に公式サイトで確認した宅配弁当の1食の熱量・ごはん量・価格を並べました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">高齢者の食事量と宅配弁当（要点）</p>
          <p className="text-sm leading-relaxed mb-4">食事摂取基準2025の推定エネルギー必要量は、75歳以上で身体活動レベル「ふつう」の場合、男性2,250kcal・女性1,750kcal/日です。3食で割ると1食あたり約750kcal・約583kcalになります（当サイトの目安計算）。宅配弁当の1食は、ワタミの宅食で約250kcal（まごころ小箱【小】）から約750kcal（まごころダブル＋ごはん150g）まで幅があります。量の過不足は、熱量ではなく体重の変化で確かめるよう公的な資料に書かれています。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 宅配弁当で量を合わせやすいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>1食の熱量・ごはん量を公表しているコースがある</li><li>少なめのコースから量の多いコースまで同じ会社で選べる</li><li>おかずのみのコースなら、ごはんの量を家庭で調整できる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>推定エネルギー必要量は集団の目安で、個人の必要量ではない</li><li>病気で食事の制限がある場合は医師・管理栄養士の指示が優先</li><li>熱量は献立ごとに変わる（基準値・平均値で示されている）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">高齢者の1日の食事量の目安</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">1日にどれだけ食べればよいかは、体格や体の動かし方で人によって違います。食事摂取基準2025では、性・年齢区分・身体活動レベルごとの推定エネルギー必要量を「参考表」として示しています。75歳以上で自立して生活している人（身体活動レベル「ふつう」）の場合、男性は1日2,250kcal、女性は1,750kcalです。</p>
        <p className="text-sm mb-6 leading-relaxed">これを朝・昼・夕の3食で同じ量に割ると、1食あたり男性約750kcal・女性約583kcalになります。ただし、この割り算は当サイトの目安計算で、間食や1食ごとの量の偏りは考えていません。宅配弁当の量を比べる「ものさし」としてお使いください。</p>
        <SectionHeading id="eer">推定エネルギー必要量（65歳以上）</SectionHeading>
        <ComparisonTable
          headers={["年齢", "性別", "低い", "ふつう", "高い"]}
          rows={[
            ["65〜74歳", "男性", "2,100（1食 約700）", "2,350（1食 約783）", "2,650（1食 約883）"],
            ["65〜74歳", "女性", "1,650（1食 約550）", "1,850（1食 約617）", "2,050（1食 約683）"],
            ["75歳以上", "男性", "1,850（1食 約617）", "2,250（1食 約750）", "—"],
            ["75歳以上", "女性", "1,450（1食 約483）", "1,750（1食 約583）", "—"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.mhlw.go.jp/content/10904750/001734207.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">厚生労働省「日本人の食事摂取基準（2025年版）」策定のポイント</a> 参考表2 推定エネルギー必要量（kcal/日・2026年12月6日確認）。かっこ内の「1食 約○」は当サイトが1日の値を3で割って四捨五入した目安です。75歳以上の「高い」は基準に値がありません。</p>
        <p className="text-sm mb-6 leading-relaxed">身体活動レベルについて、資料の脚注では「ふつう」は自立している人、「低い」は自宅にいてほとんど外出しない人に当たるとされています。「低い」は高齢者施設で自立に近い状態で過ごしている人にも使える値です。外出が少ない75歳以上の女性なら1日1,450kcal（1食約483kcal）が目安になります。</p>
        <SectionHeading id="chuui">目安を使うときの注意</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">食事摂取基準の資料には、エネルギーの過不足の判定には推定エネルギー必要量を使わず、体重の変化やBMI（体格指数）を使うことが望ましいと書かれています。推定エネルギー必要量は、主に給食管理で参照する値という位置づけです。</p>
        <p className="text-sm mb-6 leading-relaxed">同じ資料では、65歳以上の目標とするBMIの範囲を21.5〜24.9としています。宅配弁当に切り替えたあとは、食べ残しの量と体重の変化を見ながら、コースや量を見直す方法が現実的です。持病で食事の制限がある場合は、主治医や管理栄養士の指示を優先してください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.mhlw.go.jp/content/10904750/001734207.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">厚生労働省「日本人の食事摂取基準（2025年版）」策定のポイント</a>（エネルギーの活用上の注意点・目標とするBMIの範囲、2026年12月6日確認）</p>
        <SectionHeading id="watami">ワタミの宅食の1食の量</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷蔵の宅配弁当を毎日届けるワタミの宅食は、商品ページに1食の熱量の基準とごはんの量を載せています。おかずのみの商品は、公式が示す「お茶碗1杯分（約150g）のごはんと合わせた合計」の熱量で並べました。目安比の2列は、上で計算した75歳以上・「ふつう」の1食の目安（女性約583kcal・男性約750kcal）に対する割合です。</p>
        <ComparisonTable
          headers={["商品", "ごはん", "1食の熱量", "女性75歳以上の目安比", "男性75歳以上の目安比", "1食の価格"]}
          rows={[
            ["まごころ小箱【小】", "ごはん約80g付き", "250kcal以上", "約43%", "約33%", "470円"],
            ["まごころ小箱", "ごはん約110g付き", "350kcal基準", "約60%", "約47%", "620円"],
            ["まごころ手鞠", "おかずのみ", "250kcal基準（ごはん150gと合計約500kcal）", "約86%", "約67%", "590円"],
            ["まごころ御膳", "ごはん約150g付き", "500kcal基準", "約86%", "約67%", "710円"],
            ["まごころおかず", "おかずのみ", "400kcal基準（ごはん150gと合計約650kcal）", "約111%", "約87%", "690円"],
            ["まごころダブル", "おかずのみ", "500kcal基準（ごはん150gと合計約750kcal）", "約129%", "約100%", "790円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: ワタミの宅食 商品ページ（<a href="https://www.watami-takushoku.co.jp/item/2795" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころ小箱【小】</a>・<a href="https://www.watami-takushoku.co.jp/item/2780" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころ手鞠</a>・<a href="https://www.watami-takushoku.co.jp/item/2791" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころ小箱</a>・<a href="https://www.watami-takushoku.co.jp/item/2772" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころ御膳</a>・<a href="https://www.watami-takushoku.co.jp/item/2776" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころおかず</a>・<a href="https://www.watami-takushoku.co.jp/item/2784" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころダブル</a>）、<a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">お弁当・お惣菜 一覧</a>（5日間コースの1食あたり・税込・宅配料込み、2026年12月6日確認）。熱量は5日間コース平均の基準値で、目安比は当サイトの計算で、おかずのみの商品はごはん150gと合わせた合計で計算しています。</p>
        <p className="text-sm mb-6 leading-relaxed">公式の一覧では、まごころ小箱が「食が細くなった方向け」（15品目の小さいお弁当）、まごころ小箱【小】が「『まごころ小箱』でも多いという方に」と案内されています。まごころ小箱【小】の熱量の基準は250kcal以上・ごはん約80gで、75歳以上・女性「ふつう」の1食の目安の約4割にあたります。少ない量で選ぶ場合は、ほかの食事や間食で補えているかも合わせて確かめてください。</p>
        <p className="text-sm mb-6 leading-relaxed">反対に、まごころダブルは主菜が2つで、ごはん150gと合わせると約750kcalです。75歳以上・男性「ふつう」の1食の目安とほぼ同じ量になります。商品ごとのたんぱく質・塩分の基準は<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>で扱っています。</p>
        <SectionHeading id="cook123">宅配クック123の1食の量</SectionHeading>
        <ComparisonTable
          headers={["お弁当の種類", "1食の熱量（公式）", "ごはん付きの価格"]}
          rows={[
            ["普通食", "おかず＋ごはん170gで430〜600kcal", "685円"],
            ["幸たんぱく食", "献立例：おかず＋ごはん170gで533kcal（たんぱく質20g以上）", "724円"],
            ["健康ボリューム食", "おかず264〜464kcal（献立例：ごはん200gと合わせて661kcal）", "788円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/menu/popular" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 普通食</a>・<a href="https://takuhaicook123.jp/menu/happy" target="_blank" rel="noopener noreferrer" className="text-accent underline">幸たんぱく食</a>・<a href="https://takuhaicook123.jp/menu/volume" target="_blank" rel="noopener noreferrer" className="text-accent underline">健康ボリューム食</a>（税込・2026年12月6日確認）。おかずのみの価格は普通食577円・幸たんぱく食616円・健康ボリューム食680円です。</p>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123の普通食はごはん170gを含めて430〜600kcalで、ワタミの宅食のまごころ御膳（約500kcal）と近い量です。健康ボリューム食は「まだまだお元気で食事のボリュームを楽しみたい方向け」と案内されており、献立例はごはん200gと合わせて661kcalでした。翌日の配達の申し込みは前日の17時までです。</p>
        <SectionHeading id="erabikata">量で宅配弁当を選ぶときの見方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>まず1食の熱量とごはんの量を見る</strong>：おかずのみの商品は、家で用意するごはんの量で合計が大きく変わります（ワタミの宅食の表示では、ごはん約150gを足すと約250kcal増えます）</li><li><strong>食べ残しが続くなら少なめのコースへ</strong>：同じ会社の中で小盛りのコースに替えると、配達の仕組みを変えずに量だけ調整できます</li><li><strong>体重が減ってきたら量を戻す</strong>：公的な資料でも、量の過不足は体重の変化で確かめるとされています</li><li><strong>たんぱく質は別に確かめる</strong>：量の少ないコースでは、たんぱく質も少なくなりがちです。<Link href="/articles/koureisha-tanpakushitsu/" className="text-accent underline">高齢者のたんぱく質と宅配弁当</Link>で1食のたんぱく質量を公表している商品をまとめています</li></ul>
        <p className="text-sm mb-6 leading-relaxed">やわらかさや形態で選ぶ場合は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>、冷凍の宅配弁当を含めた比較は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>をご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">食事摂取基準2025では、75歳以上で自立して生活している人の推定エネルギー必要量は男性2,250kcal・女性1,750kcal/日で、3食に割ると1食あたり約750kcal・約583kcalです。宅配弁当の1食は、ワタミの宅食で約250〜750kcal、宅配クック123の普通食で430〜600kcalと幅があり、同じ会社の中でも量を選べます。</p>
        <p className="text-sm mb-6 leading-relaxed">目安はあくまで集団の値です。食べ残しや体重の変化を見ながら、コースを見直してください。熱量・価格は変わることがあるため、申し込む前に公式サイトで最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-tanpakushitsu/" className="text-accent hover:text-accent-dark transition-colors">高齢者のたんぱく質と宅配弁当</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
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
