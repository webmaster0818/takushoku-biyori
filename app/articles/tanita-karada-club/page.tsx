import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "タニタの宅配弁当「からだ倶楽部」とは｜料金・配達エリア・夕食と翌朝食の献立、注文締切を公式で確認";
const ARTICLE_DESCRIPTION =
  "タニタ監修の宅配弁当「からだ倶楽部」（株式会社レパスト）について、5日分14,850円（税・宅配料込）の料金、1都3県の配達エリア、2026年12月の献立のカロリー・塩分、注文締切を公式サイトで確認しました（2026年12月11日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/tanita-karada-club/";
const OFFICIAL_URL = "https://karada-club.info/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "タニタ 宅配弁当, タニタ 宅食, からだ倶楽部, からだ倶楽部 口コミ, タニタ監修 宅配食, レパスト",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-11T00:00:00+09:00",
    modifiedTime: "2026-12-11T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "タニタの宅配弁当は今も申し込めますか？", answer: "申し込めます。タニタ監修の「からだ倶楽部」は株式会社レパストが提供しており、2026年12月11日時点で、公式サイトに2026年12月・2027年1月のメニューカレンダーが、公式通販に12月21日〜25日分以降の商品が掲載されています。" },
  { question: "料金はいくらですか？", answer: "夕食と翌朝食の2食1セットを5日分で14,850円（税・宅配料込）です。1セット（1日分）あたり2,970円、1食あたり1,485円になります（当サイト計算）。" },
  { question: "1日分だけ試せますか？", answer: "公式サイトでは、初めての方向けに1日分の体験コースを電話で受け付けると案内されています。体験コースの価格は2,376円と掲載されていますが、この案内の画像は2022年の価格改定より前から掲載されているため、申し込み時に電話で確認してください。" },
  { question: "配達エリアはどこですか？", answer: "東京都・神奈川県・千葉県・埼玉県の一部の地域です。東京23区全域と多摩地区の18市、横浜市・川崎市の全区、さいたま市・千葉市の一部の区などが対象で、エリア内でも一部届かない地域があります。" },
  { question: "注文の締切はいつですか？", answer: "5日分ごとに締切が決まっており、メニューカレンダーに記載されています。たとえば12月21日〜25日分は12月16日17時まで、2027年1月4日〜8日分は12月28日17時までです。" },
  { question: "冷凍の弁当ですか？", answer: "冷蔵のお弁当です。在宅時は手渡し、不在時は貸し出しの不在箱に蓄冷剤と一緒に入れて置き配され、設置から約8時間の保冷効果があると案内されています。" },
];

const sections = [
  { id: "answer", label: "タニタの宅配弁当「からだ倶楽部」とは" },
  { id: "ryokin", label: "料金と1食あたり" },
  { id: "kondate", label: "献立とカロリー・塩分（2026年12月）" },
  { id: "area", label: "配達エリアと受け取り方" },
  { id: "shimekiri", label: "注文の締切と支払い" },
  { id: "chuui", label: "申し込み前に確認したい点" },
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
          <span className="text-foreground">タニタの宅配弁当（からだ倶楽部）</span>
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


export default function TanitaKaradaClub() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-11T00:00:00+09:00",
    dateModified: "2026-12-11T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "タニタの宅配弁当（からだ倶楽部）" },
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
            <time dateTime="2026-12-11">公開: 2026年12月11日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">タニタが監修した宅配弁当として、2026年12月時点で公式サイトから申し込めるのが「からだ倶楽部」です。株式会社タニタが監修し、お食事宅配の株式会社レパストが届ける冷蔵のお弁当で、夕食と翌朝食を月曜〜金曜の5日分まとめて申し込みます。</p>
          <p className="mb-3">この記事では、2026年12月11日に公式サイトと公式通販で確認した料金・配達エリア・注文締切を整理し、2026年12月のメニューカレンダーに記載されたカロリーと塩分を当サイトで集計しました。試食にもとづく評価は行っていません。</p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">からだ倶楽部の要点</p>
          <p className="text-sm leading-relaxed mb-4">料金は夕食＋翌朝食の5日分で14,850円（税・宅配料込）、1食あたり1,485円です。配達は東京都・神奈川県・千葉県・埼玉県の一部に限られ、前払い制で5日分ごとに締切があります。2026年12月の献立では、1日分（2食）のエネルギーは888〜1,105kcal、1食の塩分はすべて3.0g以下でした（当サイト集計）。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>タニタが監修し、2食で1,000kcal前後・野菜350g以上・1食の塩分3g以下を掲げている</li><li>冷蔵の日替わり献立で、宅配料は料金に含まれる</li><li>初めての方向けの1日分の体験コースがある（電話受付）</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>配達エリアが1都3県の一部に限られる</li><li>1食1,485円と、冷凍の宅配弁当と比べて高め</li><li>前払い制で、締切後の注文・キャンセルはできない</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">からだ倶楽部 公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">タニタの宅配弁当「からだ倶楽部」とは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">からだ倶楽部は、健康総合企業の株式会社タニタが監修した宅配食です。公式通販の特定商取引法に基づく表示によると、販売業者は株式会社レパスト（東京都港区東新橋）で、同社の「レパスト宅配サービス（ストークお食事宅配便）」の1コースとして販売されています。</p>
        <p className="text-sm mb-6 leading-relaxed">公式サイトでは、献立の考え方として次の4点が掲げられています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>2食で1,000kcal前後（雑穀ご飯を使い、量を軽めにしている）</li><li>2食で野菜350g以上（厚生労働省「健康日本21」の1日の野菜摂取量の目標を基準に、夕食と翌朝食の合計で設計）</li><li>1食あたり塩分3g以下</li><li>野菜を大きめに切り、かみごたえのある調理にしている</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト</a>・<a href="https://shopping.stork-web.com/hpgen/HPB/shop/business.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">レパスト宅配サービス 特定商取引法に関する表示</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">この記事は、タニタが監修する宅配弁当のうち、公式サイトで申し込みを受け付けていることを確認できた「からだ倶楽部」を対象にしています。</p>
        <SectionHeading id="ryokin">料金と1食あたり</SectionHeading>
        <ComparisonTable
          headers={["項目", "内容"]}
          rows={[
            ["申し込みの単位", "1週間（月曜〜金曜の5日分）"],
            ["1日分の内容", "夕食＋翌朝食の2食1セット"],
            ["5日分の料金", "14,850円（税・宅配料込）"],
            ["1セット（1日分）あたり", "2,970円（当サイト計算）"],
            ["1食あたり", "1,485円（当サイト計算）"],
            ["送料", "無料（料金に含まれる）"],
            ["1日分の体験コース", "2,376円と掲載（電話受付。下記の注意を参照）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト</a>・<a href="https://karada-club.info/menu_kongetsu.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">2026年12月メニューカレンダー（PDF）</a>・<a href="https://shopping.stork-web.com/SHOP/202812/list.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式通販 からだ倶楽部 商品一覧</a>（2026年12月11日確認）。1日分・1食あたりは14,850円を5または10で割った当サイトの計算です。</p>
        <p className="text-sm mb-6 leading-relaxed">公式サイトに掲載されている2022年4月の価格改定のお知らせ（PDF）では、5日分の価格が11,880円から13,500円（税込）に改定されたと案内されていました。現在の公式サイト・メニューカレンダー・公式通販の価格は14,850円で、その後も改定されていることになります。1日分の体験コースの2,376円は、公式サイトの案内画像に記載された金額で、この画像は価格改定の前から掲載されているため、現在の価格は申し込み時に電話で確認してください。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/kakakukaitei.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">「レパスト宅配サービス」販売価格変更のお知らせ（2022年4月・PDF）</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">1食1,485円は、当サイトの料金白書で比べている冷凍の宅配弁当の1食あたりと比べると高めです。冷蔵の日替わり弁当で、送料と配達・置き配の費用が料金に含まれている点が異なります。各社の送料込みの1食を比べたい場合は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食の料金白書</Link>をご覧ください。</p>
        <SectionHeading id="kondate">献立とカロリー・塩分（2026年12月）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">2026年12月のメニューカレンダーに記載された20日分（11月30日〜12月25日）の数値を、当サイトで集計しました。夕食・翌朝食とも、主食は十六穀ご飯・もち麦ご飯・発芽玄米入りご飯のいずれかで、夕食は主菜と副菜2品、翌朝食は汁物・主菜・副菜・ゼリーの組み合わせです。</p>
        <ComparisonTable
          headers={["項目", "2026年12月の20日分（当サイト集計）"]}
          rows={[
            ["夕食のエネルギー", "430〜569kcal（平均482kcal）"],
            ["翌朝食のエネルギー", "430〜539kcal（平均488kcal）"],
            ["1日分（2食）のエネルギー", "888〜1,105kcal（平均970kcal）"],
            ["夕食の塩分", "1.72〜2.94g"],
            ["翌朝食の塩分", "1.81〜3.00g"],
            ["1日分（2食）の塩分", "3.54〜5.75g（平均4.87g）"],
          ]}
        />
        <ComparisonTable
          headers={["お届けの週", "夕食", "翌朝食", "1日分（2食）"]}
          rows={[
            ["11/30〜12/4", "439〜569kcal", "438〜522kcal", "919〜1,083kcal"],
            ["12/7〜12/11", "430〜566kcal", "430〜539kcal", "888〜1,105kcal"],
            ["12/14〜12/18", "441〜519kcal", "462〜533kcal", "911〜1,001kcal"],
            ["12/21〜12/25", "443〜567kcal", "447〜539kcal", "917〜1,056kcal"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/menu_kongetsu.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 2026年12月メニューカレンダー（PDF）</a>（2026年12月11日確認）。各日の夕食・翌朝食に記載されたエネルギーと塩分を当サイトで集計しました。</p>
        <p className="text-sm mb-6 leading-relaxed">1食の塩分は20日分40食すべてで3.0g以下で、公式が掲げる「1食あたり塩分3g以下」と一致していました。1日分のエネルギーも、公式の「2食で1,000kcal前後」の範囲に収まっています。</p>
        <p className="text-sm mb-6 leading-relaxed">2027年1月のメニューカレンダーでは、1月4日〜29日の4週分が、12月の4週分とほぼ同じ献立（同じ順番）になっていました。毎月まったく新しい献立になるわけではない点は、続けて利用する場合に知っておくとよいでしょう。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/menu_raigetsu.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 2027年1月メニューカレンダー（PDF）</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">塩分を抑えた宅配弁当を各社で比べたい場合は<Link href="/articles/genenshoku-takuhai/" className="text-accent underline">減塩食の宅配</Link>もご覧ください。持病などで食事の制限がある方は、利用の前に主治医や管理栄養士にご相談ください。</p>
        <SectionHeading id="area">配達エリアと受け取り方</SectionHeading>
        <ComparisonTable
          headers={["都県", "公式に掲載されている配達エリア"]}
          rows={[
            ["東京都", "23区全域／多摩地区の18市（稲城・清瀬・国立・小金井・国分寺・小平・狛江・立川・多摩・調布・西東京・八王子・東久留米・日野・府中・町田・三鷹・武蔵野）"],
            ["神奈川県", "横浜市の全18区・川崎市の全7区／鎌倉市・逗子市・藤沢市"],
            ["埼玉県", "さいたま市の浦和区・大宮区・桜区・中央区・南区／川口市"],
            ["千葉県", "千葉市の稲毛区・花見川区・美浜区／市川市・浦安市・松戸市・八千代市・鎌ヶ谷市・習志野市・船橋市"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト（配達エリア）</a>（2026年12月11日確認）。立川市・八王子市・町田市・逗子市・藤沢市・川口市は、一部届けられない区域があると案内されています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>在宅の場合：手渡しで受け取る。冷蔵品のため、すぐに冷蔵庫で保管する</li><li>不在の場合：貸し出しの不在箱に蓄冷剤と一緒に入れて、指定の場所に置き配される（設置から約8時間の保冷効果）</li><li>配達時間：午前9時ごろから午後にかけて順番に配達。時間の指定はできない</li><li>食べ方：黒い容器が当日の夕食、白い容器が翌日の朝食。フタを外し、ラップをかけて電子レンジで温める（夕食の冷菜は容器から出す）。容器は回収されず、家庭ごみとして捨てる</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト（商品の受け渡し・配達時間・お召し上がり方）</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍ではなく、近くの事業者が冷蔵の弁当を届ける宅配サービスを比べたい場合は<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>もご覧ください。</p>
        <SectionHeading id="shimekiri">注文の締切と支払い</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">からだ倶楽部は前金制で、入金を確認してからお届けの手配がされます。注文の締切は5日分ごとにメニューカレンダーに記載されており、締切後の注文・キャンセルはできません。2026年12月11日時点で公式通販に掲載されていた分と締切は次のとおりです。</p>
        <ComparisonTable
          headers={["お届けの5日分", "お申し込み・変更の締切（メニューカレンダー）"]}
          rows={[
            ["12月21日〜12月25日", "12月16日 17:00"],
            ["2027年1月4日〜1月8日", "12月28日 17:00"],
            ["1月11日〜1月15日", "1月6日 17:00"],
            ["1月18日〜1月22日", "1月13日 17:00"],
            ["1月25日〜1月29日", "1月20日 17:00"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://karada-club.info/menu_kongetsu.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">2026年12月メニューカレンダー</a>・<a href="https://karada-club.info/menu_raigetsu.pdf" target="_blank" rel="noopener noreferrer" className="text-accent underline">2027年1月メニューカレンダー</a>・<a href="https://shopping.stork-web.com/SHOP/202812/list.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式通販 からだ倶楽部 商品一覧</a>（2026年12月11日確認）。12月28日〜2027年1月1日の週は、メニューカレンダーにお届けの記載がありません。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>申し込み方法：公式通販（Web）または電話（0120-47-0089、平日10:00〜17:00）</li><li>Webの支払い方法：クレジットカード（VISA・Mastercard・JCB・AMEX・Diners）。支払い期限はお届け日の4営業日前まで</li><li>仕入れの都合により、締切前でも注文を締め切る場合があると案内されている</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shopping.stork-web.com/hpgen/HPB/shop/business.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">レパスト宅配サービス 特定商取引法に関する表示</a>・<a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト</a>（2026年12月11日確認）</p>
        <SectionHeading id="chuui">申し込み前に確認したい点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>食品のため、お客様都合の返品・交換はできない。不良品は商品到着当日の17時までに電話で連絡する</li><li>1日分の体験コースはWebでは受け付けておらず、電話で申し込む。体験後はアンケートの記入を依頼される</li><li>体験コースの案内画像では配達時間が「11時から18時30分」と記載されており、通常の配達時間（午前9時ごろから午後）とは異なる</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://shopping.stork-web.com/hpgen/HPB/shop/business.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">レパスト宅配サービス 特定商取引法に関する表示</a>・<a href="https://karada-club.info/" target="_blank" rel="noopener noreferrer" className="text-accent underline">からだ倶楽部 公式サイト（1日分ご体験コース）</a>（2026年12月11日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">配達エリア外の方や、冷凍で全国に届く宅配弁当を比べたい方は、<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向けの宅配弁当</Link>や<Link href="/articles/diet-osusume/" className="text-accent underline">ダイエット向けの宅配弁当</Link>もご覧ください。</p>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">タニタの宅配弁当として現在申し込めるのは、タニタが監修し株式会社レパストが届ける「からだ倶楽部」です。夕食と翌朝食の5日分で14,850円（税・宅配料込）、配達は東京都・神奈川県・千葉県・埼玉県の一部で、2026年12月の献立は1日分888〜1,105kcal、1食の塩分はすべて3.0g以下でした。</p>
        <p className="text-sm mb-6 leading-relaxed">料金や配達エリア、締切は変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>からだ倶楽部 公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/genenshoku-takuhai/" className="text-accent hover:text-accent-dark transition-colors">減塩食の宅配</Link></li>
            <li><Link href="/articles/chikaku-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">近くの宅配弁当の探し方</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向けの宅配弁当</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食の料金白書</Link></li>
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
