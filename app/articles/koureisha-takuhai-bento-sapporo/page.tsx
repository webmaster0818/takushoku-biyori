import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "札幌市で高齢者向けの宅配弁当を頼むには｜宅配クック123・宅食ライフの配達エリアを10区別に公式で確認";
const ARTICLE_DESCRIPTION =
  "札幌市10区で届く高齢者向け宅配弁当を公式の店舗検索で確認しました。宅配クック123の区ごとの掲載と、宅食ライフ2店舗（東区・豊平区・白石区）の配達エリア、1食の料金、注文の締切、休日をまとめています（2026年12月31日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/koureisha-takuhai-bento-sapporo/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "高齢者 宅配弁当 札幌, 札幌市 宅配弁当 高齢者, 札幌 配食サービス, 宅配クック123 札幌, 宅食ライフ 札幌, 札幌 弁当 宅配 毎日",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-06T00:00:00+09:00",
    modifiedTime: "2026-12-31T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "札幌市で高齢者向けの宅配弁当を届けてくれるのはどこですか？", answer: "公式の店舗検索で札幌市10区すべての掲載を確認できたのは宅配クック123です。宅食ライフは東区（一部除く）・豊平区・白石区に配達する2店舗があります（2026年12月31日確認）。" },
  { question: "札幌市の高齢者向け宅配弁当は1食いくらですか？", answer: "宅配クック123の普通食はおかずのみ577円・ごはん付き685円（税込）で、公式FAQでは費用はお弁当代のみと案内されています。宅食ライフはおかずのみが税込390円〜、ごはん付きが税込450円〜で、価格は店舗により異なります（2026年12月31日確認）。" },
  { question: "ワタミの宅食は札幌市に届きますか？", answer: "ワタミの宅食（冷蔵）の配達エリアのページ一覧に北海道はありませんでした（2026年12月6日確認）。冷凍のワタミの宅食ダイレクトは別のサービスで、料金や送料はワタミの宅食ダイレクトの口コミ記事で扱っています。" },
  { question: "宅食ライフの札幌の店舗は日曜日も届けますか？", answer: "元気弁当店・豊平店とも、休日は三が日・日曜日と公式の店舗ページに書かれています。" },
  { question: "札幌市の配食サービスの補助はありますか？", answer: "市区町村の総合事業などで配食を支援している場合があります。対象や費用は市区町村が定めるため、お住まいの区の地域包括支援センターでご確認ください。" },
];

const sections = [
  { id: "answer", label: "札幌市で届く高齢者向けの宅配弁当" },
  { id: "ku", label: "札幌市10区の配達エリア" },
  { id: "cook123", label: "宅配クック123" },
  { id: "takushokulife", label: "宅食ライフ（札幌市の2店舗）" },
  { id: "reitou", label: "冷凍の宅配弁当という選択肢" },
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
          <span className="text-foreground">札幌市の高齢者向け宅配弁当</span>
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



export default function KoureishaTakuhaiBentoSapporoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-06T00:00:00+09:00",
    dateModified: "2026-12-31T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "札幌市の高齢者向け宅配弁当" },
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
            <time dateTime="2026-12-06">公開: 2026年12月6日</time>
            <time dateTime="2026-12-31">更新: 2026年12月31日（公式サイトで再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて各社の公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            札幌市で高齢の家族に宅配弁当を頼む場合、地域の店舗がお弁当を手渡しで届ける<strong>配食サービス</strong>と、全国に冷凍で送る宅配弁当の2つの選び方があります。
          </p>
          <p className="mb-3">
            この記事では、各社の公式サイトで札幌市への配達エリアを確認できた宅配クック123と宅食ライフについて、料金・注文方法と、区ごとの掲載状況・店舗の休日をまとめました（2026年12月31日確認）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">札幌市の高齢者向け宅配弁当（要点）</p>
          <p className="text-sm leading-relaxed mb-4">宅配クック123の店舗検索（配達可能店舗があるエリアのみ表示）には札幌市の10区すべてが載っていました。宅食ライフは札幌市内に2店舗（元気弁当店＝東区〔一部除く〕、豊平店＝豊平区・白石区）があります。ワタミの宅食は配達エリアの一覧に北海道がありませんでした。</p>
          <ComparisonTable
            headers={["サービス", "配達エリア", "1食の料金（税込）", "注文", "休み"]}
            rows={[
              ["宅配クック123", "10区すべてに掲載（町名による）", "普通食 おかずのみ577円・ごはん付き685円", "1食から。前日17時までに電話・FAX・Web", "正月三が日（土日祝も配達）"],
              ["宅食ライフ", "東区（一部除く）・豊平区・白石区", "おかずのみ390円〜・ごはん付き450円〜", "前日までに店舗へ電話", "日曜日・三が日"],
            ]}
          />
          <p className="text-xs text-warm-gray mb-4">※出典: <a href="https://takuhaicook123.jp/menu" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 お弁当の種類</a>・<a href="https://takuhaicook123.jp/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>、<a href="https://www.takushoku-life.com/menu/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ お弁当メニュー</a>・<a href="https://www.takushoku-life.com/shop/hokkaido.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 北海道の店舗</a>（2026年12月31日確認）。宅配クック123は入会金・配達料がなく、費用はお弁当代のみです。宅食ライフの価格は店舗により異なります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 地域の配食サービスのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>常温または冷蔵で届き、冷凍庫がなくても使える</li><li>店舗のスタッフが届けるので、受け取りの様子がわかる</li><li>1食から頼めるサービスがある</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>同じ区でも町名によって届かない場合がある</li><li>日曜日・三が日が休みの店舗がある</li><li>宅食ライフの店舗がない区がある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">札幌市で届く高齢者向けの宅配弁当</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">高齢者向けの宅配弁当のうち、地域の店舗が毎日届ける配食型で、当サイトが公式サイトで札幌市内の配達エリアを確認できたのは、宅配クック123と宅食ライフの2社です。</p>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123は札幌市の10区すべてが店舗検索に載っており、宅食ライフは東区・豊平区・白石区を配達エリアとする2店舗がありました。冷蔵の宅配弁当で知られるワタミの宅食は、公式の配達エリアのページ一覧に北海道がなく（2026年12月6日確認）、札幌市では同社の冷凍の通販（ワタミの宅食ダイレクト）を検討する形になります。</p>
        <SectionHeading id="ku">札幌市10区の配達エリア</SectionHeading>
        <ComparisonTable
          headers={["区", "宅配クック123（掲載町名数）", "宅食ライフ"]}
          rows={[
            ["中央区", "88町名", "—"],
            ["北区", "131町名", "—"],
            ["東区", "121町名", "元気弁当店（一部除く）"],
            ["白石区", "70町名", "豊平店"],
            ["厚別区", "38町名", "—"],
            ["豊平区", "54町名", "豊平店"],
            ["清田区", "49町名", "—"],
            ["南区", "94町名", "—"],
            ["西区", "81町名", "—"],
            ["手稲区", "71町名", "—"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/search/state?prefecture=%E5%8C%97%E6%B5%B7%E9%81%93" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（北海道）</a>、<a href="https://www.takushoku-life.com/shop/hokkaido.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 北海道の店舗</a>（いずれも2026年12月31日確認）。町名数は、区を選ぶと表示される町名の一覧を当サイトで数えたものです。「—」は公式の店舗ページに配達エリアとして書かれていない区です。宅配クック123は配達可能店舗があるエリアのみを表示する検索ページで、区を選ぶと町名の一覧になります。</p>
        <SectionHeading id="cook123">宅配クック123</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123は高齢者専門の宅配弁当です。2026年12月6日に北海道のページを確認したところ、札幌市の10区のほか、旭川市・小樽市・石狩市・恵庭市・北広島市・苫小牧市・函館市・北斗市・釧路市・北見市・網走市・根室市・登別市なども掲載されていました。</p>
        <p className="text-sm mb-6 leading-relaxed">普通食は1食おかずのみ577円・ごはん付き685円、カロリー・塩分調整食やたんぱく調整食などの制限食はおかずのみ777円・ごはん付き885円です（税込）。1食から頼め、注文とキャンセルは前日17時までに電話・FAX・Webで受け付けています。土日・祝日も配達し、休みは正月三が日です。お弁当は常温で、手渡しで届きます。65歳以上で初めて利用する場合は、普通食1食を無料で試せます。</p>
        <p className="text-sm mb-6 leading-relaxed">区を選ぶと町名の一覧が表示され、町名ごとに担当店舗を確かめられます。同じ区の中でも、掲載のない町名は配達の対象外です。お弁当の種類や口コミは<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/search/state?prefecture=%E5%8C%97%E6%B5%B7%E9%81%93" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（北海道）</a>（2026年12月6日確認）</p>
        <SectionHeading id="takushokulife">宅食ライフ（札幌市の2店舗）</SectionHeading>
        <ComparisonTable
          headers={["店舗", "住所", "配達エリア", "休日", "電話"]}
          rows={[
            ["元気弁当店", "札幌市東区東苗穂9条2丁目17-6", "札幌市東区（一部除く）", "三が日・日曜日", "011-594-8489"],
            ["豊平店", "札幌市豊平区月寒東3条7丁目2-7", "札幌市豊平区・白石区", "三が日・日曜日", "011-887-0147"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/shop/hokkaido.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 北海道の店舗</a>（2026年12月31日確認）。北海道の店舗はこのほか、あさひかわ店・とかち店・紋別店があります。</p>
        <p className="text-sm mb-6 leading-relaxed">注文は前日までに店舗へ電話します。初めての場合は2食まで無料で試食でき、店舗ページに「この地域で無料試食を頼む」の案内があります。2店舗とも日曜日と三が日が休みのため、毎日の食事を任せたい場合は、休みの日の食事を別に用意する必要があります。料金や店舗の休日の傾向は<Link href="/articles/takushoku-life-hyouban/" className="text-accent underline">宅食ライフの評判</Link>で扱っています。</p>
        <SectionHeading id="reitou">冷凍の宅配弁当という選択肢</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">中央区・北区・西区などで宅食ライフの店舗がない場合や、町名が配達エリアから外れていた場合は、全国に冷凍で届く宅配弁当も選べます。冷凍の宅配弁当には、北海道の送料を別に設定しているサービスがあるため（例：わんまいるの冷凍おかずは本州・四国・九州 1,080円、北海道・沖縄 2,645円＝2026年12月6日確認）、送料込みの1食で比べることをおすすめします。送料の比較は<Link href="/articles/souryou-yasui-ranking/" className="text-accent underline">送料が安い宅配弁当</Link>、高齢者向けの冷凍弁当は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>で扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">配食の探し方全体は<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>、市区町村が行う配食の支援については<Link href="/articles/haishoku-kaigo-hoken/" className="text-accent underline">配食サービスと介護保険</Link>をご覧ください。札幌市の制度の内容は、お住まいの区の地域包括支援センターで確認できます。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">札幌市では、宅配クック123の店舗検索に10区すべてが載っており、宅食ライフは東区・豊平区・白石区に配達する2店舗がありました。冷蔵のワタミの宅食は北海道が配達エリアの一覧になく、冷凍の宅配弁当と比べて選ぶ形になります。</p>
        <p className="text-sm mb-6 leading-relaxed">配達エリア・休日は変わることがあります。申し込む前に、各社の公式サイトで住所を入れて最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-life-hyouban/" className="text-accent hover:text-accent-dark transition-colors">宅食ライフの評判</Link></li>
            <li><Link href="/articles/souryou-yasui-ranking/" className="text-accent hover:text-accent-dark transition-colors">送料が安い宅配弁当</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-kyoto/" className="text-accent hover:text-accent-dark transition-colors">京都市の高齢者向け宅配弁当</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-nagoya/" className="text-accent hover:text-accent-dark transition-colors">名古屋市の高齢者向け宅配弁当</Link></li>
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
