import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "高齢者のたんぱく質は1日何g？食事摂取基準2025の推奨量と、1食のたんぱく質量を公表している宅配弁当7コース";
const ARTICLE_DESCRIPTION =
  "65歳以上のたんぱく質の推奨量（男性60g・女性50g/日）を厚生労働省の食事摂取基準2025で確認し、1食あたりの目安と、ワタミの宅食・ウェルネスダイニング・ベネッセの公表値を並べました（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/koureisha-tanpakushitsu/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "高齢者 タンパク質, 高齢者 たんぱく質 1日, 高齢者 たんぱく質 推奨量, フレイル予防 食事, 高齢者 たんぱく質 宅配弁当, 食事摂取基準 2025 たんぱく質",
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
  { question: "高齢者はたんぱく質を1日何g取ればよいですか？", answer: "日本人の食事摂取基準（2025年版）の推奨量は、65〜74歳・75歳以上とも男性60g、女性50g（1日）です。体格や活動量で必要な量は変わります。" },
  { question: "1食あたりにするとたんぱく質は何gですか？", answer: "推奨量を3食で等分すると、男性20g、女性約17gが1食の目安です（当サイトの換算）。" },
  { question: "たんぱく質が多い高齢者向けの宅配弁当はありますか？", answer: "公式で1食20g以上を公表しているのは、ワタミの宅食「まごころダブル」とベネッセ「バランス健康食」です。ウェルネスダイニング「フレイルケア宅配食」は17g以上です（2026年12月6日確認）。" },
  { question: "フレイル予防にはたんぱく質を何g取ればよいですか？", answer: "厚生労働省の資料は、フレイル予防を目的とした量を定めることは難しいとしています。食事摂取基準2025では、65歳以上の目標量を1日のエネルギーの15〜20%としています。" },
  { question: "腎臓病でもたんぱく質を多く取るべきですか？", answer: "医師からたんぱく質の制限を受けている場合は、推奨量ではなく医師・管理栄養士の指示に従ってください。" },
];

const sections = [
  { id: "answer", label: "高齢者のたんぱく質の推奨量" },
  { id: "ichijiki", label: "1食あたりに直すと" },
  { id: "takuhai", label: "1食のたんぱく質量を公表している宅配弁当" },
  { id: "erabikata", label: "宅配弁当で選ぶときの見方" },
  { id: "chuui", label: "たんぱく質を制限している人の注意" },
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
          <span className="text-foreground">高齢者のたんぱく質と宅配弁当</span>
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



export default function KoureishaTanpakushitsuPage() {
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
      { "@type": "ListItem", position: 3, name: "高齢者のたんぱく質と宅配弁当" },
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
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて各社の公式サイトと公的機関の資料で、アフィリエイト広告ではありません。本記事は医療上の助言ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            高齢になると食事の量が減り、たんぱく質が足りているか気になる人が増えます。厚生労働省の「日本人の食事摂取基準（2025年版）」では、65歳以上のたんぱく質の<strong>推奨量を男性60g・女性50g（1日）</strong>としています。
          </p>
          <p className="mb-3">
            この記事では、食事摂取基準2025の表を確認したうえで1食あたりの目安に直し、1食のたんぱく質量を公表している宅配弁当（ワタミの宅食・ウェルネスダイニング・ベネッセのおうちごはん）の値を2026年12月6日に公式サイトで集めて並べました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">高齢者のたんぱく質（要点）</p>
          <p className="text-sm leading-relaxed mb-4">食事摂取基準2025の推奨量は、65〜74歳・75歳以上とも男性60g・女性50g（1日）です。3食で等分すると1食あたり男性20g・女性約17gが目安になります（当サイトの換算）。宅配弁当では、ワタミの宅食「まごころダブル」（20g以上）、ベネッセ「バランス健康食」（20g以上）、ウェルネスダイニング「フレイルケア宅配食」（17g以上）などが1食のたんぱく質量を公表しています。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 宅配弁当でたんぱく質をとるよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>1食のたんぱく質量が公表され、量を把握しやすい</li><li>主菜（肉・魚・卵・大豆製品）が毎食入る</li><li>調理の手間がなく、続けやすい</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>公表値は「基準」「以上」など表し方が各社で違う</li><li>おかずのみの商品はご飯の分が含まれない</li><li>腎臓病などでたんぱく質を制限中の人は医師の指示が優先</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">高齢者のたんぱく質の推奨量</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">「日本人の食事摂取基準（2025年版）」では、高齢者を65〜74歳と75歳以上の2つに分けています。たんぱく質の値は次のとおりで、2つの年齢区分で同じ値です。</p>
        <ComparisonTable
          headers={["年齢", "性別", "推定平均必要量（g/日）", "推奨量（g/日）", "目標量（%エネルギー）"]}
          rows={[
            ["65〜74歳", "男性", "50", "60", "15〜20"],
            ["65〜74歳", "女性", "40", "50", "15〜20"],
            ["75歳以上", "男性", "50", "60", "15〜20"],
            ["75歳以上", "女性", "40", "50", "15〜20"],
            ["（参考）50〜64歳", "男性／女性", "50／40", "65／50", "14〜20"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10904750/001734207.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">「日本人の食事摂取基準（2025年版）」の策定ポイント</a>（たんぱく質の食事摂取基準・2026年12月6日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">推奨量は、ほとんどの人が必要量を満たすと推定される量です。目標量は1日のエネルギーのうち、たんぱく質から取る割合の目安で、65歳以上は15〜20%です。同じ資料は、高齢者のフレイル予防を目的とした量を定めることは難しいとしたうえで、摂取実態とたんぱく質の重要性をふまえて目標量を設定したと説明しています。また、身長・体重が小さい人や、75歳以上で身体活動量が大きく低下した人など、必要なエネルギーが少ない人では、目標量の下限が推奨量を下回る場合があるが、その場合でも下限は推奨量以上とすることが望ましい、と脚注に書かれています。</p>
        <SectionHeading id="ichijiki">1食あたりに直すと</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">推奨量を朝・昼・夕の3食で等分すると、1食あたりの目安は次のようになります（当サイトの換算。間食や牛乳などで取る分は考えていません）。</p>
        <ComparisonTable
          headers={["性別", "推奨量（1日）", "1食あたり（3食で等分）", "目標量の下限を当サイトで換算（1日）"]}
          rows={[
            ["男性（65〜74歳）", "60g", "20g", "約88g（2,350kcal×15%÷4）"],
            ["女性（65〜74歳）", "50g", "約17g", "約69g（1,850kcal×15%÷4）"],
            ["男性（75歳以上）", "60g", "20g", "約84g（2,250kcal×15%÷4）"],
            ["女性（75歳以上）", "50g", "約17g", "約66g（1,750kcal×15%÷4）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※右の列は、同資料の参考表「推定エネルギー必要量」の身体活動レベル「ふつう」の値に目標量の下限15%を掛け、たんぱく質1g＝4kcalで割った当サイトの換算です。実際に必要な量は体格・活動量で変わるため目安としてご覧ください。</p>
        <p className="text-sm mb-6 leading-relaxed">宅配弁当は1食分の食事なので、「1食20g前後（女性は17g前後）」を手がかりにすると、公表値と比べやすくなります。</p>
        <SectionHeading id="takuhai">1食のたんぱく質量を公表している宅配弁当</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">2026年12月6日に各社の公式サイトで、1食あたりのたんぱく質量が商品ページに書かれているものを集めました。値の書き方（「基準」「以上」）は各社の表記のままです。</p>
        <ComparisonTable
          headers={["サービス・商品", "たんぱく質（1食）", "エネルギー（1食）", "食塩相当量", "形"]}
          rows={[
            ["ワタミの宅食 まごころダブル", "20g以上", "500kcal基準", "4.0g以下", "冷蔵・おかずのみ（主菜2品）"],
            ["ワタミの宅食 まごころおかず", "15g基準", "400kcal基準", "3.0g以下", "冷蔵・おかずのみ"],
            ["ベネッセ バランス健康食", "20g以上", "260kcal以上", "2.8g以下", "冷凍・おかずのみ"],
            ["ベネッセ 塩分制限食", "19g基準", "240kcal以上", "1.7g以下", "冷凍・おかずのみ"],
            ["ベネッセ 冷凍やわらか食", "18g以上", "325kcal以上", "2.2g以下", "冷凍・おかずのみ"],
            ["ウェルネスダイニング フレイルケア宅配食", "17g以上", "平均322kcal", "2.5g以下", "冷凍・おかずのみ"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/item/2784" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 まごころダブル</a>・<a href="https://www.watami-takushoku.co.jp/item/2776" target="_blank" rel="noopener noreferrer" className="text-accent underline">まごころおかず</a>（5日間コース平均の値）、<a href="https://shop.benesse-palette.co.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ベネッセのおうちごはん</a>、<a href="https://www.wellness-dining.com/frailty/products/f710/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング フレイルケア宅配食</a>（いずれも2026年12月6日確認）</p>
        <SubHeading>各商品の補足</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>ワタミの宅食「まごころダブル」は、厚生労働省が推奨する1日の摂取量にもとづいて算出した1/3量のたんぱく質がとれると説明しています。平日のみのお届けで、5日間コースの1食あたりは790円（税込・宅配料込み）です</li><li>ワタミの宅食「まごころおかず」は5日間コースの1食あたり690円（税込）。お茶碗1杯（約150g）のご飯と合わせて約650kcalと案内しています</li><li>ウェルネスダイニング「フレイルケア宅配食」はカルシウム112mg以上も公表しており、7食セットは7,128円（税込）、1食あたり約1,018円です（当サイト計算・送料別）</li><li>ベネッセのおうちごはんの3コースは、トップページのコース紹介に1食の基準が載っています</li></ul>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食の他の商品（まごころ御膳・まごころ手鞠・まごころ小箱）は、商品ページにたんぱく質の値の記載がありませんでした。ワタミの商品ごとの違いは<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>、ベネッセのおうちごはんの料金は<Link href="/articles/benesse-ouchigohan/" className="text-accent underline">ベネッセのおうちごはん</Link>で扱っています。</p>
        <SectionHeading id="erabikata">宅配弁当で選ぶときの見方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>「以上」は最低ライン、「基準」は献立を作るときの目標値（ワタミは5日間コースの平均）を表している</li><li>おかずのみの商品は、ご飯（茶碗1杯150gで約4g前後のたんぱく質）を足した量で考える</li><li>量が多くて食べきれない場合は、たんぱく質の量だけでなく、食べきれる量かどうかも合わせて見る</li><li>噛む・飲み込む力が弱くなった人は、やわらか食（ベネッセ 18g以上など）も候補になる</li></ul>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の配食ガイドラインは、配食事業者に1食のエネルギー・たんぱく質・脂質・炭水化物・食塩相当量を、事業者が定めた基準の±20%以内に管理するよう求めています。公表値は献立作成時の計算値で、日によって前後がある点に留意してください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10900000/001622055.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">地域高齢者等の健康支援を推進する配食事業の栄養管理に関するガイドライン</a>（2026年12月6日確認）。ご飯のたんぱく質は当サイトの目安で、正確な値は食品成分表をご確認ください。</p>
        <SectionHeading id="chuui">たんぱく質を制限している人の注意</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">腎臓病などで医師からたんぱく質の制限を受けている人は、ここで紹介した推奨量ではなく、医師・管理栄養士の指示に従ってください。たんぱく質を控えたコースは<Link href="/articles/jinzobyo-takuhai-bento/" className="text-accent underline">腎臓病向けの宅配弁当</Link>で扱っています。厚生労働省の配食ガイドラインも、疾患について保健指導レベルを超える人は食事摂取基準の範囲外とし、各疾患の治療ガイドライン等を参照するとしています。</p>
        <p className="text-sm mb-6 leading-relaxed">高齢の家族向けの宅配弁当全体の選び方は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>、やわらか食・ムース食は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>をご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">食事摂取基準2025では、65歳以上のたんぱく質の推奨量は男性60g・女性50g（1日）、目標量は1日のエネルギーの15〜20%です。1食あたりに直すと男性20g・女性約17gが目安で、宅配弁当ではワタミの宅食「まごころダブル」・ベネッセ「バランス健康食」（20g以上）、ウェルネスダイニング「フレイルケア宅配食」（17g以上）などが公表値で確認できました。</p>
        <p className="text-sm mb-6 leading-relaxed">栄養の公表値や価格は変わることがあります。持病のある人は主治医に相談のうえ、最新の内容を各社の公式サイトでご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/benesse-ouchigohan/" className="text-accent hover:text-accent-dark transition-colors">ベネッセのおうちごはん</Link></li>
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/jinzobyo-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">腎臓病向けの宅配弁当</Link></li>
            <li><Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">高タンパク質の冷凍宅配弁当</Link></li>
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
