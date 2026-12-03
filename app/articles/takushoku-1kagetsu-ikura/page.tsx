import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "宅食は1ヶ月いくら？1日1食・月30食の目安を冷凍弁当8社と冷蔵の毎日配達3社の公式料金で計算";
const ARTICLE_DESCRIPTION =
  "宅食を1ヶ月続けるといくらかかるかを、各社公式の定期料金と送料から計算しました。冷凍弁当8社は1日1食（月30食）で約13,220円〜24,729円、冷蔵の毎日配達は平日夕食（月20食）で約9,280円からです。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/takushoku-1kagetsu-ikura/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "宅食 1ヶ月 いくら, 宅食 月額, 宅配弁当 1ヶ月 料金, 冷凍弁当 月額, 宅食 毎日 料金, 宅食 1日1食 月",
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
  { question: "宅食は1ヶ月いくらかかりますか？", answer: "冷凍弁当を1日1食（月30食）頼むと、当サイトが計算した8社で送料込み約13,220円〜24,729円でした。冷蔵のお弁当を平日の夕食だけ（月20食）頼む場合は約9,280〜14,800円です。" },
  { question: "1ヶ月でいちばん安い宅食はどこですか？", answer: "当サイトの計算（通常の定期プラン・関東の送料）では、冷凍弁当はまごころケア食の21食プランが1食約441円・月30食で約13,220円でした。冷蔵の毎日配達では、コープデリの舞菜ミニ弁当（1食464円）が平日20食で約9,280円でした。" },
  { question: "1日2食・3食を宅食にするといくらですか？", answer: "1日2食なら月60食で、1日1食の月額の約2倍です。1日3食は月90食になり、冷凍庫に入る量や配送回数も考える必要があります。" },
  { question: "月額を安くするコツはありますか？", answer: "1回に届く食数が多いプランを選ぶこと、定期で送料が無料になるサービスを選ぶことで、1食あたりの料金が下がります。ただし冷凍庫の空きが必要になるため、保存できる量も確認してください。" },
];

const sections = [
  { id: "answer", label: "宅食の1ヶ月の料金の目安" },
  { id: "frozen", label: "冷凍弁当8社：1日1食・2食の月額" },
  { id: "chilled", label: "冷蔵の毎日配達：平日夕食の月額" },
  { id: "keisan", label: "月額を自分で計算するときの注意" },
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
          <Link href="/articles/#hikaku" className="text-foreground/70 hover:text-accent transition-colors">比較・料金データ</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">宅食は1ヶ月いくら</span>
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



export default function Takushoku1KagetsuIkuraPage() {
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
      { "@type": "ListItem", position: 2, name: "比較・料金データ" },
      { "@type": "ListItem", position: 3, name: "宅食は1ヶ月いくら" },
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
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">比較・料金データ</span>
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
            宅食（宅配弁当）の料金は1食あたりや1セットあたりで表示されることが多く、<strong>1ヶ月続けたらいくらになるか</strong>はすぐにはわかりません。送料が毎回かかるサービスと、定期なら送料無料のサービスがあるため、1食の値段だけでは比べられないこともあります。
          </p>
          <p className="mb-3">
            この記事では、当サイトの<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>で各社の公式サイトから確認した定期料金・送料をもとに、1日1食（月30食）と1日2食（月60食）、平日の夕食だけ（月20食）の場合の月額を計算しました。確認日は表にサービスごとに記載しています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">宅食の1ヶ月の料金（要点）</p>
          <p className="text-sm leading-relaxed mb-4">冷凍弁当を1日1食（月30食）頼むと、当サイトが計算した8社で送料込み約13,220円（まごころケア食）〜約24,729円（食宅便）でした。1日2食なら約2倍です。冷蔵のお弁当を平日の夕食だけ届けてもらう場合は、月20食で約9,280〜14,800円でした。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 月額を抑えやすい頼み方</p>
              <ul className="space-y-1 list-disc list-inside"><li>1回に届く食数が多いプランを選ぶ</li><li>定期で送料が無料になるサービスを選ぶ</li><li>平日だけ・夕食だけなど必要な分だけ頼む</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 月額が上がりやすい頼み方</p>
              <ul className="space-y-1 list-disc list-inside"><li>少ない食数のプランを毎週頼む（送料が毎回かかる）</li><li>北海道・沖縄など送料が高い地域</li><li>都度購入（定期より高いサービスがある）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">宅食の1ヶ月の料金の目安</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当の宅配で1日1食を毎日（月30食）頼んだ場合、当サイトが計算した8社の月額は送料込みで約13,220円〜24,729円でした。もっとも安いのはまごころケア食、もっとも高いのは食宅便です。1日2食（月60食）にすると、それぞれ約2倍になります。</p>
        <p className="text-sm mb-6 leading-relaxed">冷蔵のお弁当を地域の配達員が届けるワタミの宅食・コープの夕食宅配は、平日の夕食だけ（週5日×4週＝20食）で約9,280〜14,800円でした。こちらは価格に配達料が含まれています。</p>
        <SectionHeading id="frozen">冷凍弁当8社：1日1食・2食の月額</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">各社の通常の定期プランのうち、1回に届く食数が多いプラン（21食・20食。nosh は12食、食宅便は7食）で計算しました。送料は関東の代表的な料金で、定期の送料が無料のサービスは0円です。1食あたりの安い順に並べています。</p>
        <ComparisonTable
          headers={["サービス", "計算に使ったプラン", "1食（送料込み）", "1日1食・月30食", "1日2食・月60食", "公式確認日"]}
          rows={[
            ["まごころケア食", "健康バランス食（まごころお得便）21食（8,274円＋送料980円）", "約441円", "約13,220円", "約26,440円", "10/12"],
            ["ライフミール", "定期購入 20食セット（9,800円＋送料980円）", "約539円", "約16,170円", "約32,340円", "10/12"],
            ["メディミール", "カロリー制限食 21食（14,018円＋送料0円）", "約668円", "約20,026円", "約40,051円", "11/24"],
            ["Dr.つるかめキッチン", "糖質制限気づかい御膳 21食（14,364円＋送料0円）", "約684円", "約20,520円", "約41,040円", "11/24"],
            ["nosh（ナッシュ）", "12食プラン（7,344円＋送料1,166円）", "約709円", "約21,275円", "約42,550円", "10/12"],
            ["ウェルネスダイニング", "栄養バランス気配り宅配食 21食（15,800円＋送料0円）", "約752円", "約22,571円", "約45,143円", "12/3"],
            ["三ツ星ファーム", "よりどりプラン 21食コース（14,918円＋送料990円）", "約758円", "約22,726円", "約45,451円", "10/12"],
            ["食宅便", "おまかせコース 7食（らくらく定期便）（4,830円＋送料940円）", "約824円", "約24,729円", "約49,457円", "10/12"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 1食（送料込み）＝（プラン料金＋1回の送料）÷食数、月額＝1食（送料込み）×30食または60食。料金は税込。初回限定価格・長期継続の約束が必要なプラン・まとめ買いは含めていません。月30食はプランの食数で割り切れないため、実際の支払いは届く回数によって前後します。公式確認日は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>の確認日です。</p>
        <SubHeading>安い順の上位と下位で何が違うか</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">まごころケア食は21食で8,274円と1セットの価格が安く、送料を足しても1食441円前後です。一方、上位の価格帯のサービスは、1食あたりの料金が700〜800円台になります。差は月30食でおよそ11,509円です。</p>
        <p className="text-sm mb-6 leading-relaxed">同じサービスでも、食数の少ないプランを選ぶと1食あたりの料金が上がり、送料の回数も増えます。たとえば三ツ星ファームのよりどりプランは、21食コースが1食711円、7食コースが1食927円（いずれも送料別・公式表示）です。</p>
        <SectionHeading id="chilled">冷蔵の毎日配達：平日夕食の月額</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食・コープデリ（夕食宅配）・おうちコープ（マイシィ）は、冷蔵のお弁当やおかずを平日に届けるサービスです。平日の夕食だけ（週5日×4週＝20食）頼んだ場合で計算しました。</p>
        <ComparisonTable
          headers={["サービス", "商品・コース", "1食", "平日夕食・月20食", "公式確認日"]}
          rows={[
            ["コープデリ（夕食宅配）", "舞菜ミニ弁当", "464円", "約9,280円", "10/12"],
            ["ワタミの宅食", "まごころ小箱（小） 週5日", "470円", "約9,400円", "10/12"],
            ["ワタミの宅食", "まごころ手鞠 週5日", "590円", "約11,800円", "10/12"],
            ["コープデリ（夕食宅配）", "舞菜弁当", "680円", "約13,600円", "10/12"],
            ["ワタミの宅食", "まごころおかず 週5日", "690円", "約13,800円", "10/12"],
            ["おうちコープ（マイシィ）", "きらくコース", "740円", "約14,800円", "10/12"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: ワタミの宅食は週5日コースの料金×4週、コープデリ・マイシィは1食の料金×20食。いずれも税込・配達料込み（公式表記）。コープデリは2食以上の注文で一部商品が1食24円引、マイシィは2食以上で1食20円引になります（1日1食の計算には含めていません）。お届け地域によって商品・価格が異なる場合があります。</p>
        <p className="text-sm mb-6 leading-relaxed">冷蔵の毎日配達は、届いたその日に食べるため冷凍庫の空きがいらない一方、配達エリアが限られます。エリアの調べ方は<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>で扱っています。</p>
        <SectionHeading id="keisan">月額を自分で計算するときの注意</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>送料は1回のお届けごとにかかる。少ない食数を毎週頼むと、月の送料が大きくなる</li><li>北海道・沖縄・離島は送料が高い（三ツ星ファームは2,500円など）</li><li>初回だけ安いお試し価格は、2回目以降の月額には含まれない</li><li>後払いや代金引換を選ぶと、1回ごとに手数料がかかることがある</li><li>定期の送料無料や割引は、定期便で続けることが条件</li></ul>
        <p className="text-sm mb-6 leading-relaxed">送料の地域差は<Link href="/articles/souryou-yasui-ranking/" className="text-accent underline">送料が安い宅配弁当</Link>、後払いの手数料は<Link href="/articles/takushoku-atobarai/" className="text-accent underline">後払いできる宅食</Link>、初回のお試し価格は<Link href="/articles/otameshi-set-osusume/" className="text-accent underline">お試しセットの比較</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食を1ヶ月続けたときの料金は、冷凍弁当を1日1食（月30食）で約13,220円〜24,729円、冷蔵のお弁当を平日夕食（月20食）で約9,280〜14,800円でした（当サイト計算）。プランの食数と送料で月額が大きく変わります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金・送料は改定されることがあります。申し込む前に、各社の公式サイトで最新の料金をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食料金白書</Link></li>
            <li><Link href="/articles/souryou-yasui-ranking/" className="text-accent hover:text-accent-dark transition-colors">送料が安い宅配弁当</Link></li>
            <li><Link href="/articles/1shoku-200yen-dai/" className="text-accent hover:text-accent-dark transition-colors">1食200円台の宅配弁当</Link></li>
            <li><Link href="/articles/takushoku-atobarai/" className="text-accent hover:text-accent-dark transition-colors">後払いできる宅食</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/takushoku-towa/" className="text-accent hover:text-accent-dark transition-colors">宅食とは</Link></li>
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
