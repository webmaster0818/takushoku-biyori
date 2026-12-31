import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "近くの宅配弁当を探すには？郵便番号で配達エリアを調べられる5サービスの公式検索と、エリア外のときの選択肢";
const ARTICLE_DESCRIPTION =
  "近くで届けてくれる宅配弁当は、各社公式の郵便番号検索・店舗検索で調べられます。ワタミの宅食・宅配クック123・宅食ライフ・コープデリ・マイシィの検索方法と、エリア外でも届く冷凍弁当の宅配をまとめました（2026年12月4日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/chikaku-takuhai-bento/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "近くの宅配弁当, 宅配弁当 近く, 宅配弁当 エリア, 宅配弁当 郵便番号, 宅配弁当 店舗検索, 毎日 届けてくれる 弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-04T00:00:00+09:00",
    modifiedTime: "2026-12-31T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "近くの宅配弁当はどうやって探せばいいですか？", answer: "ワタミの宅食・宅配クック123・宅食ライフ・コープデリ（夕食宅配）・おうちコープ（マイシィ）は、公式サイトで郵便番号や地域から配達エリアを調べられます。店舗が出てきても配達できない地区があるため、店舗ページの配達エリアも確認してください。" },
  { question: "離れて暮らす親に届けてもらうことはできますか？", answer: "ワタミの宅食の公式FAQは、お届け先がエリア内であれば可能と案内しています。調べるときは、自分の住所ではなくお届け先（親の住所）の郵便番号で検索してください。" },
  { question: "配達エリア外だった場合は？", answer: "冷凍弁当を宅配便で届けるサービスなら、全国の多くの地域で頼めます。ワタミの宅食はエリア外の人向けに冷凍惣菜の「ワタミの宅食ダイレクト」を案内しています。" },
  { question: "1食だけでも届けてもらえますか？", answer: "宅配クック123の店舗検索ページには「1食からでも注文OK」と書かれています。ワタミの宅食やコープの夕食宅配は週単位などの注文が基本なので、各社の注文条件を確認してください。" },
];

const sections = [
  { id: "answer", label: "近くの宅配弁当は公式の郵便番号検索で探す" },
  { id: "search", label: "郵便番号・地域で配達エリアを調べられる5サービス" },
  { id: "tl-stores", label: "宅食ライフの都道府県別店舗数" },
  { id: "check", label: "エリア内とわかったら確認すること" },
  { id: "outside", label: "エリア外のときは冷凍弁当の宅配" },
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
          <span className="text-foreground">近くの宅配弁当の探し方</span>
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



export default function ChikakuTakuhaiBentoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-04T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "近くの宅配弁当の探し方" },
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
            <time dateTime="2026-12-04">公開: 2026年12月4日</time>
            <time dateTime="2026-12-31">更新: 2026年12月31日（公式サイトで再確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            毎日お弁当を手渡しで届けてくれる宅配弁当は、<strong>地域の店舗・営業所から配達する仕組み</strong>のため、住所によって頼めるサービスが変わります。「近くの宅配弁当」を探すときは、各社の公式サイトにある郵便番号検索・店舗検索で、自分の住所が配達エリアに入っているかを確かめるのが確実です。
          </p>
          <p className="mb-3">
            この記事では、公式サイトで配達エリアを調べられる5つのサービスについて、検索の入口と、検索の前後で確かめたいことをまとめました（2026年12月4日に各社公式サイトで確認）。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">近くの宅配弁当の探し方（要点）</p>
          <p className="text-sm leading-relaxed mb-4">ワタミの宅食・宅配クック123・宅食ライフ・コープデリ（夕食宅配）・おうちコープ（マイシィ）は、公式サイトで郵便番号や地域から配達エリアを調べられます。配達エリア外でも、冷凍弁当を宅配便で届けるサービスなら全国の多くの地域で頼めます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 地域配達型のよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>冷蔵のお弁当をその日のうちに届けてくれる</li><li>手渡しなら受け取りが安否確認にもなる</li><li>1食から頼めるサービスもある</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 地域配達型で注意すること</p>
              <ul className="space-y-1 list-disc list-inside"><li>住所によっては配達エリア外になる</li><li>届いた当日に食べる必要がある</li><li>定休日・注文締切は店舗やサービスで違う</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">近くの宅配弁当は公式の郵便番号検索で探す</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配弁当には、地域の店舗や配達員が冷蔵のお弁当を毎日届ける「地域配達型」と、冷凍弁当を宅配便でまとめて届ける「冷凍宅配型」があります。「近くの」で探したいのは前者で、配達できる範囲が店舗や営業所ごとに決まっています。</p>
        <p className="text-sm mb-6 leading-relaxed">地図アプリで近所のお弁当屋さんを探しても、宅配の配達範囲まではわからないことが多いため、各社の公式サイトで郵便番号を入れて調べるのが確実です。検索結果に店舗が出てきても、同じ市区町村の中で配達できない地区がある場合があり、宅食ライフの公式サイトも「配達が出来ないエリアもございます」と案内しています。</p>
        <SectionHeading id="search">郵便番号・地域で配達エリアを調べられる5サービス</SectionHeading>
        <ComparisonTable
          headers={["サービス", "公式サイトでの調べ方", "公式に書かれていること"]}
          rows={[
            ["ワタミの宅食", "お届け先の郵便番号を入力して検索", "お届け先により商品や価格が異なる。郵便番号を入れると届けられる商品と正しい価格がわかる。営業所での受け取りはなし"],
            ["宅配クック123", "配達郵便番号、または都道府県から配達店舗を検索", "1食から注文でき、土日祝も営業。入会金・保証金なし。翌日の配達の申し込みは前日17時まで"],
            ["宅食ライフ", "郵便番号から配達可能店舗を検索、または地域から店舗を探す", "39都道府県に138店（店舗検索ページの件数）。配達できないエリアもあり、各店舗ページの配達エリアで確認"],
            ["コープデリ（夕食宅配）", "お届けエリアのページで都道府県を選び、市区町村・町名を確認", "東京都は離島を除く全域。ほかの県は市区町村ごと、一部は町名ごとに掲載。新潟県はサービスが異なる"],
            ["おうちコープ（夕食宅配マイシィ）", "郵便番号を入力して宅配エリアを検索", "神奈川県・静岡県・山梨県が対象。週5日または週3日、玄関先まで届ける"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">ワタミの宅食 よくある質問（お弁当・お惣菜）</a>、<a href="https://takuhaicook123.jp/search" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅配クック123 店舗検索</a>、<a href="https://www.takushoku-life.com/shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 店舗検索</a>、<a href="https://daily.coopdeli.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">コープデリ デイリーコープ</a>・<a href="http://www.coopdeli.jp/contents/daily/area/index.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">お届けエリア</a>、<a href="https://www.maici.coop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">夕食宅配Maici（マイシィ）</a>（いずれも2026年12月4日確認）。コープデリ・おうちコープの利用には生協への加入が必要です。</p>
        <SubHeading>ワタミの宅食</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">公式サイトでは、初めにお届け先の郵便番号を検索するよう案内しています。郵便番号を設定しなくてもサイトは見られますが、購入するときは郵便番号の設定が必要です。お届け先がエリア内であれば、離れて暮らす家族に届けることもできると公式FAQに書かれています。料金や支払いは<Link href="/articles/watami-reviews/" className="text-accent underline">ワタミの宅食の口コミ・評判</Link>と<Link href="/articles/watami-shiharai-houhou/" className="text-accent underline">ワタミの宅食の支払い方法</Link>で扱っています。</p>
        <SubHeading>宅配クック123</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">店舗検索ページで配達先の郵便番号を入れるか、都道府県を選んで配達店舗を探します。インターネットで申し込む場合は店舗を検索してその店舗のページから、電話・FAXの場合は店舗に直接注文する流れです。料金は<Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent underline">宅配クック123の口コミ・料金</Link>にまとめています。</p>
        <SubHeading>宅食ライフ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">住所（郵便番号）から配達可能な店舗を探す方法と、地域から店舗を探す方法があります。店舗ごとに配達エリアが決まっているため、表示された店舗ページで配達エリアを確認します。サービスの内容は<Link href="/articles/takushoku-life-hyouban/" className="text-accent underline">宅食ライフの評判</Link>で扱っています。</p>
        <SubHeading>コープデリ・おうちコープ</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">どちらも生協の夕食宅配で、コープデリは市区町村・町名の一覧、マイシィは郵便番号の検索でエリアを確認します。料金や注文の締切は<Link href="/articles/coopdeli-kuchikomi/" className="text-accent underline">コープデリの口コミ</Link>・<Link href="/articles/ouchi-coop-kuchikomi/" className="text-accent underline">おうちコープの口コミ</Link>で扱っています。</p>
        <SectionHeading id="tl-stores">宅食ライフの都道府県別店舗数</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅食ライフの店舗検索ページには、都道府県ごとの店舗数が表示されています。2026年12月31日の表示では39都道府県に138店で、店舗数が多いのは次の都道府県でした。店舗が0の県もあるため、地方ではほかのサービスもあわせて調べるのがおすすめです。</p>
        <ComparisonTable
          headers={["都道府県", "店舗数"]}
          rows={[
            ["東京都", "16店"],
            ["大阪府", "12店"],
            ["神奈川県", "11店"],
            ["千葉県", "10店"],
            ["愛知県", "10店"],
            ["福岡県", "10店"],
            ["埼玉県", "6店"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.takushoku-life.com/shop/" target="_blank" rel="noopener noreferrer" className="text-accent underline">宅食ライフ 店舗検索</a>の都道府県別の件数（2026年12月31日確認）。店舗数は配達できる範囲の広さを表すものではありません。</p>
        <SectionHeading id="check">エリア内とわかったら確認すること</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>注文の締切（前日の何時までか、前週の何曜日までか）</li><li>配達する曜日（土日祝の配達があるか）と時間帯</li><li>不在のときの受け取り方（保冷ボックス・置き配の可否）</li><li>1食から頼めるか、週単位の注文か</li><li>減塩・やわらか食など、必要な食事に対応したお弁当があるか</li></ul>
        <p className="text-sm mb-6 leading-relaxed">地域配達型は、同じサービスでも店舗やお届け先で商品・価格・定休日が違うことがあります。ワタミの宅食は公式に「お届け先により商品や価格が異なります」と書いています。申し込む前に、郵便番号を入れた状態の価格や、店舗ページの定休日を確認してください。</p>
        <SectionHeading id="outside">エリア外のときは冷凍弁当の宅配</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">配達エリア外だった場合は、冷凍弁当を宅配便で届けるサービスが選択肢になります。ワタミの宅食の公式FAQも、お届けエリア外の場合は冷凍惣菜の「ワタミの宅食ダイレクト」を購入できると案内しています。冷凍弁当は数日〜数週間分をまとめて届けるため、冷凍庫の空きが必要です。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当の料金は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食料金白書</Link>、冷凍庫が小さい場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>、高齢の家族向けは<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当の比較</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">近くで毎日届けてくれる宅配弁当は、店舗や営業所ごとに配達エリアが決まっているため、公式サイトの郵便番号検索・店舗検索で調べるのが確実です。ワタミの宅食・宅配クック123・宅食ライフ・コープデリ・マイシィは公式サイトで配達エリアを確認できます。</p>
        <p className="text-sm mb-6 leading-relaxed">エリア外だった場合は、冷凍弁当の宅配が選択肢になります。料金・配達条件は変わることがあるため、申し込む前に各社の公式サイトで最新の情報をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/takushoku-life-hyouban/" className="text-accent hover:text-accent-dark transition-colors">宅食ライフの評判</Link></li>
            <li><Link href="/articles/takuhai-cook123-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">宅配クック123の口コミ・料金</Link></li>
            <li><Link href="/articles/tanita-karada-club/" className="text-accent hover:text-accent-dark transition-colors">タニタの宅配弁当「からだ倶楽部」（1都3県・冷蔵）</Link></li>
            <li><Link href="/articles/watami-reviews/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の口コミ・評判</Link></li>
            <li><Link href="/articles/coopdeli-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">コープデリの口コミ</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当の比較</Link></li>
            <li><Link href="/articles/takushoku-towa/" className="text-accent hover:text-accent-dark transition-colors">宅食とは</Link></li>
            <li><Link href="/articles/koureisha-takuhai-bento-kyoto/" className="text-accent hover:text-accent-dark transition-colors">京都市の高齢者向け宅配弁当</Link></li>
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
