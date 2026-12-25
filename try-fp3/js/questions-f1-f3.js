window.FPApp = window.FPApp || {};
window.FPApp.questions = window.FPApp.questions || [];
(function () {
  function pick(arr, useShuffle) { return useShuffle ? arr[Math.floor(Math.random() * arr.length)] : arr[0]; }
  function fmt(n) { return Number(n).toLocaleString("ja-JP"); }

  window.FPApp.questions.push(
    // =========================================================================
    // Stage 1: ライフプランニングと資金計画 (1-1 〜 1-5)
    // =========================================================================

    // --- 1-1: FPと関連法規・家計管理 ---
    {
      id: "q-1-1-1", lessonId: "1-1", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "家計管理"], prerequisiteLessons: ["1-1"],
      question: "[[キャッシュフロー表]]に記入する収入金額は、手取り額である[[可処分所得]]ではなく、税込みの年収を使う。",
      answer: false,
      explanation: "誤りです。[[キャッシュフロー表]]には、年収から税金・社会保険料を差し引いた手取り額（[[可処分所得]]）を記入します。",
      commonMistake: "税込年収で計算すると、実際の貯蓄残高より過大に見積もってしまいます。"
    },
    {
      id: "q-1-1-2", lessonId: "1-1", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "関連法規"], prerequisiteLessons: ["1-1"],
      question: "税理士資格を持たない[[ファイナンシャル・プランナー]]であっても、顧客の具体的な所得金額に基づき所得税の税額計算や税務相談を行うことができる。",
      answer: false,
      explanation: "誤りです。具体的な税額計算や個別具体的な税務相談は税理士の独占業務であり、[[関連法規]]（税理士法）により無資格のFPは行えません。",
      commonMistake: "一般的な税制の仕組みの説明であれば、無資格のFPでも行うことができます。"
    },
    {
      id: "q-1-1-3", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "家計管理"], prerequisiteLessons: ["1-1"],
      question: "[[個人バランスシート]]を作成する際、保有している住宅や株式などの資産の評価額として用いる基準はどれか。",
      options: ["取得時の購入価格", "作成時点の時価", "固定資産税評価額"],
      answerIndex: 1,
      explanation: "[[個人バランスシート]]は、ある時点の家計の財産状況を表す表であるため、資産も負債も作成時点の「時価」で記入します。",
      commonMistake: "購入価格（簿価）ではなく、現時点で売却・返済する価値（時価）を使います。"
    },
    {
      id: "q-1-1-4", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "関連法規"], prerequisiteLessons: ["1-1"],
      question: "[[ファイナンシャル・プランナー]]の業務と[[関連法規]]の組合せとして、適切なものはどれか。",
      options: [
        "保険募集人の登録なしで、顧客に生命保険の勧誘・募集を行う",
        "弁護士資格なしで、顧客の離婚に伴う慰謝料の交渉代理を行う",
        "金融商品取引業の登録なしで、新聞記事などの一般的な経済動向を解説する"
      ],
      answerIndex: 2,
      explanation: "一般的な経済動向や制度の解説は誰でも可能です。保険募集には保険業法の登録、法律事務の代理には弁護士資格が必要です。",
      commonMistake: "「一般的な解説」はOK、「個別具体的な判断・勧誘・代理」は資格・登録が必要と整理しましょう。"
    },
    {
      id: "q-1-1-5", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "可処分所得"], prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { income: 500, tax: 30, social: 70 },
          { income: 600, tax: 40, social: 85 },
          { income: 450, tax: 25, social: 65 }
        ], useShuffle);
        const ans = scenario.income - scenario.tax - scenario.social;
        return {
          question: `年間給与収入${scenario.income}万円、所得税・住民税の合計${scenario.tax}万円、社会保険料${scenario.social}万円の会社員の[[可処分所得]]を求めなさい。`,
          fields: [{ label: "可処分所得", answer: ans, unit: "万円" }],
          explanation: `[[可処分所得]]＝年収－（所得税・住民税＋社会保険料）＝${scenario.income}－（${scenario.tax}＋${scenario.social}）＝${ans}万円です。`,
          commonMistake: "生命保険料や住宅ローン返済額は支出であり、可処分所得の計算では差し引きません。"
        };
      }
    },
    {
      id: "q-1-1-6", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "個人バランスシート"], prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { cash: 400, house: 2500, loan: 1800, carLoan: 100 },
          { cash: 600, house: 3000, loan: 2000, carLoan: 150 },
          { cash: 350, house: 2200, loan: 1500, carLoan: 50 }
        ], useShuffle);
        const assets = scenario.cash + scenario.house;
        const debts = scenario.loan + scenario.carLoan;
        const ans = assets - debts;
        return {
          question: `預貯金${scenario.cash}万円、自宅（時価）${scenario.house}万円、住宅ローン残高${scenario.loan}万円、自動車ローン残高${scenario.carLoan}万円の家庭の、[[個人バランスシート]]における純資産を求めなさい。`,
          fields: [{ label: "純資産", answer: ans, unit: "万円" }],
          explanation: `資産合計は${scenario.cash}＋${scenario.house}＝${assets}万円、負債合計は${scenario.loan}＋${scenario.carLoan}＝${debts}万円です。純資産＝${assets}－${debts}＝${ans}万円となります。`,
          commonMistake: "ローン残高（負債）は資産に足すのではなく、資産合計から差し引きます。"
        };
      }
    },

    // --- 1-2: 資金計画と6つの係数 ---
    {
      id: "q-1-2-1", lessonId: "1-2", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      question: "現在の元本を一定期間・一定利率で複利運用した場合の将来の金額を求める際に使うのは、[[現価係数]]である。",
      answer: false,
      explanation: "誤りです。現在の元本から将来の金額を求めるのは[[終価係数]]です。[[現価係数]]は将来の目標額から今必要な元本を求めるときに使います。",
      commonMistake: "「終わりの価格＝[[終価係数]]」「現在の価格＝[[現価係数]]」と覚えましょう。"
    },
    {
      id: "q-1-2-2", lessonId: "1-2", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      question: "将来の目標額を作るために、毎年一定額ずつ複利運用で積み立てる場合の「毎年の積立額」を求めるには、[[減債基金係数]]を用いる。",
      answer: true,
      explanation: "正しいです。将来の目標額に対して毎年の積立額を求めるときは[[減債基金係数]]を掛けます。",
      commonMistake: "毎年の積立額から将来の合計額を求めるのが[[年金終価係数]]で、ちょうど逆の関係です。"
    },
    {
      id: "q-1-2-3", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      question: "老後資金として1,000万円を準備し、年利2%で複利運用しながら10年間で毎年均等に取り崩す場合、「毎年の受取額」を求める係数はどれか。",
      options: ["[[資本回収係数]]", "[[年金現価係数]]", "[[減債基金係数]]"],
      answerIndex: 0,
      explanation: "手元の元本を複利運用しながら取り崩すときの「毎年の受取額」や、借入金の「毎年の返済額」を求めるときは[[資本回収係数]]を使います。",
      commonMistake: "毎年受け取りたい額から「今必要な元本」を逆算するのが[[年金現価係数]]です。"
    },
    {
      id: "q-1-2-4", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      question: "今後15年間、毎年60万円ずつ年利1%で複利運用しながら積み立てた場合の「15年後の合計額」を求める係数はどれか。",
      options: ["[[終価係数]]", "[[年金終価係数]]", "[[減債基金係数]]"],
      answerIndex: 1,
      explanation: "毎年一定額を積み立てたときの将来の合計額を求めるときは[[年金終価係数]]を使います。",
      commonMistake: "まとまった1回の元本運用なら[[終価係数]]、毎年の積立なら[[年金終価係数]]です。"
    },
    {
      id: "q-1-2-5", lessonId: "1-2", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const cap = pick([100, 200, 300], useShuffle);
        const coeff = 1.219;
        const ans = Math.round(cap * coeff * 10) / 10;
        return {
          question: `元本${cap}万円を年利2%で10年間複利運用した場合の将来の金額を求めなさい（10年・2%の終価係数：1.219、現価係数：0.820）。`,
          fields: [{ label: "将来の金額", answer: ans, unit: "万円" }],
          explanation: `現在の元本から将来の金額を求めるので[[終価係数]]を使います。${cap}×1.219＝${ans}万円です。`,
          commonMistake: "誤って現価係数（0.820）を掛けると元本より少なくなってしまいます。"
        };
      }
    },
    {
      id: "q-1-2-6", lessonId: "1-2", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "6つの係数"], prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const goal = pick([500, 600, 1000], useShuffle);
        const coeff = 0.0913;
        const ans = Math.round(goal * coeff * 100) / 100;
        return {
          question: `10年後に${goal}万円を準備するため、年利2%で毎年一定額を積み立てる場合、毎年の積立額を求めなさい（10年・2%の年金終価係数：10.950、減債基金係数：0.0913）。`,
          fields: [{ label: "毎年の積立額", answer: ans, unit: "万円" }],
          explanation: `将来の目標額から毎年の積立額を求めるので[[減債基金係数]]を使います。${goal}×0.0913＝${ans}万円です。`,
          commonMistake: "年金終価係数は積立額から将来額を求めるときに使います。"
        };
      }
    },

    // --- 1-3: 教育資金・住宅資金・住宅ローン ---
    {
      id: "q-1-3-1", lessonId: "1-3", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      question: "住宅ローンの返済方法のうち、同一の借入金額・金利・返済期間であれば、総返済額が少なくなるのは[[元利均等返済]]である。",
      answer: false,
      explanation: "誤りです。総返済額が少なくなるのは[[元金均等返済]]です。当初から元金を均等に減らしていくため、利息の合計が抑えられます。",
      commonMistake: "毎回の返済額が一定なのは[[元利均等返済]]、総返済額が少ないのは[[元金均等返済]]です。"
    },
    {
      id: "q-1-3-2", lessonId: "1-3", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      question: "住宅ローンの[[繰上返済]]において、同じ金額を繰り上げて返済する場合、返済額軽減型よりも期間短縮型の方が利息の軽減効果は大きい。",
      answer: true,
      explanation: "正しいです。期間短縮型は返済期間そのものを短くするため、その期間に発生するはずだった利息が丸ごとなくなり、軽減効果が大きくなります。",
      commonMistake: "毎月の家計負担を軽くしたいときは返済額軽減型、総支払額を減らしたいときは期間短縮型を選びます。"
    },
    {
      id: "q-1-3-3", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      question: "住宅金融支援機構と民間金融機関が提携して提供する[[フラット35]]の特徴として、適切なものはどれか。",
      options: [
        "変動金利型の住宅ローンである",
        "原則として保証人や保証料が不要である",
        "物件の技術基準は問われない"
      ],
      answerIndex: 1,
      explanation: "[[フラット35]]は最長35年の全期間固定金利型住宅ローンで、原則として保証人・保証料が不要です。物件には機構独自の技術基準が求められます。",
      commonMistake: "借入時の金利が完済まで変わらない「全期間固定金利」である点が最大の特徴です。"
    },
    {
      id: "q-1-3-4", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      question: "住宅ローンの[[元利均等返済]]における、返済初期と返済終盤の返済額の内訳に関する記述として正しいものはどれか。",
      options: [
        "当初は利息の割合が大きく、返済が進むにつれて元金の割合が増える",
        "当初は元金の割合が大きく、返済が進むにつれて利息の割合が増える",
        "返済開始から終了まで、元金と利息の割合は常に一定である"
      ],
      answerIndex: 0,
      explanation: "[[元利均等返済]]は合計返済額が一定ですが、当初は残高が多いため利息割合が大きく、返済が進むと残高が減って元金割合が増えます。",
      commonMistake: "毎回の「元金」が一定なのは[[元金均等返済]]です。"
    },
    {
      id: "q-1-3-5", lessonId: "1-3", stage: 1, level: 2, type: "choice",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          {
            q: "Aさんは「毎月の返済額を一定にして家計管理しやすくしたい」と考えている。適切な返済方法はどれか。",
            opts: ["[[元利均等返済]]", "[[元金均等返済]]", "一括返済"],
            idx: 0,
            exp: "毎回の返済額（元金＋利息）が一定で家計管理しやすいのは[[元利均等返済]]です。"
          },
          {
            q: "Bさんは「当初の返済負担が重くてもよいから、総返済額をできるだけ抑えたい」と考えている。適切な返済方法はどれか。",
            opts: ["[[元利均等返済]]", "[[元金均等返済]]", "変動金利のみ"],
            idx: 1,
            exp: "当初の返済額は大きいものの、元金の減りが早く総返済額が少なくなるのは[[元金均等返済]]です。"
          }
        ], useShuffle);
        return {
          question: scenario.q,
          options: scenario.opts,
          answerIndex: scenario.idx,
          explanation: scenario.exp,
          commonMistake: "「毎月一定＝元利均等」「総額お得＝元金均等」の軸で判断しましょう。"
        };
      }
    },
    {
      id: "q-1-3-6", lessonId: "1-3", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "住宅ローン"], prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const price = pick([3000, 4000, 5000], useShuffle);
        const pct = pick([10, 20], useShuffle);
        const down = price * pct / 100;
        const ans = price - down;
        return {
          question: `購入価格${fmt(price)}万円の住宅について、頭金を価格の${pct}%用意して残額を住宅ローンで借り入れる場合、借入額を求めなさい。`,
          fields: [{ label: "住宅ローン借入額", answer: ans, unit: "万円" }],
          explanation: `頭金は${fmt(price)}×${pct}%＝${fmt(down)}万円なので、借入額は${fmt(price)}－${fmt(down)}＝${ans}万円です。`,
          commonMistake: "頭金は購入価格に対する割合で計算し、総価格から差し引きます。"
        };
      }
    },

    // --- 1-4: 公的医療保険・雇用保険・労災保険 ---
    {
      id: "q-1-4-1", lessonId: "1-4", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "健康保険"], prerequisiteLessons: ["1-4"],
      question: "会社を退職した後、[[健康保険]]の[[任意継続被保険者]]になるためには、原則として退職日の翌日から20日以内に申請する必要がある。",
      answer: true,
      explanation: "正しいです。退職前に継続して2カ月以上の被保険者期間があり、退職日の翌日から20日以内に申請すれば最長2年間継続加入できます。",
      commonMistake: "保険料は事業主負担がなくなり、全額自己負担（ただし上限あり）になる点も頻出です。"
    },
    {
      id: "q-1-4-2", lessonId: "1-4", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "労災保険"], prerequisiteLessons: ["1-4"],
      question: "[[労災保険]]の保険料は、原則として事業主と労働者が折半して負担する。",
      answer: false,
      explanation: "誤りです。[[労災保険]]の保険料は、全額を事業主が負担します（労働者の負担はありません）。",
      commonMistake: "[[健康保険]]や[[厚生年金]]は労使折半ですが、[[労災保険]]は全額事業主負担です。"
    },
    {
      id: "q-1-4-3", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "健康保険"], prerequisiteLessons: ["1-4"],
      question: "[[健康保険]]の[[出産育児一時金]]の原則的な支給額（1児あたり・産科医療補償制度対象）はどれか。",
      options: ["42万円", "48.8万円", "50万円"],
      answerIndex: 2,
      explanation: "[[出産育児一時金]]は原則として1児あたり50万円支給されます（産科医療補償制度対象外の場合は48.8万円）。",
      commonMistake: "2023年4月以降の改正額「50万円」を確実に覚えておきましょう。"
    },
    {
      id: "q-1-4-4", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "雇用保険"], prerequisiteLessons: ["1-4"],
      question: "[[雇用保険]]の[[育児休業給付金]]について、育児休業開始から180日目までの給付率はどれか。",
      options: ["休業開始時賃金の50%", "休業開始時賃金の67%", "休業開始時賃金の80%"],
      answerIndex: 1,
      explanation: "[[育児休業給付金]]は、開始から180日までは休業開始時賃金日額の67%、181日目以降は50%が支給されます。",
      commonMistake: "180日を境に67%から50%に変わる数字の切り替えが頻出です。"
    },
    {
      id: "q-1-4-5", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "健康保険"], prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { std: 300000, days: 10 },
          { std: 360000, days: 12 },
          { std: 270000, days: 9 }
        ], useShuffle);
        const daily = scenario.std / 30;
        const unitBenefit = Math.round(daily * 2 / 3);
        const ans = unitBenefit * scenario.days;
        return {
          question: `標準報酬月額${fmt(scenario.std)}円（標準報酬日額${fmt(daily)}円）の会社員が、業務外のケガで連続休業し、4日目以降に[[傷病手当金]]を${scenario.days}日分受給する場合の支給額を求めなさい（1日あたり標準報酬日額の2/3として計算）。`,
          fields: [{ label: "傷病手当金の支給額", answer: ans, unit: "円" }],
          explanation: `1日あたりの支給額は${fmt(daily)}×2/3＝${fmt(unitBenefit)}円です。${scenario.days}日分なので${fmt(unitBenefit)}×${scenario.days}＝${ans}円となります。`,
          commonMistake: "最初の連続3日間（待期期間）は支給対象外で、4日目から支給されます。"
        };
      }
    },
    {
      id: "q-1-4-6", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "雇用保険"], prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const cost = pick([20, 30, 40], useShuffle);
        const ans = cost * 0.2;
        return {
          question: `[[雇用保険]]の一般[[教育訓練給付金]]の対象講座を受講・修了し、支払った教育訓練経費が${cost}万円だった場合の支給額（給付率20%、上限10万円）を求めなさい。`,
          fields: [{ label: "支給額", answer: ans, unit: "万円" }],
          explanation: `一般教育訓練給付金は支払った経費の20%（上限10万円）なので、${cost}×0.2＝${ans}万円です。`,
          commonMistake: "経費が50万円を超える場合でも、一般教育訓練給付金の上限は10万円です。"
        };
      }
    },

    // --- 1-5: 公的年金・私的年金 ---
    {
      id: "q-1-5-1", lessonId: "1-5", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "公的年金"], prerequisiteLessons: ["1-5"],
      question: "[[老齢基礎年金]]の[[繰上げ受給]]をした場合、1カ月繰り上げるごとに年金額は0.7%減額される。",
      answer: false,
      explanation: "誤りです。[[繰上げ受給]]は1カ月につき「0.4%」減額（60歳からなら最大24%減）です。0.7%は[[繰下げ受給]]の増額率です。",
      commonMistake: "繰上げ＝「−0.4%／月」、繰下げ＝「＋0.7%／月」を混同しないようにしましょう。"
    },
    {
      id: "q-1-5-2", lessonId: "1-5", stage: 1, level: 1, type: "ox",
      tags: ["ライフプラン", "私的年金"], prerequisiteLessons: ["1-5"],
      question: "個人型[[確定拠出年金]]（iDeCo）や[[小規模企業共済]]の掛金は、その全額が所得控除の対象となる。",
      answer: true,
      explanation: "正しいです。iDeCoの掛金と[[小規模企業共済]]の掛金は、どちらも「小規模企業共済等掛金控除」として全額が所得控除されます。",
      commonMistake: "生命保険料控除のような上限枠の制限ではなく、支払った掛金の全額が控除されます。"
    },
    {
      id: "q-1-5-3", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "公的年金"], prerequisiteLessons: ["1-5"],
      question: "[[老齢基礎年金]]を原則65歳から受け取るために必要な受給資格期間（保険料納付済期間・免除期間等の合計）は最低何年以上か。",
      options: ["10年以上", "25年以上", "40年以上"],
      answerIndex: 0,
      explanation: "[[老齢基礎年金]]の受給資格期間は10年以上です。40年（480カ月）すべて納付すると満額を受け取れます。",
      commonMistake: "かつては25年以上でしたが、現在は10年以上に短縮されています。"
    },
    {
      id: "q-1-5-4", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "公的年金"], prerequisiteLessons: ["1-5"],
      question: "[[国民年金]]の[[遺族基礎年金]]を受給できる遺族の範囲として、正しいものはどれか。",
      options: [
        "子どものいない配偶者",
        "子のある配偶者、または子",
        "生計を維持されていた父母"
      ],
      answerIndex: 1,
      explanation: "[[遺族基礎年金]]は、原則として「子のある配偶者」または「子」（18歳到達年度の末日まで等）にのみ支給されます。",
      commonMistake: "子のいない配偶者や父母には、[[遺族基礎年金]]は支給されません。"
    },
    {
      id: "q-1-5-5", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "公的年金"], prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { years: 2, type: "up", rate: 0.4, label: "減額率" },
          { years: 5, type: "up", rate: 0.4, label: "減額率" },
          { years: 3, type: "down", rate: 0.7, label: "増額率" },
          { years: 5, type: "down", rate: 0.7, label: "増額率" }
        ], useShuffle);
        const months = scenario.years * 12;
        const ans = Math.round(months * scenario.rate * 10) / 10;
        if (scenario.type === "up") {
          return {
            question: `[[老齢基礎年金]]を65歳より${scenario.years}年（${months}カ月）早く[[繰上げ受給]]する場合の${scenario.label}を求めなさい。`,
            fields: [{ label: "減額率", answer: ans, unit: "%" }],
            explanation: `[[繰上げ受給]]は1カ月につき0.4%減額されるため、${months}カ月×0.4%＝${ans}%減額されます。`,
            commonMistake: "繰上げは0.4%、繰下げは0.7%です。"
          };
        }
        return {
          question: `[[老齢基礎年金]]を65歳より${scenario.years}年（${months}カ月）遅く[[繰下げ受給]]する場合の${scenario.label}を求めなさい。`,
          fields: [{ label: "増額率", answer: ans, unit: "%" }],
          explanation: `[[繰下げ受給]]は1カ月につき0.7%増額されるため、${months}カ月×0.7%＝${ans}%増額されます。`,
          commonMistake: "繰下げ受給は最大75歳（120カ月・84%増）まで可能です。"
        };
      }
    },
    {
      id: "q-1-5-6", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "私的年金"], prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const monthly = pick([2, 3, 5, 7], useShuffle);
        const ans = monthly * 12;
        return {
          question: `個人事業主が[[小規模企業共済]]に毎月${monthly}万円を1年間（12カ月）掛けた場合、その年の所得税の計算で控除できる小規模企業共済等掛金控除の金額を求めなさい。`,
          fields: [{ label: "所得控除額", answer: ans, unit: "万円" }],
          explanation: `[[小規模企業共済]]の掛金は全額所得控除の対象です。${monthly}万円×12カ月＝${ans}万円が控除できます。`,
          commonMistake: "掛金の上限は月額7万円（年額84万円）です。"
        };
      }
    },

    // =========================================================================
    // Stage 2: リスク管理（保険） (2-1 〜 2-5)
    // =========================================================================

    // --- 2-1: 保険の基礎・法規 ---
    {
      id: "q-2-1-1", lessonId: "2-1", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      question: "生命保険契約の[[クーリング・オフ]]は、申込日または書面交付日のいずれか遅い日から、原則として8日以内であれば無条件で撤回できる。",
      answer: true,
      explanation: "正しいです。所定の期間（原則8日以内）に書面または電磁的記録で申し出れば、申込みの撤回・解除ができます。",
      commonMistake: "保険期間が1年以下の契約や、医師の診査を受けた契約などは[[クーリング・オフ]]の対象外です。"
    },
    {
      id: "q-2-1-2", lessonId: "2-1", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      question: "生命保険会社が破綻した場合、[[保険契約者保護機構]]によって、原則として既払込保険料の100%が補償される。",
      answer: false,
      explanation: "誤りです。生命保険会社が破綻した場合、補償されるのは破綻時点の「責任準備金等の90%」までです（高予定利率契約を除く）。",
      commonMistake: "「払込保険料の100%」ではなく「責任準備金等の90%」である点に注意しましょう。"
    },
    {
      id: "q-2-1-3", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      question: "生命保険の[[クーリング・オフ]]制度が適用されない（対象外となる）契約はどれか。",
      options: [
        "保険会社の営業担当者の訪問を受けて自宅で申し込んだ契約",
        "保険会社の医師による診査を受けた契約",
        "郵便や電話で申し込んだ長期契約"
      ],
      answerIndex: 1,
      explanation: "保険会社が指定した医師の診査を受けた契約、保険期間が1年以下の契約、法人契約、営業所等で申し込んだ契約などは対象外です。",
      commonMistake: "医師の診査を受けた契約は、慎重な意思確認ができているとみなされ対象外になります。"
    },
    {
      id: "q-2-1-4", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      question: "[[契約者配当金]]の財源となる「3利源」に含まれないものはどれか。",
      options: ["死差益", "利差益", "為替差益"],
      answerIndex: 2,
      explanation: "生命保険の予定と実績の差から生じる3利源は「死差益」「利差益」「費差益」の3つです。為替差益は含まれません。",
      commonMistake: "死亡率（死差益）・運用利回り（利差益）・事業費（費差益）の3点セットで覚えましょう。"
    },
    {
      id: "q-2-1-5", lessonId: "2-1", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const reserve = pick([200, 400, 500], useShuffle);
        const ans = reserve * 0.9;
        return {
          question: `加入していた生命保険会社が破綻した際、破綻時点の責任準備金が${reserve}万円だった場合、[[保険契約者保護機構]]によって補償される金額の上限を求めなさい（高予定利率契約ではないものとする）。`,
          fields: [{ label: "補償上限額", answer: ans, unit: "万円" }],
          explanation: `生命保険会社破綻時は責任準備金等の90%まで補償されるため、${reserve}×0.9＝${ans}万円となります。`,
          commonMistake: "損害保険は分野により80〜100%補償ですが、生命保険は原則90%です。"
        };
      }
    },
    {
      id: "q-2-1-6", lessonId: "2-1", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "関連法規"], prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          {
            q: "保険契約の申込日が5月1日、重要事項説明書兼クーリング・オフ書面の交付日が5月4日だった場合、原則8日以内の起算日はいつか。",
            opts: ["5月1日", "5月4日", "5月10日"],
            idx: 1,
            exp: "申込日（5月1日）と書面交付日（5月4日）のうち「遅い日」である5月4日から起算して8日以内です。"
          },
          {
            q: "書面の交付日が6月1日、保険契約の申込日が6月3日だった場合、原則8日以内の起算日はいつか。",
            opts: ["6月1日", "6月3日", "6月11日"],
            idx: 1,
            exp: "書面交付日（6月1日）と申込日（6月3日）のうち「遅い日」である6月3日から起算して8日以内です。"
          }
        ], useShuffle);
        return {
          question: scenario.q,
          options: scenario.opts,
          answerIndex: scenario.idx,
          explanation: scenario.exp,
          commonMistake: "「いずれか遅い日」から8日以内と覚えましょう。"
        };
      }
    },

    // --- 2-2: 生命保険の種類と特徴 ---
    {
      id: "q-2-2-1", lessonId: "2-2", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      question: "[[定期保険]]は、一定期間のみ保障する掛け捨て型の保険であり、満期保険金はない。",
      answer: true,
      explanation: "正しいです。[[定期保険]]は保障期間が定められており、満期保険金がないため、同条件の終身保険や養老保険に比べて保険料が割安です。",
      commonMistake: "満期保険金と死亡保険金が同額なのは[[養老保険]]です。"
    },
    {
      id: "q-2-2-2", lessonId: "2-2", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      question: "[[先進医療特約]]は、先進医療を受けた際の技術料だけでなく、通常の診察代や入院費・食事代もすべて保障する。",
      answer: false,
      explanation: "誤りです。[[先進医療特約]]が保障するのは厚生労働大臣が承認した先進医療の「技術料」のみです。通常の診察・入院費等は公的医療保険の対象となります。",
      commonMistake: "先進医療の技術料は全額自己負担ですが、一般の診療部分は健康保険が使えます。"
    },
    {
      id: "q-2-2-3", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      question: "死亡保険金と満期保険金が同額に設定されている貯蓄型の生命保険はどれか。",
      options: ["[[定期保険]]", "[[終身保険]]", "[[養老保険]]"],
      answerIndex: 2,
      explanation: "[[養老保険]]は保険期間内に死亡すれば死亡保険金、生きて満期を迎えれば同額の満期保険金が受け取れる貯蓄型保険です。",
      commonMistake: "保険料は一般的に 定期保険 ＜ 終身保険 ＜ 養老保険 の順に高くなります。"
    },
    {
      id: "q-2-2-4", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      question: "[[収入保障保険]]の特徴として、適切なものはどれか。",
      options: [
        "保険期間が経過するほど死亡保険金の受取総額が減少するため、保険料が割安である",
        "保険期間が経過するほど死亡保険金の受取総額が増加する",
        "満期時に必ず満期保険金が受け取れる"
      ],
      answerIndex: 0,
      explanation: "[[収入保障保険]]は遺族へ年金形式で保険金を支払う保険で、時間の経過とともに残りの受取期間が短くなるため保険料が割安です。",
      commonMistake: "一時金で受け取ることも可能ですが、年金形式より受取総額は少なくなります。"
    },
    {
      id: "q-2-2-5", lessonId: "2-2", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { monthly: 15, yearsLeft: 10 },
          { monthly: 20, yearsLeft: 8 },
          { monthly: 10, yearsLeft: 15 }
        ], useShuffle);
        const ans = scenario.monthly * 12 * scenario.yearsLeft;
        return {
          question: `保険期間60歳満了の[[収入保障保険]]（月額給付${scenario.monthly}万円）に加入していた被保険者が、残存期間${scenario.yearsLeft}年の時点で死亡した場合、遺族が満了までに受け取る保険金の総額を求めなさい。`,
          fields: [{ label: "受取総額", answer: ans, unit: "万円" }],
          explanation: `月額${scenario.monthly}万円×12カ月×残り${scenario.yearsLeft}年＝${ans}万円となります。`,
          commonMistake: "[[収入保障保険]]は年金形式で支払われるため、残存年数に応じて総額が変わります。"
        };
      }
    },
    {
      id: "q-2-2-6", lessonId: "2-2", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          {
            q: "同一の被保険者・保険金額・保険期間（終身保険は一生涯）で加入する場合、一般的に保険料が最も安くなるのはどれか。",
            opts: ["[[定期保険]]", "[[終身保険]]", "[[養老保険]]"],
            idx: 0,
            exp: "掛け捨て型で満期保険金のない[[定期保険]]が最も割安です。"
          },
          {
            q: "一生涯の死亡保障があり、相続対策や貯蓄目的にもよく活用される生命保険はどれか。",
            opts: ["[[定期保険]]", "[[終身保険]]", "[[収入保障保険]]"],
            idx: 1,
            exp: "保障が一生涯続き解約返戻金もある[[終身保険]]が相続対策に適しています。"
          }
        ], useShuffle);
        return {
          question: scenario.q,
          options: scenario.opts,
          answerIndex: scenario.idx,
          explanation: scenario.exp,
          commonMistake: "目的（割安な保障／一生涯保障／満期資金）と保険種類をセットで整理しましょう。"
        };
      }
    },

    // --- 2-3: 生命保険の見直しと税金 ---
    {
      id: "q-2-3-1", lessonId: "2-3", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "生命保険"], prerequisiteLessons: ["2-3"],
      question: "[[払済保険]]に変更すると、元の契約の解約返戻金をもとに「保険金額を変えず、保障期間を短くした」定期保険になる。",
      answer: false,
      explanation: "誤りです。保険金額を変えずに保障期間を短くするのは[[延長保険]]です。[[払済保険]]は「保障期間を変えず、保険金額を減らした」一時払保険になります。",
      commonMistake: "「期間そのまま・金額減＝払済」「金額そのまま・期間短＝延長」と覚えましょう。"
    },
    {
      id: "q-2-3-2", lessonId: "2-3", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-3"],
      question: "個人契約の生命保険で受け取る[[契約者配当金]]は、原則として非課税である。",
      answer: true,
      explanation: "正しいです。個人契約の[[契約者配当金]]は「保険料の割戻し」という性質があるため、原則として非課税となります。",
      commonMistake: "ただし、保険金を受け取るタイミングで配当金を同時に受け取る場合は課税対象に含まれます。"
    },
    {
      id: "q-2-3-3", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-3"],
      question: "新契約の[[生命保険料控除]]（所得税）において、一般・介護医療・個人年金の3枠の合計最高控除額はいくらか。",
      options: ["10万円", "12万円", "15万円"],
      answerIndex: 1,
      explanation: "新契約の[[生命保険料控除]]（所得税）は3つの枠それぞれ最高4万円で、合計最高12万円が控除できます。",
      commonMistake: "住民税の場合は各枠2.8万円、合計最高7万円です。所得税と混同しないよう注意しましょう。"
    },
    {
      id: "q-2-3-4", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-3"],
      question: "契約者（保険料負担者）＝夫、被保険者＝夫、満期保険金受取人＝夫の[[養老保険]]で満期保険金を受け取った場合、課税される税金はどれか。",
      options: ["所得税（一時所得）", "贈与税", "相続税"],
      answerIndex: 0,
      explanation: "保険料を負担した本人（夫）が満期保険金を受け取る場合は、所得税（[[一時所得]]）の課税対象となります。",
      commonMistake: "「自分でお金を払って自分で満期金をもらう＝所得税（一時所得）」です。"
    },
    {
      id: "q-2-3-5", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { general: 4, care: 3, pension: 4 },
          { general: 4, care: 4, pension: 2 },
          { general: 3.5, care: 4, pension: 4 }
        ], useShuffle);
        const ans = Math.round((scenario.general + scenario.care + scenario.pension) * 10) / 10;
        return {
          question: `新契約の[[生命保険料控除]]（所得税）の控除額が、一般${scenario.general}万円、介護医療${scenario.care}万円、個人年金${scenario.pension}万円であった場合の合計控除額を求めなさい。`,
          fields: [{ label: "合計控除額", answer: ans, unit: "万円" }],
          explanation: `各枠の上限は4万円、合計上限は12万円です。${scenario.general}＋${scenario.care}＋${scenario.pension}＝${ans}万円となります。`,
          commonMistake: "新契約は各枠4万円・合計12万円まで控除できます。"
        };
      }
    },
    {
      id: "q-2-3-6", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { benefit: 400, paid: 250 },
          { benefit: 500, paid: 300 },
          { benefit: 350, paid: 200 }
        ], useShuffle);
        const ichiji = scenario.benefit - scenario.paid - 50;
        const ans = ichiji / 2;
        return {
          question: `本人契約の[[養老保険]]が満期となり、満期保険金${scenario.benefit}万円を受け取った（既払込保険料${scenario.paid}万円）。総所得金額に算入される[[一時所得]]の金額を求めなさい。`,
          fields: [{ label: "総所得金額への算入額", answer: ans, unit: "万円" }],
          explanation: `一時所得＝${scenario.benefit}－${scenario.paid}－特別控除50＝${ichiji}万円。総所得金額への算入はその1/2なので、${ichiji}÷2＝${ans}万円です。`,
          commonMistake: "特別控除50万円を引いた後、総所得算入時に「1/2」を掛けるのを忘れないようにしましょう。"
        };
      }
    },

    // --- 2-4: 火災保険・地震保険 ---
    {
      id: "q-2-4-1", lessonId: "2-4", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-4"],
      question: "[[地震保険]]は、[[火災保険]]に加入していなくても単独で契約することができる。",
      answer: false,
      explanation: "誤りです。[[地震保険]]は単独で契約することはできず、必ず[[火災保険]]に付帯して加入します。",
      commonMistake: "火災保険の契約途中からでも、[[地震保険]]を付帯して加入することができます。"
    },
    {
      id: "q-2-4-2", lessonId: "2-4", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-4"],
      question: "地震による津波や噴火が原因で建物が損害を受けた場合、通常の[[火災保険]]だけでは補償されない。",
      answer: true,
      explanation: "正しいです。地震・噴火またはこれらによる津波を原因とする損害は、[[火災保険]]では補償されず、[[地震保険]]で備える必要があります。",
      commonMistake: "地震が原因の火災（延焼を含む）も[[火災保険]]の対象外になる点に注意しましょう。"
    },
    {
      id: "q-2-4-3", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-4"],
      question: "[[地震保険]]の保険金額の上限（建物／家財）として、正しいものはどれか。",
      options: [
        "建物3,000万円 ／ 家財1,000万円",
        "建物5,000万円 ／ 家財1,000万円",
        "建物5,000万円 ／ 家財2,000万円"
      ],
      answerIndex: 1,
      explanation: "[[地震保険]]の保険金額は火災保険金額の30%〜50%の範囲で設定し、上限は建物5,000万円・家財1,000万円です。",
      commonMistake: "「建物5,000万・家財1,000万」はFP3級の超頻出数値です。"
    },
    {
      id: "q-2-4-4", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-4"],
      question: "[[地震保険料控除]]の控除限度額（所得税／住民税）として、正しいものはどれか。",
      options: [
        "所得税5万円 ／ 住民税2.5万円",
        "所得税4万円 ／ 住民税2.8万円",
        "所得税10万円 ／ 住民税5万円"
      ],
      answerIndex: 0,
      explanation: "[[地震保険料控除]]の上限は、所得税が最高5万円、住民税が最高2.5万円（支払額の1/2）です。",
      commonMistake: "所得税は「支払保険料の全額（上限5万円）」、住民税は「支払保険料の1/2（上限2.5万円）」です。"
    },
    {
      id: "q-2-4-5", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const fire = pick([2000, 3000, 4000], useShuffle);
        const ans = fire * 0.5;
        return {
          question: `建物の[[火災保険]]の保険金額が${fmt(fire)}万円の場合、付帯する[[地震保険]]で設定できる最大の保険金額を求めなさい。`,
          fields: [{ label: "地震保険の最大金額", answer: ans, unit: "万円" }],
          explanation: `[[地震保険]]は火災保険金額の30%〜50%（建物上限5,000万円）です。${fmt(fire)}×50%＝${ans}万円となります。`,
          commonMistake: "火災保険が1億円を超えていても、建物の地震保険上限は5,000万円です。"
        };
      }
    },
    {
      id: "q-2-4-6", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "税金"], prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const paid = pick([3, 4, 6], useShuffle);
        const ans = Math.min(paid, 5);
        return {
          question: `その年に支払った[[地震保険]]の保険料が${paid}万円であった場合、所得税の[[地震保険料控除]]として控除できる金額を求めなさい。`,
          fields: [{ label: "所得税の控除額", answer: ans, unit: "万円" }],
          explanation: `所得税の[[地震保険料控除]]は支払額の全額（最高5万円）です。支払額${paid}万円なので控除額は${ans}万円となります。`,
          commonMistake: "支払額が5万円を超えても、所得税の控除上限は5万円です。"
        };
      }
    },

    // --- 2-5: 自動車保険・傷害保険・第三分野 ---
    {
      id: "q-2-5-1", lessonId: "2-5", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      question: "[[自賠責保険]]は、自動車事故による相手方の車両やガードレールなどの「対物損害」も補償する。",
      answer: false,
      explanation: "誤りです。[[自賠責保険]]は被害者救済のための「対人賠償」のみが対象であり、対物損害は補償されません。",
      commonMistake: "対物損害や運転者自身のケガに備えるには、任意の自動車保険が必要です。"
    },
    {
      id: "q-2-5-2", lessonId: "2-5", stage: 2, level: 1, type: "ox",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      question: "一般的な[[傷害保険]]では、「急激・偶然・外来」の事故によるケガが補償されるが、病気や地震・津波によるケガは原則として対象外である。",
      answer: true,
      explanation: "正しいです。[[傷害保険]]は偶然の外来事故によるケガを補償する保険であり、病気や地震・噴火・津波によるケガは原則補償されません。",
      commonMistake: "細菌性食中毒も一般的な普通傷害保険では原則対象外となります。"
    },
    {
      id: "q-2-5-3", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      question: "[[自賠責保険]]の被害者1人あたりの支払限度額（死亡／傷害）として、正しいものはどれか。",
      options: [
        "死亡3,000万円 ／ 傷害120万円",
        "死亡4,000万円 ／ 傷害200万円",
        "死亡3,000万円 ／ 傷害200万円"
      ],
      answerIndex: 0,
      explanation: "[[自賠責保険]]の支払限度額は、死亡3,000万円、傷害120万円、後遺障害（最高）4,000万円です。",
      commonMistake: "4,000万円は後遺障害の最高額、死亡は3,000万円と整理しましょう。"
    },
    {
      id: "q-2-5-4", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      question: "[[個人賠償責任保険]]の補償対象となる事故はどれか。",
      options: [
        "自動車の運転中に他人の車を破損させた",
        "買い物中に誤って店の高額な商品を落として割った",
        "仕事（業務）中に他人にケガをさせた"
      ],
      answerIndex: 1,
      explanation: "[[個人賠償責任保険]]は、日常生活における自転車事故や水漏れ、商品の破損などを補償します。自動車事故や業務中の事故は対象外です。",
      commonMistake: "自動車事故・業務中の事故・他人から借りた物の破損は対象外です。"
    },
    {
      id: "q-2-5-5", lessonId: "2-5", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          {
            q: "Aさんは休日に自転車で走行中、歩行者と接触してケガを負わせてしまった。この賠償責任に備える保険はどれか。",
            opts: ["[[自賠責保険]]", "[[個人賠償責任保険]]", "[[火災保険]]"],
            idx: 1,
            exp: "自転車事故は日常生活の事故にあたるため、[[個人賠償責任保険]]で補償されます。"
          },
          {
            q: "Bさんがマンションの上階で洗濯機のホースが外れて水漏れを起こし、階下の天井を汚してしまった。この賠償責任に備える保険はどれか。",
            opts: ["[[個人賠償責任保険]]", "[[傷害保険]]", "[[地震保険]]"],
            idx: 0,
            exp: "階下への水漏れ事故による法律上の賠償責任は、[[個人賠償責任保険]]で補償されます。"
          }
        ], useShuffle);
        return {
          question: scenario.q,
          options: scenario.opts,
          answerIndex: scenario.idx,
          explanation: scenario.exp,
          commonMistake: "自転車・水漏れ・ペットなどの日常生活の賠償は[[個人賠償責任保険]]が定番です。"
        };
      }
    },
    {
      id: "q-2-5-6", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "損害保険"], prerequisiteLessons: ["2-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const damage = pick([180, 250, 300], useShuffle);
        const ans = damage - 120;
        return {
          question: `自動車事故で相手方に傷害を負わせ、損害賠償額が${damage}万円となった。[[自賠責保険]]の傷害上限額（120万円）を超える金額として、任意の対人賠償保険等で賄う必要がある金額を求めなさい。`,
          fields: [{ label: "自賠責超過額", answer: ans, unit: "万円" }],
          explanation: `[[自賠責保険]]の傷害限度額は120万円のため、超過額は${damage}－120＝${ans}万円です。`,
          commonMistake: "損害賠償額から自賠責の上限120万円を差し引いた分を任意保険でカバーします。"
        };
      }
    },

    // =========================================================================
    // Stage 3: 金融資産運用 (3-1 〜 3-5)
    // =========================================================================

    // --- 3-1: 経済指標と金融政策 ---
    {
      id: "q-3-2-1", lessonId: "3-2", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "経済指標"], prerequisiteLessons: ["3-2"],
      question: "[[景気動向指数]]において、日経平均株価や新規求人数は「先行指数」に分類される。",
      answer: true,
      explanation: "正しいです。日経平均株価や新規求人数（除学卒）は景気に先駆けて動く「先行指数」です。",
      commonMistake: "完全失業率は景気に遅れて動く「遅行指数」です。"
    },
    {
      id: "q-3-2-2", lessonId: "3-2", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "金融政策"], prerequisiteLessons: ["3-2"],
      question: "日本銀行が金融緩和として公開市場操作で国債を市場から買い入れる「買いオペ」を行うと、市中の資金供給量は減少する。",
      answer: false,
      explanation: "誤りです。日本銀行が国債を買う（買いオペ）と、代金として市場にお金が流れ込むため、市中の資金供給量は「増加」し、金利は低下しやすくなります。",
      commonMistake: "買いオペ＝資金供給増（緩和）、売りオペ＝資金供給減（引き締め）です。"
    },
    {
      id: "q-3-2-3", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "経済指標"], prerequisiteLessons: ["3-2"],
      question: "全国の世帯が購入する財・サービスの価格変動を測る[[消費者物価指数]]（CPI）を毎月公表している機関はどこか。",
      options: ["日本銀行", "内閣府", "総務省"],
      answerIndex: 2,
      explanation: "[[消費者物価指数]]（CPI）は総務省が毎月公表します。なお、[[GDP]]は内閣府、企業物価指数は日銀が公表します。",
      commonMistake: "「消費者物価＝総務省」「GDP＝内閣府」「企業物価・短観＝日銀」で整理しましょう。"
    },
    {
      id: "q-3-2-4", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "経済指標"], prerequisiteLessons: ["3-2"],
      question: "[[GDP]]（国内総生産）の速報を四半期ごと（年4回）に公表している機関はどこか。",
      options: ["内閣府", "総務省", "財務省"],
      answerIndex: 0,
      explanation: "[[GDP]]（国内総生産）は内閣府が四半期ごと（年4回）に公表しています。",
      commonMistake: "[[消費者物価指数]]（総務省・毎月）と混同しないようにしましょう。"
    },
    {
      id: "q-3-2-5", lessonId: "3-2", stage: 3, level: 2, type: "choice",
      tags: ["金融資産運用", "金融政策"], prerequisiteLessons: ["3-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          {
            q: "景気が過熱しインフレが進んでいるときに、日本銀行が行う金融引き締め策として適切なものはどれか。",
            opts: ["買いオペレーション", "売りオペレーション", "預金準備率の引き下げ"],
            idx: 1,
            exp: "売りオペレーションは日銀が国債を売って市中の資金を吸収する金融引き締め策です。"
          },
          {
            q: "不景気で消費や投資が冷え込んでいるときに、日本銀行が行う金融緩和策として適切なものはどれか。",
            opts: ["売りオペレーション", "預金準備率の引き上げ", "買いオペレーション"],
            idx: 2,
            exp: "買いオペレーションは日銀が国債を買って市場に資金を供給する金融緩和策です。"
          }
        ], useShuffle);
        return {
          question: scenario.q,
          options: scenario.opts,
          answerIndex: scenario.idx,
          explanation: scenario.exp,
          commonMistake: "「誰が買い・売るか」の主語は常に日本銀行です。"
        };
      }
    },
    {
      id: "q-3-2-6", lessonId: "3-2", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "経済指標"], prerequisiteLessons: ["3-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { nominal: 3.5, price: 2.0 },
          { nominal: 2.8, price: 1.5 },
          { nominal: 4.0, price: 2.5 }
        ], useShuffle);
        const ans = Math.round((scenario.nominal - scenario.price) * 10) / 10;
        return {
          question: `名目[[GDP]]成長率が${scenario.nominal}%、物価上昇率（GDPデフレーター）が${scenario.price}%であった場合、実質[[GDP]]成長率の概算値を求めなさい。`,
          fields: [{ label: "実質GDP成長率", answer: ans, unit: "%" }],
          explanation: `実質[[GDP]]成長率≒名目GDP成長率－物価上昇率＝${scenario.nominal}%－${scenario.price}%＝${ans}%です。`,
          commonMistake: "物価変動の影響を取り除いたものが実質GDPです。"
        };
      }
    },

    // --- 3-2: 預貯金・セーフティネット・新NISA・金融法規 ---
    {
      id: "q-3-1-1", lessonId: "3-1", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "預金保険制度"], prerequisiteLessons: ["3-1"],
      question: "[[預金保険制度]]により、一般の定期預金は1金融機関あたり預金者1人につき全額が保護される。",
      answer: false,
      explanation: "誤りです。一般の定期預金や普通預金は「元本1,000万円とその利息」まで保護されます。全額保護されるのは決済用預金です。",
      commonMistake: "「無利息・要求払い・決済サービス提供」の3要件を満たす決済用預金のみ全額保護です。"
    },
    {
      id: "q-3-1-2", lessonId: "3-1", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "新NISA"], prerequisiteLessons: ["3-1"],
      question: "[[新NISA]]の非課税保有期間は無期限であり、生涯非課税保有限度額は1,800万円（うち成長投資枠は1,200万円まで）である。",
      answer: true,
      explanation: "正しいです。[[新NISA]]では非課税保有期間が無期限化され、つみたて投資枠（年120万円）と成長投資枠（年240万円）を併用できます。",
      commonMistake: "売却した分の簿価（取得額）の枠は、翌年以降に復活します。"
    },
    {
      id: "q-3-1-3", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "金融商品取引法"], prerequisiteLessons: ["3-1"],
      question: "[[金融商品取引法]]におけるルールとして、正しいものはどれか。",
      options: [
        "上場株式の取引はクーリング・オフの対象となる",
        "顧客の知識・経験・財産状況等に照らし不適当な勧誘を行ってはならない（適合性の原則）",
        "元本割れリスクのある商品の場合でも、金融機関の説明義務はない"
      ],
      answerIndex: 1,
      explanation: "[[金融商品取引法]]では適合性の原則や説明義務が定められています。なお、株式などの相場変動のある金融商品はクーリング・オフ対象外です。",
      commonMistake: "株式や投資信託には[[クーリング・オフ]]は適用されません。"
    },
    {
      id: "q-3-1-4", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "新NISA"], prerequisiteLessons: ["3-1"],
      question: "[[新NISA]]の年間投資枠の組合せとして、正しいものはどれか。",
      options: [
        "つみたて投資枠120万円 ＋ 成長投資枠240万円（合計360万円）",
        "つみたて投資枠100万円 ＋ 成長投資枠200万円（合計300万円）",
        "つみたて投資枠240万円 ＋ 成長投資枠120万円（合計360万円）"
      ],
      answerIndex: 0,
      explanation: "[[新NISA]]の年間投資枠は、つみたて投資枠120万円＋成長投資枠240万円の合計360万円です。",
      commonMistake: "成長投資枠の方が大きい（240万円）点を確認しておきましょう。"
    },
    {
      id: "q-3-1-5", lessonId: "3-1", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "複利"], prerequisiteLessons: ["3-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const cap = pick([100, 200, 300], useShuffle);
        const ans = Math.round(cap * 1.1 * 1.1 * 10) / 10;
        return {
          question: `元本${cap}万円を年利10%の[[複利]]（1年複利・税金は考慮しない）で2年間運用した場合の元利合計額を求めなさい。`,
          fields: [{ label: "2年後の元利合計", answer: ans, unit: "万円" }],
          explanation: `1年後は${cap}×1.1＝${Math.round(cap * 1.1 * 10) / 10}万円、2年後はさらに1.1倍して${ans}万円となります。`,
          commonMistake: `[[単利]]なら${cap * 1.2}万円ですが、[[複利]]では利息にも利息がつきます。`
        };
      }
    },
    {
      id: "q-3-1-6", lessonId: "3-1", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "新NISA"], prerequisiteLessons: ["3-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const growth = pick([600, 800, 1200], useShuffle);
        const ans = 1800 - growth;
        return {
          question: `[[新NISA]]の生涯非課税保有限度額（1,800万円）のうち、成長投資枠を${fmt(growth)}万円（簿価）使用している場合、残りの非課税枠でつみたて投資枠に使える上限額を求めなさい。`,
          fields: [{ label: "残り上限額", answer: ans, unit: "万円" }],
          explanation: `生涯限度額1,800万円から成長投資枠の使用分${fmt(growth)}万円を引いた${ans}万円をつみたて投資枠として使えます。`,
          commonMistake: "つみたて投資枠だけでも1,800万円全額を使うことができます。"
        };
      }
    },

    // --- 3-3: 投資信託と積立投資 ---
    {
      id: "q-3-3-1", lessonId: "3-3", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-3"],
      question: "一般に、日経平均株価などの指数に連動することを目指す[[インデックスファンド]]は、アクティブファンドより信託報酬が安い傾向にある。",
      answer: true,
      explanation: "正しいです。[[インデックスファンド]]は指数に連動させるため運用コストが抑えられ、アクティブファンドに比べて信託報酬が低めです。",
      commonMistake: "アクティブファンドは指数を上回る成果を目指しますが、必ず勝てるわけではありません。"
    },
    {
      id: "q-3-3-2", lessonId: "3-3", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-3"],
      question: "[[ドルコスト平均法]]は、価格が変動する商品を毎回「一定の口数」で購入し続ける投資手法である。",
      answer: false,
      explanation: "誤りです。[[ドルコスト平均法]]は毎回「一定の金額」で購入し続ける手法です。これにより価格が高いときは少なく、安いときは多く買えます。",
      commonMistake: "「定額」がポイント。「定口数」とひっかけてくる問題が頻出です。"
    },
    {
      id: "q-3-3-3", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-3"],
      question: "[[投資信託]]の仕組みにおいて、投資家から集めた資金を自己の財産とは分別して保管・管理する役割を担うのはどれか。",
      options: ["販売会社", "運用会社（委託者）", "信託銀行（受託者）"],
      answerIndex: 2,
      explanation: "信託銀行（受託者）が顧客の資産を分別管理するため、販売会社や運用会社が破綻しても原則として資産は守られます。",
      commonMistake: "販売＝窓口、運用＝指図、信託銀行＝保管・分別管理と整理しましょう。"
    },
    {
      id: "q-3-3-4", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-3"],
      question: "[[投資信託]]の保有期間中、信託財産から日々差し引かれて間接的に負担する運用コストはどれか。",
      options: ["購入時手数料", "運用管理費用（信託報酬）", "信託財産留保額"],
      answerIndex: 1,
      explanation: "保有中に継続して差し引かれる費用が運用管理費用（信託報酬）です。購入時手数料は買う時、信託財産留保額は換金時に負担します。",
      commonMistake: "長期投資では、毎日かかる信託報酬の低さがリターンに大きく影響します。"
    },
    {
      id: "q-3-3-5", lessonId: "3-3", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "ドルコスト平均法"], prerequisiteLessons: ["3-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { budget: 10000, p1: 1000, p2: 2000 },
          { budget: 20000, p1: 1000, p2: 2000 },
          { budget: 30000, p1: 1000, p2: 2000 }
        ], useShuffle);
        const q1 = scenario.budget / scenario.p1;
        const q2 = scenario.budget / scenario.p2;
        const ans = q1 + q2;
        return {
          question: `[[ドルコスト平均法]]で毎月${fmt(scenario.budget)}円ずつ[[投資信託]]を購入する。1カ月目の基準価額が${fmt(scenario.p1)}円、2カ月目が${fmt(scenario.p2)}円（いずれも1口あたり）だった場合、2カ月間の合計購入口数を求めなさい。`,
          fields: [{ label: "合計購入口数", answer: ans, unit: "口" }],
          explanation: `1カ月目は${fmt(scenario.budget)}÷${fmt(scenario.p1)}＝${q1}口、2カ月目は${fmt(scenario.budget)}÷${fmt(scenario.p2)}＝${q2}口なので、合計は${ans}口です。`,
          commonMistake: "安い月に多く買えるため、平均購入単価が単純平均より下がります。"
        };
      }
    },
    {
      id: "q-3-3-6", lessonId: "3-3", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { nav: 10000, feePct: 0.2 },
          { nav: 20000, feePct: 0.3 },
          { nav: 15000, feePct: 0.2 }
        ], useShuffle);
        const fee = scenario.nav * scenario.feePct / 100;
        const ans = scenario.nav - fee;
        return {
          question: `基準価額${fmt(scenario.nav)}円の[[投資信託]]を解約する際、信託財産留保額として基準価額の${scenario.feePct}%が差し引かれる場合、1口（1万口単位）あたりの受取金額（税金除く）を求めなさい。`,
          fields: [{ label: "受取金額", answer: ans, unit: "円" }],
          explanation: `信託財産留保額は${fmt(scenario.nav)}×${scenario.feePct}%＝${fee}円なので、受取額は${fmt(scenario.nav)}－${fee}＝${ans}円です。`,
          commonMistake: "信託財産留保額はペナルティとして差し引かれ、信託財産に残されます。"
        };
      }
    },

    // --- 3-4: 債券投資 ---
    {
      id: "q-3-4-1", lessonId: "3-4", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      question: "一般に、市場金利が上昇すると、既発の固定利付[[債券]]の価格は下落する。",
      answer: true,
      explanation: "正しいです。市場金利が上がると新発債券の利率も高くなるため、低い利率の既発債券の魅力が相対的に下がり、価格は下落します。",
      commonMistake: "「市場金利↑ ⇔ 債券価格↓」のシーソー関係を必ず押さえましょう。"
    },
    {
      id: "q-3-4-2", lessonId: "3-4", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      question: "[[債券]]を額面（100円）より高い価格で購入し、満期まで保有して償還を受けた場合、[[最終利回り]]は表面利率より高くなる。",
      answer: false,
      explanation: "誤りです。100円より高く買って100円で戻るため償還差損が生じ、[[最終利回り]]は表面利率より「低く」なります。",
      commonMistake: "安く買って100円で戻る（オーバーパーではない）ときだけ、最終利回りは表面利率より高くなります。"
    },
    {
      id: "q-3-4-3", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      question: "[[債券]]の信用格付けが「引き下げ」られた場合、一般にその債券の価格と利回りはどう動くか。",
      options: [
        "価格は上昇し、利回りは低下する",
        "価格は下落し、利回りは上昇する",
        "価格も利回りも変わらない"
      ],
      answerIndex: 1,
      explanation: "格付けが下がると信用リスクが高まり売られるため、価格は下落し、利回りは上昇します。",
      commonMistake: "「債券価格が下がる＝利回りが上がる」の関係は格付け変化でも同じです。"
    },
    {
      id: "q-3-4-4", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      question: "[[債券]]の「[[最終利回り]]」が意味する投資成果はどれか。",
      options: [
        "新発債を購入し、満期（償還）まで保有したときの利回り",
        "既発債を購入し、満期（償還）まで保有したときの利回り",
        "債券を購入し、満期前に途中売却したときの利回り"
      ],
      answerIndex: 1,
      explanation: "[[最終利回り]]は、既発債を購入して満期（償還）まで保有したときの1年あたり単利利回りです。",
      commonMistake: "新発債→満期は応募者利回り、途中売却は所有期間利回りです。"
    },
    {
      id: "q-3-4-5", lessonId: "3-4", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { coupon: 2, buy: 98, years: 2 },
          { coupon: 1, buy: 96, years: 4 },
          { coupon: 3, buy: 98, years: 4 }
        ], useShuffle);
        const raw = (scenario.coupon + (100 - scenario.buy) / scenario.years) / scenario.buy * 100;
        const ans = Math.round(raw * 100) / 100;
        return {
          question: `表面利率${scenario.coupon}%、残存期間${scenario.years}年の[[債券]]を額面100円あたり${scenario.buy}円で購入し、満期（償還価格100円）まで保有した場合の[[最終利回り]]を求めなさい（小数第3位を四捨五入）。`,
          fields: [{ label: "最終利回り", answer: ans, unit: "%" }],
          explanation: `{${scenario.coupon}＋(100－${scenario.buy})÷${scenario.years}}÷${scenario.buy}×100＝${ans}%です。`,
          commonMistake: "分母は額面100円ではなく、実際の「購入価格」で割ります。"
        };
      }
    },
    {
      id: "q-3-4-6", lessonId: "3-4", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "債券"], prerequisiteLessons: ["3-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { coupon: 2, buy: 80 },
          { coupon: 3, buy: 100 },
          { coupon: 1.5, buy: 75 }
        ], useShuffle);
        const ans = Math.round((scenario.coupon / scenario.buy) * 100 * 100) / 100;
        return {
          question: `表面利率${scenario.coupon}%の[[債券]]を額面100円あたり${scenario.buy}円で購入した場合の「直接利回り（表面利率÷購入価格×100）」を求めなさい。`,
          fields: [{ label: "直接利回り", answer: ans, unit: "%" }],
          explanation: `直接利回り＝${scenario.coupon}÷${scenario.buy}×100＝${ans}%です。`,
          commonMistake: "直接利回りでは償還差益（差損）は考慮せず、利息収入だけを購入価格で割ります。"
        };
      }
    },

    // --- 3-5: 株式投資と外貨建商品 ---
    {
      id: "q-3-5-1", lessonId: "3-5", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "株式投資"], prerequisiteLessons: ["3-5"],
      question: "[[PBR]]（株価純資産倍率）が1倍を下回っている場合、株価は企業の解散価値（1株あたり純資産）を下回る水準とされる。",
      answer: true,
      explanation: "正しいです。[[PBR]]＝株価÷BPS（1株あたり純資産）であり、1倍割れは解散価値を下回る割安の目安とされます。",
      commonMistake: "利益基準が[[PER]]（株価÷EPS）、純資産基準が[[PBR]]（株価÷BPS）です。"
    },
    {
      id: "q-3-5-2", lessonId: "3-5", stage: 3, level: 1, type: "ox",
      tags: ["金融資産運用", "外貨建商品"], prerequisiteLessons: ["3-5"],
      question: "[[外貨建商品]]の取引において、円を米ドルに換えて預け入れる際に適用されるレートはTTBである。",
      answer: false,
      explanation: "誤りです。円を外貨に換える（銀行が外貨を売る）レートは「TTS」です。外貨を円に戻す（銀行が外貨を買う）レートが「TTB」です。",
      commonMistake: "Sell（銀行が売る）＝TTS（高い）、Buy（銀行が買う）＝TTB（安い）と覚えましょう。"
    },
    {
      id: "q-3-5-3", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "株式投資"], prerequisiteLessons: ["3-5"],
      question: "株主が出資した自己資本を使って、どれだけ効率よく当期純利益を稼いだかを示す指標はどれか。",
      options: ["[[PER]]", "[[PBR]]", "[[ROE]]"],
      answerIndex: 2,
      explanation: "[[ROE]]（自己資本利益率）＝当期純利益÷自己資本×100 で、一般に数値が高いほど資本効率が良いと評価されます。",
      commonMistake: "[[PER]]・[[PBR]]は株価の割安・割高を見る指標、[[ROE]]は収益効率を見る指標です。"
    },
    {
      id: "q-3-5-4", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "外貨建商品"], prerequisiteLessons: ["3-5"],
      question: "米ドル建て定期預金に預け入れた後、預入時よりも円安ドル高が進んだ場合、円に換算した受取額はどうなるか。",
      options: [
        "増加する（為替差益が出る）",
        "減少する（為替差損が出る）",
        "為替レートの影響は受けない"
      ],
      answerIndex: 0,
      explanation: "円安（例：1ドル140円→150円）になると、同じ1ドルがより多くの円に交換できるため、円換算額は増加します。",
      commonMistake: "外貨建て投資は「円安でプラス・円高でマイナス」が基本です。"
    },
    {
      id: "q-3-5-5", lessonId: "3-5", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "株式投資"], prerequisiteLessons: ["3-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { price: 2400, eps: 160 },
          { price: 3000, eps: 150 },
          { price: 1800, eps: 120 }
        ], useShuffle);
        const ans = scenario.price / scenario.eps;
        return {
          question: `株価${fmt(scenario.price)}円、EPS（1株あたり当期純利益）${scenario.eps}円の企業の[[PER]]（株価収益率）を求めなさい。`,
          fields: [{ label: "PER", answer: ans, unit: "倍" }],
          explanation: `[[PER]]＝株価÷EPS＝${fmt(scenario.price)}÷${scenario.eps}＝${ans}倍です。`,
          commonMistake: "PERは利益の何倍まで買われているかを表すため、単位は「倍」です。"
        };
      }
    },
    {
      id: "q-3-5-6", lessonId: "3-5", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "株式投資"], prerequisiteLessons: ["3-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const scenario = pick([
          { price: 2000, div: 60 },
          { price: 2500, div: 100 },
          { price: 4000, div: 100 }
        ], useShuffle);
        const ans = Math.round((scenario.div / scenario.price) * 100 * 10) / 10;
        return {
          question: `株価${fmt(scenario.price)}円、1株あたり年間配当金${scenario.div}円の株式の[[配当利回り]]を求めなさい。`,
          fields: [{ label: "配当利回り", answer: ans, unit: "%" }],
          explanation: `[[配当利回り]]＝1株年間配当金÷株価×100＝${scenario.div}÷${fmt(scenario.price)}×100＝${ans}%です。`,
          commonMistake: "配当金を株価で割るのを逆にしてしまわないよう注意しましょう。"
        };
      }
    }
  );
})();
