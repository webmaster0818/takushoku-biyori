import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "ミールセレクトとは｜名店のお惣菜の定期宅配の料金・送料・配送エリアを公式で確認し、1食あたりを計算";
const ARTICLE_DESCRIPTION =
  "ミールセレクトは紀ノ国屋・大戸屋・柿安・RF1などのお惣菜を届ける定期宅配です。6つのプランの価格目安から1人1食あたりを計算し、送料（5,400円以上無料）・注文締切・配送エリア（東京都港区・中央区中心）を公式で確認しました（2026年12月7日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/meal-select/";
const OFFICIAL_URL = "https://meal-select.com/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ミールセレクト, ミールセレクト 料金, ミールセレクト 口コミ, ミールセレクト 配送エリア, 惣菜 宅配 定期, デパ地下 惣菜 宅配",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-07T00:00:00+09:00",
    modifiedTime: "2026-12-07T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "ミールセレクトはどこのお惣菜が届きますか？", answer: "公式のブランド一覧には、紀ノ国屋・大戸屋・柿安・RF1・にんべん・神戸コロッケ・ISETAN MITSUKOSHI THE FOODなど15ブランドが掲載されています（2026年12月7日確認）。" },
  { question: "ミールセレクトの料金はいくらですか？", answer: "3日分（3食分）の価格目安は、大人1人の主食・主菜・副菜プランで3,400〜3,999円、大人2人で6,800〜7,999円です。当サイトの計算では1人1食あたり約1,133〜1,333円です。" },
  { question: "送料はかかりますか？", answer: "1回の購入金額が5,400円（税込）以上なら無料、3,672〜5,399円は200円、3,671円以下は600円です。" },
  { question: "全国に配送していますか？", answer: "していません。東京都港区・中央区（一部エリアを除く）を中心に、段階的にエリアを広げていると案内されています。" },
  { question: "1回だけ試すことはできますか？", answer: "できます。定期購入が基本ですが、1回の利用で解約できます。解約は次回お届け予定日の3日前13時までにマイページから行います。" },
];

const sections = [
  { id: "answer", label: "ミールセレクトとは" },
  { id: "brand", label: "取り扱いブランドと商品数" },
  { id: "plan", label: "6つのプランと1食あたりの目安" },
  { id: "souryou", label: "送料と送料無料になるプラン" },
  { id: "chuumon", label: "定期便の注文締切とキャンセル" },
  { id: "area", label: "配送エリアと届け方" },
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
          <span className="text-foreground">ミールセレクト</span>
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


export default function MealSelectPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: "2026-12-07T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "ミールセレクト" },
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
            <time dateTime="2026-12-07">公開: 2026年12月7日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            ミールセレクトは、株式会社ミールセレクトが運営する、お惣菜の定期宅配サービスです。スーパーや百貨店で販売されている複数のブランドのお惣菜を、管理栄養士が監修した献立のセットにして毎週届けます。
          </p>
          <p className="mb-3">
            この記事では、2026年12月7日に公式サイトで確認したプラン・価格の目安・送料・注文の締切・配送エリアを整理し、1人1食あたりの金額を当サイトで計算しました。試食にもとづく評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">ミールセレクトの要点</p>
          <p className="text-sm leading-relaxed mb-4">ミールセレクトは、紀ノ国屋・大戸屋・柿安・RF1など15ブランドのお惣菜を週1回届ける定期宅配です。1回のお届けは3日分（夕食3回分）で、価格目安から計算すると主食付きの1人1食は約1,130〜1,330円です。送料は5,400円以上で無料、1人プランは送料がかかる価格帯です。配送エリアは東京都港区・中央区を中心とした一部地域に限られます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>複数ブランドのお惣菜を1回の注文でまとめて届けてもらえる</li><li>献立セットの中身は締切までに入れ替え・削除ができる</li><li>1回だけの利用で解約できる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>配送エリアが東京都の一部に限られる</li><li>操作しないと、カートの献立セットがそのまま自動で注文される</li><li>支払いはクレジットカードのみ</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">ミールセレクト公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">ミールセレクトとは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ミールセレクトは「おなじみの名店の味を、毎週自由に組み合わせてお届けします」と案内している、お惣菜の定期宅配です。冷蔵と冷凍のお惣菜があり、公式トップでは「冷蔵・冷凍240種類」と表示されています。</p>
        <p className="text-sm mb-6 leading-relaxed">毎週、管理栄養士が監修した夕食の献立セットがカートに用意され、利用者はその中身を入れ替えたり、好きなお惣菜を単品で追加したりできます。電話やFAXでの注文は受け付けておらず、注文はオンラインストアからだけです。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ミールセレクト 公式トップ</a>・<a href="https://meal-select.com/guide" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://meal-select.com/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2026年12月7日確認）</p>
        <SectionHeading id="brand">取り扱いブランドと商品数</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">公式のブランド一覧に掲載されていたのは、次の15ブランドです。</p>
        <p className="text-sm mb-6 leading-relaxed">紀ノ国屋・大戸屋・神戸コロッケ・にんべん・RFFF・利久・まつおか・柿安・ISETAN MITSUKOSHI THE FOOD・デリア食品・Deli comer・四陸・RF1・融合・いとはん</p>
        <p className="text-sm mb-6 leading-relaxed">商品一覧の件数は、2026年12月7日時点で219件でした（当サイト確認）。公式トップの「240種類」とは件数が異なります。時期によって取り扱いが入れ替わるためとみられます。商品一覧では「冷蔵6日以上」「冷蔵3日」などの保存方法・消費期限でも絞り込めます。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/user_data/brands" target="_blank" rel="noopener noreferrer" className="text-accent underline">お取扱いブランド</a>・<a href="https://meal-select.com/products/list" target="_blank" rel="noopener noreferrer" className="text-accent underline">商品一覧</a>（2026年12月7日確認）。ブランドは順次拡大予定と案内されています。</p>
        <SectionHeading id="plan">6つのプランと1食あたりの目安</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">プランは、届くおかずの範囲で3コース、人数で2つずつの計6つです。定期便の1回のお届けは3食分（3日分）で、金額は週替わりのメニューによって変わるため、公式は価格を目安の幅で示しています。</p>
        <ComparisonTable
          headers={["コース", "プラン", "3日分の価格目安（公式）", "1人1食あたり（当サイト計算）"]}
          rows={[
            ["主食・主菜・副菜", "大人1人", "3,400〜3,999円", "約1,133〜1,333円"],
            ["主食・主菜・副菜", "大人2人", "6,800〜7,999円", "約1,133〜1,333円"],
            ["主菜・副菜（ご飯は自分で炊く）", "大人2人", "6,000〜6,999円", "約1,000〜1,167円"],
            ["主菜・副菜（ご飯は自分で炊く）", "ファミリー", "9,000〜9,999円", "1日あたり約3,000〜3,333円"],
            ["副菜（主菜は自分で用意）", "大人2人", "4,000〜4,999円", "約667〜833円"],
            ["副菜（主菜は自分で用意）", "ファミリー", "6,000〜6,999円", "1日あたり約2,000〜2,333円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ミールセレクト 公式トップ</a>・<a href="https://meal-select.com/guide" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>の「定期プランと価格目安」（2026年12月7日確認）。1人1食あたりは、価格目安を3食（大人2人は6食）で割った当サイトの計算です。ファミリーの人数は公式に記載がないため、1日あたりで示しました。送料は含みません。</p>
        <p className="text-sm mb-6 leading-relaxed">プランと一緒に、お子さまのいる家庭向けの「おススメ追加の2品」オプション（1回800〜1,499円）も選べます。</p>
        <SectionHeading id="souryou">送料と送料無料になるプラン</SectionHeading>
        <ComparisonTable
          headers={["1回の購入金額（税込）", "送料（税込）"]}
          rows={[
            ["5,400円以上", "0円"],
            ["3,672〜5,399円", "200円"],
            ["3,671円以下", "600円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/user_data/delivery" target="_blank" rel="noopener noreferrer" className="text-accent underline">ミールセレクト 配送ポリシー</a>（2026年12月7日確認）。クーポン割引の前の金額で判定されます。</p>
        <p className="text-sm mb-6 leading-relaxed">価格目安と照らし合わせると、大人2人の「主食・主菜・副菜」「主菜・副菜」とファミリープランは、目安の範囲で送料無料（5,400円以上）になります。大人1人プラン（3,400〜3,999円）は、その週の金額によって送料が600円または200円かかり、大人2人の副菜プラン（4,000〜4,999円）は200円かかる計算です（当サイトの照合）。1人で使う場合は、単品を追加して5,400円以上にすると送料がかかりません。</p>
        <SectionHeading id="chuumon">定期便の注文締切とキャンセル</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>お届け予定日の7日前13時ごろ、その週の献立セットがカートに入り、LINEとメールで知らされる</li><li>お届け日の3日前13時までは、商品の入れ替え・削除・追加と、その週のキャンセルができる</li><li>締切までに操作しなければ、カートの中身がそのまま注文・決済される（その後は変更・キャンセル不可）</li><li>その週をキャンセルすると、翌週からお届けが再開される</li><li>1回の利用で解約することもでき、解約はお届け予定日の3日前13時までにマイページの「退会（解約）」から</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/guide" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://meal-select.com/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2026年12月7日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">支払いはクレジットカード（Visa・MasterCard・JCB・AMEX・Diners）のみで、後払いや代金引換はありません。ポイントは200円（税抜）ごとに1ポイントで、1ポイント＝1円として使えます。後払いに対応した宅食は<Link href="/articles/takushoku-atobarai/" className="text-accent underline">後払いできる宅食</Link>で比べています。</p>
        <SectionHeading id="area">配送エリアと届け方</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">配送エリアは、公式のご利用ガイドで「東京都港区・中央区（一部エリアを除く）を中心に2024年8月より段階的にサービス拡大予定」と案内されています。エリア外の住所では注文できず、LINE公式アカウントに登録するとエリア拡大の際に連絡を受けられます。</p>
        <p className="text-sm mb-6 leading-relaxed">お届けは、ミールセレクトの配送員または委託先の運送会社が玄関先まで届けます。配送時間枠は10:00-13:00・14:00-16:00・16:00-18:00・18:00-20:00・19:00-21:00で、曜日とエリアによって選べる枠が異なります。お届けの曜日・時間は毎週同じです。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://meal-select.com/guide" target="_blank" rel="noopener noreferrer" className="text-accent underline">ご利用ガイド</a>・<a href="https://meal-select.com/user_data/delivery" target="_blank" rel="noopener noreferrer" className="text-accent underline">配送ポリシー</a>（2026年12月7日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">全国に配送する冷凍の宅配弁当の料金は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食の料金白書</Link>で、作り置きのおかずを届けるサービスは<Link href="/articles/tsukurioki-takuhai/" className="text-accent underline">作り置きおかずの宅配</Link>で比べています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ミールセレクトは、15ブランドのお惣菜を管理栄養士監修の献立セットにして週1回届ける定期宅配です。主食付きの1人1食は価格目安から約1,133〜1,333円で、5,400円以上で送料無料になります。配送エリアは東京都港区・中央区中心の一部地域です。</p>
        <p className="text-sm mb-6 leading-relaxed">価格は週ごとのメニューで変わります。申し込む前に、公式サイトで配送エリアと最新の価格をご確認ください。</p>

        <OfficialButton>ミールセレクト公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/tsukurioki-takuhai/" className="text-accent hover:text-accent-dark transition-colors">作り置きおかずの宅配</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食の料金白書</Link></li>
            <li><Link href="/articles/takushoku-atobarai/" className="text-accent hover:text-accent-dark transition-colors">後払いできる宅食</Link></li>
            <li><Link href="/articles/souzai-takuhai/" className="text-accent hover:text-accent-dark transition-colors">お惣菜の宅配</Link></li>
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
