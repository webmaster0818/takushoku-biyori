# デリピックス まずい（kwexp 2026-12-01 20時の回「デリピックス まずい」576・「デリピックス 口コミ」も拾う）
# 一次情報: DELIPICKS 公式 /collection/ の __NEXT_DATA__（お弁当51セットの reviewSummary＝平均評価・件数）と
# 各 /products/<id>/ の reviewData（公式に掲載されたレビュー本文・★・投稿日）を 2026-12-01 に取得。
# 集計値は delipicks-ratings-20261201.tsv から機械計算（作り物の口コミは書かない・引用は原文ママ）
import csv
import statistics
from pathlib import Path

from kwexp_util import table, src, p, h2, h3, a, ul

CHK = "2026年12月1日"
COL = "https://deli-picks.com/collection/"
FAQ = "https://deli-picks.zendesk.com/hc/ja"


def prod(i):
    return f"https://deli-picks.com/products/{i}/"


rows = list(csv.DictReader(open(Path(__file__).with_name("delipicks-ratings-20261201.tsv"), encoding="utf-8"), delimiter="\t"))
rated = [r for r in rows if r["averageRating"]]
for r in rated:
    r["avg"] = float(r["averageRating"])
    r["n"] = int(r["reviewCount"])
N_ALL = len(rows)
N = len(rated)
NO_RATING = N_ALL - N
TOTAL = sum(r["n"] for r in rated)
MED = statistics.median(r["avg"] for r in rated)
WAVG = sum(r["avg"] * r["n"] for r in rated) / TOTAL
GE4 = sum(1 for r in rated if r["avg"] >= 4.0)
GE42 = sum(1 for r in rated if r["avg"] >= 4.2)
LT38 = sum(1 for r in rated if r["avg"] < 3.8)
rs = sorted(rated, key=lambda r: r["avg"])
LOW = rs[:5]
HIGH = sorted(rated, key=lambda r: -r["avg"])[:5]
GENRE_JA = {"Western": "洋食", "Japanese": "和食", "French": "フレンチ", "Chinese": "中華", "Ethnic": "エスニック"}
genre_rows = []
for g, ja in GENRE_JA.items():
    v = [r for r in rated if r["genre"] == g]
    if not v:
        continue
    genre_rows.append([ja, f"{len(v)}セット", f"{statistics.median(x['avg'] for x in v):.2f}", f"{min(x['avg'] for x in v):.2f}〜{max(x['avg'] for x in v):.2f}"])
# 分布（0.1刻み→帯）
BANDS = [(4.4, 5.01, "4.4以上"), (4.2, 4.4, "4.2〜4.39"), (4.0, 4.2, "4.0〜4.19"), (3.8, 4.0, "3.8〜3.99"), (0, 3.8, "3.8未満")]
band_rows = [[lbl, f"{sum(1 for r in rated if lo <= r['avg'] < hi)}セット"] for lo, hi, lbl in BANDS]
assert sum(int(x[1][:-3]) for x in band_rows) == N


def nm(r):
    return r["name"].replace("　", " ")


LOW_ROWS = [[nm(r), f"{r['avg']:.2f}", f"{r['n']:,}件"] for r in LOW]
HIGH_ROWS = [[nm(r), f"{r['avg']:.2f}", f"{r['n']:,}件"] for r in HIGH]

ID_YAKISOBA = "d9oqpei9io6g00fpusog"
ID_CUTLET = "d6q18vq9io6g00br3r70"
ID_CHALIAPIN = "TF1ea1j5HrweeQr1bEcH"
ID_VIN = "cofilti23akg00cbh5e0"
SRC = "DELIPICKS公式 商品ページのレビュー"

ARTICLE = {
    "slug": "delipicks-mazui",
    "component": "DelipicksMazuiPage",
    "name": "デリピックス（DELIPICKS）",
    "published": "2026-12-01",
    "title": f"デリピックスはまずい？公式レビュー{TOTAL // 10000}万件超を{N}メニューで集計｜評価が低いメニューと理由【2026年12月】",
    "description": f"デリピックス（DELIPICKS）はまずいのか、公式サイトに載っている{N}セットの平均評価（レビュー計{TOTAL:,}件）を集計しました。中央値は{MED:.2f}、4.0以上は{GE4}セット。評価が低いメニューの理由も公式レビューの原文で確認しています（{CHK}確認）。",
    "keywords": "デリピックス まずい, DELIPICKS まずい, デリピックス 口コミ, デリピックス 評判, デリピックス 評価, デリピックス おいしい, デリピックス レビュー",
    "cat": "口コミ・評判",
    "cat_id": "kuchikomi",
    "crumb": "デリピックスはまずい？公式レビューの集計",
    "official_url": "https://deli-picks.com/",
    "cta": "DELIPICKS 公式サイトを見る",
    "toc": [
        ("answer", "デリピックスはまずい？公式レビューの集計結果"),
        ("bunpu", "評価の分布とジャンル別の傾向"),
        ("low", "評価が低いメニュー5つ"),
        ("high", "評価が高いメニュー5つ"),
        ("good-reviews", "デリピックス（DELIPICKS）の良い口コミ・評判（出典付き）"),
        ("bad-reviews", "デリピックス（DELIPICKS）の悪い口コミ・評判（出典付き）"),
        ("erabikata", "「まずい」を避けるメニューの選び方"),
        ("faq", "よくある質問（FAQ）"),
        ("summary", "まとめ"),
    ],
    "lead": f'''          <p className="mb-3">
            フレンチシェフ監修の冷凍弁当<strong>デリピックス（DELIPICKS）</strong>は、公式サイトの各メニューに利用者のレビュー（★5段階）と平均評価を載せています。「まずい」という評判が本当かどうかを、この公式の数字で確かめました。
          </p>
          <p className="mb-3">
            {CHK}に公式のメニュー一覧からお弁当{N_ALL}セットの平均評価と件数を取得し、当サイトで集計しています。レビューが0件の{NO_RATING}セットを除く{N}セット、レビューは合計{TOTAL:,}件です。味についての記述は、公式に掲載されたレビューにもとづきます（試食にもとづく評価ではありません）。
          </p>''',
    "summary_title": "デリピックスはまずい？（要点）",
    "summary_box": f"公式に掲載された{N}セットの平均評価は、中央値{MED:.2f}（★5段階）、レビュー件数で重み付けすると{WAVG:.2f}です。4.0以上が{GE4}セット、3.8未満は{LT38}セットでした。「まずい」という評価は全体では少数で、評価が低いのは中華麺・カツレツなど特定のメニューに集中しています。低評価の理由は、麺のやわらかさ、肉の硬さ、副菜の酸味など、食感や好みに関するものが中心でした。",
    "point_labels": ("◎ 公式レビューで評価が高い点", "△ 公式レビューで指摘が多い点"),
    "good_points": [
        "ハンバーグ系は平均4.4以上・レビュー1万件前後",
        "ソースや副菜の味を評価する声が多い",
        f"{N}セット中{GE4}セットが平均4.0以上",
    ],
    "caution_points": [
        "焼きそばは麺がやわらかいという声が多い",
        "量が少ないと感じる人がいる",
        "副菜の酸味・味付けは好みが分かれる",
    ],
    "body_before_reviews": "\n".join([
        h2("answer", "デリピックスはまずい？公式レビューの集計結果"),
        table(
            ["項目", "集計結果"],
            [
                ["集計したお弁当セット", f"{N}セット（レビュー0件の{NO_RATING}セットを除く）"],
                ["レビューの合計", f"{TOTAL:,}件"],
                ["平均評価の中央値", f"{MED:.2f}（★5段階）"],
                ["レビュー件数で重み付けした平均", f"{WAVG:.2f}"],
                ["平均4.0以上のセット", f"{GE4}セット（{GE4 / N * 100:.0f}%）"],
                ["平均3.8未満のセット", f"{LT38}セット"],
            ],
        ),
        src(f"※出典: {a(COL, 'DELIPICKS公式 メニュー一覧')}に掲載された各セットの平均評価・レビュー件数（{CHK}取得・当サイト集計）。平均評価は公式の表示値で、当サイトによる味の評価ではありません。集計データは当サイトで保存しています（delipicks-ratings-20261201.tsv）。"),
        p(f"件数の多いハンバーグ系が平均を引き上げているため、重み付けした平均（{WAVG:.2f}）は中央値（{MED:.2f}）より高くなっています。メニュー全体で見ると「まずい」と評価されるセットは少数ですが、平均3.8未満のセットも{LT38}つあり、メニューによって評価に差があります。"),

        h2("bunpu", "評価の分布とジャンル別の傾向"),
        table(["平均評価", "セット数"], band_rows),
        table(["ジャンル（公式の分類）", "セット数", "平均評価の中央値", "最低〜最高"], genre_rows),
        src(f"※ジャンルは公式データの分類（Western・Japanese・French・Chinese・Ethnic）を当サイトで日本語にしたものです（{CHK}取得）。"),
        p("中央値はどのジャンルも4前後で、ジャンルによる大きな差はありません。ただし中華とエスニックは、中央値がやや低めです。中華には評価が低めの焼きそば2種が含まれています。"),

        h2("low", "評価が低いメニュー5つ"),
        table(["メニュー（公式の商品名）", "平均評価", "レビュー件数"], LOW_ROWS),
        src(f"※出典: {a(COL, 'DELIPICKS公式 メニュー一覧')}・各商品ページ（{CHK}取得）。"),
        p(f"平均評価がもっとも低いのは「{nm(LOW[0])}」（{LOW[0]['avg']:.2f}・{LOW[0]['n']}件）でした。公式の商品ページに載っている直近のレビューでは、カツレツの硬さ・パサつき、サルサソースと副菜の酸味が重なる点が挙げられています。2番目の「{nm(LOW[1])}」は、麺がやわらかい、焼き目の香ばしさがないという指摘が多く、あんや具材の味付けは評価されています。"),

        h2("high", "評価が高いメニュー5つ"),
        table(["メニュー（公式の商品名）", "平均評価", "レビュー件数"], HIGH_ROWS),
        src(f"※出典: {a(COL, 'DELIPICKS公式 メニュー一覧')}・各商品ページ（{CHK}取得）。"),
        p(f"上位はハンバーグ2種が占め、どちらもレビューが1万件前後あります。もっとも評価が高い「{nm(HIGH[0])}」は{HIGH[0]['n']:,}件で平均{HIGH[0]['avg']:.2f}でした。レビューの件数が多いほど、平均評価は少数の極端な意見に左右されにくくなります。"),
    ]),
    "good_intro": f"公式の商品ページに掲載されているレビュー（定期便の利用者による投稿）から、評価の高い2メニューの声を原文のまま引用します（{CHK}取得）。",
    "good_reviews": [
        {
            "title": "ハンバーグとソースの味",
            "reviews": [
                {"text": "機械で成形した味気ないハンバーグかと思っていたんですがそんな事はなくて、味も濃すぎなくて美味しかったです。", "meta": "★4・2026年11月23日投稿・ハンバーグ 飴色玉ねぎのシャリアピンソース", "sourceName": SRC, "sourceUrl": prod(ID_CHALIAPIN)},
                {"text": "今迄お弁当のハンバーグで期待外れのことが多かったのですが子のハンバーグはお店の味がしておいしかったです。", "meta": "★4・2026年11月28日投稿・ハンバーグ 自家製赤ワインソース", "sourceName": SRC, "sourceUrl": prod(ID_VIN)},
                {"text": "安定のハンバーグにシャリアピンソースがおいしい。玉ねぎとニンニクのソースなので和風感もありご飯に合います。副菜のじゃがいものソテーも風味豊かでおいしい。", "meta": "★4・2026年11月14日投稿", "sourceName": SRC, "sourceUrl": prod(ID_CHALIAPIN)},
            ],
        },
        {
            "title": "副菜・家族での評価",
            "reviews": [
                {"text": "こちらのお料理は、やはりソースが素晴らしいと思います。 副菜もハーブが効いていて家では真似のできない仕上がりです。", "meta": "★5・2026年11月28日投稿・ハンバーグ 自家製赤ワインソース", "sourceName": SRC, "sourceUrl": prod(ID_VIN)},
                {"text": "全部美味しかった！と6歳の子供が喜んでいました。", "meta": "★4・2026年11月24日投稿", "sourceName": SRC, "sourceUrl": prod(ID_VIN)},
                {"text": "大人でもこどもでも食べやすいです。米を炊かなくていいので助かります", "meta": "★5・2026年11月7日投稿・太麺中華焼きそば 海老の旨塩あん仕立て", "sourceName": SRC, "sourceUrl": prod(ID_YAKISOBA)},
            ],
        },
    ],
    "bad_intro": f"評価の低い2メニューと、評価の高いメニューに付いた注意点のレビューを原文のまま引用します（{CHK}取得）。",
    "bad_reviews": [
        {
            "title": "麺・肉の食感",
            "reviews": [
                {"text": "大きめの具材と味付けは満足だったのですが、麺がふにゃふにゃで残念な感じでした。", "meta": "★3・2026年11月15日投稿・太麺中華焼きそば 海老の旨塩あん仕立て", "sourceName": SRC, "sourceUrl": prod(ID_YAKISOBA)},
                {"text": "豚肉がパサついた感じがしました", "meta": "★3・2026年6月5日投稿・オーブンで仕立てたポークカツレツ", "sourceName": SRC, "sourceUrl": prod(ID_CUTLET)},
            ],
            "comment": "焼きそばについては、公式レビューにも「茹で麺だから当然だが」「麺に焼き目の香ばしさがない」という声があり、焼いた麺の食感を期待すると差を感じやすいメニューです。食感を重視する方は、レビュー件数が多く評価の高いハンバーグや煮込み系から試すと選び方の参考になります。",
        },
        {
            "title": "量・解凍",
            "reviews": [
                {"text": "美味い、もう少しボリュームがあればリピートしたい。", "meta": "★5・2026年11月18日投稿・ハンバーグ 飴色玉ねぎのシャリアピンソース", "sourceName": SRC, "sourceUrl": prod(ID_CHALIAPIN)},
                {"text": "電子レンジでなかなか芯までハンバーグが温まらない", "meta": "★5・2026年11月11日投稿", "sourceName": SRC, "sourceUrl": prod(ID_CHALIAPIN)},
            ],
            "comment": "量については、評価の高いメニューにも「もう少し欲しい」という声があります。温めムラは加熱時間で変わるため、商品ごとに記載された温め方を確認してください。",
        },
    ],
    "body_after_reviews": "\n".join([
        h2("erabikata", "「まずい」を避けるメニューの選び方"),
        ul([
            "初めての方は、レビュー件数が多く平均4.3以上のハンバーグ・時雨煮・ビーフシチューから選ぶと、評価が安定している",
            "麺の食感を重視する方は、中華焼きそば2種のレビューを読んでから選ぶ",
            "副菜の酸味（マリネ・サルサ）が苦手な方は、商品ページで副菜の内容を確認する",
            "レビューが少ないメニュー（数十件）は、平均評価が今後変わりやすい",
        ]),
        p(f"料金やお試しセットの内容は{a('/articles/delipicks-otameshi/', 'デリピックスのお試し・特徴')}、全メニューの栄養値は{a('/articles/delipicks-menu/', 'デリピックスのメニュー一覧')}、原材料と添加物の表示は{a('/articles/delipicks-tenkabutsu/', 'デリピックスの添加物')}で扱っています。"),
    ]),
    "faq": [
        ("デリピックスはまずいですか？", f"公式サイトに掲載された{N}セットの平均評価は中央値{MED:.2f}（★5段階）で、{GE4}セットが4.0以上です（{CHK}当サイト集計）。全体として「まずい」という評価は少数ですが、焼きそばやカツレツなど評価が3点台のメニューもあります。"),
        ("いちばん評価が高いメニューは何ですか？", f"{CHK}時点では「{nm(HIGH[0])}」で、平均{HIGH[0]['avg']:.2f}・レビュー{HIGH[0]['n']:,}件です。"),
        ("公式サイトのレビューは誰が書いていますか？", "公式の商品ページには、レビューごとに投稿日と★の数が表示されています。当サイトが取得したデータでは、引用したレビューはいずれも定期便の利用者による投稿として登録されていました。"),
        ("口コミの★は信用できますか？", "公式サイトに掲載された評価のため、掲載方法は運営会社が決めています。当サイトは評価の数字をそのまま集計し、内容の真偽は確認していません。レビュー件数が数十件のメニューは、平均が変わりやすい点にご注意ください。"),
    ],
    "summary": "\n".join([
        h2("summary", "まとめ"),
        p(f"デリピックスの公式レビュー{TOTAL:,}件を{N}セットで集計すると、平均評価の中央値は{MED:.2f}で、多くのメニューが4点前後の評価でした。評価が低いのは焼きそばとカツレツなど一部のメニューで、理由は食感や副菜の酸味が中心です。"),
        p("評価やメニューは入れ替わります。ご注文前に、公式サイトの商品ページで最新のレビューと内容をご確認ください。"),
    ]),
    "related": [
        ("/articles/delipicks-otameshi/", "デリピックスのお試し・特徴"),
        ("/articles/delipicks-menu/", "デリピックスのメニュー一覧"),
        ("/articles/delipicks-tenkabutsu/", "デリピックスの添加物"),
        ("/articles/delipicks-kaiyaku/", "デリピックスの解約方法"),
        ("/articles/reitou-bento-mazui/", "冷凍弁当はまずい？"),
        ("/articles/takushoku-ryokin-hakusho/", "宅食料金白書"),
    ],
}
