import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ワタミの宅食の支払い方法は3つ｜現金・口座振替・クレジットカードの違いと決済日、使えない商品【2026年12月】";
const ARTICLE_DESCRIPTION =
  "ワタミの宅食（冷蔵のお弁当）の支払い方法を公式で確認。現金（まごころスタッフが集金）・口座振替（翌月20日）・クレジットカード（本サイトのみ）の3つで、決済のタイミング、使えるカード、カードや口座振替が使えない商品をまとめました（2027年1月1日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/watami-shiharai-houhou/";
const OFFICIAL_URL = "https://www.watami-takushoku.co.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ワタミの宅食 支払い方法, ワタミの宅食 支払い, ワタミの宅食 クレジットカード, ワタミの宅食 口座振替, ワタミの宅食 集金, ワタミの宅食 前払い, ワタミの宅食 コンビニ払い",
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
  { question: "ワタミの宅食はコンビニ払いできますか？", answer: "2027年1月1日時点の公式の案内では、支払い方法は現金・口座振替・クレジットカードの3つで、コンビニ払いの記載はありません。" },
  { question: "クレジットカードはいつ決済されますか？", answer: "1週ごとの決済で、決済日はお届け週の初日です。引落し日はカード会社によって異なります。デビットカードは注文日に引き落とされます。" },
  { question: "口座振替はいつ引き落とされますか？", answer: "1か月分の商品代金が、翌月20日（土日祝日の場合は翌営業日）に引き落とされます。申し込みは担当のまごころスタッフに伝えます。" },
  { question: "離れて暮らす家族の分を支払えますか？", answer: "お届け先がエリア内なら注文でき、お届け先での集金か、公式サイトでのクレジットカード決済を選べます。注文した方の口座からの引き落としを希望する場合は、担当のまごころスタッフへの問い合わせが必要です（公式のよくある質問・2027年1月1日確認）。" },
  { question: "何週分かまとめて払えますか？", answer: "できます。公式サイトで複数週をまとめて注文するか、まごころスタッフに伝えます。支払い方法は現金かクレジットカードで、週ごとに方法を分けたい場合は週ごとに注文します。" },
  { question: "送料や手数料はかかりますか？", answer: "入会金・年会費はかからず、宅配料は商品価格に含まれています。支払い方法ごとの手数料の案内はありません。" },
];

const sections = [
  { id: "answer", label: "ワタミの宅食で使える支払い方法" },
  { id: "genkin", label: "現金（まごころスタッフの集金）" },
  { id: "card", label: "クレジットカード・デビットカード" },
  { id: "furikae", label: "口座振替と月の振替額の目安" },
  { id: "chuui", label: "支払いで注意したいこと" },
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
          <span className="text-foreground">ワタミの宅食の支払い方法</span>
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


export default function WatamiShiharaiHouhouPage() {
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
      { "@type": "ListItem", position: 3, name: "ワタミの宅食の支払い方法" },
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
            <time dateTime="2027-01-01">更新: 2027年1月1日（家族の分の支払いとカード更新時の手順を公式で確認して追記）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷蔵のお弁当を毎日届ける<strong>ワタミの宅食</strong>の支払い方法は、<strong>現金・口座振替・クレジットカードの3つ</strong>です。代金は前金制で、入会金・年会費はかからず、宅配料は商品価格に含まれています。
          </p>
          <p className="mb-3">
            この記事では、公式の「お支払い方法について」と「よくある質問」を2027年1月1日に確認し、支払い方法ごとの申し込み先・決済のタイミング・使えない場合を整理しました。口座振替で毎月いくら引き落とされるかは、当サイトで商品ごとに計算しています。なお、冷凍惣菜の「ワタミの宅食ダイレクト」は別のサービスで、この記事の対象外です。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">ワタミの宅食の支払い方法（要点）</p>
          <p className="text-sm leading-relaxed mb-4">現金は担当の「まごころスタッフ」が集金し、口座振替はスタッフに申し込むと1か月分が翌月20日に引き落とされます。クレジットカード（イオンカード・VISA・MASTER・JCB・AMEX・Diners）は公式サイトからの注文でのみ使え、決済日はお届け週の初日です。季節商品と「配食サービス」は現金払いのみです。コンビニ払いや後払いの案内はありません。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 支払いで便利な点</p>
              <ul className="space-y-1 list-disc list-inside"><li>入会金・年会費なし、宅配料は価格に含まれる</li><li>口座振替なら1か月分をまとめて翌月20日に引き落とし</li><li>複数週分をまとめて支払うこともできる</li><li>離れて暮らす家族の分は、クレジットカードで注文した方が支払える</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>クレジットカードは公式サイトからの注文のみ</li><li>同じお届け週で支払い方法の併用はできない</li><li>季節商品・「配食サービス」は現金のみ</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">ワタミの宅食 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ワタミの宅食で使える支払い方法</SectionHeading>
        <ComparisonTable
          headers={["支払い方法", "申し込み・選び方", "支払いの時期", "使えない場合"]}
          rows={[
            ["現金", "公式サイトの注文で「現金」を選ぶ／まごころスタッフに注文", "まごころスタッフが集金（初回は事前の電話で集金日時を相談）", "—"],
            ["口座振替", "まごころスタッフに申し込む（専用の申込用紙・公式サイトでは受付なし）", "1か月分を翌月20日（土日祝日は翌営業日）に振替", "「配食サービス」の利用時・一部の地域や金融機関"],
            ["クレジットカード（デビットカード含む）", "公式サイトの注文で「クレジットカード」を選ぶ", "お届け週の初日に決済（デビットカードは注文日に引落し）", "季節商品・「配食サービス」の利用時"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://www.watami-takushoku.co.jp/contents/payment" target="_blank" rel="noopener noreferrer" className="text-accent underline">お支払い方法について</a>・<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問（お支払いについて）</a>（2027年1月1日確認）。公式FAQは支払い方法を「現金または口座振替、本サイト上からはクレジットカード」と案内しています。コンビニ払い・後払い・電子マネーの案内はありません。</p>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食は前金制です。公式FAQは、事前に注文を確定して前金で支払ってもらうことで、食材の調達や物流を調整し、安定した価格と品質で届けるためと説明しています。</p>
        <SectionHeading id="genkin">現金（まごころスタッフの集金）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">現金払いは、お弁当を届ける地域の「まごころスタッフ」が集金します。初めて利用する方には、注文の確認のためにまごころスタッフから事前に電話があり、そのときに集金の日時を打ち合わせます。公式サイトから注文する場合は、注文カートの「お支払方法の選択」で「現金」を選びます。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>数週間分をまとめて支払える（公式サイトで複数週をまとめて注文するか、まごころスタッフに伝える）</li><li>金券・割引券を使う場合は、原本をまごころスタッフに渡す（渡さないと差額を現金で精算）</li><li>口座振替を使っている方が公式サイトで注文するときも「現金」を選ぶ</li></ul>
        <SectionHeading id="card">クレジットカード・デビットカード</SectionHeading>
        <ComparisonTable
          headers={["項目", "公式の案内"]}
          rows={[
            ["使えるブランド", "イオンカード・VISA・MASTER・JCB・AMEX・Diners（各ブランドのデビットカードも可）"],
            ["決済代行会社", "イオンクレジットサービス株式会社（利用明細の表記は「ワタミの宅食」または「イオンレジ」）"],
            ["決済のタイミング", "1週ごとの決済で、決済日はお届け週の初日。引落し日はカード会社による"],
            ["デビットカード", "注文日（承認が取れ次第）に引落し。定期注文は毎週金曜日に2週先の注文が入り、決済完了後に引落し"],
            ["登録できる枚数", "1枚のみ。同じ週に複数のカードで注文すると、最後に登録したカードでまとめて決済"],
            ["分割払い", "できない"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://www.watami-takushoku.co.jp/contents/payment" target="_blank" rel="noopener noreferrer" className="text-accent underline">お支払い方法について</a>・<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>（2027年1月1日確認。使えるブランドはFAQに「2024年4月現在」と記載）。</p>
        <SubHeading>カードの有効期限が切れたとき</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">定期注文で使っているカードの有効期限が更新されると、そのままでは注文が続きません。公式は、カード情報だけを変える画面はないとして、次の方法を案内しています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>新しいカードが届いたとき: マイページの「注文履歴の確認・変更をする」で、直近週の支払い方法をいったん「現金」に変えて確定する。その後「クレジットカード」に戻し、決済画面で新しいカード情報を入力すると、次回からの継続注文にも使われる</li><li>自動更新不可のメールが届いたとき: その週を「指定週注文」で注文し、新しいカードを登録する</li><li>定期注文をいったん取り消し、新しいカードで定期注文をし直す</li></ul>
        <SectionHeading id="furikae">口座振替と月の振替額の目安</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">口座振替は公式サイトでは申し込めず、担当のまごころスタッフに伝えると専用の申込用紙が用意されます。振替が始まるまでは、現金かクレジットカードで支払います。全国の金融機関（ゆうちょ銀行を含む）の普通口座が使えますが、一部使えない地域・金融機関があります。</p>
        <p className="text-sm mb-6 leading-relaxed">振替は1か月単位で、使った分の商品代金が翌月20日に引き落とされます。平日5日間コースを毎週続けた場合、月に何週あるかで振替額が変わります。</p>
        <ComparisonTable
          headers={["商品", "5日間コース（1週）", "4週の月", "5週の月"]}
          rows={[
            ["まごころ小箱（小）", "2,350円", "9,400円", "11,750円"],
            ["まごころ手鞠", "2,950円", "11,800円", "14,750円"],
            ["まごころ小箱", "3,100円", "12,400円", "15,500円"],
            ["まごころおかず", "3,450円", "13,800円", "17,250円"],
            ["まごころ御膳", "3,550円", "14,200円", "17,750円"],
            ["まごころダブル", "3,950円", "15,800円", "19,750円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 公式 <a href="https://www.watami-takushoku.co.jp/category/bento2" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>の5日間コース価格（税込・宅配料込み・2027年1月1日確認）×週数。お届け先により価格が異なります。年末年始の休みや、休んだ週の分は含まれません。</p>
        <p className="text-sm mb-6 leading-relaxed">例えば「まごころ御膳」を平日毎日頼むと、4週の月は14,200円、5週の月は17,750円です。商品ごとの量や塩分は<Link href="/articles/watami-koureisha-menu/" className="text-accent underline">ワタミの宅食の高齢者向けメニュー</Link>で比べています。</p>
        <SectionHeading id="chuui">支払いで注意したいこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>同じお届け週の注文では、クレジットカードと他の支払い方法を併用できない</li><li>季節商品はクレジットカードが使えず、現金払いのみ</li><li>公式が「配食サービス」と呼ぶ利用形態では、クレジットカード・口座振替は使えず現金払いのみ（支払い時の割引となるため、公式サイトには通常価格が表示される）</li><li>締切後に電話で注文を変更すると、クレジットカードの再承認が行われ、失敗すると現金払いになる</li><li>割引券・株主優待割引券は1週ごとに使え、原本はお届け週の前週水曜日までにまごころスタッフに渡す（株主優待割引券は1週2,500円以上の支払いで500円券1枚、同じ週に割引券・クーポンとの併用不可）</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: 公式 <a href="https://www.watami-takushoku.co.jp/contents/payment" target="_blank" rel="noopener noreferrer" className="text-accent underline">お支払い方法について</a>・<a href="https://www.watami-takushoku.co.jp/contents/bento-faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>（2027年1月1日確認）。返品・クーリングオフはできません（公式FAQ）。</p>
        <p className="text-sm mb-6 leading-relaxed">初めての方向けの2週間おためしセットは<Link href="/articles/watami-takushoku-otameshi/" className="text-accent underline">ワタミの宅食のお試し</Link>、サービス全体の評判は<Link href="/articles/watami-reviews/" className="text-accent underline">ワタミの宅食の口コミ・評判</Link>、ほかの宅食の支払い方法の例は<Link href="/articles/nosh-shiharai-houhou/" className="text-accent underline">nosh（ナッシュ）の支払い方法</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ワタミの宅食の支払い方法は、現金（まごころスタッフの集金）・口座振替（翌月20日）・クレジットカード（公式サイトのみ・お届け週の初日に決済）の3つです。季節商品と「配食サービス」は現金のみで、同じ週に支払い方法を併用することはできません。</p>
        <p className="text-sm mb-6 leading-relaxed">支払い方法や取扱いブランドは変わることがあります。ご注文前に、公式サイトの「お支払い方法について」で最新の内容をご確認ください。</p>

        <OfficialButton>ワタミの宅食 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/watami-reviews/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の口コミ・評判</Link></li>
            <li><Link href="/articles/watami-takushoku-otameshi/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食のお試し</Link></li>
            <li><Link href="/articles/watami-koureisha-menu/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食の高齢者向けメニュー</Link></li>
            <li><Link href="/articles/nosh-vs-watami/" className="text-accent hover:text-accent-dark transition-colors">nosh・ワタミの宅食の比較</Link></li>
            <li><Link href="/articles/nosh-shiharai-houhou/" className="text-accent hover:text-accent-dark transition-colors">nosh（ナッシュ）の支払い方法</Link></li>
            <li><Link href="/articles/watami-direct-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ワタミの宅食ダイレクトの口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-atobarai/" className="text-accent hover:text-accent-dark transition-colors">後払いできる宅食と手数料</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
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
