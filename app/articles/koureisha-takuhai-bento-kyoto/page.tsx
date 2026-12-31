import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "京都市で高齢者向けの宅配弁当を頼むには｜ワタミの宅食・宅配クック123の配達エリアを11区別に公式で確認";
const ARTICLE_DESCRIPTION =
  "京都市11区で毎日届く高齢者向け宅配弁当を公式の配達エリアで確認しました。ワタミの宅食・宅配クック123・宅食ライフの担当営業所と店舗を区ごとにまとめ、1食の料金と注文方法も整理しています（2026年12月31日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/koureisha-takuhai-bento-kyoto/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "高齢者 宅配弁当 京都, 京都市 宅配弁当 高齢者, 京都 配食サービス, ワタミの宅食 京都, 宅配クック123 京都, 京都 弁当 宅配 毎日",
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
  { question: "京都市で高齢者向けの宅配弁当を毎日届けてくれるのはどこですか？", answer: "公式の配達エリアで京都市11区すべての掲載を確認できたのは、ワタミの宅食と宅配クック123です。宅食ライフは北区・上京区・左京区・中京区・右京区に配達する3店舗があります（2026年12月31日確認）。町名によって届かない場合があるため、住所で確かめてください。" },
  { question: "ワタミの宅食は京都市のどの営業所が届けますか？", answer: "公式の営業所一覧では、北区・上京区は京都北営業所、左京区は京都左京営業所、中京区・下京区・南区は京都東山営業所などが担当です。伏見区は京都宇治・山科・伏見の3営業所が担当エリアに挙げています。" },
  { question: "不在のときはどうなりますか？", answer: "ワタミの宅食は、不在時は保冷ボックスに入れて届けると案内しています。宅配クック123は、事前に打ち合わせをすれば不在でも配達できると公式FAQで案内しています。" },
  { question: "京都市の高齢者向け宅配弁当は1食いくらですか？", answer: "ワタミの宅食は5日間コースで1食470〜790円（宅配料込み）、宅配クック123の普通食はおかずのみ577円・ごはん付き685円、宅食ライフはおかずのみ390円〜・ごはん付き450円〜です（いずれも税込・2026年12月31日確認）。" },
  { question: "京都市の配食サービスの補助はありますか？", answer: "市区町村の総合事業などで配食を支援している場合があります。対象や費用は市区町村が定めるため、お住まいの区の地域包括支援センターでご確認ください。" },
];

const sections = [
  { id: "answer", label: "京都市で毎日届く高齢者向けの宅配弁当" },
  { id: "ku", label: "京都市11区の配達エリア" },
  { id: "watami", label: "ワタミの宅食（京都府の営業所）" },
  { id: "cook123", label: "宅配クック123" },
  { id: "takushokulife", label: "宅食ライフ（京都市の3店舗）" },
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
          <span className="text-foreground">京都市の高齢者向け宅配弁当</span>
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



export default function KoureishaTakuhaiBentoKyotoPage() {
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
      { "@type": "ListItem", position: 3, name: "京都市の高齢者向け宅配弁当" },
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
            京都市で高齢の家族に宅配弁当を頼む場合、手渡しで安否確認も兼ねたいなら、地域の営業所・店舗から毎日届ける<strong>冷蔵（常温）の配食サービス</strong>が候補になります。
          </p>
          <p className="mb-3">
            この記事では、各社の公式サイトで京都市内の配達エリアを確認できたワタミの宅食・宅配クック123・宅食ライフについて、料金・注文方法と、区ごとの担当営業所・店舗をまとめました（2026年12月31日確認）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">京都市の高齢者向け宅配弁当（要点）</p>
          <p className="text-sm leading-relaxed mb-4">京都市の11区すべてが、ワタミの宅食の配送エリア一覧と、宅配クック123の店舗検索（配達可能店舗があるエリアのみ表示）の両方に載っています。宅食ライフは北区・上京区・左京区・中京区・右京区に配達する3店舗があります。いずれも「一部お届けできない地域」があるため、住所（町名）で最終確認が必要です。</p>
          <ComparisonTable
            headers={["サービス", "配達エリア", "1食の料金（税込）", "注文", "休み・不在時"]}
            rows={[
              ["ワタミの宅食", "11区すべて（一部地域を除く）", "5日間コース 470〜790円（宅配料込み）", "週単位。水曜締切で翌週から", "不在時は保冷ボックス"],
              ["宅配クック123", "11区すべてに掲載（町名による）", "普通食 おかずのみ577円・ごはん付き685円", "1食から。前日17時までに電話・FAX・Web", "正月三が日が休み（土日祝も配達）"],
              ["宅食ライフ", "北・上京・左京・中京・右京区（一部除く）", "おかずのみ390円〜・ごはん付き450円〜", "前日までに店舗へ電話", "店舗により日曜日・三が日が休み"],
            ]}
          />
          <p className="text-xs text-warm-gray mb-4">※出典: <a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 お弁当・お惣菜 一覧</a>、<a href="https://takuhaicook123.jp/menu" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 お弁当の種類</a>・<a href="https://takuhaicook123.jp/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>、<a href="https://www.takushoku-life.com/menu/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ お弁当メニュー</a>・<a href="https://www.takushoku-life.com/shop/kansai.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 関西の店舗</a>（2026年12月31日確認）。宅配クック123は入会金・配達料がなく、費用はお弁当代のみです。宅食ライフの価格は店舗により異なります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 地域の配食サービスのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>常温または冷蔵で毎日届き、冷凍庫がなくても使える</li><li>配達スタッフが手渡しする（不在時の扱いは各社の決まりによる）</li><li>1食から頼めるサービスがある</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>同じ区でも町名によって届かない場合がある</li><li>土日祝日は休みのコース・店舗がある</li><li>支払い方法・容器の回収は各社・各店舗で違う</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">京都市で毎日届く高齢者向けの宅配弁当</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">高齢者向けの宅配弁当には、全国に冷凍で送る通販型と、地域の営業所・店舗が毎日（または指定した曜日に）届ける配食型があります。京都市で配食型を探す場合、当サイトが公式の配達エリアで京都市内の掲載を確認できたのは、ワタミの宅食・宅配クック123・宅食ライフの3社です。</p>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食と宅配クック123は、公式サイトのエリア一覧に京都市の11区がすべて載っています。宅食ライフは、北区・上京区・左京区・中京区・右京区を配達エリアとする3店舗があります。ただし、ワタミの宅食は「一部、お届けできない地域がございます」、宅配クック123は町名単位の検索になっており、実際に届くかは住所で確かめる必要があります。</p>
        <SectionHeading id="ku">京都市11区の配達エリア</SectionHeading>
        <ComparisonTable
          headers={["区", "ワタミの宅食（担当営業所）", "宅配クック123（掲載町名数）", "宅食ライフ"]}
          rows={[
            ["北区", "京都北営業所", "359町名", "かのん店（一部除く）"],
            ["上京区", "京都北営業所", "654町名", "かのん店"],
            ["左京区", "京都左京営業所", "493町名", "京都三条店（一部除く）"],
            ["中京区", "京都東山営業所", "549町名", "かのん店・京都三条店"],
            ["東山区", "京都左京営業所・京都東山営業所", "213町名", "—"],
            ["山科区", "京都山科営業所", "288町名", "—"],
            ["下京区", "京都東山営業所", "592町名", "—"],
            ["南区", "京都東山営業所", "257町名", "—"],
            ["右京区", "京都右京営業所・京都西京営業所", "453町名", "右京店・かのん店（いずれも一部除く）"],
            ["西京区", "京都西京営業所", "254町名", "—"],
            ["伏見区", "京都宇治営業所・京都山科営業所・京都伏見営業所", "604町名", "—"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/contents/watami_area_kyoto" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 京都府の配送エリア・営業所一覧</a>、<a href="https://takuhaicook123.jp/search/state?prefecture=%E4%BA%AC%E9%83%BD%E5%BA%9C" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（京都府）</a>、<a href="https://www.takushoku-life.com/shop/kansai.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 関西の店舗</a>（いずれも2026年12月31日確認）。町名数は、宅配クック123で区を選ぶと表示される町名の一覧を当サイトで数えたものです。「—」は宅食ライフの店舗ページに配達エリアとして書かれていない区です。営業所は「担当エリア」に区名が書かれているものを当サイトで区ごとに並べ替えました。宅配クック123は配達可能店舗があるエリアのみを表示する検索ページです。</p>
        <SectionHeading id="watami">ワタミの宅食（京都府の営業所）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食の京都府のページには、京都府内14か所と、府外から京都府にも届ける2か所（大阪枚方営業所＝八幡市、奈良北営業所＝相楽郡精華町・木津川市）の営業所が載っています。京都市内の営業所の所在地は次のとおりです。</p>
        <ComparisonTable
          headers={["営業所", "所在地", "担当エリア（公式表記）"]}
          rows={[
            ["京都北営業所", "京都市北区紫竹西栗栖町", "京都市上京区、京都市北区"],
            ["京都左京営業所", "京都市左京区一乗寺里ノ西町", "京都市左京区、京都市東山区"],
            ["京都東山営業所", "京都市南区吉祥院嶋野間詰町", "京都市下京区・中京区・東山区・南区、向日市、長岡京市"],
            ["京都山科営業所", "京都市山科区勧修寺東堂田町", "宇治市、京都市山科区、京都市伏見区"],
            ["京都伏見営業所", "京都市伏見区下鳥羽西芹川町", "京都市伏見区、八幡市"],
            ["京都右京営業所", "京都市西京区上桂今井町", "京都市右京区"],
            ["京都西京営業所", "京都市西京区上桂今井町", "京都市右京区、京都市西京区、向日市"],
            ["京都南営業所", "京都市伏見区久我西出町", "乙訓郡大山崎町、向日市、長岡京市"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">届け方は、担当の「まごころスタッフ」が手渡しし、不在時は保冷ボックスに入れて届けると案内されています。注文の確認や集金にもまごころスタッフが訪問し、容器はスタッフに返却してリサイクルします。</p>
        <SubHeading>価格（5日間コース・税込）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">お弁当・お惣菜の一覧ページでは、5日間コースの1食あたりが470円〜790円（7商品）と表示されています（2026年12月31日確認・宅配料込み）。商品ごとの量や栄養の違いは<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>、口コミは<Link href="/articles/watami-reviews/" className="text-accent underline">ワタミの宅食の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/contents/watami_area_kyoto" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 京都府の配送エリア</a>・<a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">お弁当・お惣菜 一覧</a>（2026年12月31日確認）</p>
        <SectionHeading id="cook123">宅配クック123</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123は高齢者専門の宅配弁当で、公式の店舗検索は「配達可能店舗があるエリアのみ表示」しています。2026年12月6日に京都府のページを確認したところ、京都市の11区すべてが掲載されていました。区を選ぶと町名の一覧になり、町名ごとに担当店舗を確かめられます。</p>
        <p className="text-sm mb-6 leading-relaxed">普通食は1食おかずのみ577円・ごはん付き685円、カロリー・塩分調整食やたんぱく調整食などの制限食はおかずのみ777円・ごはん付き885円です（税込）。1食から頼め、注文とキャンセルは前日17時までに電話・FAX・Webで受け付けています。土日・祝日も配達し、休みは正月三が日です。65歳以上で初めて利用する場合は、普通食1食を無料で試せます。</p>
        <p className="text-sm mb-6 leading-relaxed">京都府では京都市のほかに、綾部市・宇治市・亀岡市・木津川市・城陽市・長岡京市・舞鶴市・向日市・相楽郡精華町・乙訓郡大山崎町なども掲載されていました。お弁当の種類や口コミは<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/search/state?prefecture=%E4%BA%AC%E9%83%BD%E5%BA%9C" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（京都府）</a>（2026年12月6日確認）</p>
        <SectionHeading id="takushokulife">宅食ライフ（京都市の3店舗）</SectionHeading>
        <ComparisonTable
          headers={["店舗", "住所", "配達エリア", "休日", "電話"]}
          rows={[
            ["右京店", "京都市中京区西ノ京大炊御門町1-4", "右京区（一部除く）", "三が日・日曜日", "075-466-2515"],
            ["かのん店", "京都市北区衣笠総門町34", "中京区、上京区、北区（一部除く）、右京区（一部除く）", "なし", "075-366-3061"],
            ["京都三条店", "京都市左京区難波町223-5", "中京区、左京区（一部除く）", "日曜日・三が日", "075-585-4630"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">宅食ライフは店舗ごとに配達エリアと休日が決まっています。料金はおかずのみが税込390円〜、ごはん付きが税込450円〜で、注文は前日までに店舗へ電話します。初めての場合は2食まで無料で試食できます。お弁当の種類や全国の店舗の休日は<Link href="/articles/takushoku-life-hyouban/" className="text-accent underline">宅食ライフの評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/shop/kansai.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 関西の店舗</a>・<a href="https://www.takushoku-life.com/menu/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ お弁当メニュー</a>（2026年12月31日確認）</p>
        <SectionHeading id="reitou">冷凍の宅配弁当という選択肢</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">毎日の受け取りが難しい場合や、町名が配達エリアから外れていた場合は、全国に冷凍で届く宅配弁当も選べます。冷凍は1回に7〜21食ほどまとめて届くため、冷凍庫の空きが必要です。地域の配食と冷凍弁当の探し方は<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>、高齢者向けの冷凍弁当の比較は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>で扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">市区町村が行う配食の支援（介護予防・日常生活支援総合事業など）については<Link href="/articles/haishoku-kaigo-hoken/" className="text-accent underline">配食サービスと介護保険</Link>をご覧ください。京都市の制度の内容は、お住まいの区の地域包括支援センターで確認できます。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">京都市では、ワタミの宅食と宅配クック123の公式の配達エリアに11区すべてが載っていました。ワタミの宅食は区ごとに担当営業所が決まっており、宅配クック123は町名で担当店舗を検索できます。宅食ライフは北区・上京区・左京区・中京区・右京区に配達する3店舗があります。</p>
        <p className="text-sm mb-6 leading-relaxed">配達エリア・価格は変わることがあります。申し込む前に、各社の公式サイトで住所を入れて最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/haishoku-kaigo-hoken/" className="text-accent hover:text-accent-dark transition-colors">配食サービスと介護保険</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-sapporo/" className="text-accent hover:text-accent-dark transition-colors">札幌市の高齢者向け宅配弁当</Link></li>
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
