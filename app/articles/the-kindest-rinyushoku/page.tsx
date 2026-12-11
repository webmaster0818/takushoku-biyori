import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "カインデスト（the kindest）の離乳食の料金・定期便の条件｜1パウチあたりの価格と送料・解約の締め切りを公式で確認";
const ARTICLE_DESCRIPTION =
  "カインデスト（the kindest）のベビーフード定期便（5〜18ヶ月）の初回価格、単品の1パウチあたり約754円、定期便の割引・配送頻度・8日前の変更締め切り、送料と支払い手数料を公式で確認しました（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/the-kindest-rinyushoku/";
const OFFICIAL_URL = "https://the-kindest.com/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "カインデスト 離乳食, the kindest 離乳食, カインデスト 定期便, カインデスト 料金, カインデスト 解約, ベビーフード 定期便",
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
  { question: "カインデストの離乳食は何ヶ月から使えますか？", answer: "ベビーフード定期便の対象は5ヶ月〜18ヶ月です。商品は初期（5〜6ヶ月）・中期（7〜8ヶ月）・後期（9〜11ヶ月）・完了期（12〜18ヶ月）に分かれています（2026年12月6日確認）。" },
  { question: "初回の定期便はいくらですか？", answer: "ベビーフード定期便の初回5パウチセットは、3,770円のところ980円・送料無料です（初回限定）。" },
  { question: "定期便の解約に費用はかかりますか？", answer: "入会金・年会費・解約費はかかりません。解約申請は次回お届け予定日の8日前までにマイページで行います。" },
  { question: "月齢が進むと内容は自動で変わりますか？", answer: "公式の定期便ページには、ベビーフード・キッズフード定期便は「ボックスは自動で変更されません」と書かれています。8日前までにマイページでボックス・内容物を変更してください。" },
  { question: "賞味期限はどのくらいですか？", answer: "商品ページの表記では、野菜ピューレ（50g）の賞味期限は「お届けから90日以上」でした。商品によって異なる場合があるため、各商品ページでご確認ください。" },
];

const sections = [
  { id: "answer", label: "カインデストの離乳食とは" },
  { id: "teiki", label: "定期便の種類と初回価格" },
  { id: "ryokin", label: "1パウチあたりの価格" },
  { id: "jouken", label: "定期便の配送頻度・変更・解約" },
  { id: "souryou", label: "送料・支払い方法・届くまでの日数" },
  { id: "hikaku", label: "冷凍の幼児食との違い" },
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
          <span className="text-foreground">カインデストの離乳食</span>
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


export default function TheKindestRinyushokuPage() {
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
      { "@type": "ListItem", position: 3, name: "カインデストの離乳食" },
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
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            カインデスト（the kindest）は、株式会社MiLが販売する赤ちゃん・子ども向けの食品の通販です。離乳食（ベビーフード）は、レトルトのパウチで届き、月齢に合わせた商品を定期便で受け取れます。
          </p>
          <p className="mb-3">
            この記事では、2026年12月6日に公式オンラインショップで確認した定期便の価格・条件・送料をまとめ、1パウチあたりの価格を当サイトで計算しました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">カインデストの離乳食（要点）</p>
          <p className="text-sm leading-relaxed mb-4">ベビーフード定期便（5〜18ヶ月）は、初回5パウチセットが3,770円のところ980円・送料無料です。単品のセットは1パウチあたり約754円で、定期便は単品より10%OFF（当サイト計算で1パウチ約679円）と案内されています。3回目以降は28日おき（14日おきも選択可）に届き、変更・解約は次回お届け予定日の8日前までにマイページで手続きします。入会金・年会費・解約費はかかりません。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ よいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>初回の定期便は送料無料で、5パウチから試せる</li><li>解約費がなく、マイページで変更・解約を手続きできる</li><li>賞味期限がお届けから90日以上あるパウチの商品がある</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>変更・解約の締め切りは次回お届け予定日の8日前</li><li>2回目以降の定期便は、梱包サイズと地域で送料が変わる</li><li>AmazonPay・GMO後払いは支払い手数料がかかる</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">カインデスト公式オンラインショップを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">カインデストの離乳食とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">カインデスト（the kindest）は、離乳食・幼児食・おやつなどを販売する公式オンラインショップです。販売業者は株式会社MiL（東京都港区）で、ベビーフードは月齢別（初期5〜6ヶ月・中期7〜8ヶ月・後期9〜11ヶ月・完了期12〜18ヶ月）に商品が分かれています。</p>
        <p className="text-sm mb-6 leading-relaxed">商品ページでは、ベビーフードは「レトルト」と表示されており、たとえば野菜ピューレは1パウチ50g、賞味期限は「お届けから90日以上」でした。宅配弁当のように調理済みの食事が届くサービスですが、冷凍・冷蔵ではなくパウチで届く点が、当サイトで扱っている冷凍の幼児食と違います。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://the-kindest.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">the kindest 公式オンラインショップ</a>・<a href="https://the-kindest.com/products/detail/1057/" target="_blank" rel="noopener noreferrer" className="text-accent underline">野菜ピューレ詰め合わせセット/10パウチ</a>・<a href="https://the-kindest.com/specified_commercial_transactions/" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引に基づく表記</a>（2026年12月6日確認）</p>
        <SectionHeading id="teiki">定期便の種類と初回価格</SectionHeading>
        <ComparisonTable
          headers={["定期便", "対象", "初回", "送料（初回）"]}
          rows={[
            ["ベビーフード定期便", "5ヶ月〜18ヶ月", "5パウチセット 3,770円→980円（初回限定74%OFF）", "無料"],
            ["キッズフード定期便", "18ヶ月以上", "5パウチセット 3,770円→1,980円", "無料"],
            ["まんてんバランス定期便", "12ヶ月以上", "70g 1個 980円（まずは1週間分から）", "無料"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://the-kindest.com/subscription/" target="_blank" rel="noopener noreferrer" className="text-accent underline">the kindest 定期便</a>・<a href="https://the-kindest.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ</a>（税込・2026年12月6日確認）。キッズフード定期便の割引率は、定期便ページで47.5%OFF、トップページで47%OFFと表示されていました。</p>
        <p className="text-sm mb-6 leading-relaxed">離乳食として使うのはベビーフード定期便です。定期便ページには、初回の5パウチのほか「最大15%OFF 20パウチセットから始める」という案内もありました。初回の5パウチ980円は1パウチあたり196円で、2回目以降は通常の定期便の価格になります。</p>
        <SectionHeading id="ryokin">1パウチあたりの価格</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">単品で買う場合のセット価格を、公式の商品一覧から拾って1パウチあたりに割りました。どのセットも1パウチ約754円で、パウチ数による単価の差はありませんでした。</p>
        <ComparisonTable
          headers={["セット（単品）", "パウチ数", "価格（税込）", "1パウチあたり"]}
          rows={[
            ["おこめのピューレ", "5パウチ", "3,770円", "約754円"],
            ["はじめての離乳食 根菜＆緑野菜ピューレセット", "6パウチ", "4,524円", "約754円"],
            ["野菜ピューレ詰め合わせセット", "10パウチ", "7,539円", "約754円"],
            ["食べ始め詰め合わせセット", "20パウチ", "15,077円", "約754円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://the-kindest.com/products/detail/1057/" target="_blank" rel="noopener noreferrer" className="text-accent underline">the kindest 商品ページ</a>・<a href="https://the-kindest.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップの月齢別人気商品</a>（2026年12月6日確認）。1パウチあたりは当サイトの計算です。</p>
        <p className="text-sm mb-6 leading-relaxed">定期便ページでは「単品より定期便でご購入いただくと定価よりお安く」として「単品で買うより10%OFF」と案内されています。単品の1パウチ約754円から10%引くと約679円です（当サイト計算・送料を除く）。実際の請求額は、選んだボックスの内容と送料で変わるため、購入確認画面で確かめてください。</p>
        <SectionHeading id="jouken">定期便の配送頻度・変更・解約</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li><strong>配送頻度</strong>：初期設定は28日おきで、14日おきにも変えられます。3回目以降は前回のお届け予定日を基準に届きます（初回・2回目のお届け日は購入ページによって異なります）</li><li><strong>変更・解約の締め切り</strong>：ボックス・内容物、支払い方法、お届け日時・お届け先、配送頻度の変更と解約申請は、次回お届け予定日の8日前までにマイページで手続きします</li><li><strong>ボックスは自動で変わらない</strong>：ベビーフード・キッズフード定期便は、月齢が進んでもボックスが自動で変更されないと書かれています。月齢に合わせて自分で内容を変える必要があります</li><li><strong>費用</strong>：入会金・年会費・解約費はかかりません</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://the-kindest.com/subscription/" target="_blank" rel="noopener noreferrer" className="text-accent underline">the kindest 定期便</a>・<a href="https://the-kindest.com/beginner/" target="_blank" rel="noopener noreferrer" className="text-accent underline">はじめての方へ</a>（2026年12月6日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">配送頻度を変えても、すでに決まっている次回のお届け予定日は変わらず、次々回から新しい頻度が反映されます。不在などで受け取れない日がある場合も、8日前までにマイページでお届け予定日を変えます。</p>
        <SectionHeading id="souryou">送料・支払い方法・届くまでの日数</SectionHeading>
        <ComparisonTable
          headers={["項目", "公式の案内"]}
          rows={[
            ["送料（単品）", "一律500円（税抜）"],
            ["送料（定期便）", "商品内容（梱包サイズ）とお届け先地域で変わる（配送料金一覧あり）。初回の定期便は送料無料"],
            ["支払い方法", "クレジットカード（JCB・VISA・Master・Diners・AMEX）、AmazonPay、GMO後払い"],
            ["支払い手数料", "AmazonPay 226円、GMO後払い 418円（いずれも税込）"],
            ["GMO後払い", "コンビニ・郵便局・銀行・LINE Payで払う。発行から14日以内。55,000円（税込・割引後）以上は使えない"],
            ["届くまで", "注文翌日から2〜5営業日以内に発送し、発送日から2〜3日以内に届く（離島は1週間以上かかる場合あり）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://the-kindest.com/about/delivery/" target="_blank" rel="noopener noreferrer" className="text-accent underline">配送について</a>・<a href="https://the-kindest.com/beginner/" target="_blank" rel="noopener noreferrer" className="text-accent underline">はじめての方へ</a>・<a href="https://the-kindest.com/specified_commercial_transactions/" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引に基づく表記</a>（2026年12月6日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">支払い手数料がかからないのはクレジットカードだけです。後払いの支払い方法の比較は<Link href="/articles/takushoku-atobarai/" className="text-accent underline">宅食の後払い</Link>で扱っています。</p>
        <SectionHeading id="hikaku">冷凍の幼児食との違い</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">当サイトでは、子ども向けの宅配食として冷凍の幼児食も扱っています。たとえばモグモ（mogumo）は1歳6ヵ月〜6歳向けの冷凍の幼児食で、冷凍庫に入れて保存します。カインデストのベビーフードは5ヶ月から使えるパウチの商品で、冷凍庫の空きを気にせずに受け取れます。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍で届く手づかみ離乳食は<Link href="/articles/tedemogu-kuchikomi/" className="text-accent underline">てでもぐの口コミ・評判</Link>、離乳食のあとの冷凍の幼児食は<Link href="/articles/mogumo-kuchikomi/" className="text-accent underline">モグモの口コミ・評判</Link>で、各社の料金・送料・対象月齢を確認できます。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">カインデストの離乳食は、ベビーフード定期便（5〜18ヶ月）の初回5パウチが980円・送料無料で、単品は1パウチ約754円、定期便は単品より10%OFF（1パウチ約679円・当サイト計算）です。変更・解約は次回お届け予定日の8日前までで、解約費はかかりません。</p>
        <p className="text-sm mb-6 leading-relaxed">価格・送料・キャンペーンは変わることがあります。申し込む前に、公式オンラインショップで最新の内容をご確認ください。</p>

        <OfficialButton>カインデスト公式オンラインショップを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/mogumo-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">モグモの口コミ・評判</Link></li>
            <li><Link href="/articles/tedemogu-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">てでもぐの口コミ・評判</Link></li>
            <li><Link href="/articles/mogumoguimo-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">MOGUMOGUいも（歯固め干し芋）の口コミ・評判</Link></li>
            <li><Link href="/articles/mogumogu-oyatsubin-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">MOGUMOGUおやつ便（子どものおやつ定期便）の口コミ・評判</Link></li>
            <li><Link href="/articles/takushoku-atobarai/" className="text-accent hover:text-accent-dark transition-colors">宅食の後払い</Link></li>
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
