import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "宅食とは？配食サービス・食材宅配との違いを厚生労働省の定義で解説｜届け方3つの型と1食の価格帯";
const ARTICLE_DESCRIPTION =
  "宅食とは、調理済みの食事を自宅に届けるサービスのことです。厚生労働省の配食ガイドラインの定義（対象になるもの・ならないもの）と、当サイトが公式で確認した17社の届け方の型・1食の価格帯をまとめました（2026年12月1日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/takushoku-towa/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "宅食とは, 宅食 意味, 宅食 配食サービス 違い, 宅配弁当とは, 配食サービスとは, 宅食 食材宅配 違い, 宅食 冷凍 冷蔵",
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
  { question: "宅食と配食サービスは同じですか？", answer: "ほぼ同じ意味で使われています。厚生労働省のガイドラインでは「配食」という言葉を使い、1食分を単位とした調理済みの食事（冷凍・チルドを含む）を継続して宅配するものと定義しています。" },
  { question: "ミールキットやヨシケイは宅食ですか？", answer: "厚生労働省の定義では、宅配される食材料は配食の対象外です。調理が必要なミールキットや食材宅配は、当サイトでも宅食とは分けて扱っています。" },
  { question: "宅食は高齢者向けのサービスですか？", answer: "厚生労働省のガイドラインは高齢者向けの配食を対象にしていますが、民間の宅食は一人暮らしや共働き、ダイエット中の方など、年齢を問わず利用されています。" },
  { question: "宅食の1食はいくらくらいですか？", answer: "当サイトが公式で確認した冷凍弁当の宅配では、1食あたり送料別で394〜1,480円でした（12社の公式料金を食数で割った当サイト計算）。送料を含めた比較は宅食料金白書をご覧ください。" },
];

const sections = [
  { id: "answer", label: "宅食とは" },
  { id: "teigi", label: "厚生労働省の「配食」の定義" },
  { id: "kata", label: "宅食の届け方は3つの型" },
  { id: "hinshitsu", label: "配食事業者に求められている栄養管理" },
  { id: "erabikata", label: "自分に合った宅食を選ぶために確認すること" },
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
          <span className="text-foreground">宅食とは</span>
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



export default function TakushokuTowaPage() {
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
      { "@type": "ListItem", position: 3, name: "宅食とは" },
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
            <time dateTime="2027-01-01">更新: 2027年1月1日（冷蔵弁当の消費期限の説明を訂正）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            <strong>宅食</strong>とは、調理済みの食事（お弁当・おかず）を自宅に届けてもらうサービスのことです。「宅配弁当」「配食サービス」とも呼ばれ、冷凍弁当を宅配便で届けるものから、冷蔵のお弁当を配達員が毎日手渡しするものまで、いくつかの型があります。
          </p>
          <p className="mb-3">
            この記事では、厚生労働省のガイドラインにある「配食」の定義を出発点に、食材宅配やミールキットとの違い、当サイトが公式サイトで確認した17社の届け方と1食の価格帯を整理しました（2026年12月1日確認）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">宅食とは（要点）</p>
          <p className="text-sm leading-relaxed mb-4">厚生労働省のガイドラインは、配食を「主食・主菜・副菜の組合せを基本とする、1食分を単位とした調理済みの食事（冷凍・チルドを含む）を継続的に宅配するもの」と定義しています。食材の宅配や単品のゼリー、宅配ピザは含みません。当サイトが確認した17社では、冷凍弁当を宅配便で届ける型が12社と最も多くなっています。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 宅食に含まれるもの</p>
              <ul className="space-y-1 list-disc list-inside"><li>冷凍・冷蔵の調理済みのお弁当</li><li>温めるだけのおかずセット（主食なしも含む）</li><li>高齢者向けの毎日配達のお弁当</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 宅食に含まれないもの</p>
              <ul className="space-y-1 list-disc list-inside"><li>食材・ミールキットの宅配（調理が必要）</li><li>単品のゼリー・ムースの宅配</li><li>宅配ピザ・寿司など継続しない出前</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">宅食とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食は「宅配食」の略として使われることが多い言葉で、法律で決まった定義はありません。この記事では、温めるだけ、またはそのまま食べられる調理済みの食事を自宅まで継続して届けるサービスを、宅食と呼びます。</p>
        <p className="text-sm mb-6 leading-relaxed">国の文書では「配食」という言葉が使われています。厚生労働省は、高齢者向けの配食サービスの栄養管理について事業者向けのガイドラインを定めており、その中で配食の範囲を具体的に示しています。宅食の範囲を考えるうえで、もっとも参考になる公的な定義です。</p>
        <SectionHeading id="teigi">厚生労働省の「配食」の定義</SectionHeading>
        <ComparisonTable
          headers={["区分", "ガイドラインの記載"]}
          rows={[
            ["対象になる食事", "主食、主菜及び副菜の組合せを基本（主食なしのものを含む。）とする、1食分を単位とした調理済みの食事（冷凍食品、チルド食品等を含む。）"],
            ["届け方", "特定かつ多数の地域高齢者等に対し、主に在宅での摂取用として、継続的に宅配する"],
            ["対象にならないもの", "外食／小売店で販売される弁当等／宅配される寿司、ピザ等／宅配される食材料／宅配される単品のゼリー、ムース等"],
            ["事業者", "規模の大小、営利・非営利の別、献立作成・調理・配達等の外部委託の有無等を問わない"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10900000/001622055.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">地域高齢者等の健康支援を推進する配食事業の栄養管理に関するガイドライン</a> 第2 用語の定義（掲載ページ <a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158814.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">配食事業の栄養管理</a>・2027年1月1日確認）。ガイドラインは事業者向けで、主な対象は在宅の65歳以上の方です。</p>
        <p className="text-sm mb-6 leading-relaxed">この定義によると、ヨシケイのような食材・ミールキットの宅配は「宅配される食材料」にあたり、配食には含まれません。調理の手間がかかるかどうかが、宅食と食材宅配の大きな違いです。両者の比較は<Link href="/articles/mealkit-vs-reitou-bento/" className="text-accent underline">ミールキットと冷凍弁当の比較</Link>で扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">一方、冷凍弁当やチルドのおかずは定義に含まれます。主食（ごはん）が付かないおかずだけのセットも、「主食なしのものを含む」とされているため対象です。</p>
        <SectionHeading id="kata">宅食の届け方は3つの型</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">当サイトの<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>で公式の料金を確認している18社のうち、食材宅配が中心のヨシケイを除く17社を、届け方で分けました。</p>
        <ComparisonTable
          headers={["届け方の型", "社数", "1食あたりの価格帯（送料別・当サイト計算）", "該当するサービス"]}
          rows={[
            ["冷凍弁当を宅配便で届ける型", "12社", "394〜1,480円", "nosh・三ツ星ファーム・まごころケア食・ウェルネスダイニング・食宅便・ライフミール・ワタミの宅食ダイレクト・Dr.つるかめキッチン・メディミール・筋肉食堂DELI・FIT FOOD HOME・GREEN SPOON"],
            ["冷蔵弁当を地域の配達員が届ける型", "3社", "464〜898円", "ワタミの宅食・コープデリ・おうちコープ"],
            ["冷蔵の作り置きおかずを届ける型", "2社", "848〜1,332円", "ツクリオ・シェフの無添つくりおき"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 白書に掲載した各社の公式料金（税込）を食数で割った値の最小〜最大。冷蔵の配達型（ワタミの宅食・コープデリ・おうちコープ）は配達料込みの価格です。シェフの無添つくりおきは食数あたりの価格を算出していないため、価格帯はツクリオの値です。送料・初回割引は含めていません。各社の確認日は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>に記載しています。</p>
        <SubHeading>冷凍弁当を宅配便で届ける型</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">7〜21食ほどをまとめて冷凍で届け、食べるときに電子レンジで温めます。全国に届くサービスが多く、保存がきく一方で、冷凍庫の空きと送料（当サイトが確認した12社の代表的な地域で1回770〜1,640円）がかかります。</p>
        <SubHeading>冷蔵弁当を地域の配達員が届ける型</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">その日から翌日までに食べるお弁当を、地域の配達員が平日などに毎日届けます。3社とも価格に配達料が含まれており（公式の表記）、ワタミの宅食は手渡しを基本としています。配達できる地域は限られます。消費期限は短く、ワタミの宅食では、ごはん付きの「まごころ御膳」「まごころ小箱」が届いた日の午後10時まで、おかずのみの「まごころおかず」「まごころ手鞠」などが翌日の午後3時までです（<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式のよくある質問</a>・2027年1月1日確認）。</p>
        <SubHeading>冷蔵の作り置きおかずを届ける型</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">数日分のおかずを冷蔵で届け、冷蔵庫で保存して食べます。家族の人数分をまとめて届けるサービスが中心で、1食あたりの価格は他の型より高めです。</p>
        <SectionHeading id="hinshitsu">配食事業者に求められている栄養管理</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ガイドラインは、配食事業者に次のような栄養管理を求めています。宅食を選ぶときに、事業者がどこまで対応しているかを確かめる目安になります。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>エネルギー・たんぱく質・脂質・炭水化物・食塩相当量は、1食あたりの値が事業者の献立作成基準の±20%以内になるよう管理する</li><li>栄養素等調整食（エネルギー・たんぱく質・食塩などを調整した食事）の食塩相当量は、基準を上回らないよう管理する（例: 1食2.0g未満）</li><li>継続的に利用される配食（おおむね週2食以上）や栄養素等調整食・物性等調整食の献立は、管理栄養士または栄養士が作成（監修を含む）する</li><li>注文時に身体状況や食事の状況を確認し、継続利用の際もフォローアップを行う</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10900000/001622055.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">配食事業の栄養管理に関するガイドライン</a> 第5（2027年1月1日確認）。ガイドラインは事業者への推奨で、すべての宅食サービスが従う義務を負うものではありません。</p>
        <SectionHeading id="erabikata">自分に合った宅食を選ぶために確認すること</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">厚生労働省の配食利用者向けパンフレットは、注文時に自分の状況を事業者へ正しく伝えることを勧めています。事業者から聞かれる例として、次のような項目が挙げられています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>一人暮らしかどうか・日常生活で介助が必要か</li><li>要介護認定を受けているか</li><li>この半年で体重が増えたり減ったりしているか</li><li>病気で医師にかかっているか・医師から食事療法を指導されているか</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 厚生労働省 <a href="https://www.mhlw.go.jp/content/10900000/001622052.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">配食利用者向けパンフレット「配食サービスを上手に利用しましょう」</a>（2027年1月1日確認）。食事選びに不安がある場合は、かかりつけ医・歯科医に相談するよう案内しています。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫の空き、毎日受け取れるか、制限食が必要かで、合う型が変わります。料金の比較は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>、高齢の家族向けには<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当の比較</Link>、冷凍庫が小さい場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食とは、調理済みの食事を自宅に継続して届けるサービスです。厚生労働省の定義では冷凍・チルドの弁当やおかずが含まれ、食材やミールキットの宅配は含まれません。届け方は、冷凍の宅配便・冷蔵の手渡し・冷蔵の作り置きの3つが中心です。</p>
        <p className="text-sm mb-6 leading-relaxed">料金や配達地域はサービスごとに異なります。ご利用前に、各社の公式サイトで最新の情報をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食料金白書</Link></li>
            <li><Link href="/articles/mealkit-vs-reitou-bento/" className="text-accent hover:text-accent-dark transition-colors">ミールキットと冷凍弁当の比較</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当の比較</Link></li>
            <li><Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark transition-colors">一人暮らし向け宅配弁当</Link></li>
            <li><Link href="/articles/reitou-bento-mazui/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当はまずい？</Link></li>
            <li><Link href="/articles/souryou-yasui-ranking/" className="text-accent hover:text-accent-dark transition-colors">送料が安い宅配弁当</Link></li>
            <li><Link href="/articles/haishoku-kaigo-hoken/" className="text-accent hover:text-accent-dark transition-colors">配食サービスと介護保険の関係</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/takushoku-1kagetsu-ikura/" className="text-accent hover:text-accent-dark transition-colors">宅食は1ヶ月いくら？</Link></li>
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
