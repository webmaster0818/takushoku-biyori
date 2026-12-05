import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "宅配弁当に飽きるのを防ぐには｜メニュー数・入れ替えの頻度・組み合わせ方を3社の公式で確認しました";
const ARTICLE_DESCRIPTION =
  "宅配弁当に飽きないための選び方を、nosh（メニュー数約100種類・主菜85品を当サイトで集計）、ワタミの宅食（日替わり・商品の組み合わせ）、宅配クック123（日替わり・月1回のご馳走の日）の公式情報で整理しました（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/takuhai-bento-akiru/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "宅配弁当 飽きる, 宅食 飽きる, 冷凍弁当 飽きる, 宅配弁当 メニュー数, 宅配弁当 日替わり, 宅食 マンネリ",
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
  { question: "宅配弁当はメニューが多いほうが飽きにくいですか？", answer: "自分で選ぶ型なら、選べる数が多いほど同じメニューを繰り返さずに済みます。noshは公式でメニュー数約100種類と案内しており、当サイトが数えた販売中の主菜は85品でした（2026年12月6日確認）。" },
  { question: "日替わりの宅配弁当でも飽きることはありますか？", answer: "献立を会社が決めるため、自分では選べません。ワタミの宅食は種類の異なる商品を組み合わせて注文でき、宅配クック123は月に1回「ご馳走の日」の特別メニューがあります。" },
  { question: "noshの新メニューはどのくらいの頻度で出ますか？", answer: "公式トップには「毎週メニューが新登場」と書かれています。品ぞろえは週ごとに変わるため、メニュー一覧で最新の内容を確認してください。" },
  { question: "ワタミの宅食で毎日違う商品を頼むと高くなりますか？", answer: "公式の注意書きでは、種類の異なる商品を組み合わせて週5日以上注文すれば通常価格です。曜日を選べるコースで週1〜4日の注文にすると、1食あたり40円高くなります。" },
];

const sections = [
  { id: "answer", label: "宅配弁当に飽きるのを防ぐ3つの見方" },
  { id: "hikaku", label: "3社のメニューの仕組み" },
  { id: "nosh", label: "nosh：自分で選ぶ型（メニュー数）" },
  { id: "watami", label: "ワタミの宅食：日替わり型（商品の組み合わせ）" },
  { id: "cook123", label: "宅配クック123：日替わり型（月1回のご馳走の日）" },
  { id: "kufuu", label: "飽きてきたときに見直すこと" },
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
          <span className="text-foreground">宅配弁当に飽きたとき</span>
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



export default function TakuhaiBentoAkiruPage() {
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
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "宅配弁当に飽きたとき" },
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
            <time dateTime="2026-12-06">公開: 2026年12月6日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて各社の公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            宅配弁当を続けていると、「同じような味が続く」「選ぶのが面倒で同じものばかり頼んでいる」と感じることがあります。飽きやすさは好みの問題でもありますが、サービスごとの<strong>メニューの数と入れ替えの仕組み</strong>には、公式サイトで確かめられる違いがあります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月6日に3社の公式サイトで確認したメニュー数・入れ替えの頻度・組み合わせ方を整理しました。味の良し悪しの評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">宅配弁当に飽きないための見方（要点）</p>
          <p className="text-sm leading-relaxed mb-4">冷凍の宅配弁当で自分でメニューを選ぶ型（nosh）は、メニュー数と新メニューの出方で比べます。noshは公式でメニュー数約100種類・毎週新メニュー登場と案内しており、当サイトがメニュー一覧を数えたところ主菜は90品（うち販売中85品）でした。冷蔵で毎日届く日替わり型（ワタミの宅食・宅配クック123）は献立を会社が決めるため、商品の組み合わせや特別メニューの有無で変化をつけます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 飽きにくくする仕組みの例</p>
              <ul className="space-y-1 list-disc list-inside"><li>メニュー一覧から毎回違うものを選べる（選ぶ型）</li><li>日替わりで献立を考えなくてよい（日替わり型）</li><li>同じ会社の中で別の商品に替えて変化をつけられる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>選ぶ型は、選ぶのが面倒になると同じメニューに偏りやすい</li><li>日替わり型は献立を自分で選べない</li><li>別の商品と同じ献立の日がある場合がある（ワタミの宅食）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">宅配弁当に飽きるのを防ぐ3つの見方</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>メニューを自分で選ぶか、おまかせの日替わりか</strong>：冷凍の宅配弁当は一覧から自分で選ぶ型が多く、冷蔵で毎日届く配食は会社が献立を決める日替わり型が多い</li><li><strong>メニューの数と入れ替えの頻度</strong>：選ぶ型なら、選べる数と新メニューが出る頻度で比べる</li><li><strong>同じ会社の中で替えられるか</strong>：日替わり型なら、別の商品やコースを組み合わせられるか、特別メニューの日があるかを見る</li></ul>
        <p className="text-sm mb-6 leading-relaxed">選ぶ型は数が多いほど変化をつけやすい一方、毎回選ぶ手間がかかります。日替わり型は手間がかからない代わりに、自分で献立を選べません。どちらが続けやすいかは、食べる人が選ぶのを楽しめるかどうかで変わります。</p>
        <SectionHeading id="hikaku">3社のメニューの仕組み</SectionHeading>
        <ComparisonTable
          headers={["サービス", "型", "メニュー数・入れ替え（公式）", "変化のつけ方"]}
          rows={[
            ["nosh（冷凍）", "自分で選ぶ", "メニュー数 約100種類・毎週メニューが新登場（当サイト集計：主菜90品・うち販売中85品）", "一覧から毎回選ぶ。避けたい食材で絞り込める"],
            ["ワタミの宅食（冷蔵）", "日替わり", "商品ごとに日替わりの献立（5日間コースの平均で栄養の基準を管理）", "種類の異なる商品を組み合わせて週5日以上で通常価格"],
            ["宅配クック123（冷蔵）", "日替わり", "季節の食材を使った日替わりメニュー", "月に1回「ご馳走の日」の特別メニュー（価格は変わらない）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://nosh.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh 公式トップ</a>・<a href="https://nosh.jp/menu" target="_blank" rel="noopener noreferrer" className="text-accent underline">nosh メニュー一覧</a>、<a href="https://www.watami-takushoku.co.jp/item/2776" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 まごころおかず</a>・<a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">お弁当・お惣菜 一覧</a>、<a href="https://takuhaicook123.jp/menu/popular" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 普通食</a>（いずれも2026年12月6日確認）。noshの主菜の数は当サイトがメニュー一覧のデータから数えた値です。</p>
        <SectionHeading id="nosh">nosh：自分で選ぶ型（メニュー数）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">noshの公式トップには「メニュー数 約100種類」「あなたの『声』を元に、毎週メニューが新登場」と書かれています。2026年12月6日にメニュー一覧を当サイトで数えたところ、掲載は106品で、そのうち主菜が90品でした。主菜のうち5品は販売停止の表示があり、注文できる主菜は85品です。プレミアムメニューの表示がある主菜は14品でした。</p>
        <p className="text-sm mb-6 leading-relaxed">仮に12食のプランで毎回違う主菜を選ぶと、販売中の85品で7回分（84食）は同じメニューを繰り返さずに済む計算です（当サイトの計算。品ぞろえは毎週変わります）。メニュー一覧には、卵・乳・そば・えび・かになど避けたい食材を選んで絞り込む「食材フィルタ」もあります。</p>
        <p className="text-sm mb-6 leading-relaxed">メニューの選び方は<Link href="/articles/nosh-osusume-menu/" className="text-accent underline">noshのおすすめメニュー</Link>、料金と送料は<Link href="/articles/nosh-ryoukin-souryou/" className="text-accent underline">noshの料金・送料</Link>で扱っています。</p>
        <SectionHeading id="watami">ワタミの宅食：日替わり型（商品の組み合わせ）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食は、担当のまごころスタッフが冷蔵のお弁当・お惣菜を毎日届けるサービスで、献立は日替わりです。商品ページでは、熱量などの栄養の基準を5日間コースの平均で管理していると説明されています。</p>
        <p className="text-sm mb-6 leading-relaxed">公式の注意書きには「種類の異なる『お弁当・お惣菜』を組み合わせて週5日以上のご注文で通常価格」とあり、たとえば主菜2つのまごころダブルと、量の少ないまごころ小箱を曜日で替えることができます。一方で、曜日を選べるコースは週1〜4日の注文だと1食あたり40円高くなります。また、商品ページには「同日の『まごころダブル』と同様の献立の場合がございます」といった注記があり、同じ日の別商品と献立が重なる場合があります。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/item/2776" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 まごころおかず</a>・<a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">お弁当・お惣菜 一覧</a>（2026年12月6日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">商品ごとの量・栄養の違いは<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>で扱っています。</p>
        <SectionHeading id="cook123">宅配クック123：日替わり型（月1回のご馳走の日）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123の普通食は「季節の食材をおいしく調理した日替わりメニュー」と案内されています。さらに「ご馳走の日」として、高級食材や各地域の特産品を使った特別メニューを月に1回、価格を変えずに提供しているとのことです。</p>
        <p className="text-sm mb-6 leading-relaxed">普通食のほかに、幸たんぱく食・健康ボリューム食・やわらか食などのお弁当の種類があり、体の状態に合わせて種類を替えることもできます。料金と注文の仕組みは<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/menu/popular" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 普通食</a>（2026年12月6日確認）</p>
        <SectionHeading id="kufuu">飽きてきたときに見直すこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>選ぶ型なら、選び方を変える</strong>：いつも同じメニューに偏っていないか、メニュー一覧の新しいメニューや食材の絞り込みを使って見直す</li><li><strong>日替わり型なら、商品を替える</strong>：同じ会社の別の商品・コースを曜日で組み合わせる</li><li><strong>型の違うサービスを併用する</strong>：平日は冷蔵の日替わり、週末は冷凍で選ぶ、のように分ける（冷凍庫の空きと送料を確認）</li><li><strong>量が合っているかも確かめる</strong>：食べ残しが続く場合は、飽きではなく量が多い可能性もあります。<Link href="/articles/koureisha-shokujiryou/" className="text-accent underline">高齢者の食事量と宅配弁当</Link>で1食の量を比べています</li></ul>
        <p className="text-sm mb-6 leading-relaxed">味の傾向が合わないと感じる場合の見直し方は<Link href="/articles/reitou-bento-mazui/" className="text-accent underline">冷凍弁当がまずいと感じたとき</Link>、お試しで複数のサービスを比べる方法は<Link href="/articles/otameshi-set-osusume/" className="text-accent underline">お試しセットのおすすめ</Link>をご覧ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配弁当の飽きにくさは、メニューを自分で選ぶ型か日替わり型かで見るところが変わります。選ぶ型のnoshはメニュー数約100種類・毎週新メニュー（販売中の主菜85品・当サイト集計）、日替わり型のワタミの宅食は商品の組み合わせ、宅配クック123は月1回のご馳走の日が変化のつけ方です。</p>
        <p className="text-sm mb-6 leading-relaxed">メニュー数や価格は変わることがあります。申し込む前に、各社の公式サイトで最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/nosh-osusume-menu/" className="text-accent hover:text-accent-dark transition-colors">noshのおすすめメニュー</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/reitou-bento-mazui/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当がまずいと感じたとき</Link></li>
            <li><Link href="/articles/otameshi-set-osusume/" className="text-accent hover:text-accent-dark transition-colors">お試しセットのおすすめ</Link></li>
            <li><Link href="/articles/koureisha-shokujiryou/" className="text-accent hover:text-accent-dark transition-colors">高齢者の食事量と宅配弁当</Link></li>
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
