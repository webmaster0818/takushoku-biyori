import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "冷凍弁当は何日もつ？宅配6社の賞味期限と、家庭の冷凍庫で食べきる目安【2026年12月】";
const ARTICLE_DESCRIPTION =
  "宅配の冷凍弁当の賞味期限を6社の公式FAQで比較。nosh・デリピックス・おいしいプラスは製造から約1年、まごころケア食はお届け後3か月以上、スギサポdeliは1〜6ヶ月程度です。家庭の冷凍庫で食べきる日数も計算しました（2026年12月2日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/reitou-bento-shoumi-kigen/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "冷凍弁当 何日, 冷凍弁当 賞味期限, 冷凍弁当 期限切れ, 宅配 冷凍弁当 日持ち, 冷凍弁当 保存期間",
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
  { question: "宅配の冷凍弁当は何日もちますか？", answer: "公式FAQでは、nosh・DELIPICKS・おいしいプラスが製造から約1年、まごころケア食がお届け後3か月以上、スギサポdeliが出荷状況に応じて1〜6ヶ月程度です（2026年12月2日確認）。実際の期限は商品のパッケージで確認します。" },
  { question: "届いてからどのくらいで食べればよいですか？", answer: "日本冷凍食品協会は、家庭の冷凍室で保存した冷凍食品は未開封でも2〜3ヶ月で食べることをすすめています。表示の期限が長くても、届いてから2〜3か月で食べきれる量を頼むのが目安です。" },
  { question: "賞味期限が切れた冷凍弁当は食べられますか？", answer: "DELIPICKSは賞味期限を美味しさを楽しむための推奨期限と定義していますが、ワタミの宅食ダイレクトは安全のため賞味期限までに食べるよう案内しています。期限後の品質を保証する会社はないため、期限内に食べきるのが基本です。" },
  { question: "期限が短い商品が届いたらどうすればよいですか？", answer: "各社の問い合わせ窓口に連絡します。DELIPICKSはお届け後14日間を保証しており、過ぎていた場合は希望に応じて交換するとしています。" },
  { question: "冷蔵庫で保存してもよいですか？", answer: "冷凍弁当は冷凍庫での保存が前提です。おいしいプラスは冷凍庫（-18℃以下）での保存を案内しています。" },
];

const sections = [
  { id: "answer", label: "宅配6社の冷凍弁当の賞味期限" },
  { id: "kijun", label: "「製造日から」と「お届け後」の違い" },
  { id: "katei", label: "家庭の冷凍庫で保存するときの目安" },
  { id: "pace", label: "届いた食数を食べきるまでの日数" },
  { id: "kigire", label: "賞味期限が切れたとき・溶けて届いたとき" },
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
          <span className="text-foreground">冷凍弁当は何日もつか</span>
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



export default function ReitouBentoShoumiKigenPage() {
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
      { "@type": "ListItem", position: 3, name: "冷凍弁当は何日もつか" },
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
            宅配の冷凍弁当は、<strong>製造から約1年の賞味期限で作られているものが多く</strong>、届いた時点でも数か月以上の余裕があるのが一般的です。ただし、期限の数え方（製造日から／お届け後）や、届くときに残っている期間の保証は会社ごとに異なります。
          </p>
          <p className="mb-3">
            この記事では、宅配の冷凍弁当6社の公式FAQを2026年12月2日に確認し、賞味期限の表記を同じ項目でそろえて比較しました。あわせて、日本冷凍食品協会が示す家庭の冷凍庫での目安と、届いた食数を食べきるまでの日数を当サイトで計算しています。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">冷凍弁当は何日もつか（要点）</p>
          <p className="text-sm leading-relaxed mb-4">nosh（製造から約6ヵ月～1年）・DELIPICKS（製造日から約1年）・おいしいプラス（製造日から12か月）は製造日基準で約1年、まごころケア食はお届け後3か月以上、スギサポdeliは出荷状況に応じて1〜6ヶ月程度です。ただし、日本冷凍食品協会は、家庭の冷凍室で保存した冷凍食品は未開封でも2〜3ヶ月で食べることをすすめています。表示の期限より、届いてから2〜3か月で食べきれる量を頼むのが目安です。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 冷凍弁当の日持ちで安心な点</p>
              <ul className="space-y-1 list-disc list-inside"><li>製造から約1年の期限を設けている会社が多い</li><li>届く時点で残り1か月以上を示している会社がある</li><li>期限は商品のパッケージで確認できる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>家庭の冷凍室では2〜3ヶ月で食べるのが目安</li><li>期限の数え方（製造日・お届け後・出荷時点）は会社で違う</li><li>ワタミの宅食ダイレクトなどは商品ごとの表示</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">宅配6社の冷凍弁当の賞味期限</SectionHeading>
        <ComparisonTable
          headers={["サービス", "公式の賞味期限の表記", "数え始め", "届く時点の残り・保証", "出典"]}
          rows={[
            ["nosh（ナッシュ）", "冷凍保存で製造から約6ヵ月～1年程度", "製造日", "短いものでも賞味期限まで1ヶ月程度の余裕", "<a href=\"https://nosh.jp/faq/answer/27\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">賞味期限について</a>"],
            ["DELIPICKS（デリピックス）", "製造日から約1年で設定。平均10ヵ月前後の期限で届く", "製造日", "お届け後14日間は保証（過ぎていた場合は希望に応じて交換）", "<a href=\"https://delipicks.zendesk.com/hc/ja/articles/11620604411929\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">賞味期限はどのくらい持ちますか？</a>"],
            ["おいしいプラス", "製造日から12か月間", "製造日", "賞味期限残1か月以上", "<a href=\"https://shop.oishiiplus.com/shop/pages/faqs\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">よくある質問</a>"],
            ["まごころケア食", "お届け後、冷凍保存で3か月以上保存可能", "お届け日", "（お届け後3か月以上）", "<a href=\"https://magokoro-care-shoku.com/faq.html\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">よくある質問</a>"],
            ["スギサポdeli", "出荷状況に応じて1ヶ月～6ヶ月程度", "出荷時点", "記載なし", "<a href=\"https://sugisapodeli.sugi-net.jp/pages/faq\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">よくある質問</a>"],
            ["ワタミの宅食ダイレクト", "商品ごとに賞味期限を記載", "—", "記載なし（安全のため賞味期限までに食べるよう案内）", "<a href=\"https://www.watami-takushoku-direct.jp/shop/faq\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"text-accent underline\">よくあるご質問</a>"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 各社公式のよくある質問（2026年12月2日確認。DELIPICKSのFAQは2026年5月26日更新）。DELIPICKSは「マーケット」カテゴリーの商品は商品ごとに期限が異なるとしています。実際の期限は、届いた商品のパッケージに記載されている日付をご確認ください。</p>
        <p className="text-sm mb-6 leading-relaxed">6社のうち、期限を数字で示している5社では、製造日基準の3社（nosh・DELIPICKS・おいしいプラス）がいずれも約1年です。お届け後の保存期間で示しているのはまごころケア食（3か月以上）、出荷時点の残り期間で示しているのはスギサポdeli（1〜6ヶ月程度）でした。ワタミの宅食ダイレクトは期間を示さず、商品ごとの表示に従うよう案内しています。</p>
        <SectionHeading id="kijun">「製造日から」と「お届け後」の違い</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">「製造から約1年」は、作られた日からの期間です。工場や倉庫に保管されている間も期限は進むため、手元に届いたときに残っている期間は1年より短くなります。この残り期間について、noshは「短いものでも賞味期限まで1ヶ月程度余裕のあるもの」、おいしいプラスは「賞味期限残1か月以上」と示しています。</p>
        <p className="text-sm mb-6 leading-relaxed">DELIPICKSは、製造日から約1年で設定したうえで「平均的には10ヵ月前後の賞味期限でお届け」とし、お届け後14日間を保証しています。保証期間を過ぎた商品が届いた場合は、希望に応じて交換するとしています。</p>
        <p className="text-sm mb-6 leading-relaxed">一方、まごころケア食の「お届け後、冷凍保存で3か月以上」は、届いた日から数えた期間です。製造日基準の表記と単純には比べられないため、比較するときは「届いてから何か月食べられるか」に置き換えて考えると分かりやすくなります。</p>
        <SectionHeading id="katei">家庭の冷凍庫で保存するときの目安</SectionHeading>
        <ComparisonTable
          headers={["項目", "日本冷凍食品協会の案内"]}
          rows={[
            ["家庭の冷凍室での保存", "ドアの開閉や収納状況で冷凍室内の温度が上下し、品質に影響する"],
            ["食べる目安", "一般的には、未開封の場合でも2～3ヶ月で召し上がることをすすめる"],
            ["開封後", "密閉したうえで-18℃以下で保存し、表示どおりに電子レンジ調理する"],
            ["解凍してしまったもの", "解凍された状態で調理すると過加熱の原因になる。冷凍された状態で電子レンジ調理する"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: 一般社団法人日本冷凍食品協会「<a href="https://reishokukyo.or.jp/wp-content/uploads/pdf/claim_06.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">電子レンジで調理した冷凍食品の調理不良について</a>」（2026年12月2日確認）。</p>
        <p className="text-sm mb-6 leading-relaxed">宅配の冷凍弁当は表示の期限が1年近くあっても、家庭の冷凍庫ではこの2〜3ヶ月を目安にすると、冷凍焼けなどで味や食感が落ちるのを避けやすくなります。</p>
        <SectionHeading id="pace">届いた食数を食べきるまでの日数</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配の冷凍弁当は7食・14食・21食単位のセットが多いため、食べるペース別に、1回分を食べきるまでの日数を計算しました。</p>
        <ComparisonTable
          headers={["届く食数", "1日1食", "週3食", "週2食"]}
          rows={[
            ["7食", "約7日", "約17日", "約25日"],
            ["14食", "約14日", "約33日", "約49日"],
            ["21食", "約21日", "約49日", "約74日（2か月超）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※当サイト計算: 食数÷1日あたりの食数（週3食＝3/7食、週2食＝2/7食）を切り上げ。「2か月超」は日本冷凍食品協会の目安（2〜3ヶ月）の下限60日を超えるものです。</p>
        <p className="text-sm mb-6 leading-relaxed">週2食のペースで21食を頼むと、食べきるまで約74日かかり、2か月を超えます。食べる頻度が少ない場合は、7食や14食のセットにするか、配送の間隔を空けると、家庭の冷凍庫での目安の範囲に収めやすくなります。冷凍庫に入る量は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>で整理しています。</p>
        <SectionHeading id="kigire">賞味期限が切れたとき・溶けて届いたとき</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">DELIPICKSは、賞味期限を「お料理の美味しさを最大限お楽しみいただくための、推奨期限」と定義し、細菌検査での安全係数を考慮して設定しているとしています。ワタミの宅食ダイレクトは「安全のため、賞味期限までに召し上がってください」と案内しています。期限を過ぎたものを食べてよいかについて、各社とも品質を保証する案内はありません。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>期限が切れたものは、各社の案内に沿って食べないのが基本</li><li>届いた時点で期限が短い・溶けているときは、受け取ってすぐ各社の問い合わせ窓口に連絡する（DELIPICKSはお届け後14日間の保証）</li><li>一度溶けたものを冷凍し直すと品質が落ちるため、冷凍された状態で温める</li></ul>
        <p className="text-sm mb-6 leading-relaxed">サービスごとの詳しい保存方法は、<Link href="/articles/nosh-shoumi-kigen/" className="text-accent underline">ナッシュの賞味期限</Link>（全メニューの表示を集計）、温め方は<Link href="/articles/reitou-bento-atatame-kata/" className="text-accent underline">冷凍弁当の温め方</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">宅配の冷凍弁当の賞味期限は、nosh・DELIPICKS・おいしいプラスが製造から約1年、まごころケア食がお届け後3か月以上、スギサポdeliが1〜6ヶ月程度で、会社によって数え方が異なります。家庭の冷凍庫では2〜3ヶ月で食べきるのが目安のため、食べるペースに合わせて食数と配送間隔を選ぶと安心です。</p>
        <p className="text-sm mb-6 leading-relaxed">賞味期限や保存方法は、商品やリニューアルで変わることがあります。手元の商品はパッケージの表示を、最新の情報は各社の公式サイトをご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/nosh-shoumi-kigen/" className="text-accent hover:text-accent-dark transition-colors">ナッシュの賞味期限</Link></li>
            <li><Link href="/articles/reitou-bento-atatame-kata/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当の温め方</Link></li>
            <li><Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">冷凍庫が小さい人向けの宅配弁当</Link></li>
            <li><Link href="/articles/souzai-takuhai/" className="text-accent hover:text-accent-dark transition-colors">惣菜の宅配（冷蔵・冷凍の日持ち比較）</Link></li>
            <li><Link href="/articles/delipicks-otameshi/" className="text-accent hover:text-accent-dark transition-colors">デリピックスのお試し</Link></li>
            <li><Link href="/articles/oishiiplus-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">おいしいプラスの口コミ・評判</Link></li>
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
