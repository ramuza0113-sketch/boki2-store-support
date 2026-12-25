window.BokiApp = window.BokiApp || {};
window.BokiApp.questions = window.BokiApp.questions || [];
(function () {
  function pick(arr, useShuffle) {
    if (!useShuffle) return arr[0];
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function fmt(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  window.BokiApp.questions.push(
    /* =====================================================================
     * Stage 1: 1-1 B/S・P/L・試験構成(60分・45+20+35=100点・70点合格)
     * ===================================================================== */
    {
      id: "q-1-1-1",
      lessonId: "1-1",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["試験構成", "日商簿記3級"],
      prerequisiteLessons: [],
      question: "日商簿記3級の試験時間・配点・合格点の組み合わせとして、正しいものはどれですか？",
      options: [
        "60分・第1問45点＋第2問20点＋第3問35点＝100点・70点以上合格",
        "90分・第1問20点＋第2問40点＋第3問40点＝100点・70点以上合格",
        "60分・第1問30点＋第2問30点＋第3問40点＝100点・60点以上合格",
        "120分・第1問45点＋第2問20点＋第3問35点＝100点・75点以上合格"
      ],
      answerIndex: 0,
      explanation: "日商簿記3級は試験時間60分、第1問（仕訳15問）45点・第2問（帳簿や勘定記入など）20点・第3問（決算・財務諸表作成など）35点の合計100点満点で、70点以上で合格です。",
      commonMistake: "旧試験の「120分・5問構成」と混同しないようにしましょう。現行試験は60分・大問3題構成です。"
    },
    {
      id: "q-1-1-2",
      lessonId: "1-1",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["貸借対照表", "B/S"],
      prerequisiteLessons: [],
      question: "貸借対照表（B/S）が表す内容として、正しいものはどれですか？",
      options: [
        "一定期間における企業の経営成績（収益と費用）",
        "一定時点における企業の財政状態（資産・負債・純資産）",
        "1か月間の現金の入出金の内訳のみ",
        "銀行口座の預金残高の推移のみ"
      ],
      answerIndex: 1,
      explanation: "貸借対照表（B/S）は決算日など「一定時点」における資産・負債・純資産を表示し、企業の財政状態を表す財務諸表です。",
      commonMistake: "「一定期間の経営成績」を表すのは損益計算書（P/L）です。時点と期間を逆にして覚えないよう注意しましょう。"
    },
    {
      id: "q-1-1-3",
      lessonId: "1-1",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["損益計算書", "P/L"],
      prerequisiteLessons: [],
      question: "損益計算書（P/L）に記載される要素の組み合わせとして、正しいものはどれですか？",
      options: [
        "資産・負債・純資産",
        "現金・預金・借入金",
        "収益・費用（および当期純利益または当期純損失）",
        "資本金・資産・負債"
      ],
      answerIndex: 2,
      explanation: "損益計算書（P/L）は「一定期間」の収益と費用を集計し、差額として当期純利益（または当期純損失）を表示して経営成績を明らかにします。",
      commonMistake: "資産・負債・純資産は貸借対照表（B/S）の要素です。P/LとB/Sの役割を区別しましょう。"
    },
    {
      id: "q-1-1-4",
      lessonId: "1-1",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["貸借対照表", "純資産", "計算"],
      prerequisiteLessons: [],
      hasShuffle: true,
      generator: function (useShuffle) {
        var assets = pick([500000, 650000, 800000, 950000], useShuffle);
        var liabilities = pick([180000, 220000, 300000, 350000], useShuffle);
        var equity = assets - liabilities;
        return {
          question: "ある商店の決算日における資産合計が" + fmt(assets) + "円、負債合計が" + fmt(liabilities) + "円でした。純資産（資本）合計はいくらですか？",
          fields: [
            { label: "純資産合計", answer: equity, unit: "円" }
          ],
          explanation: "貸借対照表等式「資産 − 負債 ＝ 純資産」により、" + fmt(assets) + " − " + fmt(liabilities) + " ＝ " + fmt(equity) + "円となります。",
          commonMistake: "資産と負債を足し算してしまうミスに注意してください。純資産は資産から負債を引いた正味の財産です。"
        };
      }
    },
    {
      id: "q-1-1-5",
      lessonId: "1-1",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["損益計算書", "当期純利益", "計算"],
      prerequisiteLessons: [],
      hasShuffle: true,
      generator: function (useShuffle) {
        var revenue = pick([1200000, 1500000, 1800000, 2100000], useShuffle);
        var expense = pick([850000, 920000, 1050000, 1100000], useShuffle);
        var profit = revenue - expense;
        return {
          question: "ある会計期間の収益合計が" + fmt(revenue) + "円、費用合計が" + fmt(expense) + "円でした。当期純利益はいくらですか？",
          fields: [
            { label: "当期純利益", answer: profit, unit: "円" }
          ],
          explanation: "「収益 − 費用 ＝ 当期純利益」により、" + fmt(revenue) + " − " + fmt(expense) + " ＝ " + fmt(profit) + "円となります。",
          commonMistake: "費用から収益を引いてマイナスにしないよう注意しましょう。収益が費用を上回れば利益です。"
        };
      }
    },
    {
      id: "q-1-1-6",
      lessonId: "1-1",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["純資産", "当期純利益", "財産法"],
      prerequisiteLessons: [],
      hasShuffle: true,
      generator: function (useShuffle) {
        var begEquity = pick([400000, 600000, 750000, 1000000], useShuffle);
        var netIncome = pick([120000, 180000, 240000, 310000], useShuffle);
        var endEquity = begEquity + netIncome;
        return {
          question: "期首純資産が" + fmt(begEquity) + "円、当期純利益が" + fmt(netIncome) + "円でした（期中の増資・配当はなし）。期末純資産はいくらですか？",
          fields: [
            { label: "期末純資産", answer: endEquity, unit: "円" }
          ],
          explanation: "期首純資産に当期純利益を加えたものが期末純資産です。" + fmt(begEquity) + " ＋ " + fmt(netIncome) + " ＝ " + fmt(endEquity) + "円となります。",
          commonMistake: "利益が出ると純資産は増加します。引き算しないように注意しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 1: 1-2 5要素ホームポジション
     * ===================================================================== */
    {
      id: "q-1-2-1",
      lessonId: "1-2",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["5要素", "ホームポジション", "借方"],
      prerequisiteLessons: ["1-1"],
      question: "簿記の5要素のうち、借方（左側）をホームポジション（増加の側）とする組み合わせはどれですか？",
      options: [
        "資産・負債",
        "資産・費用",
        "負債・収益",
        "純資産・収益"
      ],
      answerIndex: 1,
      explanation: "借方（左）がホームポジションなのは「資産」と「費用」です。これらが増加したら借方、減少したら貸方に記入します。",
      commonMistake: "費用を収益と同じ貸方（右）に置いてしまうのがよくある誤りです。費用は借方（左）です。"
    },
    {
      id: "q-1-2-2",
      lessonId: "1-2",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["5要素", "ホームポジション", "貸方"],
      prerequisiteLessons: ["1-1"],
      question: "簿記の5要素のうち、貸方（右側）をホームポジション（増加の側）とする組み合わせはどれですか？",
      options: [
        "資産・純資産・収益",
        "負債・純資産・費用",
        "負債・純資産・収益",
        "資産・負債・費用"
      ],
      answerIndex: 2,
      explanation: "貸方（右）がホームポジションなのは「負債」「純資産」「収益」の3つです。",
      commonMistake: "B/Sの右側に並ぶ「負債・純資産」と、P/Lの右側に並ぶ「収益」をセットで覚えましょう。"
    },
    {
      id: "q-1-2-3",
      lessonId: "1-2",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["5要素", "増減", "仕訳"],
      prerequisiteLessons: ["1-1"],
      question: "要素の増減と記入する借方・貸方の関係として、誤っているものはどれですか？",
      options: [
        "資産の増加 → 借方",
        "負債の減少 → 借方",
        "収益の発生 → 貸方",
        "費用の発生 → 貸方"
      ],
      answerIndex: 3,
      explanation: "費用のホームポジションは借方（左）なので、費用が発生したときは「借方」に記入します。貸方に書くのは誤りです。",
      commonMistake: "「負債の減少」はホームポジション（貸方）の反対である「借方」に書く点を確認しましょう。"
    },
    {
      id: "q-1-2-4",
      lessonId: "1-2",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["5要素", "資産", "負債", "分類"],
      prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var cash = pick([100000, 150000, 200000], useShuffle);
        var ar = pick([120000, 180000, 250000], useShuffle);
        var equip = pick([200000, 300000, 400000], useShuffle);
        var ap = pick([80000, 110000, 140000], useShuffle);
        var loan = pick([150000, 200000, 250000], useShuffle);
        var totalAsset = cash + ar + equip;
        var totalLiab = ap + loan;
        return {
          question: "次の残高があるとき、資産合計と負債合計をそれぞれ答えなさい。\n現金：" + fmt(cash) + "円、売掛金：" + fmt(ar) + "円、備品：" + fmt(equip) + "円、買掛金：" + fmt(ap) + "円、借入金：" + fmt(loan) + "円",
          fields: [
            { label: "資産合計", answer: totalAsset, unit: "円" },
            { label: "負債合計", answer: totalLiab, unit: "円" }
          ],
          explanation: "資産（現金・売掛金・備品）＝ " + fmt(cash) + " ＋ " + fmt(ar) + " ＋ " + fmt(equip) + " ＝ " + fmt(totalAsset) + "円。\n負債（買掛金・借入金）＝ " + fmt(ap) + " ＋ " + fmt(loan) + " ＝ " + fmt(totalLiab) + "円。",
          commonMistake: "「売掛金（将来受け取る権利）」は資産、「買掛金（将来支払う義務）」は負債です。逆に分類しないよう注意しましょう。"
        };
      }
    },
    {
      id: "q-1-2-5",
      lessonId: "1-2",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["5要素", "収益", "費用", "分類"],
      prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var sales = pick([800000, 950000, 1100000], useShuffle);
        var interestRec = pick([5000, 10000, 15000], useShuffle);
        var purchase = pick([350000, 420000, 500000], useShuffle);
        var salary = pick([150000, 180000, 200000], useShuffle);
        var netIncome = (sales + interestRec) - (purchase + salary);
        return {
          question: "次の収益・費用から当期純利益を求めなさい。\n売上：" + fmt(sales) + "円、受取利息：" + fmt(interestRec) + "円、仕入：" + fmt(purchase) + "円、給料：" + fmt(salary) + "円",
          fields: [
            { label: "当期純利益", answer: netIncome, unit: "円" }
          ],
          explanation: "収益合計（売上＋受取利息）＝ " + fmt(sales + interestRec) + "円。費用合計（仕入＋給料）＝ " + fmt(purchase + salary) + "円。差額 " + fmt(netIncome) + "円が当期純利益です。",
          commonMistake: "受取利息（収益）を入れ忘れたり、給料（費用）を差し引き忘れたりしないようにしましょう。"
        };
      }
    },
    {
      id: "q-1-2-6",
      lessonId: "1-2",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["5要素", "仕訳", "備品", "現金"],
      prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      accountChoices: ["現金", "備品", "買掛金", "借入金", "資本金", "売上"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([30000, 50000, 80000, 120000], useShuffle);
        return {
          question: "パソコン（備品）" + fmt(amt) + "円を現金で購入した。仕訳しなさい。",
          debit: [{ account: "備品", amount: amt }],
          credit: [{ account: "現金", amount: amt }],
          explanation: "備品（資産）が増加したので借方に「備品」、現金（資産）が減少したので貸方に「現金」を記入します。",
          commonMistake: "同じ「資産」どうしの交換取引（資産の増加＋資産の減少）でも、増えた側が借方、減った側が貸方になります。"
        };
      }
    },

    /* =====================================================================
     * Stage 1: 1-3 現金・普通預金・借入金・資本金
     * ===================================================================== */
    {
      id: "q-1-3-1",
      lessonId: "1-3",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["資本金", "現金", "開業"],
      prerequisiteLessons: ["1-2"],
      question: "店主が現金100万円を出資して開業した場合の仕訳として、正しいものはどれですか？",
      options: [
        "（借）資本金 1,000,000 ／（貸）現金 1,000,000",
        "（借）現金 1,000,000 ／（貸）資本金 1,000,000",
        "（借）現金 1,000,000 ／（貸）借入金 1,000,000",
        "（借）普通預金 1,000,000 ／（貸）資本金 1,000,000"
      ],
      answerIndex: 1,
      explanation: "現金（資産）が増加したので借方に「現金」、元入れにより純資産が増加したので貸方に「資本金」を記入します。",
      commonMistake: "資本金は純資産なのでホームポジションは貸方（右）です。借りたお金（借入金）と混同しないようにしましょう。"
    },
    {
      id: "q-1-3-2",
      lessonId: "1-3",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["普通預金", "現金", "預金"],
      prerequisiteLessons: ["1-2"],
      question: "普通預金口座から現金50,000円を引き出した場合の仕訳として、正しいものはどれですか？",
      options: [
        "（借）普通預金 50,000 ／（貸）現金 50,000",
        "（借）現金 50,000 ／（貸）普通預金 50,000",
        "（借）当座預金 50,000 ／（貸）現金 50,000",
        "（借）現金 50,000 ／（貸）借入金 50,000"
      ],
      answerIndex: 1,
      explanation: "手元の現金（資産）が増えるので借方「現金」、普通預金（資産）が減るので貸方「普通預金」となります。",
      commonMistake: "「引き出した」という言葉に引かれて現金を貸方にしてしまうミスに注意しましょう。"
    },
    {
      id: "q-1-3-3",
      lessonId: "1-3",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["借入金", "支払利息", "返済"],
      prerequisiteLessons: ["1-2"],
      question: "銀行からの借入金を利息とともに返済したとき、借方に記入する勘定科目の組み合わせはどれですか？",
      options: [
        "借入金・受取利息",
        "借入金・支払利息",
        "現金・支払利息",
        "貸付金・支払利息"
      ],
      answerIndex: 1,
      explanation: "借入金（負債）の返済で負債が減少するため借方に「借入金」、支払う利息（費用）が発生するため借方に「支払利息」を記入します。",
      commonMistake: "受取利息は収益（貸方）です。支払う側は「支払利息」（費用・借方）を使いましょう。"
    },
    {
      id: "q-1-3-4",
      lessonId: "1-3",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["資本金", "現金", "普通預金"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["現金", "普通預金", "資本金", "借入金", "備品"],
      maxRows: 2,
      generator: function (useShuffle) {
        var cashAmt = pick([200000, 300000, 500000], useShuffle);
        var bankAmt = pick([500000, 700000, 1000000], useShuffle);
        var total = cashAmt + bankAmt;
        return {
          question: "開業にあたり、現金" + fmt(cashAmt) + "円と普通預金" + fmt(bankAmt) + "円を元入れした。仕訳しなさい。",
          debit: [
            { account: "現金", amount: cashAmt },
            { account: "普通預金", amount: bankAmt }
          ],
          credit: [
            { account: "資本金", amount: total }
          ],
          explanation: "現金・普通預金（ともに資産）の増加を借方に、合計額を資本金（純資産）の増加として貸方に記入します。",
          commonMistake: "借方合計と貸方合計が一致しているか（" + fmt(cashAmt) + "＋" + fmt(bankAmt) + "＝" + fmt(total) + "）必ず確認しましょう。"
        };
      }
    },
    {
      id: "q-1-3-5",
      lessonId: "1-3",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["借入金", "普通預金"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["現金", "普通預金", "借入金", "貸付金", "資本金"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([300000, 500000, 800000, 1000000], useShuffle);
        return {
          question: "銀行から" + fmt(amt) + "円を借り入れ、普通預金口座に振り込まれた。仕訳しなさい。",
          debit: [{ account: "普通預金", amount: amt }],
          credit: [{ account: "借入金", amount: amt }],
          explanation: "普通預金（資産）の増加を借方に、借入金（負債）の増加を貸方に記入します。",
          commonMistake: "現金で受け取った場合のみ「現金」になります。口座振込なので「普通預金」を使いましょう。"
        };
      }
    },
    {
      id: "q-1-3-6",
      lessonId: "1-3",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["借入金", "支払利息", "普通預金"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["普通預金", "現金", "借入金", "支払利息", "受取利息"],
      maxRows: 2,
      generator: function (useShuffle) {
        var principal = pick([100000, 200000, 300000], useShuffle);
        var interest = pick([2000, 3000, 5000], useShuffle);
        var total = principal + interest;
        return {
          question: "借入金" + fmt(principal) + "円を利息" + fmt(interest) + "円とともに普通預金口座から返済した。仕訳しなさい。",
          debit: [
            { account: "借入金", amount: principal },
            { account: "支払利息", amount: interest }
          ],
          credit: [
            { account: "普通預金", amount: total }
          ],
          explanation: "負債の減少（借入金）と費用の発生（支払利息）を借方に、合計額の普通預金減少を貸方に記入します。",
          commonMistake: "利息を含めた金額を「借入金」にしないよう、元本と利息を分けて記入しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 1: 1-4 総勘定元帳・試算表
     * ===================================================================== */
    {
      id: "q-1-4-1",
      lessonId: "1-4",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["総勘定元帳", "転記"],
      prerequisiteLessons: ["1-3"],
      question: "仕訳帳から総勘定元帳へ転記するときのルールとして、正しいものはどれですか？",
      options: [
        "仕訳の借方にある科目は、その勘定の貸方に金額を記入する",
        "仕訳の借方にある科目は、その勘定の借方に金額を記入し、摘要欄に相手科目を書く",
        "すべての金額を借方側にまとめて記入する",
        "日付欄には決算日を統一して記入する"
      ],
      answerIndex: 1,
      explanation: "転記では、仕訳の借方は元帳の借方、仕訳の貸方は元帳の貸方にそのまま金額を書き、摘要欄には「相手勘定科目」を記入します（相手科目が複数の場合は「諸口」）。",
      commonMistake: "摘要欄に「自分の勘定科目」を書いてしまう誤りが多いので、相手科目を書くルールを押さえましょう。"
    },
    {
      id: "q-1-4-2",
      lessonId: "1-4",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["試算表", "貸借一致"],
      prerequisiteLessons: ["1-3"],
      question: "試算表を作成する主な目的として、正しいものはどれですか？",
      options: [
        "税務署に提出する納税額を確定するため",
        "総勘定元帳への転記が正しく行われているかを貸借合計の一致により検証するため",
        "取引先ごとの住所録を整理するため",
        "商品の販売価格を決定するため"
      ],
      answerIndex: 1,
      explanation: "試算表は、仕訳帳から総勘定元帳への転記の正確性を「貸借平均の原理（借方合計＝貸方合計）」によって検証するために作成します。",
      commonMistake: "試算表はあくまで検証・整理用の一覧表であり、そのまま決算書（財務諸表）として外部へ公表するものではありません。"
    },
    {
      id: "q-1-4-3",
      lessonId: "1-4",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["試算表", "誤謬"],
      prerequisiteLessons: ["1-3"],
      question: "試算表の借方合計と貸方合計が一致している場合でも、発見できない誤りはどれですか？",
      options: [
        "仕訳の借方金額だけ転記し忘れた",
        "借方10,000円を1,000円と転記した",
        "同じ仕訳を丸ごと2回重複して記入（二重仕訳）した",
        "借方と貸方の両方に記入すべきところを、両方借方に記入した"
      ],
      answerIndex: 2,
      explanation: "二重仕訳や仕訳漏れ、貸借同額の金額ミス、勘定科目の取り違えなどは、借方合計と貸方合計が等しくなるため試算表では発見できません。",
      commonMistake: "「試算表の合計が一致した＝絶対にミスがない」ではありません。片側のみの誤りは発見できますが、両側同じ影響の誤りは見逃されます。"
    },
    {
      id: "q-1-4-4",
      lessonId: "1-4",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["総勘定元帳", "現金", "残高"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var beg = pick([100000, 150000, 200000], useShuffle);
        var drAdd = pick([80000, 120000, 160000], useShuffle);
        var crSub = pick([50000, 70000, 90000], useShuffle);
        var end = beg + drAdd - crSub;
        return {
          question: "現金勘定の期首残高が" + fmt(beg) + "円、当期の借方記入額合計が" + fmt(drAdd) + "円、貸方記入額合計が" + fmt(crSub) + "円でした。期末残高（借方残高）はいくらですか？",
          fields: [
            { label: "現金の期末残高", answer: end, unit: "円" }
          ],
          explanation: "現金（資産）は借方が増加側なので、" + fmt(beg) + " ＋ " + fmt(drAdd) + " − " + fmt(crSub) + " ＝ " + fmt(end) + "円となります。",
          commonMistake: "期首残高を足し忘れたり、増加と減少を逆にして計算しないようにしましょう。"
        };
      }
    },
    {
      id: "q-1-4-5",
      lessonId: "1-4",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["残高試算表", "資本金", "貸借一致"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var cash = pick([250000, 300000, 350000], useShuffle);
        var equip = pick([150000, 200000, 250000], useShuffle);
        var purchase = pick([250000, 300000, 350000], useShuffle);
        var ap = pick([80000, 100000, 120000], useShuffle);
        var sales = pick([250000, 300000, 360000], useShuffle);
        var drTotal = cash + equip + purchase;
        var capital = drTotal - (ap + sales);
        return {
          question: "残高試算表の残高が次のとおりであるとき、資本金の残高はいくらですか？\n借方：現金" + fmt(cash) + "円、備品" + fmt(equip) + "円、仕入" + fmt(purchase) + "円\n貸方：買掛金" + fmt(ap) + "円、売上" + fmt(sales) + "円、資本金（？）円",
          fields: [
            { label: "資本金残高", answer: capital, unit: "円" }
          ],
          explanation: "試算表は借方合計と貸方合計が一致します。借方合計＝" + fmt(drTotal) + "円なので、資本金＝" + fmt(drTotal) + " − (" + fmt(ap) + "＋" + fmt(sales) + ") ＝ " + fmt(capital) + "円です。",
          commonMistake: "費用（仕入）は借方、収益（売上）は貸方に集計されています。借方・貸方の合計を正確に足し算しましょう。"
        };
      }
    },
    {
      id: "q-1-4-6",
      lessonId: "1-4",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["総勘定元帳", "転記", "逆算"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      accountChoices: ["現金", "普通預金", "資本金", "借入金", "備品", "売上"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([100000, 200000, 300000, 500000], useShuffle);
        return {
          question: "総勘定元帳の「現金」勘定の借方に、摘要「資本金」、金額" + fmt(amt) + "円と記入されていた。もとの仕訳を答えなさい。",
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "資本金", amount: amt }],
          explanation: "現金勘定の借方にあるので借方科目は「現金」、摘要欄が相手科目なので貸方科目は「資本金」です。",
          commonMistake: "摘要欄に書かれた科目（資本金）を借方に書いてしまわないよう注意しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 1: 1-5 期中→決算整理→財務諸表
     * ===================================================================== */
    {
      id: "q-1-5-1",
      lessonId: "1-5",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["決算", "手続き", "順序"],
      prerequisiteLessons: ["1-4"],
      question: "簿記一巡の手続きの正しい順序はどれですか？",
      options: [
        "財務諸表 → 決算整理 → 試算表 → 期中仕訳",
        "期中仕訳・転記 → 決算整理前試算表 → 決算整理 → 財務諸表作成",
        "決算整理 → 期中仕訳 → 試算表 → 財務諸表作成",
        "決算整理前試算表 → 財務諸表作成 → 期中仕訳 → 決算整理"
      ],
      answerIndex: 1,
      explanation: "期中取引を仕訳・転記して決算整理前試算表を作り、決算整理仕訳を行ってから、損益計算書（P/L）・貸借対照表（B/S）などの財務諸表を作成します。",
      commonMistake: "決算整理は試算表を作って期中処理を集計した「あと」に行う手続きです。"
    },
    {
      id: "q-1-5-2",
      lessonId: "1-5",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["決算整理", "目的"],
      prerequisiteLessons: ["1-4"],
      question: "決算整理仕訳を行う主な目的として、正しいものはどれですか？",
      options: [
        "当期の正確な経営成績と決算日現在の財政状態を表示するため",
        "期中に行った現金の入出金をすべて取り消すため",
        "資本金を毎年ゼロにリセットするため",
        "帳簿をすべて破棄して新しく作り直すため"
      ],
      answerIndex: 0,
      explanation: "決算整理では、売上原価の算定や減価償却、貸倒引当金の設定、経過勘定の整理などを行い、正確な利益と資産・負債の金額を求めます。",
      commonMistake: "決算整理は「ミスを直す作業」だけでなく、発生主義・費用収益対応の原則に従って正しい期間損益を計算するための重要な手続きです。"
    },
    {
      id: "q-1-5-3",
      lessonId: "1-5",
      stage: 1,
      level: 1,
      type: "choice",
      tags: ["財務諸表", "B/S", "P/L"],
      prerequisiteLessons: ["1-4"],
      question: "精算表や決算整理後試算表から財務諸表を作るとき、勘定科目の転記先として正しいものはどれですか？",
      options: [
        "資産・負債・純資産は損益計算書（P/L）へ記入する",
        "収益・費用は貸借対照表（B/S）へ記入する",
        "収益・費用は損益計算書（P/L）へ、資産・負債・純資産は貸借対照表（B/S）へ記入する",
        "すべての勘定科目を損益計算書（P/L）と貸借対照表（B/S）の両方に記入する"
      ],
      answerIndex: 2,
      explanation: "収益・費用はP/Lへ、資産・負債・純資産はB/Sへ振り分けます。両方の表で算出される「当期純利益（または損失）」の金額は必ず一致します。",
      commonMistake: "「繰越商品」は資産なのでB/S、「仕入（売上原価）」は費用なのでP/Lに入ります。"
    },
    {
      id: "q-1-5-4",
      lessonId: "1-5",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["決算整理", "当期純利益"],
      prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var preProfit = pick([300000, 420000, 500000], useShuffle);
        var addExpense = pick([40000, 60000, 80000], useShuffle);
        var addRevenue = pick([10000, 20000, 30000], useShuffle);
        var postProfit = preProfit - addExpense + addRevenue;
        return {
          question: "決算整理前の利益（収益−費用）が" + fmt(preProfit) + "円でした。決算整理で費用が" + fmt(addExpense) + "円追加計上され、収益が" + fmt(addRevenue) + "円追加計上された場合、決算整理後の当期純利益はいくらですか？",
          fields: [
            { label: "当期純利益", answer: postProfit, unit: "円" }
          ],
          explanation: fmt(preProfit) + " − " + fmt(addExpense) + " ＋ " + fmt(addRevenue) + " ＝ " + fmt(postProfit) + "円となります。",
          commonMistake: "費用の追加計上は利益を減らし、収益の追加計上は利益を増やします。符号を間違えないようにしましょう。"
        };
      }
    },
    {
      id: "q-1-5-5",
      lessonId: "1-5",
      stage: 1,
      level: 2,
      type: "number",
      tags: ["貸借対照表", "繰越利益剰余金", "当期純利益"],
      prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var assets = pick([1500000, 1800000, 2100000], useShuffle);
        var liab = pick([400000, 500000, 600000], useShuffle);
        var capital = pick([500000, 600000, 700000], useShuffle);
        var profit = assets - liab - capital;
        return {
          question: "決算日の貸借対照表で、資産合計" + fmt(assets) + "円、負債合計" + fmt(liab) + "円、資本金" + fmt(capital) + "円でした（期首繰越利益剰余金は0円）。当期純利益はいくらですか？",
          fields: [
            { label: "当期純利益", answer: profit, unit: "円" }
          ],
          explanation: "資産 − 負債 ＝ 純資産（" + fmt(assets - liab) + "円）。そこから資本金" + fmt(capital) + "円を引いた" + fmt(profit) + "円が繰越利益剰余金（当期純利益）です。",
          commonMistake: "B/Sの貸方合計（負債＋資本金＋繰越利益剰余金）＝借方合計（資産）の関係で必ず検算しましょう。"
        };
      }
    },
    {
      id: "q-1-5-6",
      lessonId: "1-5",
      stage: 1,
      level: 2,
      type: "journal",
      tags: ["決算振替", "損益", "繰越利益剰余金"],
      prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      accountChoices: ["損益", "繰越利益剰余金", "資本金", "現金", "売上"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([120000, 180000, 250000, 320000], useShuffle);
        return {
          question: "決算において、当期純利益" + fmt(amt) + "円を損益勘定から繰越利益剰余金勘定へ振り替えた。仕訳しなさい。",
          debit: [{ account: "損益", amount: amt }],
          credit: [{ account: "繰越利益剰余金", amount: amt }],
          explanation: "利益が出ると損益勘定は貸方残高になっているため、借方に「損益」を書いてゼロにし、貸方に純資産の増加として「繰越利益剰余金」を記入します。",
          commonMistake: "簿記3級では個人商店の「資本金」ではなく、株式会社の「繰越利益剰余金」へ振り替えるのが現行範囲です。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-1 通貨代用証券・現金過不足
     * ===================================================================== */
    {
      id: "q-2-1-1",
      lessonId: "2-1",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["現金", "通貨代用証券"],
      prerequisiteLessons: ["1-3"],
      question: "次のうち、簿記上の「現金」勘定に含めるものはどれですか？",
      options: [
        "郵便切手・収入印紙",
        "他社が振り出した小切手（他人振出小切手）",
        "自社が振り出した小切手（自己振出小切手）",
        "来月満期の定期預金証書"
      ],
      answerIndex: 1,
      explanation: "他人振出小切手は銀行ですぐに現金化できる「通貨代用証券」なので現金として処理します。切手・印紙は貯蔵品（または費用）、自己振出小切手は当座預金の減少です。",
      commonMistake: "切手や収入印紙を「現金」と誤認するミスが頻出です。通貨代用証券は「すぐ銀行で現金にできるもの」と覚えましょう。"
    },
    {
      id: "q-2-1-2",
      lessonId: "2-1",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["現金過不足", "期中"],
      prerequisiteLessons: ["1-3"],
      question: "期中において、現金の実際有高が帳簿残高より3,000円不足していた（原因不明）。このときの仕訳はどれですか？",
      options: [
        "（借）現金 3,000 ／（貸）現金過不足 3,000",
        "（借）現金過不足 3,000 ／（貸）現金 3,000",
        "（借）雑損 3,000 ／（貸）現金 3,000",
        "（借）現金 3,000 ／（貸）雑益 3,000"
      ],
      answerIndex: 1,
      explanation: "期中に不足を発見したら、帳簿残高を実際有高に合わせるため貸方に「現金」、相手科目として借方に仮勘定「現金過不足」を記入します。",
      commonMistake: "期中にいきなり「雑損」「雑益」を使うのは誤りです。雑損・雑益に振り替えるのは「決算時まで原因不明だったとき」です。"
    },
    {
      id: "q-2-1-3",
      lessonId: "2-1",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["現金過不足", "決算", "雑損"],
      prerequisiteLessons: ["1-5"],
      question: "決算において、期中に計上した現金過不足（借方残高）が最後まで原因不明だった場合、どの勘定科目に振り替えますか？",
      options: [
        "雑益",
        "雑損",
        "支払手数料",
        "現金"
      ],
      answerIndex: 1,
      explanation: "現金過不足の借方残高は「現金の不足」を意味するため、決算時には借方に「雑損」（費用）、貸方に「現金過不足」として振り替えます。",
      commonMistake: "借方残高＝不足＝雑損、貸方残高＝過剰＝雑益、とセットで整理しましょう。"
    },
    {
      id: "q-2-1-4",
      lessonId: "2-1",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["通貨代用証券", "現金", "売掛金"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      accountChoices: ["現金", "当座預金", "普通預金", "売掛金", "売上", "受取手形"],
      maxRows: 1,
      generator: function (useShuffle) {
        var doc = pick(["他人振出小切手", "郵便為替証書", "送金小切手"], useShuffle);
        var amt = pick([25000, 40000, 65000, 80000], useShuffle);
        return {
          question: "得意先から売掛金" + fmt(amt) + "円の回収として、" + doc + "を受け取った。仕訳しなさい。",
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: doc + "は通貨代用証券なので、借方に「現金」を記入します。貸方は売掛金の減少です。",
          commonMistake: "小切手という言葉を見て「当座預金」にしてしまわないようにしましょう。すぐ当座預金に預け入れたという指示があるときのみ当座預金です。"
        };
      }
    },
    {
      id: "q-2-1-5",
      lessonId: "2-1",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["現金過不足", "期中"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      accountChoices: ["現金", "現金過不足", "雑損", "雑益", "通信費"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([1500, 2000, 3500, 5000], useShuffle);
        return {
          question: "期中において現金の実際有高を調査したところ、帳簿残高より" + fmt(amt) + "円不足していた。原因は不明である。仕訳しなさい。",
          debit: [{ account: "現金過不足", amount: amt }],
          credit: [{ account: "現金", amount: amt }],
          explanation: "現金の帳簿残高を減らすため貸方に「現金」、相手科目として借方に「現金過不足」を記入します。",
          commonMistake: "期中の段階では雑損ではなく「現金過不足」勘定を使います。"
        };
      }
    },
    {
      id: "q-2-1-6",
      lessonId: "2-1",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["現金過不足", "決算", "旅費交通費", "雑損"],
      prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      accountChoices: ["現金過不足", "現金", "旅費交通費", "通信費", "雑損", "雑益"],
      maxRows: 2,
      generator: function (useShuffle) {
        var expAmt = pick([1200, 1800, 2400], useShuffle);
        var miscAmt = pick([500, 800, 1000], useShuffle);
        var total = expAmt + miscAmt;
        return {
          question: "決算において、現金過不足（借方残高" + fmt(total) + "円）のうち" + fmt(expAmt) + "円は旅費交通費の記入漏れと判明し、残額" + fmt(miscAmt) + "円は原因不明のため雑損として処理した。仕訳しなさい。",
          debit: [
            { account: "旅費交通費", amount: expAmt },
            { account: "雑損", amount: miscAmt }
          ],
          credit: [
            { account: "現金過不足", amount: total }
          ],
          explanation: "借方にあった現金過不足" + fmt(total) + "円を貸方に記入してゼロにし、判明分を「旅費交通費」、残額を「雑損」で借方に計上します。",
          commonMistake: "貸方を「現金」にしないよう注意しましょう。現金の帳簿残高は期中に修正済みです。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-2 当座預金・当座借越
     * ===================================================================== */
    {
      id: "q-2-2-1",
      lessonId: "2-2",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["当座預金", "小切手"],
      prerequisiteLessons: ["2-1"],
      question: "買掛金の支払いのため、小切手を振り出した場合に貸方に記入する勘定科目はどれですか？",
      options: [
        "現金",
        "当座預金",
        "普通預金",
        "支払手形"
      ],
      answerIndex: 1,
      explanation: "自社が小切手を振り出すと銀行の当座預金口座から引き落とされるため、貸方に「当座預金」を記入します。",
      commonMistake: "「他人振出小切手を受け取った（現金）」と「自社が小切手を振り出した（当座預金）」を確実に区別しましょう。"
    },
    {
      id: "q-2-2-2",
      lessonId: "2-2",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["当座借越", "当座預金"],
      prerequisiteLessons: ["2-1"],
      question: "当座借越契約を結んでいる場合で、当座預金残高を超える小切手を振り出したとき、期中における貸方の勘定科目（現行3級）はどれですか？",
      options: [
        "当座預金（残高を超える分も含めて処理）",
        "支払手形",
        "短期借入金",
        "現金"
      ],
      answerIndex: 0,
      explanation: "現行の日商簿記3級では、期中は「当座預金」勘定だけで処理し（貸方残高を許容）、決算時に貸方残高（マイナス残高）があれば「当座借越」へ振り替えます。",
      commonMistake: "期中の仕訳で毎回残高を気にして「当座借越」勘定を使う必要はありません。期中はシンプルに「当座預金」で処理します。"
    },
    {
      id: "q-2-2-3",
      lessonId: "2-2",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["当座借越", "決算整理"],
      prerequisiteLessons: ["1-5"],
      question: "決算において、当座預金勘定に貸方残高（当座借越）50,000円が生じていた。必要な振替仕訳はどれですか？",
      options: [
        "（借）当座借越 50,000 ／（貸）当座預金 50,000",
        "（借）当座預金 50,000 ／（貸）当座借越 50,000",
        "（借）当座預金 50,000 ／（貸）現金 50,000",
        "（借）借入金 50,000 ／（貸）当座預金 50,000"
      ],
      answerIndex: 1,
      explanation: "当座預金の貸方残高をゼロにするため借方に「当座預金」、負債である貸方に「当座借越」を記入します。",
      commonMistake: "翌期首には再振替仕訳（借：当座借越／貸：当座預金）を行い、再び期中は当座預金で管理します。"
    },
    {
      id: "q-2-2-4",
      lessonId: "2-2",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["当座預金", "買掛金", "小切手"],
      prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      accountChoices: ["買掛金", "売掛金", "当座預金", "現金", "支払手形"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([60000, 90000, 120000, 150000], useShuffle);
        return {
          question: "買掛金" + fmt(amt) + "円の支払いのため、小切手を振り出した。仕訳しなさい。",
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: "買掛金（負債）が減少するので借方に「買掛金」、自己振出小切手の交付なので貸方に「当座預金」を記入します。",
          commonMistake: "小切手を振り出しても「支払手形」にはなりません。「当座預金」で処理します。"
        };
      }
    },
    {
      id: "q-2-2-5",
      lessonId: "2-2",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["当座預金", "売掛金", "預入"],
      prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      accountChoices: ["当座預金", "現金", "売掛金", "普通預金", "買掛金"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([45000, 70000, 110000, 180000], useShuffle);
        return {
          question: "得意先から売掛金" + fmt(amt) + "円の回収として小切手を受け取り、直ちに当座預金口座に預け入れた。仕訳しなさい。",
          debit: [{ account: "当座預金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "「直ちに当座預金に預け入れた」とあるため、現金を通さず直接借方に「当座預金」を記入します。",
          commonMistake: "「直ちに当座預金に預け入れた」を見落として借方を「現金」にしないよう注意しましょう。"
        };
      }
    },
    {
      id: "q-2-2-6",
      lessonId: "2-2",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["当座借越", "決算整理"],
      prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      accountChoices: ["当座預金", "当座借越", "借入金", "現金", "普通預金"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([30000, 45000, 60000, 80000], useShuffle);
        return {
          question: "決算において、当座預金勘定が" + fmt(amt) + "円の貸方残高（借越状態）となっていることが判明した。必要な決算整理仕訳を行いなさい。",
          debit: [{ account: "当座預金", amount: amt }],
          credit: [{ account: "当座借越", amount: amt }],
          explanation: "資産である当座預金のマイナス残高を貸借対照表の負債へ表示するため、借方「当座預金」／貸方「当座借越」と振り替えます。",
          commonMistake: "借方と貸方を逆にすると当座預金の貸方残高が倍になってしまうので注意しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-3 小口現金（定額資金前渡法）
     * ===================================================================== */
    {
      id: "q-2-3-1",
      lessonId: "2-3",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["小口現金", "定額資金前渡法"],
      prerequisiteLessons: ["2-2"],
      question: "小口現金の「定額資金前渡法（インプレスト・システム）」の説明として、正しいものはどれですか？",
      options: [
        "毎週・毎月など一定期間ごとに、支払った金額と同額を補給し、手元資金を常に定額に戻す方法",
        "資金が不足するたびに適当な金額を自由に追加で渡す方法",
        "小口現金係が受け取ったお金を銀行口座に預け入れる方法",
        "小口経費の支払いをすべて月末に掛けで行う方法"
      ],
      answerIndex: 0,
      explanation: "定額資金前渡法は、一定額を小口現金係に前渡し、報告された支払額と同額を補給することで資金管理を簡単にする仕組みです。",
      commonMistake: "補給額は「定額そのもの」ではなく、「支払った金額（報告額）」です。"
    },
    {
      id: "q-2-3-2",
      lessonId: "2-3",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["小口現金", "仕訳不要"],
      prerequisiteLessons: ["2-2"],
      question: "定額資金前渡法を採用している会社で、小口現金係が交通費1,500円を小口現金から支払った。この時点で会計係が行う仕訳はどれですか？",
      options: [
        "（借）旅費交通費 1,500 ／（貸）小口現金 1,500",
        "（借）旅費交通費 1,500 ／（貸）現金 1,500",
        "仕訳なし（支払報告を受けたときにまとめて仕訳する）",
        "（借）小口現金 1,500 ／（貸）当座預金 1,500"
      ],
      answerIndex: 2,
      explanation: "定額資金前渡法では、個別の支払い時点では小口現金出納帳に記録するだけで、会計係の仕訳は「報告を受けたとき」にまとめて行います。",
      commonMistake: "「支払った時点」の仕訳問題で「仕訳なし」を選ぶひっかけ問題に注意しましょう。"
    },
    {
      id: "q-2-3-3",
      lessonId: "2-3",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["小口現金", "報告と補給"],
      prerequisiteLessons: ["2-2"],
      question: "小口現金係から支払報告を受けると同時に、同額を小切手で補給したとき、貸方に記入する勘定科目はどれですか？",
      options: [
        "小口現金",
        "現金",
        "当座預金",
        "買掛金"
      ],
      answerIndex: 2,
      explanation: "報告と補給を同時に行う場合、借方に各費用（旅費交通費・通信費など）、貸方に補給手段である「当座預金」を記入します（小口現金は経由せずに相殺されるため）。",
      commonMistake: "「報告のみ」のときは貸方「小口現金」、同時に「小切手で補給」まで行ったら貸方「当座預金」になります。"
    },
    {
      id: "q-2-3-4",
      lessonId: "2-3",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["小口現金", "前渡し"],
      prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      accountChoices: ["小口現金", "当座預金", "現金", "旅費交通費", "通信費"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([30000, 50000, 80000, 100000], useShuffle);
        return {
          question: "定額資金前渡法により、小口現金係に" + fmt(amt) + "円を小切手で前渡しした。仕訳しなさい。",
          debit: [{ account: "小口現金", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: "小口現金（資産）の増加を借方に、小切手振り出しによる当座預金（資産）の減少を貸方に記入します。",
          commonMistake: "小切手で前渡したので貸方は「現金」ではなく「当座預金」です。"
        };
      }
    },
    {
      id: "q-2-3-5",
      lessonId: "2-3",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["小口現金", "報告", "補給"],
      prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      accountChoices: ["小口現金", "当座預金", "旅費交通費", "通信費", "消耗品費"],
      maxRows: 2,
      generator: function (useShuffle) {
        var travel = pick([4000, 6000, 8000], useShuffle);
        var comm = pick([2000, 3000, 5000], useShuffle);
        var total = travel + comm;
        return {
          question: "小口現金係から、旅費交通費" + fmt(travel) + "円、通信費" + fmt(comm) + "円の支払報告を受け、直ちに同額を小切手で補給した。仕訳しなさい。",
          debit: [
            { account: "旅費交通費", amount: travel },
            { account: "通信費", amount: comm }
          ],
          credit: [
            { account: "当座預金", amount: total }
          ],
          explanation: "報告と補給が同時なので、借方に各費用（旅費交通費・通信費）、貸方に「当座預金」の合計額を記入します。",
          commonMistake: "補給が「後日」の場合のみ一旦貸方に「小口現金」を使います。今回は「直ちに補給」なので直接「当座預金」です。"
        };
      }
    },
    {
      id: "q-2-3-6",
      lessonId: "2-3",
      stage: 2,
      level: 2,
      type: "number",
      tags: ["小口現金", "補給額", "計算"],
      prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var fixed = pick([50000, 80000, 100000], useShuffle);
        var travel = pick([5000, 8000, 12000], useShuffle);
        var supplies = pick([3000, 6000, 9000], useShuffle);
        var comm = pick([2000, 4000, 5000], useShuffle);
        var replenish = travel + supplies + comm;
        var remainBefore = fixed - replenish;
        return {
          question: "定額資金前渡額が" + fmt(fixed) + "円のとき、支払報告の内訳は旅費交通費" + fmt(travel) + "円、消耗品費" + fmt(supplies) + "円、通信費" + fmt(comm) + "円でした。補給前の残高と補給額をそれぞれ答えなさい。",
          fields: [
            { label: "補給前の残高", answer: remainBefore, unit: "円" },
            { label: "補給額", answer: replenish, unit: "円" }
          ],
          explanation: "支払合計＝" + fmt(travel) + "＋" + fmt(supplies) + "＋" + fmt(comm) + "＝" + fmt(replenish) + "円（これが補給額）。補給前の残高は" + fmt(fixed) + " − " + fmt(replenish) + " ＝ " + fmt(remainBefore) + "円です。",
          commonMistake: "補給額は「支払った合計額」であり、「残高」と取り違えないように注意しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-4 三分法・掛け・返品・発送費(自社負担/先方負担立替金)
     * ===================================================================== */
    {
      id: "q-2-4-1",
      lessonId: "2-4",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["三分法", "商品売買"],
      prerequisiteLessons: ["1-2"],
      question: "商品売買の「三分法」で使用する3つの勘定科目の組み合わせはどれですか？",
      options: [
        "商品・売上・仕入",
        "仕入・売上・繰越商品",
        "商品・商品売買益・繰越商品",
        "仕入・売上・売上原価"
      ],
      answerIndex: 1,
      explanation: "三分法では、仕入時に「仕入」（費用）、売上時に「売上」（収益）、決算時の在庫管理に「繰越商品」（資産）の3科目を使用します。",
      commonMistake: "「商品」「商品売買益」は分記法で使われる科目です。三分法は「仕入・売上・繰越商品」です。"
    },
    {
      id: "q-2-4-2",
      lessonId: "2-4",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["返品", "仕入", "売上"],
      prerequisiteLessons: ["1-2"],
      question: "掛けで売り上げた商品のうち、品違いにより5,000円が返品された場合の仕訳はどれですか？",
      options: [
        "（借）売掛金 5,000 ／（貸）売上 5,000",
        "（借）売上 5,000 ／（貸）売掛金 5,000",
        "（借）仕入 5,000 ／（貸）売掛金 5,000",
        "（借）売上 5,000 ／（貸）買掛金 5,000"
      ],
      answerIndex: 1,
      explanation: "売上返品は、売上げたときの仕訳（借：売掛金／貸：売上）の逆仕訳を行い、借方「売上」／貸方「売掛金」とします。",
      commonMistake: "返品だからといって別の科目（返品損など）を作る必要はありません。逆仕訳で処理します。"
    },
    {
      id: "q-2-4-3",
      lessonId: "2-4",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["発送費", "立替金", "先方負担"],
      prerequisiteLessons: ["1-2"],
      question: "商品を売り上げた際、先方負担の発送費1,000円を現金で立て替えて支払った。借方の勘定科目として適切なものはどれですか？",
      options: [
        "発送費",
        "仕入",
        "立替金（または売掛金）",
        "買掛金"
      ],
      answerIndex: 2,
      explanation: "先方負担の発送費は自社の費用ではなく、あとで得意先に請求する債権なので、借方に「立替金」（問題指示によっては「売掛金」）を記入します。",
      commonMistake: "「自社負担」なら借方「発送費」（費用）ですが、「先方負担」は費用にせず「立替金」などの資産にします。"
    },
    {
      id: "q-2-4-4",
      lessonId: "2-4",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["三分法", "仕入", "引取運賃"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["仕入", "買掛金", "現金", "発送費", "立替金"],
      maxRows: 2,
      generator: function (useShuffle) {
        var price = pick([80000, 100000, 150000], useShuffle);
        var freight = pick([2000, 3000, 5000], useShuffle);
        var total = price + freight;
        return {
          question: "商品" + fmt(price) + "円を掛けで仕入れ、自社負担の引取運賃" + fmt(freight) + "円を現金で支払った。仕訳しなさい。",
          debit: [
            { account: "仕入", amount: total }
          ],
          credit: [
            { account: "買掛金", amount: price },
            { account: "現金", amount: freight }
          ],
          explanation: "仕入時の自社負担の諸掛り（引取運賃など）は仕入原価に含めます。したがって借方「仕入」は合計の" + fmt(total) + "円となります。",
          commonMistake: "仕入諸掛りを「発送費」として別計上しないよう注意しましょう。借方「仕入」に合算します。"
        };
      }
    },
    {
      id: "q-2-4-5",
      lessonId: "2-4",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["三分法", "売上", "立替金", "発送費"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["売掛金", "立替金", "売上", "現金", "発送費"],
      maxRows: 2,
      generator: function (useShuffle) {
        var price = pick([100000, 120000, 200000], useShuffle);
        var freight = pick([1500, 2000, 3000], useShuffle);
        return {
          question: "商品" + fmt(price) + "円を掛けで売り上げ、先方負担の発送費" + fmt(freight) + "円を現金で立て替えて支払った（立替金勘定を使用）。仕訳しなさい。",
          debit: [
            { account: "売掛金", amount: price },
            { account: "立替金", amount: freight }
          ],
          credit: [
            { account: "売上", amount: price },
            { account: "現金", amount: freight }
          ],
          explanation: "先方負担の発送費は自社の費用ではないため、借方に「立替金」、貸方に「現金」を計上します。",
          commonMistake: "「立替金勘定を使用」の指示がある場合は売掛金に含めず、別行で「立替金」と記入しましょう。"
        };
      }
    },
    {
      id: "q-2-4-6",
      lessonId: "2-4",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["三分法", "仕入返品", "買掛金"],
      prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["買掛金", "仕入", "売掛金", "売上", "現金"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([10000, 15000, 20000, 30000], useShuffle);
        return {
          question: "掛けで仕入れた商品のうち、一部に破損があったため" + fmt(amt) + "円を返品した。仕訳しなさい。",
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "仕入", amount: amt }],
          explanation: "仕入返品は仕入時の逆仕訳（借：買掛金／貸：仕入）を行います。",
          commonMistake: "「売掛金」「売上」と取り違えないよう、仕入側の取引であることを確認しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-5 クレジット売掛金(支払手数料)・前払金・前受金
     * ===================================================================== */
    {
      id: "q-2-5-1",
      lessonId: "2-5",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["クレジット売掛金", "支払手数料"],
      prerequisiteLessons: ["2-4"],
      question: "商品100,000円をクレジット払い条件で販売し、信販会社への手数料が4%だった場合、売上と支払手数料の計上額として正しいものはどれですか？",
      options: [
        "売上 96,000円、支払手数料 0円",
        "売上 100,000円、支払手数料 4,000円",
        "売上 104,000円、支払手数料 4,000円",
        "売上 100,000円、受取手数料 4,000円"
      ],
      answerIndex: 1,
      explanation: "クレジット販売では、手数料を差し引く前の総額を「売上」とし、手数料は借方に「支払手数料」、差額を「クレジット売掛金」として計上します。",
      commonMistake: "手数料を引いた後の96,000円だけを売上に計上しないよう注意しましょう（総額主義）。"
    },
    {
      id: "q-2-5-2",
      lessonId: "2-5",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["前払金", "手付金"],
      prerequisiteLessons: ["2-4"],
      question: "商品を注文する際に、手付金として現金を支払った場合に借方に記入する勘定科目はどれですか？",
      options: [
        "前受金",
        "前払金",
        "仕入",
        "買掛金"
      ],
      answerIndex: 1,
      explanation: "注文時の手付金（内金）は、まだ商品を受け取っていないので費用（仕入）にせず、資産である「前払金」で処理します。",
      commonMistake: "「前払金」は資産（借方）、「前受金」は負債（貸方）です。支払う側と受け取る側を区別しましょう。"
    },
    {
      id: "q-2-5-3",
      lessonId: "2-5",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["前受金", "手付金"],
      prerequisiteLessons: ["2-4"],
      question: "得意先から商品の注文を受け、手付金として現金を受け取った場合に貸方に記入する勘定科目はどれですか？",
      options: [
        "前受金",
        "前払金",
        "売上",
        "売掛金"
      ],
      answerIndex: 0,
      explanation: "商品をまだ引き渡していないため収益（売上）は計上せず、負債である「前受金」を貸方に計上します。",
      commonMistake: "お金を受け取ったらすぐ「売上」にするのは誤りです。商品を引き渡したときに売上へ振り替えます。"
    },
    {
      id: "q-2-5-4",
      lessonId: "2-5",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["クレジット売掛金", "支払手数料", "売上"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      accountChoices: ["クレジット売掛金", "支払手数料", "売上", "売掛金", "現金"],
      maxRows: 2,
      generator: function (useShuffle) {
        var sales = pick([50000, 100000, 200000], useShuffle);
        var rate = pick([2, 3, 4], useShuffle);
        var fee = sales * rate / 100;
        var net = sales - fee;
        return {
          question: "商品" + fmt(sales) + "円をクレジット払い条件で販売した。なお、信販会社への手数料は販売代金の" + rate + "%である。仕訳しなさい。",
          debit: [
            { account: "クレジット売掛金", amount: net },
            { account: "支払手数料", amount: fee }
          ],
          credit: [
            { account: "売上", amount: sales }
          ],
          explanation: "販売代金の総額" + fmt(sales) + "円を貸方「売上」、手数料" + fmt(fee) + "円を借方「支払手数料」、差額" + fmt(net) + "円を借方「クレジット売掛金」とします。",
          commonMistake: "通常の「売掛金」ではなく「クレジット売掛金」を使う点に注意しましょう。"
        };
      }
    },
    {
      id: "q-2-5-5",
      lessonId: "2-5",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["前払金", "仕入", "買掛金"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      accountChoices: ["仕入", "前払金", "買掛金", "現金", "前受金"],
      maxRows: 2,
      generator: function (useShuffle) {
        var total = pick([100000, 150000, 200000], useShuffle);
        var deposit = pick([20000, 30000, 50000], useShuffle);
        var rest = total - deposit;
        return {
          question: "注文済みの商品" + fmt(total) + "円を仕入れ、代金のうち先に支払った手付金" + fmt(deposit) + "円を差し引き、残額は掛けとした。仕訳しなさい。",
          debit: [
            { account: "仕入", amount: total }
          ],
          credit: [
            { account: "前払金", amount: deposit },
            { account: "買掛金", amount: rest }
          ],
          explanation: "仕入の総額を借方に記入し、先に計上していた「前払金」（資産）を貸方で減らし、残額を「買掛金」とします。",
          commonMistake: "仕入の金額を手付金差引後の金額にしないよう注意しましょう。"
        };
      }
    },
    {
      id: "q-2-5-6",
      lessonId: "2-5",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["前受金", "売上", "売掛金"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      accountChoices: ["前受金", "売掛金", "売上", "現金", "前払金"],
      maxRows: 2,
      generator: function (useShuffle) {
        var total = pick([120000, 180000, 240000], useShuffle);
        var deposit = pick([30000, 40000, 60000], useShuffle);
        var rest = total - deposit;
        return {
          question: "得意先に商品" + fmt(total) + "円を引き渡し、先に受け取っていた手付金" + fmt(deposit) + "円を差し引き、残額は掛けとした。仕訳しなさい。",
          debit: [
            { account: "前受金", amount: deposit },
            { account: "売掛金", amount: rest }
          ],
          credit: [
            { account: "売上", amount: total }
          ],
          explanation: "売上総額を貸方に計上し、負債である「前受金」を借方で消滅させ、残額を「売掛金」とします。",
          commonMistake: "前受金の減少は借方（左）です。貸方に書かないように注意しましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-6 約束手形・電子記録債権債務・手形借入金
     * ===================================================================== */
    {
      id: "q-2-6-1",
      lessonId: "2-6",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["約束手形", "支払手形"],
      prerequisiteLessons: ["2-4"],
      question: "商品仕入の代金支払いのため、約束手形を振り出して渡したときに貸方に記入する勘定科目はどれですか？",
      options: [
        "受取手形",
        "支払手形",
        "当座預金",
        "電子記録債務"
      ],
      answerIndex: 1,
      explanation: "商品代金支払いのための約束手形振出は、負債である「支払手形」を貸方に計上します。",
      commonMistake: "小切手の振出は「当座預金」、約束手形の振出は「支払手形」です。混同しないようにしましょう。"
    },
    {
      id: "q-2-6-2",
      lessonId: "2-6",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["電子記録債権", "売掛金"],
      prerequisiteLessons: ["2-4"],
      question: "売掛金の回収として、電子記録債権の発生記録を行った場合の仕訳はどれですか？",
      options: [
        "（借）電子記録債務 ／（貸）売掛金",
        "（借）電子記録債権 ／（貸）売掛金",
        "（借）受取手形 ／（貸）売掛金",
        "（借）売掛金 ／（貸）電子記録債権"
      ],
      answerIndex: 1,
      explanation: "将来お金を受け取る権利である「電子記録債権」（資産）が増加するため借方、回収した「売掛金」（資産）が減少するため貸方に記入します。",
      commonMistake: "債権（もらう権利）と債務（払う義務）の漢字を間違えないよう注意しましょう。"
    },
    {
      id: "q-2-6-3",
      lessonId: "2-6",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["手形借入金", "借入金"],
      prerequisiteLessons: ["1-3"],
      question: "銀行から資金を借り入れるために、自社振出の約束手形を渡した場合に貸方に記入する勘定科目はどれですか？",
      options: [
        "支払手形",
        "手形借入金",
        "営業外支払手形",
        "電子記録債務"
      ],
      answerIndex: 1,
      explanation: "資金の借入のために振り出した手形は、商品売買用の「支払手形」と区別し、「手形借入金」勘定（負債）を使います。",
      commonMistake: "「約束手形」という言葉だけで「支払手形」に飛びつかないようにしましょう。借入目的なら「手形借入金」です。"
    },
    {
      id: "q-2-6-4",
      lessonId: "2-6",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["約束手形", "買掛金", "支払手形"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      accountChoices: ["買掛金", "支払手形", "受取手形", "当座預金", "手形借入金"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([80000, 120000, 150000, 200000], useShuffle);
        return {
          question: "買掛金" + fmt(amt) + "円の支払いのため、約束手形を振り出して渡した。仕訳しなさい。",
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "支払手形", amount: amt }],
          explanation: "買掛金（負債）が減少し、新たに支払手形（負債）が発生します。",
          commonMistake: "手形振出による買掛金決済は、負債の種類が「買掛金」から「支払手形」に変わるだけです。"
        };
      }
    },
    {
      id: "q-2-6-5",
      lessonId: "2-6",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["電子記録債権", "売掛金"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      accountChoices: ["電子記録債権", "電子記録債務", "売掛金", "買掛金", "受取手形"],
      maxRows: 1,
      generator: function (useShuffle) {
        var amt = pick([70000, 100000, 140000, 250000], useShuffle);
        return {
          question: "売掛金" + fmt(amt) + "円の決済として、電子記録債権の発生記録を行った。仕訳しなさい。",
          debit: [{ account: "電子記録債権", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "売掛金が減少し、同額の電子記録債権（資産）が増加します。",
          commonMistake: "受け取る側（売掛金の回収）は「電子記録債権」です。"
        };
      }
    },
    {
      id: "q-2-6-6",
      lessonId: "2-6",
      stage: 2,
      level: 2,
      type: "journal",
      tags: ["手形借入金", "支払利息", "当座預金"],
      prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      accountChoices: ["当座預金", "支払利息", "手形借入金", "支払手形", "借入金"],
      maxRows: 2,
      generator: function (useShuffle) {
        var face = pick([200000, 300000, 500000], useShuffle);
        var interest = pick([3000, 5000, 8000], useShuffle);
        var net = face - interest;
        return {
          question: "銀行から資金を借り入れるため約束手形（額面" + fmt(face) + "円）を振り出し、利息" + fmt(interest) + "円を差し引かれた手取額が当座預金口座に振り込まれた。仕訳しなさい。",
          debit: [
            { account: "当座預金", amount: net },
            { account: "支払利息", amount: interest }
          ],
          credit: [
            { account: "手形借入金", amount: face }
          ],
          explanation: "借入額（手形額面）を貸方「手形借入金」、差し引かれた利息を借方「支払利息」、振込額を借方「当座預金」とします。",
          commonMistake: "貸方を「支払手形」や「借入金」にしないよう、「手形借入金」を選びましょう。"
        };
      }
    },

    /* =====================================================================
     * Stage 2: 2-7 商品有高帳（先入先出法・移動平均法）
     * ===================================================================== */
    {
      id: "q-2-7-1",
      lessonId: "2-7",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["商品有高帳", "先入先出法"],
      prerequisiteLessons: ["2-4"],
      question: "商品有高帳の「先入先出法」における払出単価の決定方法として、正しいものはどれですか？",
      options: [
        "新しく仕入れた商品から順に払い出したと仮定する",
        "先に仕入れた（古い）商品から順に払い出したと仮定する",
        "仕入のたびに在庫の平均単価を計算し直す",
        "常に販売価格（売価）で払い出しを記録する"
      ],
      answerIndex: 1,
      explanation: "先入先出法（FIFO）は、先に受け入れた単価の商品から順に払い出されたとみなして払出単価と売上原価を計算する方法です。",
      commonMistake: "単価が異なる在庫が残っている場合、残高欄は単価ごとに段を分けて記入します。"
    },
    {
      id: "q-2-7-2",
      lessonId: "2-7",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["商品有高帳", "移動平均法"],
      prerequisiteLessons: ["2-4"],
      question: "商品有高帳の「移動平均法」の説明として、正しいものはどれですか？",
      options: [
        "月初に決めた単価を1年間変更せずに使う",
        "商品を仕入れる（受入れる）たびに、残高の合計金額を合計数量で割って平均単価を計算し直す",
        "月末に1回だけ平均単価を計算する",
        "最も高い仕入単価を払い出し単価にする"
      ],
      answerIndex: 1,
      explanation: "移動平均法では、受入（仕入）のたびに「（受入前在庫金額＋今回受入金額）÷（受入前数量＋今回受入数量）」で新しい平均単価を求めます。",
      commonMistake: "仕入単価を単純平均（足して2で割る）しないよう注意しましょう。必ず金額合計÷数量合計（加重平均）で計算します。"
    },
    {
      id: "q-2-7-3",
      lessonId: "2-7",
      stage: 2,
      level: 1,
      type: "choice",
      tags: ["商品有高帳", "払出単価", "原価"],
      prerequisiteLessons: ["2-4"],
      question: "商品を売り上げたとき、商品有高帳の「払出」欄の単価に記入する金額はどれですか？",
      options: [
        "得意先に販売した単価（売価）",
        "先入先出法または移動平均法で算出した原価（払出単価）",
        "売価から消費税を引いた金額",
        "売価から原価を引いた利益の金額"
      ],
      answerIndex: 1,
      explanation: "商品有高帳は商品の「在庫数量と原価」を管理する補助簿なので、払出欄には売価ではなく必ず原価（払出単価）を記入します。",
      commonMistake: "問題文に売価が書いてあっても、商品有高帳の払出欄には売価を書きません。売価を使うのは売上高や売上総利益を求めるときです。"
    },
    {
      id: "q-2-7-4",
      lessonId: "2-7",
      stage: 2,
      level: 2,
      type: "number",
      tags: ["商品有高帳", "先入先出法", "売上原価"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var unit1 = pick([100, 120, 150], useShuffle);
        var unit2 = unit1 + 20;
        var qty1 = 10;
        var qty2 = 20;
        var sold = 16;
        var cogs = qty1 * unit1 + (sold - qty1) * unit2;
        var ending = (qty1 + qty2 - sold) * unit2;
        return {
          question: "先入先出法により、次の商品取引の売上原価と次月繰越額を求めなさい。\n①月初繰越：" + qty1 + "個（＠" + unit1 + "円）\n②仕入：" + qty2 + "個（＠" + unit2 + "円）\n③売上：" + sold + "個",
          fields: [
            { label: "売上原価", answer: cogs, unit: "円" },
            { label: "次月繰越額", answer: ending, unit: "円" }
          ],
          explanation: "先に月初分" + qty1 + "個（＠" + unit1 + "円＝" + fmt(qty1 * unit1) + "円）を払い出し、残り" + (sold - qty1) + "個を仕入分（＠" + unit2 + "円＝" + fmt((sold - qty1) * unit2) + "円）から払い出します。売上原価合計は" + fmt(cogs) + "円、残る" + (qty1 + qty2 - sold) + "個×＠" + unit2 + "円＝" + fmt(ending) + "円が次月繰越です。",
          commonMistake: "後半に仕入れた単価から払い出さないように、古い単価（月初繰越分）から先に消化します。"
        };
      }
    },
    {
      id: "q-2-7-5",
      lessonId: "2-7",
      stage: 2,
      level: 2,
      type: "number",
      tags: ["商品有高帳", "移動平均法", "払出単価"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var scenario = pick([
          { q1: 10, p1: 100, q2: 10, p2: 120, sold: 8 },
          { q1: 10, p1: 200, q2: 30, p2: 240, sold: 15 },
          { q1: 20, p1: 150, q2: 20, p2: 190, sold: 10 }
        ], useShuffle);
        var avg = (scenario.q1 * scenario.p1 + scenario.q2 * scenario.p2) / (scenario.q1 + scenario.q2);
        var ending = (scenario.q1 + scenario.q2 - scenario.sold) * avg;
        return {
          question: "移動平均法により、次の商品取引の払出単価と次月繰越額を求めなさい。\n①月初繰越：" + scenario.q1 + "個（＠" + scenario.p1 + "円）\n②仕入：" + scenario.q2 + "個（＠" + scenario.p2 + "円）\n③売上：" + scenario.sold + "個",
          fields: [
            { label: "払出単価", answer: avg, unit: "円" },
            { label: "次月繰越額", answer: ending, unit: "円" }
          ],
          explanation: "仕入後の在庫金額＝" + fmt(scenario.q1 * scenario.p1) + "＋" + fmt(scenario.q2 * scenario.p2) + "＝" + fmt(scenario.q1 * scenario.p1 + scenario.q2 * scenario.p2) + "円、合計数量＝" + (scenario.q1 + scenario.q2) + "個。平均単価＝" + avg + "円。次月繰越は残" + (scenario.q1 + scenario.q2 - scenario.sold) + "個×＠" + avg + "円＝" + fmt(ending) + "円です。",
          commonMistake: "数量が異なる場合、単価を足して2で割る単純平均では正しい単価が出ません。必ず金額合計÷数量合計で求めましょう。"
        };
      }
    },
    {
      id: "q-2-7-6",
      lessonId: "2-7",
      stage: 2,
      level: 2,
      type: "number",
      tags: ["商品有高帳", "先入先出法", "売上総利益"],
      prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        var unit1 = pick([100, 120, 150], useShuffle);
        var unit2 = unit1 + 30;
        var sellPrice = unit2 + 70;
        var q1 = 10;
        var q2 = 10;
        var sold = 14;
        var sales = sold * sellPrice;
        var cogs = q1 * unit1 + (sold - q1) * unit2;
        var grossProfit = sales - cogs;
        return {
          question: "先入先出法で管理している商品について、当月の売上総利益を求めなさい。\n①月初繰越：" + q1 + "個（＠" + unit1 + "円）\n②仕入：" + q2 + "個（＠" + unit2 + "円）\n③売上：" + sold + "個（売価＠" + sellPrice + "円）",
          fields: [
            { label: "売上総利益", answer: grossProfit, unit: "円" }
          ],
          explanation: "売上高＝" + sold + "個×" + sellPrice + "円＝" + fmt(sales) + "円。売上原価＝(" + q1 + "×" + unit1 + ")＋(" + (sold - q1) + "×" + unit2 + ")＝" + fmt(cogs) + "円。売上総利益＝" + fmt(sales) + " − " + fmt(cogs) + " ＝ " + fmt(grossProfit) + "円です。",
          commonMistake: "売上原価は売価ではなく、商品有高帳の払出単価（原価）で計算します。"
        };
      }
    }
  );
})();
