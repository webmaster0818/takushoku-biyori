import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "名古屋市で高齢者向けの宅配弁当を頼むには｜ワタミの宅食・宅配クック123の配達エリアを16区別に公式で確認";
const ARTICLE_DESCRIPTION =
  "名古屋市16区で届く高齢者向け宅配弁当を公式の配達エリアで確認しました。ワタミの宅食の区ごとの担当営業所と、宅配クック123の店舗検索の掲載をまとめ、全国配送の冷凍弁当との違いも整理しています（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/koureisha-takuhai-bento-nagoya/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "高齢者 宅配弁当 名古屋, 名古屋市 宅配弁当 高齢者, 名古屋 配食サービス, ワタミの宅食 名古屋, 宅配クック123 名古屋, 名古屋 弁当 宅配 毎日",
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
  { question: "名古屋市で高齢者向けの宅配弁当を毎日届けてくれるのはどこですか？", answer: "公式の配達エリアで名古屋市16区すべての掲載を確認できたのは、ワタミの宅食と宅配クック123です（2026年12月6日確認）。町名によって届かない場合があるため、住所で確かめてください。" },
  { question: "ワタミの宅食は名古屋市のどの営業所が届けますか？", answer: "公式の営業所一覧では、北区・西区は名古屋北営業所、昭和区は名古屋昭和営業所、南区は名古屋南営業所、緑区は名古屋大清水営業所、守山区は愛知尾張旭営業所などが担当です。千種区は3つの営業所が担当エリアに挙げています。" },
  { question: "ワタミの宅食はいつ注文すればいつから届きますか？", answer: "公式の案内では、注文は毎週水曜日締め切りで、翌週から届きます。宅配クック123は、翌日配達の申し込みが前日の17時までです。" },
  { question: "名古屋市の配食サービスの補助はありますか？", answer: "市区町村の総合事業などで配食を支援している場合があります。対象や費用は市区町村が定めるため、お住まいの区のいきいき支援センター（地域包括支援センター）でご確認ください。" },
];

const sections = [
  { id: "answer", label: "名古屋市で毎日届く高齢者向けの宅配弁当" },
  { id: "ku", label: "名古屋市16区の配達エリア" },
  { id: "watami", label: "ワタミの宅食（名古屋市の営業所）" },
  { id: "cook123", label: "宅配クック123" },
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
          <span className="text-foreground">名古屋市の高齢者向け宅配弁当</span>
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



export default function KoureishaTakuhaiBentoNagoyaPage() {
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
      { "@type": "ListItem", position: 3, name: "名古屋市の高齢者向け宅配弁当" },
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
            名古屋市で高齢の家族に宅配弁当を頼む場合、配達スタッフが手渡しで届ける<strong>冷蔵の配食サービス</strong>と、全国に冷凍でまとめて送る宅配弁当の2つの選び方があります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月6日に各社の公式サイトで名古屋市への配達エリアを確認できたワタミの宅食と宅配クック123について、区ごとの担当営業所と掲載状況をまとめました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">名古屋市の高齢者向け宅配弁当（要点）</p>
          <p className="text-sm leading-relaxed mb-4">名古屋市の16区すべてが、ワタミの宅食の愛知県の配送エリア一覧と、宅配クック123の店舗検索（配達可能店舗があるエリアのみ表示）の両方に載っていました。ワタミの宅食は11の営業所が区を分担しています。どちらも町名によって届かない場合があるため、住所での確認が必要です。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 地域の配食サービスのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>冷蔵で毎日届き、冷凍庫がなくても使える</li><li>配達スタッフが手渡しする（不在時の扱いは各社の決まりによる）</li><li>1食から頼めるサービスがある</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>同じ区でも町名によって届かない場合がある</li><li>ワタミの宅食は毎週水曜日締め切りで翌週から届く</li><li>支払い方法・容器の回収は各社・各店舗で違う</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">名古屋市で毎日届く高齢者向けの宅配弁当</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">高齢者向けの宅配弁当には、全国に冷凍で送る通販型と、地域の営業所・店舗が冷蔵で毎日（または指定した曜日に）届ける配食型があります。名古屋市で配食型を探す場合、当サイトが公式の配達エリアで名古屋市の16区すべての掲載を確認できたのは、ワタミの宅食と宅配クック123の2社です。</p>
        <p className="text-sm mb-6 leading-relaxed">どちらも、公式サイトのエリア一覧に名古屋市の16区がすべて載っていました。ただし、ワタミの宅食は「一部、お届けできない地域がございます」と案内しており、宅配クック123は区を選ぶと町名の一覧になる検索です。実際に届くかどうかは、住所（町名）で確かめる必要があります。</p>
        <p className="text-sm mb-6 leading-relaxed">このほか、宅食ライフが名古屋市内に4店舗あります。千種店は千種区・東区、港・中川・中村店は港区・中川区・中村区、守山店は守山区を配達エリアとしています。北区の岡喜・黒川店は配達エリアの欄が「なし」と表記されているため、店舗（052-325-8032）への確認が必要です。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/shop/hokuriku.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 北陸・中部の店舗</a>（2026年12月31日確認）</p>
        <SectionHeading id="ku">名古屋市16区の配達エリア</SectionHeading>
        <ComparisonTable
          headers={["区", "ワタミの宅食（担当営業所）", "宅配クック123（店舗検索）"]}
          rows={[
            ["千種区", "名古屋昭和営業所・名古屋北営業所・名古屋名東営業所", "掲載あり"],
            ["東区", "名古屋北営業所・名古屋名東営業所", "掲載あり"],
            ["北区", "名古屋北営業所", "掲載あり"],
            ["西区", "名古屋北営業所", "掲載あり"],
            ["中村区", "名古屋中川営業所・名古屋中村営業所", "掲載あり"],
            ["中区", "名古屋昭和営業所・名古屋北営業所", "掲載あり"],
            ["昭和区", "名古屋昭和営業所", "掲載あり"],
            ["瑞穂区", "名古屋天白営業所", "掲載あり"],
            ["熱田区", "名古屋みなと営業所", "掲載あり"],
            ["中川区", "愛知あま稲沢営業所・名古屋中川営業所", "掲載あり"],
            ["港区", "名古屋みなと営業所", "掲載あり"],
            ["南区", "名古屋南営業所", "掲載あり"],
            ["守山区", "愛知尾張旭営業所", "掲載あり"],
            ["緑区", "名古屋大清水営業所", "掲載あり"],
            ["名東区", "愛知尾張旭営業所・名古屋名東営業所", "掲載あり"],
            ["天白区", "名古屋天白営業所", "掲載あり"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/contents/watami_area_aichi" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 愛知県の配送エリア・営業所一覧</a>、<a href="https://takuhaicook123.jp/search/state?prefecture=%E6%84%9B%E7%9F%A5%E7%9C%8C" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（愛知県）</a>（いずれも2026年12月6日確認）。営業所は「担当エリア」に区名が書かれているものを当サイトで区ごとに並べ替えました。宅配クック123は配達可能店舗があるエリアのみを表示する検索ページです。</p>
        <p className="text-sm mb-6 leading-relaxed">当サイトで数えたところ、ワタミの宅食で2つ以上の営業所が担当エリアに挙げている区は、千種区（3営業所）・東区・中村区・中区・中川区・名東区の6区でした。同じ区でも町名によって担当の営業所が分かれるため、申し込むときは郵便番号で確認することになります。</p>
        <SectionHeading id="watami">ワタミの宅食（名古屋市の営業所）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食の愛知県のページには、愛知県へ届ける営業所が34か所載っています。このうち名古屋市の区を担当エリアに含む営業所は次の11か所です（所在地が名古屋市外の営業所を含みます）。</p>
        <ComparisonTable
          headers={["営業所", "所在地", "担当エリア（公式表記）"]}
          rows={[
            ["名古屋北営業所", "名古屋市北区西味鋺", "名古屋市西区・千種区・中区・東区・北区"],
            ["名古屋昭和営業所", "名古屋市昭和区福江", "名古屋市昭和区・千種区・中区"],
            ["名古屋名東営業所", "名古屋市名東区勢子坊", "日進市、名古屋市千種区・東区・名東区"],
            ["名古屋中川営業所", "名古屋市中川区横前町", "名古屋市中川区・中村区"],
            ["名古屋中村営業所", "名古屋市中村区稲西町", "名古屋市中村区"],
            ["名古屋みなと営業所", "名古屋市港区高木町", "名古屋市港区・熱田区、弥富市"],
            ["名古屋南営業所", "名古屋市南区氷室町", "名古屋市南区"],
            ["名古屋天白営業所", "名古屋市天白区池場", "愛知郡東郷町、日進市、名古屋市瑞穂区・天白区"],
            ["名古屋大清水営業所", "名古屋市緑区大清水", "豊明市、名古屋市緑区"],
            ["愛知尾張旭営業所", "尾張旭市庄南町", "長久手市、名古屋市守山区・名東区"],
            ["愛知あま稲沢営業所", "あま市篠田", "あま市・愛西市・海部郡蟹江町・海部郡大治町・清須市・津島市、名古屋市中川区"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/contents/watami_area_aichi" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 愛知県の配送エリア</a>（2026年12月6日確認）。表は名古屋市の区を担当エリアに含む11営業所です（名古屋市内に所在する9か所と、尾張旭市・あま市の2か所）。</p>
        <p className="text-sm mb-6 leading-relaxed">届け方は、担当の「まごころスタッフ」が手渡しを基本に毎日届け、不在時は保冷ボックスに入れて届けると案内されています。注文は毎週水曜日締め切りで、翌週から届きます。注文の確認や集金にもまごころスタッフが訪問し、容器はスタッフに返却してリサイクルします。</p>
        <SubHeading>価格（5日間コース・税込）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">愛知県のページに表示されていた1食あたりの価格は、冷蔵のお弁当・お惣菜（まごころシリーズなど7商品）が470円〜790円、4つの惣菜の「好い日の御膳」が450円（ごはん付きは500円）でした（宅配料込み）。ページには「お届け先により商品や価格が異なります」とあり、郵便番号を入れると届けられる商品と正しい価格が表示されます。商品ごとの量や栄養の違いは<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>、口コミは<Link href="/articles/watami-reviews/" className="text-accent underline">ワタミの宅食の口コミ・評判</Link>で扱っています。</p>
        <SectionHeading id="cook123">宅配クック123</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配クック123は高齢者専門の宅配弁当です。公式の店舗検索は「配達可能店舗があるエリアのみ表示」しており、2026年12月6日に愛知県のページを確認したところ、名古屋市の16区すべてが掲載されていました。区を選ぶと町名の一覧になり、町名ごとに担当店舗を確かめられます。</p>
        <p className="text-sm mb-6 leading-relaxed">愛知県では名古屋市のほかに、一宮市・春日井市・豊田市・岡崎市・豊橋市・瀬戸市・日進市・長久手市・豊明市なども掲載されていました。翌日の配達の申し込みは前日の17時までと公式に書かれています。料金・お弁当の種類・1食から頼めるかなどは<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://takuhaicook123.jp/search/state?prefecture=%E6%84%9B%E7%9F%A5%E7%9C%8C" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索（愛知県）</a>（2026年12月6日確認）</p>
        <SectionHeading id="reitou">冷凍の宅配弁当という選択肢</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">毎日の受け取りが難しい場合や、町名が配達エリアから外れていた場合は、全国に冷凍で届く宅配弁当も選べます。冷凍は1回に7〜21食ほどまとめて届くため、冷凍庫の空きが必要です。地域の配食と冷凍弁当の探し方は<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>、高齢者向けの冷凍弁当の比較は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>で扱っています。</p>
        <p className="text-sm mb-6 leading-relaxed">市区町村が行う配食の支援（介護予防・日常生活支援総合事業など）については<Link href="/articles/haishoku-kaigo-hoken/" className="text-accent underline">配食サービスと介護保険</Link>をご覧ください。名古屋市の制度の内容は、お住まいの区の地域包括支援センター（名古屋市では「いきいき支援センター」）で確認できます。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">名古屋市では、ワタミの宅食と宅配クック123の公式の配達エリアに16区すべてが載っていました。ワタミの宅食は区ごとに担当営業所が決まっており（6区は複数の営業所が分担）、宅配クック123は町名で担当店舗を検索できます。</p>
        <p className="text-sm mb-6 leading-relaxed">配達エリア・価格は変わることがあります。申し込む前に、各社の公式サイトで住所を入れて最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・評判</Link></li>
            <li><Link href="/articles/haishoku-kaigo-hoken/" className="text-accent hover:text-accent-dark transition-colors">配食サービスと介護保険</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-kyoto/" className="text-accent hover:text-accent-dark transition-colors">京都市の高齢者向け宅配弁当</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-sapporo/" className="text-accent hover:text-accent-dark transition-colors">札幌市の高齢者向け宅配弁当</Link></li>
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
