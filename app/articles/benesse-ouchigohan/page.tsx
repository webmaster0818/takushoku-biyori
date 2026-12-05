import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ベネッセのおうちごはんの料金・コース・送料｜冷凍のお弁当6コースを公式で確認し、送料込みの1食を計算";
const ARTICLE_DESCRIPTION =
  "ベネッセのおうちごはん（冷凍）のバランス健康食・塩分制限食・やわらか食・ムースのおかずなどの価格と栄養基準、送料790円、定期便のお休み条件、電話注文の後払いを公式で確認しました（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/benesse-ouchigohan/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ベネッセ おうちごはん, ベネッセのおうちごはん 料金, ベネッセ おうちごはん 口コミ, ベネッセ 宅配弁当, ベネッセ やわらか食, ベネッセパレット 冷凍弁当",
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
  { question: "ベネッセのおうちごはんの料金はいくらですか？", answer: "公式トップの表示で、1食あたりバランス健康食590円〜、塩分制限食730円〜、冷凍やわらか食864円〜（いずれも税込）です。送料は1セット全国一律790円で、送料込みの1食はバランス健康食の定期便7食で約713円です（当サイト計算・2026年12月6日確認）。" },
  { question: "ご飯はついていますか？", answer: "商品一覧の各商品は「おかずのみ」と表示されています。ご飯は別に用意します。" },
  { question: "定期便はいつでも休めますか？", answer: "次回発送予定日の7日前までにマイページか窓口に連絡すれば、キャンセル料なしでお休みできます。お届けサイクルは毎週・隔週・4週から選べます。" },
  { question: "親の家に届けて、支払いは自分にできますか？", answer: "登録住所以外への配送ができます。電話で注文した場合は商品到着後の後払いで、請求書は注文者に届きます。" },
  { question: "やわらか食はどのくらいのやわらかさですか？", answer: "冷凍やわらか食は「はぐきでつぶせるやわらかさ」と公式で説明しています。ムースのおかずはUDF区分の「舌でつぶせる」と明記されています（2026年11月14日に公式で確認）。" },
];

const sections = [
  { id: "answer", label: "ベネッセのおうちごはんとは" },
  { id: "course", label: "コースと栄養の基準" },
  { id: "ryokin", label: "料金と送料込みの1食" },
  { id: "teiki", label: "定期便の条件" },
  { id: "shiharai", label: "支払い方法と届け方" },
  { id: "kuchikomi", label: "口コミについて" },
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
          <span className="text-foreground">ベネッセのおうちごはん</span>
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



export default function BenesseOuchigohanPage() {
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
      { "@type": "ListItem", position: 3, name: "ベネッセのおうちごはん" },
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
            「ベネッセのおうちごはん」は、株式会社ベネッセパレットが販売する冷凍のお弁当（おかず）の通販です。高齢者向けのお弁当や介護食を中心に、普通食・制限食・介護食のコースをそろえています。
          </p>
          <p className="mb-3">
            この記事では、2026年12月6日に公式通販サイトで確認したコース・価格・栄養の基準・送料・定期便の条件をまとめ、送料を含めた1食あたりの金額を当サイトで計算しました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">ベネッセのおうちごはん（要点）</p>
          <p className="text-sm leading-relaxed mb-4">冷凍のおかず（ご飯なし）を、バランス健康食・塩分制限食・たんぱく・塩分調整食・冷凍やわらか食・ムースのおかずなどのコースから選びます。送料は1セット全国一律790円で、送料込みの1食はバランス健康食の定期便7食で約713円、冷凍やわらか食の定期便7食で約983円です（当サイト計算）。定期便は次回発送予定日の7日前までに連絡すればキャンセル料なしでお休みでき、電話注文なら注文者あての後払いも選べます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ よいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>普通食から制限食・やわらか食・ムース食までそろう</li><li>1食のたんぱく質・塩分の基準を公表している</li><li>電話注文の後払いは請求書を注文者（家族）に送れる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>どのコースもおかずのみ（ご飯は別に用意する）</li><li>送料は1セットごとに790円かかる</li><li>WEB注文の支払いはクレジットカードのみ</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ベネッセのおうちごはんとは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ベネッセのおうちごはん（冷凍）は、調理済みのおかずを冷凍のクール便で届けるサービスです。公式サイトは、からだの状態や食べやすさに合わせてコースを選ぶよう案内しており、栄養バランスを整えたい人にはバランス健康食、塩分を控えたい人・食事制限が必要な人には塩分制限食／たんぱく・塩分調整食、噛む力・飲み込む力が弱くなってきた人には冷凍やわらか食／ムースのおかずをすすめています。</p>
        <p className="text-sm mb-6 leading-relaxed">商品一覧には2026年12月6日時点で18件が掲載されていました（定期便・セット便・パン粥を含む）。販売業者は特定商取引法に基づく表示で株式会社ベネッセパレットとされています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shop.benesse-palette.co.jp/Page/guide.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://shop.benesse-palette.co.jp/Form/Product/ProductList.aspx?cat=100" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>・<a href="https://shop.benesse-palette.co.jp/Page/tokusho.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表示</a>（2026年12月6日確認）</p>
        <SectionHeading id="course">コースと栄養の基準</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">トップページのコース紹介に、1食あたりの栄養の基準が載っている3コースは次のとおりです。</p>
        <ComparisonTable
          headers={["コース", "区分", "1食の価格（公式表示）", "エネルギー", "たんぱく質", "塩分"]}
          rows={[
            ["バランス健康食", "普通食", "590円〜（税込）", "260kcal以上", "20g以上", "2.8g以下"],
            ["塩分制限食", "制限食", "730円〜（税込）", "240kcal以上", "19g基準", "1.7g以下"],
            ["冷凍やわらか食", "介護食（はぐきでつぶせる）", "864円〜（税込）", "325kcal以上", "18g以上", "2.2g以下"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shop.benesse-palette.co.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ベネッセのおうちごはん 公式トップ</a>（2026年12月6日確認）。塩分制限食はほかに食物繊維8.5g以上・脂質9g基準・コレステロール120mg以下を公表しています。</p>
        <p className="text-sm mb-6 leading-relaxed">このほか、たんぱく・塩分調整食（制限食）、ムースのおかず（介護食）、パン粥があり、公式のお知らせではパン粥・ミキサー食の販売開始も告知されています。やわらか食・ムース食の段階や他社との比較は<Link href="/articles/kaigoshoku-takuhai/" className="text-accent underline">介護食の宅配</Link>で扱っています。</p>
        <SectionHeading id="ryokin">料金と送料込みの1食</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">商品一覧の価格（税込・「〜」は最も安い表示）に送料790円を足し、1食あたりを計算しました（2026年12月6日確認・当サイト計算）。</p>
        <ComparisonTable
          headers={["商品", "食数", "価格（税込）", "送料込みの1食"]}
          rows={[
            ["バランス健康食【定期便】", "7食", "4,200円〜", "約713円"],
            ["バランス健康食【A・B・Cセット】", "6食", "3,890円〜", "約780円"],
            ["塩分制限食【定期便】", "7食", "5,250円〜", "約863円"],
            ["塩分制限食【Aセット】", "6食", "4,680円〜", "約912円"],
            ["たんぱく・塩分調整食【定期便】", "7食", "5,250円〜", "約863円"],
            ["たんぱく・塩分調整食【Aセット】", "6食", "4,680円〜", "約912円"],
            ["冷凍やわらか食【定期便】", "7食", "6,090円〜", "約983円"],
            ["冷凍やわらか食【A・B・Cセット】", "6食", "5,520円〜", "約1,052円"],
            ["ムースのおかず【Aセット】", "4食", "2,640円〜", "約858円"],
            ["ムースのおかず【Fセット】", "8食", "4,720円〜", "約689円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shop.benesse-palette.co.jp/Form/Product/ProductList.aspx?cat=100" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>・<a href="https://shop.benesse-palette.co.jp/Page/guide.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド（送料）</a>（2026年12月6日確認）。1セットごとに送料がかかるため、2セット以上を別々に届ける場合はそのたびに790円がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">同じ商品でも、定期便はセット便より1食あたりが安く設定されています。定期便のページはバランス健康食を例に「セット便（6食）1食あたり649円、定期便（14食）1食あたり590円」と説明しています。</p>
        <SectionHeading id="teiki">定期便の条件</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届けサイクルは毎週・隔週・4週の3種類</li><li>注文は不要で、選んだサイクルで届く。約70種類の献立が日替わりで届く</li><li>お休みは次回発送予定日の7日前までにマイページか窓口へ連絡すれば、キャンセル料はかからない</li><li>トップページには「いつでも5%オフ」「お休みOK」「解約金0円」と表示</li></ul>
        <p className="text-sm mb-6 leading-relaxed">割引の表し方は公式サイト内で2通りあり、トップページは「いつでも5%オフ」、定期便のページは「セット便より一食あたり10%off」としています。申し込み時のカート画面の金額で確かめてください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shop.benesse-palette.co.jp/Page/subscription.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">定期便のすすめ</a>・<a href="https://shop.benesse-palette.co.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式トップ</a>（2026年12月6日確認）</p>
        <SectionHeading id="shiharai">支払い方法と届け方</SectionHeading>
        <ComparisonTable
          headers={["項目", "公式の案内"]}
          rows={[
            ["支払い（公式サイトで注文）", "クレジットカード"],
            ["支払い（電話で注文）", "商品到着後の後払い。請求書は注文者に届き、発行から14日以内にコンビニ・郵便局で支払う（利用限度額55,000円）"],
            ["送料", "クール便、1セット全国一律790円（税込）"],
            ["配送できない地域", "伊豆諸島（式根島・利島・御蔵島・青ヶ島）と小笠原村"],
            ["届け先", "契約者の登録住所以外にも配送できる"],
            ["お届けまで", "在庫があれば翌営業日に発送（最短翌々日受け取り）"],
            ["電話注文", "0120-586-008"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shop.benesse-palette.co.jp/Page/guide.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://shop.benesse-palette.co.jp/Page/tokusho.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表示</a>（2026年12月6日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">お届け先が親で、請求書は離れて暮らす家族（注文者）に届けたい場合は、電話注文の後払いが使えると公式に書かれています。ご利用ガイドによると、注文者とお届け先が異なる場合、請求書は商品到着後1週間程度で注文者に届きます。</p>
        <SectionHeading id="kuchikomi">口コミについて</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">当サイトはベネッセのおうちごはんの口コミを独自に集めておらず、試食も行っていません。公式トップには利用者の声が掲載されていますが、ここでは引用していません。味の好みは人によって違うため、まずセット便（4〜6食）で試してから定期便に切り替えると、合わなかったときの負担を小さくできます。</p>
        <p className="text-sm mb-6 leading-relaxed">高齢の家族向けに他社と比べたい場合は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>、たんぱく質の量で比べたい場合は<Link href="/articles/koureisha-tanpakushitsu/" className="text-accent underline">高齢者のたんぱく質と宅配弁当</Link>、減塩のコースは<Link href="/articles/genenshoku-takuhai/" className="text-accent underline">減塩食の宅配</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ベネッセのおうちごはんは、冷凍のおかずを普通食・制限食・介護食のコースから選べる通販です。1食のたんぱく質・塩分の基準が公表されており、送料込みの1食はバランス健康食の定期便7食で約713円、冷凍やわらか食の定期便7食で約983円でした（当サイト計算）。</p>
        <p className="text-sm mb-6 leading-relaxed">価格・割引・送料は変わることがあります。注文する前に、公式サイトで最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/kaigoshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">介護食の宅配</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
            <li><Link href="/articles/koureisha-tanpakushitsu/" className="text-accent hover:text-accent-dark transition-colors">高齢者のたんぱく質と宅配弁当</Link></li>
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅配弁当の料金白書</Link></li>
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
