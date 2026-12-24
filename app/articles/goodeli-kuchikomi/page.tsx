import type { Metadata } from "next";
import Link from "next/link";
import ServiceCapture from "@/components/ServiceCapture";

/*
  goodeli（グーデリ）の受け皿ページ。
  ⚠️ 作った理由: GSCで「グーデリ」20表示・平均5.6位・0クリックが
     /articles/gofood-kuchikomi/（GOFOOD＝同じゴーフード株式会社の、2025-06-30終了の低糖質弁当）に着地していた。
     ⚠️ 2026-11-09 訂正: 当初「別会社」としていたが、両サイトの特商法表記で販売業者はともにゴーフード株式会社。
     goodeli.jp を確認して別サービスと確定したため、専用の受け皿を新設する。
  ⚠️ 数値は 2026-09-06 に公式（goodeli.jp）で確認したもののみ。
     当サイトは実食レビュー未実施・出典付きの口コミも未収集のため、
     「口コミが多い」等の書き方はしない。無いものは無いと書く。
*/

const ARTICLE_TITLE =
  "goodeli(グーデリ)とは？料金・送料・GOFOOD(ゴーフード)との違いを公式情報で整理";
const ARTICLE_DESCRIPTION =
  "goodeli(グーデリ)は主菜＋副菜が入った冷凍宅配食です。14食1食896円・21食1食842円（税込）、送料1,100円（北海道・沖縄2,750円）を公式で確認しました。名前が似ているGOFOOD(ゴーフード)とは別サービスです。両者の違いと、申し込み前に確認したい解約条件をまとめます。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/goodeli-kuchikomi/";
const CHECKED = "2026年9月6日";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "goodeli, グーデリ, グーデリ 料金, グーデリ 送料, グーデリ 解約, goodeli 口コミ, グーデリ ゴーフード 違い, 冷凍宅配弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-09-06T00:00:00+09:00",
    modifiedTime: "2026-12-24T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "goodeli（グーデリ）とGOFOOD（ゴーフード）は同じサービスですか？",
    answer:
      "別のサービス（ブランド）ですが、販売業者はどちらもゴーフード株式会社です（両サイトの特定商取引法に基づく表記・2026年11月9日確認）。goodeliは主菜に副菜が付く冷凍宅配食で、GOFOOD（ゴーフード）は全メニュー糖質20g以下を掲げていた低糖質の冷凍弁当です。価格体系も異なります（GOFOODは公式お知らせで2025年6月30日のサービス終了を告知済み）。名前が似ているため検索時に混同されやすいので、公式サイトのドメインで見分けてください。",
  },
  {
    question: "goodeliの料金はいくらですか？",
    answer:
      "公式サイトの表示では、14食セットが1食830円（税抜）／896円（税込）、21食セットが1食780円（税抜）／842円（税込）です。金額の例として「14食コース（弁当10食・ソース4食の場合）1回目11,548円（税込）＋送料」と記載されています（2026年9月6日 公式サイト確認）。",
  },
  {
    question: "goodeliの送料はいくらですか？",
    answer:
      "通常地域が1,100円（税込）、北海道・沖縄が2,750円（税込）です。1食あたりの実質負担は、この送料を食数で割って足したうえで比較してください（2026年9月6日 公式サイト確認）。",
  },
  {
    question: "goodeliは解約できますか？",
    answer:
      "公式サイトには「初回購入分は解約・キャンセル受付不可」「2回目以降は次回出荷予定日の6日前までに停止・解約が可能」と記載されています。初回だけは止められない点が、他社と比べて注意が必要なところです（2026年9月6日 公式サイト確認）。",
  },
  {
    question: "goodeliの弁当の栄養基準は？",
    answer:
      "公式サイトによると、弁当シリーズは1食あたりたんぱく質14g以上・糖質30g以下・350kcal以下を基準としています。冷凍にはCAS凍結を採用していると記載されています（2026年9月6日 公式サイト確認）。",
  },
  {
    question: "goodeliの口コミ・評判はどうですか？",
    answer:
      "当サイトでは、出典を確認できるgoodeliの口コミを現在掲載しておりません。編集部による実食レビューも実施していないため、味や満足度についての評価は掲載していません。確認できた事実のみを掲載する方針のため、出典を確認できる口コミが得られた時点で本ページに追記します。",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: ARTICLE_TITLE,
      description: ARTICLE_DESCRIPTION,
      url: ARTICLE_URL,
      datePublished: "2026-09-06T00:00:00+09:00",
      dateModified: "2026-12-24T00:00:00+09:00",
      author: { "@type": "Organization", name: "宅食びより編集部" },
      publisher: { "@type": "Organization", name: "宅食びより" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
        { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
        { "@type": "ListItem", position: 3, name: "goodeli(グーデリ)とは", item: ARTICLE_URL },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-3xl px-5 py-10">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-reitou-b.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-reitou-b-m.webp)" }}>
        <nav aria-label="パンくずリスト" className="text-xs text-gray-500">
          <ol className="flex flex-wrap items-center gap-1">
            <li><Link href="/" className="hover:underline">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><Link href="/articles/#guide" className="text-foreground/70 hover:underline">選び方・使い方・サービス紹介</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">goodeli(グーデリ)とは</span></li>
          </ol>
        </nav>

        <h1 className="mt-4 text-2xl md:text-3xl font-bold leading-relaxed">
          goodeli(グーデリ)とは？料金・送料・GOFOOD(ゴーフード)との違いを公式情報で整理
        </h1>
        <p className="mt-3 text-xs text-gray-500">最終更新：2026年11月19日（GOFOOD終了の公式告知・申込受付の表示を公式で再確認。販売業者は2026年11月9日、料金は{CHECKED}確認）／公式サイトで確認した情報のみ掲載</p>
        </div>{/* /subhead */}

        {/* 結論ファースト */}
        <div className="mt-6 rounded-xl border-l-4 border-accent bg-cream p-5">
          <p className="text-sm font-bold mb-2">この記事の要点</p>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li>・goodeli（グーデリ）と GOFOOD（ゴーフード）は<strong>別のサービス</strong>です。ただし販売業者はどちらも<strong>ゴーフード株式会社</strong>です（両サイトの特定商取引法に基づく表記・2026年11月9日確認）。GOFOOD は<strong>2025年6月30日にサービスを終了</strong>しました。公式のお知らせ「<a href="https://gofood.jp/shop/information/info40" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">『GOFOOD』サービス終了のお知らせ</a>」（2025年5月30日付・2026年11月19日にも掲載を確認）で「2025年6月30日をもちましてサービスを終了」「新たに新ブランドとして生まれ変わります」と告知されています。</li>
            <li>・goodeli のセット選択ページには<strong>「※現在お申込みの受付は行っておりません」</strong>と表示されています（2026年11月19日確認）。申し込めるかは公式サイトで確認してください。</li>
            <li>・料金は<strong>14食で1食896円（税込）、21食で1食842円（税込）</strong>。まとめ買いほど1食あたりが下がります。</li>
            <li>・送料は<strong>通常1,100円・北海道と沖縄は2,750円です（税込）</strong>。1食あたりで比べるときはここを足してください。</li>
            <li>・<strong>初回購入分は解約・キャンセルができません</strong>。ここは申し込み前に必ず確認してください。</li>
          </ul>
        </div>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">GOFOOD（ゴーフード）と混同されやすい</h2>
        <ServiceCapture id="goodeli" />{/* svc-cap-202610 */}
        <p className="mt-4 text-sm leading-relaxed">
          「グーデリ」と検索する人の多くが、名前の近い GOFOOD（ゴーフード）のページにたどり着いています。
          読み方が似ているうえ、どちらも冷凍の宅配食だからです。販売業者は同じゴーフード株式会社ですが、中身は別物です。
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-cream">
                <th className="border p-2 text-left w-1/3"></th>
                <th className="border p-2 text-left">goodeli（グーデリ）</th>
                <th className="border p-2 text-left">GOFOOD（ゴーフード）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">公式サイト</th>
                <td className="border p-2">goodeli.jp</td>
                <td className="border p-2">gofood.jp</td>
              </tr>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">販売業者</th>
                <td className="border p-2">ゴーフード株式会社</td>
                <td className="border p-2">ゴーフード株式会社</td>
              </tr>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">提供状況</th>
                <td className="border p-2">セット選択ページに「現在お申込みの受付は行っておりません」と表示（2026年11月19日確認）</td>
                <td className="border p-2">2025年6月30日にサービス終了（公式告知・2025年5月30日付）</td>
              </tr>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">主な特徴</th>
                <td className="border p-2">主菜に副菜が付く構成。CAS凍結を採用</td>
                <td className="border p-2">全メニュー糖質20g以下・たんぱく質20g以上の低糖質</td>
              </tr>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">1食あたり（税込）</th>
                <td className="border p-2">896円（14食）／842円（21食）</td>
                <td className="border p-2">598円〜（10食セット）</td>
              </tr>
              <tr>
                <th className="border p-2 text-left font-normal text-gray-600">送料（税込）</th>
                <td className="border p-2">1,100円／北海道・沖縄 2,750円</td>
                <td className="border p-2">地域別 940円〜2,170円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          goodeliの数値は公式サイト（goodeli.jp）で{CHECKED}に確認しています。GOFOODの数値は
          <Link href="/articles/gofood-kuchikomi/" className="text-accent underline">GOFOODの記事</Link>
          に記載の公式確認値（サービス終了前の価格）です。最新の料金は各公式サイトでご確認ください。
        </p>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">goodeliの料金と送料</h2>
        <p className="mt-4 text-sm leading-relaxed">
          公式サイトに掲載されている料金は次のとおりです。
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-cream">
                <th className="border p-2 text-left">セット</th>
                <th className="border p-2 text-left">1食あたり（税抜）</th>
                <th className="border p-2 text-left">1食あたり（税込）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border p-2">14食セット</td><td className="border p-2">830円</td><td className="border p-2">896円</td></tr>
              <tr><td className="border p-2">21食セット</td><td className="border p-2">780円</td><td className="border p-2">842円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed">
          金額の例として、公式サイトには「14食コース（弁当10食・ソース4食の場合）1回目11,548円（税込）＋送料」と記載されています。
          送料は通常地域が1,100円（税込）、北海道・沖縄が2,750円（税込）です。
        </p>
        <div className="mt-4 rounded-lg bg-cream p-4 text-sm leading-relaxed">
          <p className="font-bold mb-1">1食あたりで比べるときの注意</p>
          <p>
            表示されている1食あたりの金額に送料は含まれていません。14食セットに通常送料1,100円が加わる場合、
            送料込みの1食あたりは約975円になります（1,100円 ÷ 14食 ≒ 79円を加算）。
            他社と比べるときは、どのサービスも同じ条件（送料込み・同じ食数）で並べてください。
          </p>
        </div>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">申し込み前に確認したい解約の条件</h2>
        <p className="mt-4 text-sm leading-relaxed">
          公式サイトには、初回購入分は解約・キャンセルを受け付けないと記載されています。
          2回目以降は、次回出荷予定日の6日前までであれば停止・解約ができます。
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          「合わなければすぐ止められる」タイプのサービスではないため、
          <strong>最初の1回は必ず届く前提で申し込むかどうかを判断してください。</strong>
          決済方法によっては手数料もかかります（NP後払い248円、atoneは口座振替99円・その他209円／いずれも税込）。
        </p>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">弁当の栄養基準</h2>
        <p className="mt-4 text-sm leading-relaxed">
          公式サイトによると、弁当シリーズは1食あたり<strong>たんぱく質14g以上・糖質30g以下・350kcal以下</strong>を基準としています。
          冷凍にはCAS凍結を採用していると記載があります。糖質を厳しく抑えたい場合は、
          1食の糖質を10g以下に抑えた食宅便の低糖質セレクト（2026年12月24日公式確認）など、基準そのものが異なるサービスと比較すると違いを把握しやすくなります（以前ここで挙げていたGOFOODは2025年6月30日にサービス終了、筋肉食堂DELIは2026年11月13日からお届け停止中）。
        </p>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">口コミ・評判の掲載状況</h2>
        <div className="mt-4 rounded-lg border p-4 text-sm leading-relaxed" style={{ borderColor: "#dde3eb" }}>
          <p>
            <strong>当サイトでは、goodeliについて出典を確認できる口コミを現在掲載しておりません。</strong>
            編集部による実食レビューも実施していないため、味や満足度の評価は掲載していません。
          </p>
          <p className="mt-2">
            出所を確認できない感想は、口コミとして掲載しない方針です。出典を確認できる口コミが得られた時点で、
            出典付きでこのページに追記します。現時点では、公式サイトで確認できた料金・送料・解約条件・栄養基準のみを掲載しています。
          </p>
        </div>

        <h2 className="mt-10 text-xl font-bold border-b pb-2">よくある質問</h2>
        <div className="mt-4 space-y-4">
          {faqData.map((f) => (
            <div key={f.question} className="rounded-lg bg-cream p-4">
              <p className="font-bold text-sm">Q. {f.question}</p>
              <p className="mt-2 text-sm leading-relaxed">A. {f.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-cream rounded-xl p-6">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/articles/gofood-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">
                GOFOOD(ゴーフード)の口コミ・評判は？まずいって本当？
              </Link>
            </li>
            <li>
              <Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">
                宅食料金白書2026｜18社の送料込み実質単価を一次調査
              </Link>
            </li>
            <li>
              <Link href="/articles/toushitsu-seigen-osusume/" className="text-accent hover:text-accent-dark transition-colors">
                糖質制限向け宅配弁当のおすすめ
              </Link>
            </li>
            <li>
              <Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">
                高タンパク宅配弁当ランキング
              </Link>
            </li>
          </ul>
        </div>

        {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>
      </article>
    </>
  );
}
