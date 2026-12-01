import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "三ツ星ファームの会員ランクは5段階｜条件の購入金額・特典クーポン・何回で上がるかを計算【2026年12月】";
const ARTICLE_DESCRIPTION =
  "三ツ星ファームの会員ランク制度を公式で確認。過去12ヶ月の購入金額（税込）で1つ星〜5つ星が毎月1日に決まり、毎月100〜500円OFFのクーポンが届きます。各ランクに何回の受け取りで届くかを当サイトで計算しました（2026年12月2日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/mitsuboshi-rank/";
const OFFICIAL_URL = "https://mitsuboshifarm.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "三ツ星ファーム ランク, 三ツ星ファーム 会員ランク, 三ツ星ファーム ランク 特典, 三ツ星ファーム ランククーポン, 三ツ星ファーム 5つ星",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-02T00:00:00+09:00",
    modifiedTime: "2026-12-02T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "三ツ星ファームの会員ランクはいつ決まりますか？", answer: "過去12ヶ月以内の累計購入金額（税込）によって、毎月1日に確定します。" },
  { question: "ランクのクーポンはいつ届きますか？", answer: "ランク別の特別クーポンは、メルマガを購読している人に毎月5日に案内されます。マイページの「配信メール設定」で、クーポン等のメールを「希望する」にしておく必要があります。" },
  { question: "5つ星になるにはいくら購入すればよいですか？", answer: "過去12ヶ月間の購入金額（税込）が200,000円以上で5つ星です。定期購入の21食コース（1回14,918円）なら、14回の受け取りで届きます（当サイト計算・送料別）。" },
  { question: "キャンセルや返品をするとランクはどうなりますか？", answer: "キャンセル・返品した金額は、翌月以降の購入金額の集計で差し引かれます。" },
  { question: "自分のランクはどこで確認できますか？", answer: "公式サイトにログインし、メニューからマイページを開くと「会員ランク」の欄で確認できます。" },
];

const sections = [
  { id: "answer", label: "三ツ星ファームの会員ランクの条件と特典" },
  { id: "hantei", label: "ランクの決まり方と確認方法" },
  { id: "kaisu", label: "各ランクに何回の受け取りで届くか" },
  { id: "hindo", label: "受け取りの頻度別の到達ランク" },
  { id: "wari", label: "クーポンは購入額の何％にあたるか" },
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
          <span className="text-foreground">三ツ星ファームの会員ランク</span>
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


export default function MitsuboshiRankPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-02T00:00:00+09:00",
    dateModified: "2026-12-02T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "三ツ星ファームの会員ランク" },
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
            <time dateTime="2026-12-02">公開: 2026年12月2日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷凍弁当の<strong>三ツ星ファーム</strong>には、<strong>過去12ヶ月間の購入金額（税込）で決まる5段階の会員ランク</strong>があります。ランクは毎月1日に決まり、ランクに応じて<strong>毎月1回、100円〜500円OFFの特別クーポン</strong>が案内されます。
          </p>
          <p className="mb-3">
            この記事では、公式の「会員ランク制度」ページを2026年12月2日に確認し、ランクごとの条件と特典を整理しました。あわせて、公式トップに掲載されている定期購入の価格をもとに、各ランクに何回の受け取りで届くか、クーポンが購入額の何％にあたるかを当サイトで計算しています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">三ツ星ファームの会員ランク（要点）</p>
          <p className="text-sm leading-relaxed mb-4">1つ星（1円以上）・2つ星（30,000円以上）・3つ星（80,000円以上）・4つ星（120,000円以上）・5つ星（200,000円以上）の5段階で、毎月1回の特別クーポンは100円・200円・300円・400円・500円OFFです。購入金額は過去12ヶ月間の総額（税込）で、毎月1日に判定されます。クーポンはメルマガ購読者に毎月5日に案内されるため、マイページの配信メール設定で「希望する」にしておく必要があります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ ランク制度で便利な点</p>
              <ul className="space-y-1 list-disc list-inside"><li>1回でも購入すれば1つ星になり、毎月100円OFFのクーポンの対象になる</li><li>ランクはマイページでいつでも確認できる</li><li>21食コースを月1回受け取ると、12か月で4つ星に届く（当サイト計算）</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>クーポンはメルマガ購読者だけに案内される</li><li>キャンセル・返品した分は、翌月以降の集計で差し引かれる</li><li>特典内容は予告なく変わることがある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">三ツ星ファーム 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">三ツ星ファームの会員ランクの条件と特典</SectionHeading>
        <ComparisonTable
          headers={["ランク", "条件（過去12ヶ月間の購入金額・税込）", "特典（毎月1回の特別クーポン）"]}
          rows={[
            ["1つ星", "1円以上", "100円OFFクーポン"],
            ["2つ星", "30,000円以上", "200円OFFクーポン"],
            ["3つ星", "80,000円以上", "300円OFFクーポン"],
            ["4つ星", "120,000円以上", "400円OFFクーポン"],
            ["5つ星", "200,000円以上", "500円OFFクーポン"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://mitsuboshifarm.jp/page/rank/" target="_blank" rel="noopener noreferrer" className="text-accent underline">会員ランク制度</a>（2026年12月2日確認）。ランク条件とクーポン額は公式ページ内の画像に記載されている内容です。公式は「ランク特典内容は予告なく変更となる場合がございます」としています。</p>
        <p className="text-sm mb-6 leading-relaxed">条件の「購入金額」は、公式の表記では過去12ヶ月間の総額（税込）です。送料が購入金額に含まれるかどうかは、ランク制度のページには書かれていません。そのため、この記事の計算は商品代金だけで行っています。</p>
        <p className="text-sm mb-6 leading-relaxed">クーポンの使い方（使える最低購入額や有効期限など）も、ランク制度のページには記載がありません。届いたクーポンの案内メールで条件をご確認ください。</p>
        <SectionHeading id="hantei">ランクの決まり方と確認方法</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お客様の過去12ヶ月以内の累計購入金額によって、毎月1日にランクが確定する</li><li>集計の対象は、注文商品が確定したもの</li><li>キャンセル・返品した場合は、翌月以降の購入金額の集計でその金額が差し引かれる</li><li>ランク別の特別クーポンは、メルマガを購読している人に毎月5日に案内される</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://mitsuboshifarm.jp/page/rank/" target="_blank" rel="noopener noreferrer" className="text-accent underline">会員ランク制度</a>の注意事項（2026年12月2日確認）。</p>
        <SubHeading>自分のランクを確かめる手順</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">公式サイトにログインし、メニュー（ハンバーガーメニュー）からマイページを開くと「会員ランク」の欄で現在のランクを確認できます。クーポンの案内を受け取るには、マイページの「配信メール設定」で、お得なクーポン等のメール設定を「希望する」にして登録します。</p>
        <p className="text-sm mb-6 leading-relaxed">アプリからの注文やクーポンの登録は<Link href="/articles/mitsuboshi-app/" className="text-accent underline">三ツ星ファームのアプリ</Link>で扱っています。</p>
        <SectionHeading id="kaisu">各ランクに何回の受け取りで届くか</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">定期購入（よりどりプラン）の1回の支払金額をもとに、各ランクの条件額に届く受け取り回数を計算しました。過去12ヶ月間の合計で判定されるため、この回数を12か月以内に受け取ることが前提です。</p>
        <ComparisonTable
          headers={["ランク", "7食コース（1回6,485円）", "14食コース（1回11,458円）", "21食コース（1回14,918円）"]}
          rows={[
            ["2つ星（30,000円以上）", "5回（32,425円）", "3回（34,374円）", "3回（44,754円）"],
            ["3つ星（80,000円以上）", "13回（84,305円）", "7回（80,206円）", "6回（89,508円）"],
            ["4つ星（120,000円以上）", "19回（123,215円）", "11回（126,038円）", "9回（134,262円）"],
            ["5つ星（200,000円以上）", "31回（201,035円）", "18回（206,244円）", "14回（208,852円）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 公式トップの定期購入の各回の支払金額（税込・送料別・2026年12月2日確認）×回数。送料・単品購入・割引は含めていません。かっこ内はその回数での商品代金の合計です。</p>
        <p className="text-sm mb-6 leading-relaxed">21食コースは、2回の受け取りで29,836円となり、2つ星の条件（30,000円）に164円届きません。同じく8回では119,344円で、4つ星の条件（120,000円）に656円足りません。条件の直前にいる場合は、単品を1つ足すかどうかでランクが変わることがあります（送料が集計に含まれるかは公式に記載がありません）。</p>
        <SectionHeading id="hindo">受け取りの頻度別の到達ランク</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">同じコースを12か月続けた場合に、どのランクになるかを受け取りの頻度別に計算しました。クーポン額は、そのランクを12か月保った場合の合計です。</p>
        <ComparisonTable
          headers={["受け取りの頻度", "コース", "12か月の購入金額", "到達ランク", "クーポン（12か月分）"]}
          rows={[
            ["月1回（12か月で12回）", "7食コース", "77,820円", "2つ星", "200円OFF×12回＝2,400円"],
            ["月1回（12か月で12回）", "14食コース", "137,496円", "4つ星", "400円OFF×12回＝4,800円"],
            ["月1回（12か月で12回）", "21食コース", "179,016円", "4つ星", "400円OFF×12回＝4,800円"],
            ["2週間に1回（12か月で26回）", "7食コース", "168,610円", "4つ星", "400円OFF×12回＝4,800円"],
            ["2週間に1回（12か月で26回）", "14食コース", "297,908円", "5つ星", "500円OFF×12回＝6,000円"],
            ["2週間に1回（12か月で26回）", "21食コース", "387,868円", "5つ星", "500円OFF×12回＝6,000円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 公式トップの定期購入の支払金額（税込・送料別・2026年12月2日確認）×回数。実際のお届け周期は申し込み時にご確認ください。ランクは毎月1日に過去12ヶ月分で判定されるため、利用を始めてからしばらくは低いランクから始まります。</p>
        <SectionHeading id="wari">クーポンは購入額の何％にあたるか</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">各ランクの条件額ちょうどを12か月で購入し、そのランクのクーポンを12回受け取って使った場合に、クーポンの合計が購入額の何％にあたるかを計算しました。</p>
        <ComparisonTable
          headers={["ランク", "条件額（12か月）", "毎月のクーポン", "12か月分の合計", "購入額に対する割合"]}
          rows={[
            ["2つ星", "30,000円", "200円", "2,400円", "8.0%"],
            ["3つ星", "80,000円", "300円", "3,600円", "4.5%"],
            ["4つ星", "120,000円", "400円", "4,800円", "4.0%"],
            ["5つ星", "200,000円", "500円", "6,000円", "3.0%"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 公式の会員ランク制度の条件額とクーポン額から算出。クーポンを毎月使い切った場合の上限の目安です。</p>
        <p className="text-sm mb-6 leading-relaxed">割合が最も高いのは2つ星（30,000円以上で12か月2,400円＝8.0%）で、ランクが上がるほど割合は下がります。会員ランクの特典は、購入額に比例する割引というより、続けて利用している人への毎月の固定額のクーポンと考えると実態に近いといえます。</p>
        <p className="text-sm mb-6 leading-relaxed">初回の割引やその他のクーポンは<Link href="/articles/mitsuboshi-coupon/" className="text-accent underline">三ツ星ファームのクーポン・キャンペーン</Link>、料金や解約の条件は<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent underline">三ツ星ファームの口コミ・評判</Link>、人気のメニューは<Link href="/articles/mitsuboshi-osusume-menu/" className="text-accent underline">三ツ星ファームのおすすめメニュー</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">三ツ星ファームの会員ランクは、過去12ヶ月間の購入金額（税込）で決まる1つ星〜5つ星の5段階です。毎月1日に判定され、ランクに応じて毎月100円〜500円OFFのクーポンがメルマガ購読者に案内されます。</p>
        <p className="text-sm mb-6 leading-relaxed">当サイトの計算では、21食コースを月1回受け取ると12か月で4つ星、2週間に1回なら5つ星に届きます。ランクの条件や特典は変わることがあります。ご利用前に、公式サイトの「会員ランク制度」で最新の内容をご確認ください。</p>

        <OfficialButton>三ツ星ファーム 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの口コミ・評判</Link></li>
            <li><Link href="/articles/mitsuboshi-coupon/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのクーポン・キャンペーン</Link></li>
            <li><Link href="/articles/mitsuboshi-app/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのアプリ</Link></li>
            <li><Link href="/articles/mitsuboshi-osusume-menu/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのおすすめメニュー</Link></li>
            <li><Link href="/articles/mitsuboshi-tenkabutsu/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの添加物</Link></li>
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
