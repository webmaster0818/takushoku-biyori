import type { Metadata } from "next";
import Link from "next/link";
import { HakushoUnitPriceTable } from "@/components/HakushoUnitPriceTable";
import ServiceCapture from "@/components/ServiceCapture";

const ARTICLE_TITLE =
  "【2026年最新】産後におすすめの宅配弁当ランキングTOP5｜産褥期の栄養管理と時短を両立";
const ARTICLE_DESCRIPTION =
  "産後・産褥期におすすめの宅配弁当を公式情報と出典付きの口コミで比較します。nosh・三ツ星ファーム・ウェルネスダイニングなど人気5社を栄養バランス・添加物・価格で比較し、妊娠中・産後に特化したママの休食も紹介します。授乳中の栄養管理、上の子も一緒に食べられるサービス、里帰りなしの食事問題まで解説します。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/sango-osusume/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅配弁当 産後 おすすめ, 産後 宅食, 産褥期 宅配弁当, 産後 食事 宅配, 授乳中 宅配弁当, 産後ママ 宅食, 産後 冷凍弁当, 妊娠中 宅配弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-16T00:00:00+09:00",
    modifiedTime: "2026-12-05T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

/* ---------- FAQ data ---------- */

const faqData = [
  {
    question: "産後いつから宅配弁当を利用するのがベストですか？",
    answer:
      "出産前（妊娠後期）のうちに注文しておき、退院日に届くよう手配するのがベストです。産後1〜2ヶ月の産褥期は体の回復期間で、できるだけ家事を減らすことが推奨されています。冷凍宅配弁当なら賞味期限が6ヶ月〜1年あるため、出産前に20〜30食ストックしておけば、産後1ヶ月はキッチンに立たずに過ごせます。定期便にしておけば自動的に届くので、産後の注文の手間もゼロです。",
  },
  {
    question: "授乳中に食べてはいけないものはありますか？宅配弁当は大丈夫？",
    answer:
      "授乳中は「絶対に食べてはいけないもの」は基本的にありませんが、アルコール・カフェインの大量摂取は避けるべきです。宅配弁当にはアルコール・カフェインは含まれないため安心です。添加物が気になる方は、各サービスの原材料表示を確認して選ぶと良いでしょう（わんまいるは国産食材100%をうたっています）。なお、「脂っこいものを食べると乳腺炎になる」という説は医学的根拠がなく、バランスの良い食事を心がければ問題ありません。",
  },
  {
    question: "上の子（幼児）も一緒に食べられる宅配弁当はありますか？",
    answer:
      "noshや三ツ星ファームのメニューは大人向けの味付けですが、辛くないメニューを選べば2歳以上のお子さんとシェアできます。ただし、幼児には塩分が多い場合があるため、ご飯を多めにして薄味に調整するのがおすすめです。ヨシケイのミールキット（2025年9月のコース刷新後はスマイリーミール・カットミールなど）は家族の人数分の食材とレシピが届くため、子どもの分を取り分けて使う方法もあります。宅配弁当とミールキットを曜日で使い分けるのも効率的です。",
  },
  {
    question: "産後ダイエットに宅配弁当は使えますか？",
    answer:
      "産後6ヶ月以降で授乳が安定している方なら、宅配弁当を使った緩やかなダイエットは可能です。ただし、産後すぐ（産褥期〜産後3ヶ月）は体の回復と母乳生産が最優先です。この時期に過度なカロリー制限をすると母乳の質や量に影響する可能性があります。産後ダイエットを始める場合は、nosh（糖質30g以下）で緩やかな糖質制限から始め、1日の摂取カロリーを1,800kcal以下に落とさないようにしてください。授乳中は通常より+350kcal必要です。",
  },
  {
    question: "夫婦で利用する場合、どのプランがお得ですか？",
    answer:
      "夫婦で利用するならnoshの12食プランが、通常価格で1食あたりが最も安いプランです。12食7,344円（1食612円）で、夫婦2人で6日分です。送料（関東）は12食1,166円で、送料込みの1食は約709円です（2026年12月5日・公式確認）。20食プランは2回目以降の配送で選べますが、公式サイトで価格の表示を確認できなかったため、ここでは比較に使っていません。三ツ星ファームの21食コース（1食711円・2026年10月9日公式確認）も夫婦で使えます。「産後のママ用に低カロリーメニュー、パパ用にボリュームメニュー」と分けて選べるのが宅配弁当の利点です。",
  },
];

/* ---------- Helper Components ---------- */

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="breadcrumb-sep" />
        <li><Link href="/articles/#mokuteki" className="text-foreground/70 hover:text-accent transition-colors">目的別ガイド・ランキング</Link></li>
        <li className="breadcrumb-sep" />
        <li><span className="text-foreground">産後向け宅配弁当おすすめ</span></li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "why", label: "産後に宅配弁当がおすすめな理由" },
    { id: "how-to-choose", label: "産後向け宅食の選び方4つのポイント" },
    { id: "ranking", label: "【ランキング】産後におすすめの宅配弁当TOP5" },
    { id: "detail-review", label: "各サービスの詳細レビュー" },
    { id: "price-compare", label: "料金比較表" },
    { id: "menu-example", label: "産後向けメニューの実例紹介" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}><a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">{i + 1}. {s.label}</a></li>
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
            {headers.map((h) => (<th key={h} className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap">{h}</th>))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (<td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{cell}</td>))}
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
  return <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}

function StarRating({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count}つ星`}>
      {[1, 2, 3, 4, 5].map((i) => (<span key={i} className={i <= count ? "star-filled" : "star-empty"}>&#9733;</span>))}
    </span>
  );
}

function RankingCard({ rank, name, tagline, color, features, price, shipping, pros, cons }: {
  rank: number; name: string; tagline: string; color: string; features: string[]; price: string; shipping: string; pros: string[]; cons: string[];
}) {
  const rankColors: Record<number, string> = { 1: "bg-yellow-500", 2: "bg-gray-400", 3: "bg-amber-600", 4: "bg-accent", 5: "bg-accent" };
  return (
    <div className={`${color} rounded-xl p-6 mb-6 border border-warm-border`}>
      <div className="flex items-center gap-3 mb-3">
        <span className={`${rankColors[rank] || "bg-accent"} text-white font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center`}>{rank}</span>
        <div><h3 className="text-lg font-bold">{name}</h3><p className="text-sm text-warm-gray">{tagline}</p></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
        <div><p className="font-medium mb-1">1食あたり: {price}</p><p className="font-medium">送料: {shipping}</p></div>
        <div><ul className="space-y-1">{features.map((f) => (<li key={f} className="flex items-start gap-1.5"><span className="text-accent mt-0.5">&#10003;</span><span>{f}</span></li>))}</ul></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div><p className="font-medium text-accent mb-1">メリット</p><ul className="space-y-1">{pros.map((p) => (<li key={p} className="leading-relaxed">{p}</li>))}</ul></div>
        <div><p className="font-medium text-red-600 mb-1">デメリット</p><ul className="space-y-1">{cons.map((c) => (<li key={c} className="leading-relaxed text-foreground/70">{c}</li>))}</ul></div>
      </div>
    </div>
  );
}

/* ---------- Page Component ---------- */

export default function SangoOsusumePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-16T00:00:00+09:00",
    dateModified: "2026-12-05T00:00:00+09:00",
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

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "産後におすすめの宅配弁当ランキングTOP5",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: 5,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "nosh（ナッシュ）", description: "100種類以上から自由に選べます。糖質30g以下で産後の栄養管理に最適。アプリで簡単注文。", url: "https://nosh.jp/" },
      { "@type": "ListItem", position: 2, name: "三ツ星ファーム", description: "料理人監修のメニュー125種類以上。たんぱく質15g以上の基準で産後のご褒美に。", url: "https://mitsuboshifarm.jp/" },
      { "@type": "ListItem", position: 3, name: "ウェルネスダイニング", description: "管理栄養士に産後の食事を無料相談。気配り宅配食は栄養バランス・塩分制限など6コースです。", url: "https://www.wellness-dining.com/" },
      { "@type": "ListItem", position: 4, name: "わんまいる", description: "国産食材100%。湯煎調理で手作り感のある食事。添加物が気になるママに。", url: "https://www.onemile.jp/" },
      { "@type": "ListItem", position: 5, name: "ヨシケイ（シンプルミール）", description: "3食セット1,350円（1食450円）の冷凍弁当。配達料は原則無料で置き配も可能です（対象7都府県）。", url: "https://yoshikei-dvlp.co.jp/" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u76ee\u7684\u5225\u30ac\u30a4\u30c9\u30fb\u30e9\u30f3\u30ad\u30f3\u30b0\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u7523\u5f8c\u5411\u3051\u5b85\u914d\u5f01\u5f53\u304a\u3059\u3059\u3081\"}]}" }}
      />
      
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-sango.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-sango-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">目的別ガイド・ランキング</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-16">公開: 2026年4月16日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            「産後は体がボロボロで料理する気力がない...」「授乳中の栄養バランスが心配だけど、毎日自炊は無理」——産後のママが直面する食事問題を解決するのが<strong>産後向け宅配弁当</strong>です。
          </p>
          <p className="mb-3">
            産褥期（産後6〜8週間）は体の回復期間です。この時期に無理をすると産後うつや体調不良のリスクが高まります。宅配弁当なら、管理栄養士が設計した栄養バランスの食事がレンジ5分で準備完了します。赤ちゃんのお世話に集中できます。
          </p>
          <p>
            この記事では、<strong>産後のママにおすすめの宅配弁当5社を栄養バランス・添加物・価格で比較</strong>し、ランキングTOP5を紹介します。<strong>授乳中の必要栄養素</strong>や<strong>上の子も一緒に食べられるサービス</strong>、<strong>出産前のストック方法</strong>まで、産後の食事の悩みをまるごと解決します。
          </p>
        </div>

        <TableOfContents />

        {/* ===== おすすめな理由 ===== */}
        <SectionHeading id="why">産後に宅配弁当がおすすめな5つの理由</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          産後のママにとって宅配弁当は「贅沢品」ではなく「必需品」といえます。その理由を5つの観点から解説します。
        </p>

        {[
          {
            icon: "&#128164;",
            title: "産褥期は体の回復が最優先。キッチンに立つ必要なし",
            text: "産褥期（産後6〜8週間）は子宮の回復・会陰や帝王切開の傷の治癒・ホルモンバランスの調整が進む大事な期間です。この時期に無理に家事をすると回復が遅れ、産後うつのリスクも高まります。宅配弁当ならレンジで5分温めるだけです。包丁・火・長時間の立ち仕事は一切不要です。赤ちゃんが泣いても「冷凍庫から出してレンジに入れるだけ」で食事が完成します。産後の体を労わりながら、しっかり栄養を摂れるのが最大のメリットです。",
          },
          {
            icon: "&#129329;",
            title: "授乳中に必要な栄養素を自動的にカバー",
            text: "授乳中は通常より約350kcal多く摂取する必要があり、鉄分・カルシウム・葉酸・たんぱく質・DHA/EPAの需要が増加します。宅配弁当は管理栄養士がこれらの栄養素を計算して設計しているため、「何を食べればいいか」を考えるストレスがゼロです。特にたんぱく質は母乳の主成分であるため、nosh（平均たんぱく質20g）や三ツ星ファーム（15g以上）は授乳中の栄養補給に最適です。",
          },
          {
            icon: "&#128556;",
            title: "3時間おきの授乳でも「食べたい時にすぐ食べられる」",
            text: "新生児の授乳は3時間おき、1日8〜12回です。ママの食事時間は不規則になりがちで、「お腹が空いた時にすぐ食べたい」のが本音です。冷凍宅配弁当は冷凍庫から出してレンジで5分です。赤ちゃんが寝ている隙に素早く食事ができます。パンやカップ麺で済ませがちな産後の食事を、栄養バランスの整った食事に置き換えられるのは大きな価値です。",
          },
          {
            icon: "&#128106;",
            title: "パパ・上の子の食事も一緒に解決できる",
            text: "産後のママが困るのは「自分の食事」だけでなく「家族の食事」です。パパの夕食、上の子の食事まで作る余裕はありません。宅配弁当を20食ストックしておけば、パパの夕食もレンジで5分です。上の子（2歳以上）も辛くないメニューを選べばシェアできます。noshの12食プランなら1食612円（関東の送料込みで約709円）です。「産後の食事問題を家族まるごと解決」できるのが宅配弁当の強みです。",
          },
          {
            icon: "&#127873;",
            title: "出産祝い・里帰りなしの強い味方",
            text: "最近は里帰り出産をしない「里帰りなし出産」が増加しています。里帰りなしの場合、産後の食事を自分たちで何とかしなければなりません。宅配弁当は出産前にまとめてストックしておけば、産後1ヶ月の食事問題を一気に解決できます。また、出産祝いとして友人や親族に宅配弁当のギフトカードを贈る方も増えています。noshやわんまいるはギフト対応もあり、「本当に助かる出産祝い」として喜ばれます。",
          },
        ].map((item) => (
          <div key={item.title} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-xl" dangerouslySetInnerHTML={{ __html: item.icon }} />
            <div>
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          </div>
        ))}

        {/* ===== 選び方 ===== */}
        <SectionHeading id="how-to-choose">産後向け宅食の選び方4つのポイント</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          産後のママが宅配弁当を選ぶ際は、通常とは異なるポイントがあります。授乳中の栄養・添加物・家族での利用を考慮した4つの選び方を解説します。
        </p>

        {[
          { num: 1, title: "栄養バランス（たんぱく質・鉄分・カルシウムの充実度）", text: "授乳中のママは1日のたんぱく質70g以上、鉄分10.5mg、カルシウム650mgが推奨されています。宅配弁当1食でたんぱく質15〜25gをカバーできれば、残りの食事と合わせて必要量を満たしやすくなります。nosh（平均20g）、三ツ星ファーム（15g以上）はたんぱく質が豊富です。鉄分・カルシウムはサプリメントで補うのが現実的ですが、食宅便やウェルネスダイニングはミネラルバランスも考慮した設計です。" },
          { num: 2, title: "添加物の少なさ（授乳中の安心感）", text: "医学的には、宅配弁当に含まれる食品添加物が母乳を通じて赤ちゃんに悪影響を与えるという科学的根拠はありません。しかし、「できるだけ添加物を避けたい」というママの気持ちは大切です。わんまいるは国産食材100%をうたっています。気になる方は各サービスの原材料表示をご確認ください。" },
          { num: 3, title: "注文・受け取りの手軽さ（赤ちゃんを抱えて玄関に出る負担）", text: "産後のママにとって宅配の受け取りは意外と大変です。赤ちゃんを抱えて玄関に出たり、授乳中にインターホンが鳴ったりすることもあります。冷凍宅配弁当はクール便（多くはヤマト運輸。まごころケア食は佐川急便またはヤマト運輸）で届き、日時指定可能です。土日の午前中に指定してパパに受け取ってもらうのが最も楽です。ヨシケイは玄関前に保冷箱で置き配してくれるため、受け取りの負担がゼロです。" },
          { num: 4, title: "家族での利用しやすさ（パパ・上の子も食べられるか）", text: "産後は「ママの分だけ」でなく「家族全員の食事」が問題になります。noshの12食プランなら夫婦で6日分、三ツ星ファームの21食プランなら家族3人で7日分。上の子（2歳以上）にはハンバーグや魚の煮付けなど、辛くないメニューを選べばシェア可能です。1つのサービスで家族全員の食事をカバーできれば、最も効率的です。" },
        ].map((point) => (
          <div key={point.num} className="flex gap-4 mb-5">
            <span className="flex-shrink-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">{point.num}</span>
            <div>
              <p className="font-bold text-sm mb-1">{point.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{point.text}</p>
            </div>
          </div>
        ))}

        {/* ===== ランキング ===== */}
        <SectionHeading id="ranking">【ランキング】産後におすすめの宅配弁当TOP5</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          栄養バランス・添加物の少なさ・価格・家族利用のしやすさの4項目で総合評価し、産後のママにおすすめの宅配弁当TOP5を選出しました。
        </p>

        <RankingCard
          rank={1}
          name="nosh（ナッシュ）"
          tagline="栄養管理 × 家族利用 × コスパ。産後の万能選手"
          color="bg-yellow-50"
          features={[
            "100種類以上から自由に選べる",
            "全メニュー糖質30g以下・塩分2.5g以下",
            "たんぱく質平均約20g",
            "12食プランで夫婦の夕食6日分",
          ]}
          price="612円〜（12食プラン・税込）"
          shipping="1,166円（関東・4〜12食）／20食1,386円"
          pros={[
            "12食プランが通常価格で1食最安（612円）",
            "アプリで授乳中でも片手で注文可能",
            "メニューが豊富で飽きにくい",
            "nosh club割引で長期利用がお得",
          ]}
          cons={[
            "化学調味料は使用している",
            "送料が地域差大",
            "上の子向けのキッズメニューはない",
          ]}
        />
        <ServiceCapture id="nosh" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          産後のママに最もおすすめなのがnosh。たんぱく質平均20gで授乳中の栄養補給に適し、12食プランなら夫婦で6日分の夕食をカバーできます。アプリで片手操作できるため、授乳中や赤ちゃんを抱っこしながらでも注文・メニュー選びが可能です。1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円・2026年11月27日・公式確認）の割引があります。詳しくは<Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline">nosh(ナッシュ)の口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={2}
          name="三ツ星ファーム"
          tagline="料理人監修 × たんぱく質15g以上。頑張るママへのご褒美"
          color="bg-amber-50"
          features={[
            "メニュー125種類以上",
            "プロの料理人監修メニュー",
            "350kcal以下・糖質25g以下",
            "21食プランで家族利用に最適",
          ]}
          price="711円〜（21食・通常の定期便）"
          shipping="990円（北海道・沖縄2,500円）"
          pros={[
            "たんぱく質15g以上（一部商品を除く）で栄養を確保しやすい",
            "味のクオリティが高く産後のストレス解消に",
            "長期継続応援プランなら21食で1食約603円（6回約束）",
          ]}
          cons={[
            "お得なプランは途中解約に手数料（7,700円〜）",
            "北海道・沖縄は送料2,500円",
            "メニュー自由度がnoshほど高くない",
          ]}
        />
        <ServiceCapture id="mitsuboshi" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          料理人監修のメニューを「産後の自分へのご褒美」にしたいママには三ツ星ファームです。おかずプレートはたんぱく質15g以上（一部商品を除く）で、通常の定期便は21食で1食711円、長期継続応援プラン（6回約束・途中解約7,700円）なら1食約603円です（2026年10月9日・公式確認）。詳しくは<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline">三ツ星ファームの口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={3}
          name="ウェルネスダイニング"
          tagline="管理栄養士に産後の食事を無料相談。栄養管理の安心感"
          color="bg-blue-50"
          features={[
            "管理栄養士に無料で栄養相談",
            "気配り宅配食6コース（献立はお任せ）",
            "栄養バランスコース（300kcal以下・塩分2.5g以下）",
            "定期14・21食は送料無料（7食は440円）",
          ]}
          price="約752円〜（栄養バランス21食・税込÷食数）"
          shipping="都度880円／定期7食440円・14食以上無料"
          pros={[
            "管理栄養士に産後の栄養を相談できる",
            "栄養バランスが最も整っている",
            "定期14・21食は送料無料",
          ]}
          cons={[
            "メニューが自分で選べない（コース制）",
            "味は素朴",
            "家族で大量注文するにはやや割高",
          ]}
        />
        <ServiceCapture id="wellness" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          「授乳中の栄養管理が不安」という方にはウェルネスダイニングです。管理栄養士に電話で「授乳中におすすめのコースは？」「貧血気味なのですが...」と無料で相談できるのは、初めての出産で食事に不安があるママにとって大きな安心材料です。詳しくは<Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark underline">ウェルネスダイニングの口コミ・評判を徹底調査</Link>をご覧ください。
        </p>

        <RankingCard
          rank={4}
          name="わんまいる"
          tagline="国産食材100%。手作り感のある安心メニュー"
          color="bg-green-50"
          features={[
            "国産食材100%使用",
            "湯煎・流水解凍で手作り感のある食事",
            "1食あたり主菜1品+副菜2品",
            "合成保存料・合成着色料不使用",
          ]}
          price="約1,256円〜（定期5食6,280円）"
          shipping="1,080円（北海道・沖縄2,645円）"
          pros={[
            "国産食材100%で産後の安心感が最高レベル",
            "湯煎調理で冷凍弁当より手作り感がある",
            "副菜2品付きで栄養の偏りが少ない",
          ]}
          cons={[
            "1食あたりの価格が高い（約1,256円〜）",
            "レンジ調理ではなく湯煎が必要（やや手間）",
            "メニュー数がnoshほど多くない",
          ]}
        />
        <ServiceCapture id="wanmairu" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          「国産食材」を最優先するママにはわんまいるです。健幸ディナーは国産食材100%を掲げ、調理工程で合成保存料・合成着色料を使っていません（公式FAQ）。日南どりや石見ポークなどご当地食材のメニューもあります。湯煎で温める手間はありますが、口コミでは家庭料理のような味わいが評価されています。副菜2品付きで1食の品数が多いのも産後の栄養補給に嬉しいポイントです。
        </p>

        <RankingCard
          rank={5}
          name="ヨシケイ（シンプルミール）"
          tagline="1食450円の冷凍弁当。配達料は原則無料"
          color="bg-purple-50"
          features={[
            "3食セット1,350円（1食450円）",
            "初回10セットまで半額（3食675円）",
            "配達料は原則無料（一部地域を除く）",
            "不在時は宅配BOXや玄関前に置き配",
          ]}
          price="450円（3食セット1,350円）"
          shipping="無料（一部地域を除く）"
          pros={[
            "1食450円の低価格",
            "当日朝5時までの注文で当日配達（公式表記）",
            "置き配対応で受け取り不要",
          ]}
          cons={[
            "3食セット単位で、セット内のメニューは選べない",
            "配達エリアが7都府県に限られる",
            "時間指定ができない",
          ]}
        />
        <ServiceCapture id="yoshikei" className="-mt-2 mb-8 max-w-xl" />{/* svc-cap-202610 */}
        <p className="text-sm mb-6 leading-relaxed">
          コスパ最優先の方にはヨシケイ（夕食ネット）のシンプルミールです。3食セット1,350円（1食450円）で配達料は原則無料と、産後の出費が多い時期に嬉しい価格設定です。初めての方は初回10セットまで半額です（3食675円・1食約225円）。不在時は宅配BOXや玄関前に置き配してもらえるので、赤ちゃんが寝ている間でも受け取れます（料金は2026年10月24日・公式確認）。
        </p>

        {/* ===== 詳細レビュー ===== */}
        {/* felmat-mamano-202610: ランキング外の産後特化型として案内 */}
        <div className="border border-warm-border rounded-xl p-5 mb-10 bg-white">
          <p className="font-bold text-sm mb-2">妊娠中・産後に特化した宅食なら：ママの休食</p>
          <p className="text-sm leading-relaxed mb-4">
            ランキングは一般向けの5社ですが、妊娠期〜授乳期のママ向けに管理栄養士・産婦人科医が監修した冷凍弁当に絞りたい方には、ママの休食という選択肢もあります。プレママ向け・育児ママ向けなどプラン別に葉酸・鉄などを重点化しており、1食は1,310〜1,370円（通常購入・送料別・2026年10月改定後）です（2026年10月24日・公式確認）。口コミ・料金・送料は<Link href="/articles/mamano-kyushoku-reviews/" className="text-accent underline">ママの休食の口コミ・評判</Link>をご覧ください。
          </p>
          <div className="text-center">
            <a href="https://t.felmat.net/fmcl?ak=R4568K.1.S82815A.B1357443" target="_blank" rel="nofollow noopener sponsored"><img src="https://t.felmat.net/fmimg/R4568K.S82815A.B1357443" width={250} height={250} alt="ママの休食" style={{ border: 0, maxWidth: "100%", height: "auto" }} /></a>
            <p className="text-sm mt-2"><a href="https://t.felmat.net/fmcl?ak=R4568K.1.O82687A.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent underline">ママの休食「妊娠期のママのための冷凍お弁当」</a></p>
            <p className="text-[10px] text-gray-400 mt-1">PR</p>
          </div>
        </div>

        <SectionHeading id="detail-review">各サービスの詳細レビュー</SectionHeading>

        <SubHeading>nosh - 産後の家族まるごとサポート</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          noshが産後に最もおすすめな理由は「家族全員の食事を1つのサービスでカバーできる」ことです。12食プランなら夫婦で6日分の夕食が揃い、1食あたり612円（関東の送料込みで約709円・2026年12月5日・公式確認）です。パパ用にはボリュームのあるハンバーグやチキン、ママ用にはたんぱく質豊富な魚メニュー、上の子用には辛くない煮物系と、家族それぞれのニーズに合わせてメニューを選び分けられます。アプリは片手操作に対応しているため、授乳中や抱っこ中でもメニュー選び・注文変更が可能です。1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円）の割引で気軽に始められます。
        </p>

        <SubHeading>三ツ星ファーム - 産後ママのご褒美食</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          三ツ星ファームは料理人監修のメニューを125種類以上から選べる宅配弁当です。公式サイトは「一流シェフの味を自宅にお届け」としており（2026年11月10日に公式サイトで確認）、産後の慣れない育児でストレスが溜まりがちなママの「ご褒美」として選ぶ方法もあります。350kcal以下・糖質25g以下で、産後太りを気にする方にも適した栄養設計です。通常の定期便は21食で1食711円（送料990円別）、長期継続応援プランなら1食約603円です（2026年10月9日・公式確認）。
        </p>

        <SubHeading>ウェルネスダイニング - 栄養相談付きで安心</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          ウェルネスダイニングの最大の強みは管理栄養士への無料電話相談です。「授乳中は何を食べればいいの？」「鉄分が足りているか心配」「妊娠糖尿病だったのですが産後の食事は？」といった個別の相談に対応してもらえます。栄養バランス料理コースは塩分2.5g以下で、産後の体に優しい設計です。初回送料無料でお試し注文できるため、まずは7食プランから始めて味と量を確認するのがおすすめです。
        </p>

        <SubHeading>わんまいる - 国産食材100%の安心感</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          わんまいるは「国産食材100%・合成保存料不使用・合成着色料不使用」という3つの方針を掲げる宅配おかずです。冷凍パウチを湯煎で温めるスタイルで、レンジ加熱より食材の食感と風味が活きます。1食あたり主菜1品+副菜2品の3品構成で、品数が多く見た目の満足感も得られます。価格は定期5食6,280円（1食約1,256円・2026年10月27日公式確認）と他社より高めですが、「産後の1〜2ヶ月だけ」と割り切れば、国産食材の安心感は大きな価値です。
        </p>

        <SubHeading>ヨシケイ（夕食ネット） - 低価格の冷凍弁当</SubHeading>
        <p className="text-sm mb-4 leading-relaxed">
          ヨシケイ（夕食ネット）のシンプルミールは3食セット1,350円（1食450円）の冷凍弁当で、配達料は原則無料です（一部地域を除く）。不在時は宅配BOXや玄関前に置き配してくれるため、インターホンで赤ちゃんが起きる心配が減ります。初めての方は初回10セットまで半額（3食675円）で試せます。ただし配達エリアが限定される場合があるため、まず公式サイトでエリアご確認ください。味の評判は<Link href="/articles/yoshikei-reviews/" className="text-accent underline">ヨシケイの口コミ・評判</Link>と<Link href="/articles/yushoku-net-kuchikomi/" className="text-accent underline">夕食ネットの口コミ</Link>にまとめています。
        </p>

        {/* ===== 料金比較 ===== */}
        <SectionHeading id="price-compare">料金比較表</SectionHeading>

        <SubHeading>5社の料金・特徴比較一覧</SubHeading>
        <ComparisonTable
          headers={["サービス", "1食あたり", "送料", "添加物", "たんぱく質", "家族利用"]}
          rows={[
            ["nosh", "612円〜", "1,023円〜（地域別）", "一部使用", "平均20g", "6〜12食（20食は2回目以降）"],
            ["三ツ星ファーム", "711円〜", "990円", "公式に方針記載なし", "15g以上", "21食プランあり"],
            ["ウェルネスダイニング", "約752円〜", "定期14・21食無料（7食440円）", "一部使用", "平均12.8g（栄養バランス）", "7〜21食"],
            ["わんまいる", "約1,256円〜", "1,080円", "合成保存料・合成着色料は不使用", "−（1食基準の公表なし）", "5食セット"],
            ["ヨシケイ（夕食ネット）", "450円", "無料（一部地域を除く）", "一部使用", "約10g", "3食セット単位"],
          ]}
        />

        <SubHeading>産後1ヶ月の食費シミュレーション（夫婦で夕食利用）</SubHeading>
        <ComparisonTable
          headers={["サービス", "プラン", "食材費/月", "送料/月", "月額合計"]}
          rows={[
            ["nosh", "12食×5回", "36,720円", "5,830円", "42,550円"],
            ["三ツ星ファーム", "21食×約2.8回", "41,770円", "2,772円", "44,542円"],
            ["ウェルネスダイニング（栄養バランス）", "21食×約2.9回（60食分）", "約45,140円", "0円", "約45,140円"],
            ["わんまいる", "5食×12回（定期6,280円）", "75,360円", "12,960円", "88,320円"],
            ["ヨシケイ（夕食ネット）", "3食×20セット", "25,800円", "0円（一部地域を除く）", "25,800円"],
          ]}
        />

        <p className="text-xs text-warm-gray -mt-4 mb-6">※noshは2026年12月5日に公式サイトで確認した税込価格・送料（12食7,344円・関東の12食送料1,166円）、ウェルネスダイニングは2026年10月10日に公式サイトで確認した税込価格・送料から算出しています。三ツ星ファームは2026年10月9日に確認しています。ヨシケイ（夕食ネット）のシンプルミールは2026年10月24日に公式サイトで確認しています（3食1,350円）。その他は記事作成時の公開データです。</p>

        <div className="bg-cream rounded-lg p-4 mb-6 text-sm leading-relaxed">
          <p className="font-bold mb-1">産後の食費の比較結果</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>最安：ヨシケイ（夕食ネット）</strong>（月約25,800円）——この5社の試算で最も低い金額です。配達料は原則無料・置き配対応（対象7都府県）</li>
            <li><strong>バランス良好：nosh</strong>（月約42,600円）——家族利用とコスパの両立。<strong>三ツ星ファーム</strong>は通常の定期便で月約44,500円</li>
            <li><strong>安心感重視：ウェルネスダイニング</strong>（月約45,100円）——栄養相談付きの安心感</li>
            <li><strong>国産食材：わんまいる</strong>（月約88,300円）——価格は高いが1〜2ヶ月限定ならアリ</li>
          </ul>
        </div>

        {/* ===== メニュー実例 ===== */}
        <SectionHeading id="menu-example">産後向けメニューの実例紹介</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          産後のママにおすすめの「たんぱく質豊富×鉄分補給」メニューを各サービスから紹介します。
        </p>

        <SubHeading>nosh - 高たんぱくメニューの例</SubHeading>
        <ComparisonTable
          headers={["メニュー名", "カロリー", "たんぱく質", "糖質"]}
          rows={[
            ["鮭のマッシュポテトアヒージョ", "285kcal", "18.2g", "15.8g"],
            ["チキンのバジルオイル焼き", "480kcal", "29.1g", "4.3g"],
            ["ハンバーグと温野菜のデミ", "395kcal", "18.5g", "21.4g"],
          ]}
        />

        <SubHeading>産後ママの1日の食事プラン例（授乳中・1日2,100kcal目標）</SubHeading>
        <ComparisonTable
          headers={["食事", "メニュー例", "カロリー", "たんぱく質"]}
          rows={[
            ["朝食", "ご飯+味噌汁+納豆+ほうれん草のおひたし", "約450kcal", "約18g"],
            ["間食", "ヨーグルト+バナナ+ナッツ", "約250kcal", "約8g"],
            ["昼食", "おにぎり2個+nosh「鮭のアヒージョ」", "約635kcal", "約22g"],
            ["夕食", "nosh「チキンのバジルオイル焼き」+ご飯150g", "約730kcal", "約33g"],
            ["合計", "", "約2,065kcal", "約81g"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">
          授乳中のママは1日約2,100kcal・たんぱく質70g以上が目安です。上記プランなら2食をnoshに置き換えるだけで、カロリーもたんぱく質も目標をクリアです。鉄分・カルシウムは食事だけでは不足しやすいため、産後用サプリメントの併用をおすすめします。
        </p>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ：産後の宅食は出産前の準備をおすすめします</SectionHeading>

        <SubHeading>目的別おすすめ早見表</SubHeading>
        <ComparisonTable
          headers={["産後の状況", "おすすめサービス"]}
          rows={[
            ["家族全員の食事をカバーしたい", "nosh（12食プラン）"],
            ["ご褒美感がほしい・たんぱく質を確保したい", "三ツ星ファーム"],
            ["栄養管理をプロに相談したい", "ウェルネスダイニング"],
            ["国産食材100%にこだわりたい", "わんまいる"],
            ["とにかく安く抑えたい", "ヨシケイ（シンプルミール）"],
            ["里帰りなしで出産前にストック", "nosh or 三ツ星ファーム（大量注文）"],
          ]}
        />

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="font-bold mb-3">総合評価</p>
          <div className="table-wrapper mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-accent/10">
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">項目</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">nosh</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">三ツ星</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">ウェルネス</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">わんまいる</th>
                  <th className="border border-warm-border px-3 py-2 text-left font-bold">ヨシケイ</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["産後おすすめ度", 5, 5, 4, 3, 4],
                  ["栄養バランス", 4, 4, 5, 4, 3],
                  ["コスパ", 4, 4, 3, 2, 5],
                  ["家族利用", 5, 4, 3, 2, 4],
                ].map(([label, ...scores], i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
                    <td className="border border-warm-border px-3 py-2 font-medium text-xs">{label as string}</td>
                    {(scores as number[]).map((score, j) => (
                      <td key={j} className="border border-warm-border px-3 py-2"><StarRating count={score} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            産後の宅食選びで迷ったら、まずは<strong>nosh</strong>がおすすめです。12食プラン（1食612円）で家族全員の食事をカバーでき、アプリの使いやすさ・メニューの豊富さ・コスパのバランスが最も優れています。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            ご褒美感とたんぱく質を重視するなら<strong>三ツ星ファーム</strong>（料理人監修・たんぱく質15g以上）、コスパ最優先なら<strong>ヨシケイ（夕食ネット）</strong>（1食450円・配達料原則無料・対象7都府県）が候補です。
          </p>
          <p className="text-sm leading-relaxed">
            <strong>出産前のストックがポイントです。</strong>産後に「宅配弁当を探す余裕」はありません。妊娠後期のうちに20〜30食をストックしておけば、産後1ヶ月の食事問題をまるごと解決できます。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            nosh(ナッシュ)の口コミ・評判を徹底調査
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            三ツ星ファームの口コミ・評判を徹底調査
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング
          </Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">編</div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">宅配弁当・栄養食を専門とする編集チームです。公開情報や利用者の口コミをもとに、公平な比較情報の提供に努めます。</p>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-cream rounded-xl p-6">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/mamano-kyushoku-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">ママの休食の解約方法</Link></li>
            <li><Link href="/articles/nosh-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】nosh(ナッシュ)の口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">【2026年最新】三ツ星ファームの口コミ・評判を徹底調査</Link></li>
            <li><Link href="/articles/nosh-vs-mitsuboshi-vs-wellness/" className="text-accent hover:text-accent-dark transition-colors">【3社比較】nosh・三ツ星ファーム・ウェルネスダイニング</Link></li>
            <li><Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">一人暮らしにおすすめの宅食・宅配弁当ランキングTOP5</Link></li>
            <li><Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark transition-colors">ダイエット向け宅配弁当おすすめランキングTOP5</Link></li>
            <li><Link href="/articles/mamano-kyushoku-reviews/" className="text-accent hover:text-accent-dark transition-colors">ママの休食の口コミ・評判｜2026年10月改定後の料金・送料</Link></li>
            <li><Link href="/articles/homeal-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ホーミール（homeal）の口コミ・評判（1歳からの幼児食）</Link></li>
            <li><Link href="/articles/ninshinchu-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">妊娠中の宅配弁当の選び方（食事摂取基準2025で7社を集計）</Link></li>
          </ul>
        </div>
      
        <section className="my-12">
          <h2 className="font-display text-2xl font-bold mb-3 text-foreground">主要15社の数値比較表（1食あたり）</h2>
          <p className="text-warm-gray text-sm mb-4">
            主要宅食サービスのカロリー・糖質・タンパク質・塩分・価格を公式公開データから集約しています。1食あたりの栄養基準を公式に明記している社はその基準値（「以下」「以上」・コース別の場合は範囲）、メニューごとの値だけを公開している社（nosh・FIT FOOD HOME）は公式メニュー一覧の主菜の中央50%（四分位）の範囲を記載しています。
            最新情報は各公式サイトでご確認ください。
            <Link href="/methodology/" className="text-accent hover:underline">評価方法・データ源</Link>をご参照ください。
          </p>
          <p className="text-xs text-warm-gray mb-3">※ヨシケイ・コープデリの行は2026年10月16日に公式サイトで再確認した値です（表の下の注記にある両社の栄養値の記述より新しい情報です）。ヨシケイの1食はヨシケイ東京の冷凍弁当（シンプルミール3食1,290円＝430円・ベジミール2食1,490円＝745円）と、2025年9月のコース刷新後のミールキット等（2人用5日分の通常価格目安6,830〜9,200円÷10食＝約683〜920円）の範囲です。kcalの基準はバランスミール（1食400kcal以下）のみ公表されており、糖質・タンパク質・塩分は1食あたりの公表がないため「−」としています。コープデリは夕食宅配（舞菜）6コースの税込価格（舞菜ミニ弁当464円〜舞菜御膳・エネルギー塩分調整食842円）で、2食以上の同時注文で1食24円（税抜）引きになるのは舞菜弁当・舞菜おかず・舞菜しっかりおかず・舞菜御膳の4コースのみです。kcal・塩分は公式の献立表サンプル（2026年3月の1週間）の範囲で、糖質・タンパク質は公表がないため「−」としています。</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-warm-border bg-white rounded-lg overflow-hidden">
              <thead className="bg-cream">
                <tr>
                  <th className="border-b border-warm-border px-3 py-2 text-left text-xs font-bold text-foreground">サービス</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">kcal</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">糖質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">タンパク質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">塩分(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">1食(円)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">nosh（ナッシュ）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">612-719</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://mitsuboshifarm.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">三ツ星ファーム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">25以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">711-927</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=W3533K.1.T697112.B1357443" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウェルネスダイニング</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">233-307（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-24（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-13（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">752-1,165</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://magokoro-care-shoku.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">まごころケア食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300以下（たんぱく調整食は300以上）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下（糖質制限食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10以下（たんぱく調整食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">394-426</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.watami-takushoku.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ワタミの宅食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">250-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-35以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-20以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.5-4.0以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">470-790</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://shokutakubin.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">食宅便</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">245-310</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-24</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0未満（ケア系）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">690-740</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">Muscle Deli</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350-750</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-75以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-50以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,109-1,557</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=G5087Q.1.X89994P.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ヨシケイ</a><img src="https://t.felmat.net/fmimp/G5087Q.X89994P.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">400以下（バランスミールのみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">430-920</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.coopdeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">コープデリ</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">229-496</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.2-3.8</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">464-842</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.pal-system.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">パルシステム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-25</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">580-720</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ナッシュclub（割引）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">492〜（最高ランク）</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://tsurukame-kitchen.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">つるかめキッチン</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">240-300</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">13</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">663-787</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://store.tavenal.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">FIT FOOD HOME</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">310-420</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">16-27</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">18-28</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.4-2.1</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,188-1,308</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://gofood.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">GOFOOD</a>（2025年6月30日にサービス終了）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">200-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-40</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">サービス終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-2">※表の値は、以下の日付に各社の公式サイトで再確認したものです（再確認できなかった値は、後述のとおり2026年5月時点の公開データのままです）。1食価格のMuscle Deli・FIT FOOD HOME・つるかめキッチンは2026年10月14日に再確認しました（Muscle Deliは4プランの単品価格（税込）÷食数（LEAN 15食〜GAIN 5食）、FIT FOOD HOMEは1人前の単品価格（税込1,188円・角煮など一部1,308円。10個まとめ割は1,129円〜）、つるかめキッチンは定期コースの税込価格÷食数（送料無料・バランス栄養御膳21食663円〜たんぱく＆塩分制限7食787円））。栄養値は2026年10月14日に再確認しました（noshは公式基準「糖質30g・塩分2.5g以下」と公式メニュー一覧の主菜88品、まごころケア食は全6コースの基準（健康バランス300kcal以下・カロリー調整240kcal±10%ほか。たんぱく調整食のみ300kcal以上）、ワタミの宅食は各商品の基準（熱量250〜500kcal基準・糖質は手鞠20g/おかず30g/ダブル35g以下・食塩相当量1.5〜4.0g以下）、Muscle Deliは4プランの基準（LOW CARB〜GAIN）、つるかめキッチンは5コースの基準（糖質15g以下は糖質制限気づかい御膳）、FIT FOOD HOMEは公式ストアの主菜19品（複数人前のパックを除く））。2026年10月15日には、ウェルネスダイニングの糖質・たんぱく質（各コースの公式公表の平均値の範囲。基準があるのは糖質＆カロリー制限の糖質15g以下、たんぱく＆塩分調整のたんぱく質10g以下、脂質制限の糖質27g以下・たんぱく質9g以上。厳選栄養バランスは糖質の公表なし）と塩分（6コースの基準：2.0〜2.5g以下）、まごころケア食の塩分（6コースの基準。健康バランス・カロリー調整は2.5g以下、ほかは2.0g以下）を再確認しました。2026年10月16日に公式サイト（6コースの商品ページの栄養表示）で再確認したところ、まごころケア食は1食あたりの平均値を公表しておらず、コース別の基準のみを公表しています。糖質の基準があるのは糖質制限食（15g以下）、たんぱく質の基準があるのはたんぱく調整食（10g以下）のみで、ほかのコースは公表がないため、この2つのみをコース名付きで記載しています（以前の「30-40」「15-20」は公式で確認できない値のため削除しました）。食宅便の塩分の基準はケア系（塩分&カロリーケア・たんぱくケア）の2.0g未満のみで、おまかせコースには基準がありません（10月15日掲載の7品で1.5〜2.4g）。食宅便の糖質（公式の基準は低糖質セレクトの糖質10g以下のみ）、Muscle Deliの塩分、つるかめキッチンのたんぱく質、パルシステム・GOFOODの栄養値は公式で確認できず、5月時点の値のままです。2026年10月19日には、食宅便のkcal・たんぱく質を公式の定期便メニュー一覧（6コース・39品の栄養成分。kcalの基準を公表しているコースはなく、たんぱく質の基準はたんぱくケアの10.2g程度のみ）の最小〜最大に、ワタミの宅食のたんぱく質を各商品の公表値（まごころおかず15g基準・ワタミdeおいしい健康16.2g以上・まごころダブル20g以上。まごころ御膳・まごころ手鞠・まごころ小箱は公表なし）に更新しました。ワタミの宅食の1食価格は2026年10月13日に再確認しました（冷蔵7商品の5日間コースで宅配料込み470〜790円）。食宅便とまごころケア食の1食価格は2026年10月12日に再確認しました（食宅便は7食セット690〜740円、まごころケア食はお得便394〜426円、いずれも送料別）。三ツ星ファームの行は2026年10月9日に再確認し、kcal・糖質・タンパク質を三ツ星基準に、価格を通常の定期便の1食単価に更新しました。塩分は公式に基準の記載が見当たらないため「−」としています。nosh・ナッシュclub・ウェルネスダイニングの価格は2026年10月10日に再確認しました。noshは公式表記の1食単価、ウェルネスダイニングは全6コース・7〜21食の税込価格÷食数で算出し、塩分は各コースの公式基準に更新しています。ウェルネスダイニングのkcalは2026年12月24日に、各コースの公式公表の平均値の範囲（脂質制限は300kcal以下の基準のみ）に更新しました。2026年10月21日には、noshの1食価格（6食719円〜12食612円）、ナッシュclubの最安価格（税込492円）、公式メニュー一覧の主菜85品のkcal・タンパク質（中央50%：259〜396kcal・13.6〜19.3g）を再確認し、表の値と一致しています。最新情報は各公式サイトでご確認ください。</p>
        </section>
        <HakushoUnitPriceTable slugs={["nosh", "mitsuboshi-farm", "wellness-dining", "shokutakubin", "magokoro-care-shoku"]}
          excludePlans={{ nosh: ["20食プラン"] }}
          extraNote="noshの20食プランは2回目以降の配送でのみ選択でき、2026年12月5日に公式サイトで価格を確認できなかったため計算から除いています（6〜12食プランの価格と送料（4〜12食は同額・関東1,166円）は同日に公式サイトで再確認しました）。"
        />


                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>
      {/* coop-link-202609: クリックが出ている生協系の記事へ寄せる（GSC実測にもとづく内部リンクの配分見直し） */}
      <div className="my-8 rounded-lg border border-gray-200 bg-white p-5">
        <p className="mb-2 text-xs font-medium text-gray-500">生協の宅配弁当を個別に読む</p>
        <ul className="space-y-1 text-sm">
          <li>
            <Link href="/articles/ouchi-coop-kuchikomi/" className="text-emerald-700 underline hover:opacity-80">
              おうちコープ「マイシィ」の口コミ・評判は？まずいって本当？
            </Link>
          </li>
          <li>
            <Link href="/articles/coopdeli-kuchikomi/" className="text-emerald-700 underline hover:opacity-80">
              コープデリ夕食宅配「舞菜」の口コミ・評判と料金
            </Link>
          </li>
          <li>
            <Link href="/articles/reitou-bento-mazui/" className="text-emerald-700 underline hover:opacity-80">
              冷凍宅配弁当は本当にまずい？主要15社を数値で比較
            </Link>
          </li>
        </ul>
      </div>


      </article>
    </>
  );
}
