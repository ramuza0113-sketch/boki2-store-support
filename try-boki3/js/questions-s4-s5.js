window.BokiApp = window.BokiApp || {};
window.BokiApp.questions = window.BokiApp.questions || [];
(function () {
  function pick(arr, useShuffle) { if (!useShuffle) return arr[0]; return arr[Math.floor(Math.random() * arr.length)]; }
  function fmt(n) { return Number(n).toLocaleString("ja-JP"); }

  window.BokiApp.questions.push(
    // =========================================================================
    // Stage 4-1: 補助簿（主要簿との区別・商品有高帳・得意先/仕入先元帳・補助簿選択）
    // =========================================================================
    {
      id: "q-4-1-1", lessonId: "4-1", stage: 4, level: 1, type: "choice",
      tags: ["補助簿", "主要簿", "基礎"], prerequisiteLessons: ["4-1"],
      question: "次のうち、必ず作成しなければならない「主要簿」の組み合わせとして正しいものはどれですか。",
      options: [
        "仕訳帳と総勘定元帳",
        "現金出納帳と当座預金出納帳",
        "売上帳と仕入帳",
        "売掛金元帳と商品有高帳"
      ],
      answerIndex: 0,
      explanation: "主要簿は「仕訳帳」と「総勘定元帳」の2つだけです。現金出納帳・売上帳・売掛金元帳・商品有高帳などはすべて補助簿です。",
      commonMistake: "現金出納帳や商品有高帳を主要簿と混同しないように注意しましょう。"
    },
    {
      id: "q-4-1-2", lessonId: "4-1", stage: 4, level: 1, type: "choice",
      tags: ["商品有高帳", "移動平均法", "先入先出法"], prerequisiteLessons: ["4-1"],
      question: "商品有高帳（先入先出法）で、月初に単価100円の商品10個、5日に単価120円の商品を20個仕入れ、10日に15個を売り上げた。10日の売上原価はいくらですか。",
      options: ["1,600円", "1,500円", "1,700円", "1,800円"],
      answerIndex: 0,
      explanation: "先入先出法では先に仕入れたものから払い出します。10個×100円＋5個×120円＝1,000円＋600円＝1,600円となります。",
      commonMistake: "売価で計算したり、単価120円×15個（後入先出の考え方）にしたりしないよう注意しましょう。"
    },
    {
      id: "q-4-1-3", lessonId: "4-1", stage: 4, level: 1, type: "choice",
      tags: ["補助簿", "得意先元帳", "仕入先元帳"], prerequisiteLessons: ["4-1"],
      question: "得意先ごとの売掛金の増減と残高を管理する補助簿はどれですか。",
      options: [
        "売掛金元帳（得意先元帳）",
        "買掛金元帳（仕入先元帳）",
        "売上帳",
        "受取手形記入帳"
      ],
      answerIndex: 0,
      explanation: "売掛金元帳（得意先元帳）は、得意先別に売掛金の発生・回収・残高を管理する補助元帳です。",
      commonMistake: "売上帳は売上取引そのもの（商品・単価・数量・値引など）を記録する補助記入帳です。"
    },
    {
      id: "q-4-1-4", lessonId: "4-1", stage: 4, level: 2, type: "multi_choice",
      tags: ["補助簿", "第2問"], prerequisiteLessons: ["4-1"],
      question: "商品を掛けで売り上げ、発送費（先方負担）を現金で立て替えた。記入する補助簿をすべて選びなさい。",
      options: ["現金出納帳", "当座預金出納帳", "売上帳", "仕入帳", "売掛金元帳", "商品有高帳"],
      answerIndices: [0, 2, 4, 5],
      explanation: "仕訳は「（借）売掛金 /（貸）売上、現金」です。現金支出→現金出納帳、売上→売上帳、売掛金増加→売掛金元帳、商品の払出→商品有高帳に記入します。",
      commonMistake: "発送費を現金で立て替えた取引でも、商品自体が動くので商品有高帳を忘れずに選びましょう。"
    },
    {
      id: "q-4-1-5", lessonId: "4-1", stage: 4, level: 2, type: "multi_choice",
      tags: ["補助簿", "第2問"], prerequisiteLessons: ["4-1"],
      question: "商品を掛けで仕入れ、引取運賃（当社負担）を小切手を振り出して支払った。記入する補助簿をすべて選びなさい。",
      options: ["現金出納帳", "当座預金出納帳", "売上帳", "仕入帳", "買掛金元帳", "商品有高帳"],
      answerIndices: [1, 3, 4, 5],
      explanation: "仕訳は「（借）仕入 /（貸）買掛金、当座預金」です。小切手振出→当座預金出納帳、仕入→仕入帳、買掛金増加→買掛金元帳、商品の受入→商品有高帳に記入します。",
      commonMistake: "小切手の振出は「現金出納帳」ではなく「当座預金出納帳」です。当社負担の引取運賃は仕入原価に含めます。"
    },
    {
      id: "q-4-1-6", lessonId: "4-1", stage: 4, level: 2, type: "multi_choice",
      tags: ["補助簿", "第2問"], prerequisiteLessons: ["4-1"],
      question: "得意先に対する売掛金を回収し、約束手形を受け取って代金に充てた。記入する補助簿をすべて選びなさい。",
      options: ["現金出納帳", "売上帳", "売掛金元帳", "買掛金元帳", "受取手形記入帳", "商品有高帳"],
      answerIndices: [2, 4],
      explanation: "仕訳は「（借）受取手形 /（貸）売掛金」です。売掛金の減少→売掛金元帳、受取手形の発生→受取手形記入帳に記入します。",
      commonMistake: "手形での回収は現金の動きがないため現金出納帳には記入しません。売上時点ではないため売上帳・商品有高帳も不要です。"
    },

    // =========================================================================
    // Stage 4-2: 3伝票制（入金・出金・振替伝票、一部現金取引の分解）
    // =========================================================================
    {
      id: "q-4-2-1", lessonId: "4-2", stage: 4, level: 1, type: "choice",
      tags: ["3伝票制", "伝票", "基礎"], prerequisiteLessons: ["4-2"],
      question: "3伝票制において、商品を掛けで売り上げたときに起票する伝票はどれですか。",
      options: ["振替伝票", "入金伝票", "出金伝票", "売上伝票"],
      answerIndex: 0,
      explanation: "3伝票制は「入金伝票（現金の増加）」「出金伝票（現金の減少）」「振替伝票（現金以外の取引）」の3種類のみを使います。掛け売上は現金が動かないため振替伝票に起票します。",
      commonMistake: "3伝票制には「売上伝票」「仕入伝票」は含まれません（5伝票制は3級範囲外）。"
    },
    {
      id: "q-4-2-2", lessonId: "4-2", stage: 4, level: 1, type: "choice",
      tags: ["3伝票制", "一部現金取引"], prerequisiteLessons: ["4-2"],
      question: "商品100,000円を売り上げ、うち30,000円は現金、残額70,000円は掛けとした。取引を分解する方法（分割法）で起票する伝票の組み合わせはどれですか。",
      options: [
        "入金伝票（30,000円）と振替伝票（70,000円）",
        "入金伝票（100,000円）と振替伝票（70,000円）",
        "出金伝票（30,000円）と振替伝票（70,000円）",
        "振替伝票（100,000円）のみ"
      ],
      answerIndex: 0,
      explanation: "取引を分解する方法では、現金部分（借：現金30,000／貸：売上30,000）を入金伝票に、掛け部分（借：売掛金70,000／貸：売上70,000）を振替伝票に起票します。",
      commonMistake: "「いったん全額を掛けとみなす方法（擬制法）」では入金伝票30,000円・振替伝票100,000円となります。問題文の指示を確認しましょう。"
    },
    {
      id: "q-4-2-3", lessonId: "4-2", stage: 4, level: 1, type: "choice",
      tags: ["3伝票制", "仕訳日計表"], prerequisiteLessons: ["4-2"],
      question: "3伝票制で作成される「仕訳日計表」の主な役割として正しいものはどれですか。",
      options: [
        "1日分の伝票を勘定科目ごとに集計し、総勘定元帳への転記を簡便にする",
        "取引先ごとの売掛金残高を管理する",
        "決算時の当期純利益を算出する",
        "商品の先入先出単価を計算する"
      ],
      answerIndex: 0,
      explanation: "仕訳日計表は、入金・出金・振替の各伝票から1日分の取引を勘定科目別に集計し、合計額で総勘定元帳へ一括転記するために使います。",
      commonMistake: "補助元帳（売掛金元帳など）へは原則として伝票から個別に転記します。"
    },
    {
      id: "q-4-2-4", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["3伝票制", "入金伝票"], prerequisiteLessons: ["4-2"],
      generator: function (useShuffle) {
        var amt = pick([45000, 60000, 80000], useShuffle);
        return {
          question: "次の入金伝票の内容を仕訳しなさい。\n【入金伝票】 勘定科目：売掛金 ／ 摘要：A社回収 ／ 金額：" + fmt(amt) + "円",
          accountChoices: ["現金", "当座預金", "売掛金", "売上", "受取手形"],
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "入金伝票は「（借）現金」が省略された伝票です。したがって（借）現金 " + fmt(amt) + " ／（貸）売掛金 " + fmt(amt) + " となります。",
          commonMistake: "入金伝票に記載された科目（売掛金）は貸方に置きます。"
        };
      }
    },
    {
      id: "q-4-2-5", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["3伝票制", "出金伝票"], prerequisiteLessons: ["4-2"],
      generator: function (useShuffle) {
        var amt = pick([35000, 50000, 72000], useShuffle);
        return {
          question: "次の出金伝票の内容を仕訳しなさい。\n【出金伝票】 勘定科目：買掛金 ／ 摘要：B商店支払 ／ 金額：" + fmt(amt) + "円",
          accountChoices: ["買掛金", "仕入", "現金", "当座預金", "支払手形"],
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "現金", amount: amt }],
          explanation: "出金伝票は「（貸）現金」が省略された伝票です。したがって（借）買掛金 " + fmt(amt) + " ／（貸）現金 " + fmt(amt) + " となります。",
          commonMistake: "借方・貸方を逆にしないよう、「出金＝現金が減る＝貸方に現金」と覚えましょう。"
        };
      }
    },
    {
      id: "q-4-2-6", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["3伝票制", "一部現金取引"], prerequisiteLessons: ["4-2"],
      generator: function (useShuffle) {
        var p = pick([[100000, 30000], [150000, 50000], [200000, 80000]], useShuffle);
        var total = p[0], cash = p[1], creditAmt = total - cash;
        return {
          question: "次の2枚の伝票から、取引全体の仕訳を1つにまとめて示しなさい。\n・振替伝票：（借）売掛金 " + fmt(total) + " ／（貸）売上 " + fmt(total) + "\n・入金伝票：勘定科目 売掛金 ／ 金額 " + fmt(cash),
          accountChoices: ["現金", "売掛金", "売上", "買掛金", "仕入"],
          debit: [{ account: "現金", amount: cash }, { account: "売掛金", amount: creditAmt }],
          credit: [{ account: "売上", amount: total }],
          explanation: "振替伝票と入金伝票を合算すると、売掛金が貸借で " + fmt(cash) + "円相殺され、（借）現金 " + fmt(cash) + "・売掛金 " + fmt(creditAmt) + " ／（貸）売上 " + fmt(total) + " となります。",
          commonMistake: "売掛金 " + fmt(total) + "円のまま残さず、入金伝票分の " + fmt(cash) + "円を相殺して残額を求めます。"
        };
      }
    },

    // =========================================================================
    // Stage 4-3: 総勘定元帳の勘定記入（「諸口」・次期繰越・損益への締切り）
    // =========================================================================
    {
      id: "q-4-3-1", lessonId: "4-3", stage: 4, level: 1, type: "choice",
      tags: ["総勘定元帳", "諸口"], prerequisiteLessons: ["4-3"],
      question: "「（借）現金 30,000、売掛金 70,000 ／（貸）売上 100,000」を総勘定元帳の「売上」勘定（貸方）に転記するとき、相手勘定科目欄に記入する語句はどれですか。",
      options: ["諸口", "現金", "売掛金", "合計"],
      answerIndex: 0,
      explanation: "相手勘定科目が2つ以上ある複合仕訳を総勘定元帳に転記する場合、相手勘定科目欄には「諸口（しょくち）」と記入します。",
      commonMistake: "「現金・売掛金」と並べて書くのではなく、必ず「諸口」と1語で記入します。"
    },
    {
      id: "q-4-3-2", lessonId: "4-3", stage: 4, level: 1, type: "choice",
      tags: ["総勘定元帳", "帳簿の締切り"], prerequisiteLessons: ["4-3"],
      question: "決算で総勘定元帳を締め切る際、「次期繰越」「前期繰越」を記入して翌期に繰り越す勘定グループはどれですか。",
      options: [
        "資産・負債・純資産の勘定",
        "収益・費用の勘定",
        "収益・資産の勘定",
        "費用・負債の勘定"
      ],
      answerIndex: 0,
      explanation: "貸借対照表（B/S）に載る資産・負債・純資産の勘定は残高を「次期繰越」として翌期の「前期繰越」に引き継ぎます。",
      commonMistake: "収益・費用の勘定は翌期に繰り越さず、「損益」勘定へ振り替えて残高をゼロにします。"
    },
    {
      id: "q-4-3-3", lessonId: "4-3", stage: 4, level: 1, type: "choice",
      tags: ["総勘定元帳", "損益勘定"], prerequisiteLessons: ["4-3"],
      question: "決算において、費用勘定（給料など）の残高を締め切るとき、相手勘定科目として記入する科目はどれですか。",
      options: ["損益", "次期繰越", "繰越利益剰余金", "資本金"],
      answerIndex: 0,
      explanation: "収益・費用の勘定はすべて「損益」勘定へ振り替えて締め切ります（費用勘定は貸方に「損益」と記入）。",
      commonMistake: "各収益・費用勘定から直接「繰越利益剰余金」へ振り替えるわけではなく、一度「損益」勘定に集約します。"
    },
    {
      id: "q-4-3-4", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["総勘定元帳", "決算振替仕訳"], prerequisiteLessons: ["4-3"],
      generator: function (useShuffle) {
        var amt = pick([500000, 680000, 820000], useShuffle);
        return {
          question: "決算にあたり、売上勘定の貸方残高 " + fmt(amt) + "円を損益勘定へ振り替える決算振替仕訳を行いなさい。",
          accountChoices: ["売上", "損益", "繰越利益剰余金", "仕入", "売掛金"],
          debit: [{ account: "売上", amount: amt }],
          credit: [{ account: "損益", amount: amt }],
          explanation: "売上勘定（貸方残高）をゼロにするため借方に売上、貸方に損益を記入します。",
          commonMistake: "収益の振替は「損益」が貸方です（損益勘定の貸方に収益が集まります）。"
        };
      }
    },
    {
      id: "q-4-3-5", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["総勘定元帳", "決算振替仕訳"], prerequisiteLessons: ["4-3"],
      generator: function (useShuffle) {
        var p = pick([[300000, 120000], [400000, 150000], [280000, 100000]], useShuffle);
        var cost = p[0], sal = p[1], total = cost + sal;
        return {
          question: "決算にあたり、仕入勘定 " + fmt(cost) + "円と給料勘定 " + fmt(sal) + "円を損益勘定へ振り替える決算振替仕訳を行いなさい。",
          accountChoices: ["損益", "仕入", "給料", "繰越利益剰余金", "売上"],
          debit: [{ account: "損益", amount: total }],
          credit: [{ account: "仕入", amount: cost }, { account: "給料", amount: sal }],
          explanation: "費用勘定（借方残高）をゼロにするため貸方に仕入・給料を記入し、合計を借方「損益」に振り替えます。",
          commonMistake: "費用の振替では「損益」が借方にきます（損益勘定の借方に費用が集まります）。"
        };
      }
    },
    {
      id: "q-4-3-6", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["総勘定元帳", "決算振替仕訳", "当期純利益"], prerequisiteLessons: ["4-3"],
      generator: function (useShuffle) {
        var amt = pick([95000, 140000, 210000], useShuffle);
        return {
          question: "決算にあたり、損益勘定で算定された当期純利益 " + fmt(amt) + "円を繰越利益剰余金勘定へ振り替える仕訳を行いなさい。",
          accountChoices: ["損益", "繰越利益剰余金", "資本金", "現金", "売上"],
          debit: [{ account: "損益", amount: amt }],
          credit: [{ account: "繰越利益剰余金", amount: amt }],
          explanation: "当期純利益は純資産の増加なので貸方「繰越利益剰余金」、相手勘定は借方「損益」とします。",
          commonMistake: "資本金ではなく「繰越利益剰余金」勘定に振り替えます。"
        };
      }
    },

    // =========================================================================
    // Stage 4-4: 訂正仕訳（逆仕訳＋正しい仕訳）
    // =========================================================================
    {
      id: "q-4-4-1", lessonId: "4-4", stage: 4, level: 1, type: "choice",
      tags: ["訂正仕訳", "基礎"], prerequisiteLessons: ["4-4"],
      question: "誤った仕訳を訂正するための基本手順として正しいものはどれですか。",
      options: [
        "誤った仕訳の逆仕訳と、正しい仕訳を合算する",
        "誤った仕訳を二重線で消して書き直す",
        "正しい仕訳だけをもう一度行う",
        "誤った金額をマイナス記号で再記帳する"
      ],
      answerIndex: 0,
      explanation: "訂正仕訳は「①誤った仕訳を取り消す逆仕訳」と「②本来行うべき正しい仕訳」の2つを組み合わせ、同じ科目があれば相殺して求めます。",
      commonMistake: "修正液や赤字・マイナス仕訳は使用しません。"
    },
    {
      id: "q-4-4-2", lessonId: "4-4", stage: 4, level: 1, type: "choice",
      tags: ["訂正仕訳", "科目誤り"], prerequisiteLessons: ["4-4"],
      question: "事務用の消耗品を現金5,000円で購入した際、誤って「（借）仕入 5,000 ／（貸）現金 5,000」と記帳していた。正しい訂正仕訳はどれですか。",
      options: [
        "（借）消耗品費 5,000 ／（貸）仕入 5,000",
        "（借）仕入 5,000 ／（貸）消耗品費 5,000",
        "（借）消耗品費 5,000 ／（貸）現金 5,000",
        "（借）現金 5,000 ／（貸）仕入 5,000"
      ],
      answerIndex: 0,
      explanation: "逆仕訳「現金／仕入」と正しい仕訳「消耗品費／現金」を合算すると現金が相殺され、（借）消耗品費 5,000 ／（貸）仕入 5,000 となります。",
      commonMistake: "貸方の現金は合っていたため、訂正仕訳には現金は出てきません。"
    },
    {
      id: "q-4-4-3", lessonId: "4-4", stage: 4, level: 1, type: "choice",
      tags: ["訂正仕訳", "金額誤り"], prerequisiteLessons: ["4-4"],
      question: "売掛金12,000円を現金で回収した際、誤って「（借）現金 21,000 ／（貸）売掛金 21,000」と過大に記帳していた。訂正仕訳の金額はいくらですか。",
      options: ["9,000円（逆向きに仕訳）", "12,000円（同じ向きに仕訳）", "21,000円（逆向きに仕訳）", "33,000円（逆向きに仕訳）"],
      answerIndex: 0,
      explanation: "正しい金額12,000円より9,000円（21,000－12,000）多く記帳しているため、差額9,000円を逆向き（借：売掛金 9,000／貸：現金 9,000）に仕訳します。",
      commonMistake: "桁の入れ違い（12,000と21,000）は差額が必ず9の倍数になります。慌てず差額を計算しましょう。"
    },
    {
      id: "q-4-4-4", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["訂正仕訳", "逆仕訳"], prerequisiteLessons: ["4-4"],
      generator: function (useShuffle) {
        var amt = pick([30000, 55000, 80000], useShuffle);
        return {
          question: "売掛金 " + fmt(amt) + "円を現金で回収したが、誤って「（借）現金 " + fmt(amt) + " ／（貸）売上 " + fmt(amt) + "」と記帳していた。訂正仕訳を行いなさい。",
          accountChoices: ["売上", "売掛金", "現金", "買掛金", "仕入"],
          debit: [{ account: "売上", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "逆仕訳（売上／現金）＋正しい仕訳（現金／売掛金）→現金が相殺され、（借）売上 " + fmt(amt) + " ／（貸）売掛金 " + fmt(amt) + " となります。",
          commonMistake: "誤って貸方に置いた「売上」を取り消すため、借方に売上を記入します。"
        };
      }
    },
    {
      id: "q-4-4-5", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["訂正仕訳", "逆仕訳"], prerequisiteLessons: ["4-4"],
      generator: function (useShuffle) {
        var amt = pick([4200, 6800, 12000], useShuffle);
        return {
          question: "切手代（通信費）" + fmt(amt) + "円を現金で支払ったが、誤って「（借）消耗品費 " + fmt(amt) + " ／（貸）現金 " + fmt(amt) + "」と記帳していた。訂正仕訳を行いなさい。",
          accountChoices: ["通信費", "消耗品費", "現金", "租税公課", "雑費"],
          debit: [{ account: "通信費", amount: amt }],
          credit: [{ account: "消耗品費", amount: amt }],
          explanation: "逆仕訳（現金／消耗品費）＋正しい仕訳（通信費／現金）→（借）通信費 " + fmt(amt) + " ／（貸）消耗品費 " + fmt(amt) + " となります。",
          commonMistake: "誤記帳した消耗品費を貸方で減らし、正しい通信費を借方で計上します。"
        };
      }
    },
    {
      id: "q-4-4-6", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["訂正仕訳", "逆仕訳"], prerequisiteLessons: ["4-4"],
      generator: function (useShuffle) {
        var amt = pick([90000, 120000, 180000], useShuffle);
        return {
          question: "備品 " + fmt(amt) + "円を購入し、小切手を振り出して支払ったが、誤って「（借）備品 " + fmt(amt) + " ／（貸）現金 " + fmt(amt) + "」と記帳していた。訂正仕訳を行いなさい。",
          accountChoices: ["現金", "当座預金", "備品", "消耗品費", "買掛金"],
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: "逆仕訳（現金／備品）＋正しい仕訳（備品／当座預金）→備品が相殺され、（借）現金 " + fmt(amt) + " ／（貸）当座預金 " + fmt(amt) + " となります。",
          commonMistake: "備品の勘定は正しいため訂正仕訳には不要です。小切手振出＝当座預金の減少です。"
        };
      }
    },

    // =========================================================================
    // Stage 4-5: 証ひょう（請求書・領収書・納品書からの仕訳読み取り）
    // =========================================================================
    {
      id: "q-4-5-1", lessonId: "4-5", stage: 4, level: 1, type: "choice",
      tags: ["証ひょう", "請求書"], prerequisiteLessons: ["4-5"],
      question: "仕入先から商品代金の「請求書」を受け取った場合、通常どのような取引として仕訳しますか。",
      options: [
        "商品を掛けで仕入れた取引（買掛金の発生）",
        "代金を現金で支払った取引",
        "商品を掛けで売り上げた取引",
        "取引は発生していないので仕訳不要"
      ],
      answerIndex: 0,
      explanation: "請求書（受領）は「後で支払う代金」の確定通知であり、通常は掛け仕入（借：仕入／貸：買掛金）として記録します。",
      commonMistake: "領収書（支払済みの証明）と請求書（未払い・掛けの証明）を取り違えないようにしましょう。"
    },
    {
      id: "q-4-5-2", lessonId: "4-5", stage: 4, level: 1, type: "choice",
      tags: ["証ひょう", "領収書"], prerequisiteLessons: ["4-5"],
      question: "当社が「領収書の控え」を保管している場合、現金の動きとして正しいものはどれですか。",
      options: [
        "当社が現金を受け取った（入金）",
        "当社が現金を支払った（出金）",
        "まだ現金は動いていない",
        "小切手を振り出した"
      ],
      answerIndex: 0,
      explanation: "領収書は「お金を受け取った側」が発行し、原本を支払者に渡し、控えを手元に残します。したがって控えは当社の入金を示します。",
      commonMistake: "他社から受け取った領収書（原本）が当社の支払（出金）の証拠です。"
    },
    {
      id: "q-4-5-3", lessonId: "4-5", stage: 4, level: 1, type: "choice",
      tags: ["証ひょう", "納品書", "注文書"], prerequisiteLessons: ["4-5"],
      question: "次の証ひょうのうち、原則としてそれだけではまだ仕訳（取引の認識）を行わないものはどれですか。",
      options: ["注文書（発注書）", "請求書", "領収書", "預金通帳の入金記録"],
      answerIndex: 0,
      explanation: "注文書や見積書は契約・依頼の意思表示であり、商品の引渡しや金銭の授受が発生していないため、簿記上の取引には該当せず仕訳は不要です。",
      commonMistake: "注文を受けただけ・発注しただけでは売上・仕入を計上しません。"
    },
    {
      id: "q-4-5-4", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["証ひょう", "請求書", "仕入諸掛"], prerequisiteLessons: ["4-5"],
      generator: function (useShuffle) {
        var p = pick([[50000, 2000], [80000, 3000], [120000, 5000]], useShuffle);
        var goods = p[0], ship = p[1], total = goods + ship;
        return {
          question: "仕入先B商店から次の請求書を受け取った。当社の仕訳を行いなさい。\n【請求書】宛先：当社 ／ 発行：B商店\n商品代金：" + fmt(goods) + "円 ／ 送料（当社負担）：" + fmt(ship) + "円 ／ 合計請求額：" + fmt(total) + "円（掛け）",
          accountChoices: ["仕入", "買掛金", "発送費", "現金", "売掛金"],
          debit: [{ account: "仕入", amount: total }],
          credit: [{ account: "買掛金", amount: total }],
          explanation: "当社負担の引取運賃（仕入諸掛）は「仕入」に含めます。合計 " + fmt(total) + "円を（借）仕入 ／（貸）買掛金 として計上します。",
          commonMistake: "送料を「発送費」にせず、仕入代金に含める点がポイントです。"
        };
      }
    },
    {
      id: "q-4-5-5", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["証ひょう", "領収書控え"], prerequisiteLessons: ["4-5"],
      generator: function (useShuffle) {
        var amt = pick([40000, 65000, 90000], useShuffle);
        return {
          question: "当社に次の領収書控えが残っていた。当社の仕訳を行いなさい。\n【領収書（控）】宛先：A社 ／ 発行：当社\n金額：" + fmt(amt) + "円 ／ 但し：売掛金回収代として（現金受領）",
          accountChoices: ["現金", "売掛金", "売上", "買掛金", "普通預金"],
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "当社発行の領収書控えなので現金を受け取っています。（借）現金 " + fmt(amt) + " ／（貸）売掛金 " + fmt(amt) + " と仕訳します。",
          commonMistake: "但し書きが「売掛金回収代」なので、貸方は売上ではなく売掛金です。"
        };
      }
    },
    {
      id: "q-4-5-6", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["証ひょう", "領収書"], prerequisiteLessons: ["4-5"],
      generator: function (useShuffle) {
        var amt = pick([3300, 5500, 8800], useShuffle);
        return {
          question: "当社が受け取った次の領収書に基づき、仕訳を行いなさい。\n【領収書】宛先：当社 ／ 発行：C文具店\n金額：" + fmt(amt) + "円 ／ 但し：コピー用紙・事務用品代として（現金支払）",
          accountChoices: ["消耗品費", "現金", "通信費", "仕入", "備品"],
          debit: [{ account: "消耗品費", amount: amt }],
          credit: [{ account: "現金", amount: amt }],
          explanation: "事務用品・コピー用紙の購入は「消耗品費」、現金で支払ったので貸方「現金」とします。",
          commonMistake: "少額で短期間に使い切る事務用品は「備品」ではなく「消耗品費」で処理します。"
        };
      }
    },

    // =========================================================================
    // Stage 5-1: 売上原価の算定（「し・くり・くり・し」仕訳＆売上原価計算）
    // =========================================================================
    {
      id: "q-5-1-1", lessonId: "5-1", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "売上原価", "基礎"], prerequisiteLessons: ["5-1"],
      question: "期首商品棚卸高 200,000円、当期商品仕入高 800,000円、期末商品棚卸高 150,000円のとき、当期の売上原価はいくらですか。",
      options: ["850,000円", "750,000円", "650,000円", "1,150,000円"],
      answerIndex: 0,
      explanation: "売上原価＝期首商品棚卸高＋当期商品仕入高－期末商品棚卸高＝200,000＋800,000－150,000＝850,000円です。",
      commonMistake: "期末商品棚卸高を足してしまったり、期首と期末を逆にして計算したりしないよう注意しましょう。"
    },
    {
      id: "q-5-1-2", lessonId: "5-1", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "しくりくりし"], prerequisiteLessons: ["5-1"],
      question: "仕入勘定で売上原価を算定する決算整理仕訳の語呂合わせ「し・くり・くり・し」で、最初の行「（借）仕入 ／（貸）繰越商品」に入れる金額はどれですか。",
      options: ["期首商品棚卸高", "期末商品棚卸高", "当期商品仕入高", "当期売上高"],
      answerIndex: 0,
      explanation: "1行目「し・くり（仕入／繰越商品）」は期首商品棚卸高を仕入勘定へ振り替える仕訳、2行目「くり・し（繰越商品／仕入）」は期末商品棚卸高を翌期へ繰り越す仕訳です。",
      commonMistake: "1行目が期首、2行目が期末です。逆になると売上原価が大きくズレてしまいます。"
    },
    {
      id: "q-5-1-3", lessonId: "5-1", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "繰越商品"], prerequisiteLessons: ["5-1"],
      question: "決算整理仕訳（「し・くり・くり・し」）を行った後、「繰越商品」勘定の残高が表すものはどれですか。",
      options: ["期末商品棚卸高", "期首商品棚卸高", "売上原価", "当期商品仕入高"],
      answerIndex: 0,
      explanation: "決算整理で期首残高をいったんゼロにし、期末商品棚卸高を借方に計上するため、整理後の繰越商品残高は期末商品棚卸高を表します。",
      commonMistake: "決算整理「前」の残高が期首商品棚卸高、整理「後」の残高が期末商品棚卸高です。"
    },
    {
      id: "q-5-1-4", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "しくりくりし"], prerequisiteLessons: ["5-1"],
      generator: function (useShuffle) {
        var amt = pick([120000, 180000, 250000], useShuffle);
        return {
          question: "決算にあたり、期首商品棚卸高 " + fmt(amt) + "円を仕入勘定へ振り替える仕訳を行いなさい。",
          accountChoices: ["仕入", "繰越商品", "売上", "売上原価", "損益"],
          debit: [{ account: "仕入", amount: amt }],
          credit: [{ account: "繰越商品", amount: amt }],
          explanation: "期首商品を当期の売上原価（仕入勘定）に加えるため、（借）仕入 " + fmt(amt) + " ／（貸）繰越商品 " + fmt(amt) + " とします。",
          commonMistake: "期首＝「し・くり」（借：仕入／貸：繰越商品）です。"
        };
      }
    },
    {
      id: "q-5-1-5", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "しくりくりし"], prerequisiteLessons: ["5-1"],
      generator: function (useShuffle) {
        var amt = pick([140000, 210000, 300000], useShuffle);
        return {
          question: "決算にあたり、期末商品棚卸高 " + fmt(amt) + "円を繰越商品勘定へ振り替える仕訳を行いなさい。",
          accountChoices: ["繰越商品", "仕入", "売上", "売上原価", "損益"],
          debit: [{ account: "繰越商品", amount: amt }],
          credit: [{ account: "仕入", amount: amt }],
          explanation: "売れ残った期末商品を当期の仕入勘定から控除し資産に計上するため、（借）繰越商品 " + fmt(amt) + " ／（貸）仕入 " + fmt(amt) + " とします。",
          commonMistake: "期末＝「くり・し」（借：繰越商品／貸：仕入）です。"
        };
      }
    },
    {
      id: "q-5-1-6", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "しくりくりし", "売上原価"], prerequisiteLessons: ["5-1"],
      generator: function (useShuffle) {
        var p = pick([[100000, 130000], [160000, 190000], [200000, 240000]], useShuffle);
        var beg = p[0], end = p[1];
        return {
          question: "決算にあたり売上原価を仕入勘定で算定する。期首商品棚卸高 " + fmt(beg) + "円、期末商品棚卸高 " + fmt(end) + "円の決算整理仕訳（「し・くり・くり・し」）をまとめて行いなさい。",
          accountChoices: ["仕入", "繰越商品", "売上", "損益", "商品"],
          debit: [{ account: "仕入", amount: beg }, { account: "繰越商品", amount: end }],
          credit: [{ account: "繰越商品", amount: beg }, { account: "仕入", amount: end }],
          explanation: "1行目で期首 " + fmt(beg) + "円を仕入／繰越商品、2行目で期末 " + fmt(end) + "円を繰越商品／仕入とします。",
          commonMistake: "金額が入れ替わらないよう、期首＝仕入の借方、期末＝繰越商品の借方と確認しましょう。"
        };
      }
    },

    // =========================================================================
    // Stage 5-2: 貸倒引当金（差額補充法）・貸倒損失・償却債権取立益
    // =========================================================================
    {
      id: "q-5-2-1", lessonId: "5-2", stage: 5, level: 1, type: "choice",
      tags: ["貸倒引当金", "差額補充法", "基礎"], prerequisiteLessons: ["5-2"],
      question: "決算整理前の売掛金残高 500,000円、貸倒引当金残高 3,000円。売掛金に対して2％の貸倒引当金を差額補充法で設定する場合、貸倒引当金繰入額はいくらですか。",
      options: ["7,000円", "10,000円", "13,000円", "3,000円"],
      answerIndex: 0,
      explanation: "設定額は 500,000×2％＝10,000円。差額補充法なので残高3,000円を差し引いた 7,000円（10,000－3,000）を繰り入れます。",
      commonMistake: "残高3,000円を引き忘れて10,000円と回答しないよう注意しましょう。"
    },
    {
      id: "q-5-2-2", lessonId: "5-2", stage: 5, level: 1, type: "choice",
      tags: ["貸倒引当金", "貸倒損失"], prerequisiteLessons: ["5-2"],
      question: "前期に発生した売掛金 50,000円が貸倒れた。貸倒引当金残高が 30,000円ある場合、借方の処理として正しいものはどれですか。",
      options: [
        "貸倒引当金 30,000円 と 貸倒損失 20,000円",
        "貸倒損失 50,000円 のみ",
        "貸倒引当金 50,000円 のみ",
        "貸倒引当金繰入 20,000円 と 貸倒引当金 30,000円"
      ],
      answerIndex: 0,
      explanation: "前期発生の債権の貸倒れは、まず貸倒引当金（30,000円）を取り崩し、足りない部分（20,000円）のみを「貸倒損失」で費用処理します。",
      commonMistake: "当期発生の債権が貸倒れた場合は、貸倒引当金を使わず全額「貸倒損失」にします。"
    },
    {
      id: "q-5-2-3", lessonId: "5-2", stage: 5, level: 1, type: "choice",
      tags: ["償却債権取立益", "貸倒損失"], prerequisiteLessons: ["5-2"],
      question: "前期に貸倒れとして処理済みの売掛金 15,000円を、当期に現金で回収した。このとき貸方に用いる勘定科目はどれですか。",
      options: ["償却債権取立益", "売掛金", "貸倒引当金", "貸倒損失"],
      answerIndex: 0,
      explanation: "前期以前に貸倒処理した債権を回収したときは、収益の勘定である「償却債権取立益（しょうきゃくさいけんとりたてえき）」を貸方に計上します。",
      commonMistake: "当期に貸倒処理した債権を同じ当期中に回収した場合は、貸倒損失（または貸倒引当金）の取り消しになります。"
    },
    {
      id: "q-5-2-4", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "貸倒引当金", "差額補充法"], prerequisiteLessons: ["5-2"],
      generator: function (useShuffle) {
        var p = pick([[400000, 2000], [600000, 5000], [800000, 4000]], useShuffle);
        var ar = p[0], bal = p[1], target = Math.round(ar * 0.02), add = target - bal;
        return {
          question: "決算整理：期末の売掛金残高 " + fmt(ar) + "円に対し、2％の貸倒引当金を差額補充法で設定する（決算整理前の貸倒引当金残高：" + fmt(bal) + "円）。",
          accountChoices: ["貸倒引当金繰入", "貸倒引当金", "貸倒損失", "売掛金", "償却債権取立益"],
          debit: [{ account: "貸倒引当金繰入", amount: add }],
          credit: [{ account: "貸倒引当金", amount: add }],
          explanation: "必要額 " + fmt(target) + "円 － 整理前残高 " + fmt(bal) + "円 ＝ " + fmt(add) + "円を（借）貸倒引当金繰入 ／（貸）貸倒引当金 で計上します。",
          commonMistake: "借方を「貸倒損失」にせず、必ず「貸倒引当金繰入」を使います。"
        };
      }
    },
    {
      id: "q-5-2-5", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["貸倒引当金", "貸倒損失"], prerequisiteLessons: ["5-2"],
      generator: function (useShuffle) {
        var p = pick([[50000, 30000], [70000, 40000], [90000, 25000]], useShuffle);
        var bad = p[0], bal = p[1], loss = bad - bal;
        return {
          question: "前期に発生したA社に対する売掛金 " + fmt(bad) + "円が回収不能となり貸倒れた。なお、貸倒引当金残高は " + fmt(bal) + "円である。",
          accountChoices: ["貸倒引当金", "貸倒損失", "売掛金", "貸倒引当金繰入", "現金"],
          debit: [{ account: "貸倒引当金", amount: bal }, { account: "貸倒損失", amount: loss }],
          credit: [{ account: "売掛金", amount: bad }],
          explanation: "貸倒引当金 " + fmt(bal) + "円を全額充当し、不足分 " + fmt(loss) + "円を貸倒損失として処理します。",
          commonMistake: "貸倒引当金を取り崩すときは借方に「貸倒引当金」を書きます。"
        };
      }
    },
    {
      id: "q-5-2-6", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["償却債権取立益"], prerequisiteLessons: ["5-2"],
      generator: function (useShuffle) {
        var amt = pick([15000, 24000, 38000], useShuffle);
        return {
          question: "前期に貸倒処理をしていたB社への売掛金 " + fmt(amt) + "円を現金で回収した。仕訳を行いなさい。",
          accountChoices: ["現金", "償却債権取立益", "貸倒引当金", "貸倒損失", "売掛金"],
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "償却債権取立益", amount: amt }],
          explanation: "前期以前に貸倒処理済みの債権回収は、現金の増加（借方）と収益「償却債権取立益」（貸方）で処理します。",
          commonMistake: "売掛金は前期にすでに消滅しているため、貸方に「売掛金」を使ってはいけません。"
        };
      }
    },

    // =========================================================================
    // Stage 5-3: 減価償却費（定額法・間接法・期中取得月割）
    // =========================================================================
    {
      id: "q-5-3-1", lessonId: "5-3", stage: 5, level: 1, type: "choice",
      tags: ["減価償却", "定額法", "基礎"], prerequisiteLessons: ["5-3"],
      question: "取得原価 500,000円、残存価額は取得原価の10％、耐用年数 5年の備品を定額法で償却するとき、1年分の減価償却費はいくらですか。",
      options: ["90,000円", "100,000円", "80,000円", "50,000円"],
      answerIndex: 0,
      explanation: "残存価額＝500,000×10％＝50,000円。年間償却費＝（500,000－50,000）÷5年＝90,000円です。",
      commonMistake: "残存価額を引かずに 500,000÷5＝100,000円としないよう問題文の条件を確認しましょう。"
    },
    {
      id: "q-5-3-2", lessonId: "5-3", stage: 5, level: 1, type: "choice",
      tags: ["減価償却", "月割計算"], prerequisiteLessons: ["5-3"],
      question: "会計期間が4月1日～翌年3月31日の会社が、10月1日に年間減価償却費 120,000円の備品を取得した。当期の減価償却費（月割計算）はいくらですか。",
      options: ["60,000円", "50,000円", "70,000円", "120,000円"],
      answerIndex: 0,
      explanation: "10月・11月・12月・1月・2月・3月の6か月分なので、120,000×6／12＝60,000円です。",
      commonMistake: "取得した月（10月）を含めて数えることを忘れないようにしましょう（引き算で5か月にしない）。"
    },
    {
      id: "q-5-3-3", lessonId: "5-3", stage: 5, level: 1, type: "choice",
      tags: ["減価償却", "間接法"], prerequisiteLessons: ["5-3"],
      question: "日商簿記3級で標準となる「間接法」による減価償却の記帳で、貸方に使用する勘定科目はどれですか。",
      options: ["減価償却累計額（または備品減価償却累計額など）", "備品", "減価償却費", "修繕費"],
      answerIndex: 0,
      explanation: "間接法では固定資産勘定（備品・建物など）を直接減らさず、「減価償却累計額」勘定（資産のマイナス評価勘定）を貸方に計上します。",
      commonMistake: "直接法（貸方：備品）と混同しないようにしましょう。"
    },
    {
      id: "q-5-3-4", lessonId: "5-3", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "減価償却", "定額法"], prerequisiteLessons: ["5-3"],
      generator: function (useShuffle) {
        var cost = pick([1000000, 2000000, 3000000], useShuffle);
        var dep = Math.round(cost * 0.9 / 20);
        return {
          question: "決算整理：建物（取得原価 " + fmt(cost) + "円、残存価額は取得原価の10％、耐用年数20年）について、定額法・間接法で当期1年分の減価償却を行う。",
          accountChoices: ["減価償却費", "建物減価償却累計額", "建物", "減価償却累計額", "修繕費"],
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "建物減価償却累計額", amount: dep }],
          explanation: "（" + fmt(cost) + "－" + fmt(cost * 0.1) + "）÷20年＝" + fmt(dep) + "円。（借）減価償却費 ／（貸）建物減価償却累計額 で計上します。",
          commonMistake: "残存価額10％を控除してから耐用年数で割ります。"
        };
      }
    },
    {
      id: "q-5-3-5", lessonId: "5-3", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "減価償却", "月割計算"], prerequisiteLessons: ["5-3"],
      generator: function (useShuffle) {
        var p = pick([[400000, 5, 6], [600000, 5, 4], [480000, 4, 3]], useShuffle);
        var cost = p[0], life = p[1], months = p[2];
        var dep = Math.round(cost / life * months / 12);
        return {
          question: "決算整理：当期中に取得した備品（取得原価 " + fmt(cost) + "円、残存価額ゼロ、耐用年数" + life + "年、当期使用月数" + months + "か月）を定額法・間接法で月割償却する。",
          accountChoices: ["減価償却費", "備品減価償却累計額", "備品", "減価償却累計額", "消耗品費"],
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "備品減価償却累計額", amount: dep }],
          explanation: "年間償却費＝" + fmt(cost) + "÷" + life + "＝" + fmt(cost / life) + "円。月割＝" + fmt(cost / life) + "×" + months + "／12＝" + fmt(dep) + "円です。",
          commonMistake: "期中取得なので1年分のままにせず、必ず使用月数÷12を掛けましょう。"
        };
      }
    },
    {
      id: "q-5-3-6", lessonId: "5-3", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "減価償却", "残存価額ゼロ"], prerequisiteLessons: ["5-3"],
      generator: function (useShuffle) {
        var p = pick([[360000, 6], [450000, 5], [720000, 8]], useShuffle);
        var cost = p[0], life = p[1], dep = Math.round(cost / life);
        return {
          question: "決算整理：期首保有の備品（取得原価 " + fmt(cost) + "円、残存価額ゼロ、耐用年数" + life + "年）を定額法・間接法で償却する。",
          accountChoices: ["減価償却費", "備品減価償却累計額", "備品", "現金", "修繕費"],
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "備品減価償却累計額", amount: dep }],
          explanation: "残存価額ゼロなので " + fmt(cost) + "÷" + life + "＝" + fmt(dep) + "円を（借）減価償却費 ／（貸）備品減価償却累計額 として計上します。",
          commonMistake: "残存価額ゼロの問題で勝手に10％を引かないよう、問題文をよく読みましょう。"
        };
      }
    },

    // =========================================================================
    // Stage 5-4: 前払費用・未払費用と再振替仕訳
    // =========================================================================
    {
      id: "q-5-4-1", lessonId: "5-4", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "前払費用", "繰延べ"], prerequisiteLessons: ["5-4"],
      question: "決算で支払済みの保険料のうち「次期分」を繰り延べるとき、決算整理仕訳の借方に用いる「前払費用（前払保険料）」はどの要素に属しますか。",
      options: ["資産", "負債", "費用", "収益"],
      answerIndex: 0,
      explanation: "前払費用（前払保険料・前払家賃など）は、次期にサービスを受ける権利を表すため「資産」に分類されます。",
      commonMistake: "名前に「費用」と付いていますが、費用ではなく資産の勘定です。"
    },
    {
      id: "q-5-4-2", lessonId: "5-4", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "未払費用", "見越し"], prerequisiteLessons: ["5-4"],
      question: "決算で借入金の利息のうち「当期に発生しているが未払い」の分を見越計上するとき、貸方に用いる「未払費用（未払利息）」はどの要素に属しますか。",
      options: ["負債", "資産", "費用", "収益"],
      answerIndex: 0,
      explanation: "未払費用（未払利息・未払給料など）は、将来支払う義務を表すため「負債」に分類されます。",
      commonMistake: "借方は費用（支払利息）、貸方は負債（未払利息）です。"
    },
    {
      id: "q-5-4-3", lessonId: "5-4", stage: 5, level: 1, type: "choice",
      tags: ["再振替仕訳", "決算整理"], prerequisiteLessons: ["5-4"],
      question: "翌期首に行う「再振替仕訳」とはどのような仕訳ですか。",
      options: [
        "前期末に行った経過勘定（前払・未払・前受・未収）の決算整理仕訳の逆仕訳",
        "前期末の売上原価算定（「し・くり・くり・し」）の逆仕訳",
        "前期末の減価償却の逆仕訳",
        "前期末の貸倒引当金設定の逆仕訳"
      ],
      answerIndex: 0,
      explanation: "翌期首の再振替仕訳は、経過勘定（前払費用・未払費用・前受収益・未収収益）を元の収益・費用勘定に戻すため、決算整理仕訳の逆仕訳を行います。",
      commonMistake: "減価償却や貸倒引当金には再振替仕訳は行いません。"
    },
    {
      id: "q-5-4-4", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "前払保険料", "繰延べ"], prerequisiteLessons: ["5-4"],
      generator: function (useShuffle) {
        var amt = pick([18000, 24000, 36000], useShuffle);
        return {
          question: "決算整理：当期に支払った支払保険料のうち、次期分 " + fmt(amt) + "円を前払保険料として繰り延べる。",
          accountChoices: ["前払保険料", "支払保険料", "未払保険料", "前受保険料", "現金"],
          debit: [{ account: "前払保険料", amount: amt }],
          credit: [{ account: "支払保険料", amount: amt }],
          explanation: "次期分の費用を当期の費用から控除するため、（借）前払保険料 " + fmt(amt) + " ／（貸）支払保険料 " + fmt(amt) + " とします。",
          commonMistake: "繰延べは「当期費用を減らす＝費用が貸方」と覚えましょう。"
        };
      }
    },
    {
      id: "q-5-4-5", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "未払利息", "見越し"], prerequisiteLessons: ["5-4"],
      generator: function (useShuffle) {
        var amt = pick([9000, 12000, 15000], useShuffle);
        return {
          question: "決算整理：借入金に対する利息のうち、当期発生分 " + fmt(amt) + "円が未払いであるため見越計上する。",
          accountChoices: ["支払利息", "未払利息", "前払利息", "受取利息", "借入金"],
          debit: [{ account: "支払利息", amount: amt }],
          credit: [{ account: "未払利息", amount: amt }],
          explanation: "当期に属する未払費用を追加計上するため、（借）支払利息 " + fmt(amt) + " ／（貸）未払利息 " + fmt(amt) + " とします。",
          commonMistake: "見越しは「当期費用を増やす＝費用が借方」です。"
        };
      }
    },
    {
      id: "q-5-4-6", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["再振替仕訳", "前払保険料"], prerequisiteLessons: ["5-4"],
      generator: function (useShuffle) {
        var amt = pick([18000, 24000, 36000], useShuffle);
        return {
          question: "翌期首（4月1日）：前期末に計上した前払保険料 " + fmt(amt) + "円について、再振替仕訳を行いなさい。",
          accountChoices: ["支払保険料", "前払保険料", "未払保険料", "現金", "損益"],
          debit: [{ account: "支払保険料", amount: amt }],
          credit: [{ account: "前払保険料", amount: amt }],
          explanation: "前期末の決算整理（前払保険料／支払保険料）の逆仕訳として、（借）支払保険料 " + fmt(amt) + " ／（貸）前払保険料 " + fmt(amt) + " を行います。",
          commonMistake: "再振替仕訳では前払保険料を貸方で消し、当期の費用（支払保険料）へ戻します。"
        };
      }
    },

    // =========================================================================
    // Stage 5-5: 前受収益・未収収益・貯蔵品（切手・収入印紙）
    // =========================================================================
    {
      id: "q-5-5-1", lessonId: "5-5", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "前受収益", "未収収益"], prerequisiteLessons: ["5-5"],
      question: "「前受収益（前受家賃）」と「未収収益（未収利息）」の勘定科目の分類として正しい組み合わせはどれですか。",
      options: [
        "前受収益＝負債、未収収益＝資産",
        "前受収益＝資産、未収収益＝負債",
        "前受収益＝収益、未収収益＝資産",
        "前受収益＝負債、未収収益＝収益"
      ],
      answerIndex: 0,
      explanation: "前受収益は次期にサービスを提供する義務なので「負債」、未収収益は将来お金を受け取る権利なので「資産」です。",
      commonMistake: "名前に「収益」と付いていても、B/Sに載る経過勘定（資産・負債）です。"
    },
    {
      id: "q-5-5-2", lessonId: "5-5", stage: 5, level: 1, type: "choice",
      tags: ["決算整理", "貯蔵品", "切手", "収入印紙"], prerequisiteLessons: ["5-5"],
      question: "決算日に未使用の郵便切手や収入印紙が手元に残っている場合、どの勘定科目（資産）へ振り替えますか。",
      options: ["貯蔵品", "消耗品費", "通信費", "現金"],
      answerIndex: 0,
      explanation: "未使用の切手・はがき・収入印紙は決算整理で費用から控除し、「貯蔵品（資産）」に振り替えます。",
      commonMistake: "未使用分は「現金」ではなく「貯蔵品」です。"
    },
    {
      id: "q-5-5-3", lessonId: "5-5", stage: 5, level: 1, type: "choice",
      tags: ["貯蔵品", "収入印紙", "租税公課"], prerequisiteLessons: ["5-5"],
      question: "「収入印紙」を購入したときに計上する費用科目と、「郵便切手」を購入したときに計上する費用科目の組み合わせはどれですか。",
      options: [
        "収入印紙＝租税公課、郵便切手＝通信費",
        "収入印紙＝通信費、郵便切手＝租税公課",
        "収入印紙＝消耗品費、郵便切手＝通信費",
        "収入印紙＝租税公課、郵便切手＝消耗品費"
      ],
      answerIndex: 0,
      explanation: "収入印紙は印紙税の納付なので「租税公課」、郵便切手は郵便料金なので「通信費」を使います。",
      commonMistake: "どちらも未使用分は決算で「貯蔵品」に振り替えますが、購入時の費用科目が異なります。"
    },
    {
      id: "q-5-5-4", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "前受家賃", "繰延べ"], prerequisiteLessons: ["5-5"],
      generator: function (useShuffle) {
        var amt = pick([30000, 50000, 75000], useShuffle);
        return {
          question: "決算整理：当期に受け取った受取家賃のうち、次期分 " + fmt(amt) + "円を前受家賃として繰り延べる。",
          accountChoices: ["受取家賃", "前受家賃", "未収家賃", "支払家賃", "現金"],
          debit: [{ account: "受取家賃", amount: amt }],
          credit: [{ account: "前受家賃", amount: amt }],
          explanation: "次期分の収益を当期収益から控除するため、（借）受取家賃 " + fmt(amt) + " ／（貸）前受家賃 " + fmt(amt) + " とします。",
          commonMistake: "収益の繰延べは「当期収益を減らす＝収益が借方」です。"
        };
      }
    },
    {
      id: "q-5-5-5", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "未収利息", "見越し"], prerequisiteLessons: ["5-5"],
      generator: function (useShuffle) {
        var amt = pick([6000, 10000, 14000], useShuffle);
        return {
          question: "決算整理：貸付金に対する利息のうち、当期発生分 " + fmt(amt) + "円が未収であるため見越計上する。",
          accountChoices: ["未収利息", "受取利息", "前受利息", "未払利息", "貸付金"],
          debit: [{ account: "未収利息", amount: amt }],
          credit: [{ account: "受取利息", amount: amt }],
          explanation: "当期に属する未収収益を追加計上するため、（借）未収利息 " + fmt(amt) + " ／（貸）受取利息 " + fmt(amt) + " とします。",
          commonMistake: "収益の見越しは「当期収益を増やす＝収益が貸方」です。"
        };
      }
    },
    {
      id: "q-5-5-6", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["決算整理", "貯蔵品", "切手", "収入印紙"], prerequisiteLessons: ["5-5"],
      generator: function (useShuffle) {
        var p = pick([[2400, 1600], [3200, 2000], [1800, 1200]], useShuffle);
        var stamp = p[0], rev = p[1], total = stamp + rev;
        return {
          question: "決算整理：未使用の郵便切手 " + fmt(stamp) + "円と収入印紙 " + fmt(rev) + "円（購入時に費用処理済み）を貯蔵品へ振り替える。",
          accountChoices: ["貯蔵品", "通信費", "租税公課", "消耗品費", "現金"],
          debit: [{ account: "貯蔵品", amount: total }],
          credit: [{ account: "通信費", amount: stamp }, { account: "租税公課", amount: rev }],
          explanation: "未使用分を費用（切手＝通信費、収入印紙＝租税公課）から控除し、合計 " + fmt(total) + "円を借方「貯蔵品」に振り替えます。",
          commonMistake: "切手と収入印紙の相手科目（通信費と租税公課）を逆にしないよう注意しましょう。"
        };
      }
    },

    // =========================================================================
    // Stage 5-6: 8桁精算表とB/S・P/Lの完成（当期純利益・貸倒引当金表示・繰越商品→商品）
    // =========================================================================
    {
      id: "q-5-6-1", lessonId: "5-6", stage: 5, level: 1, type: "choice",
      tags: ["8桁精算表", "当期純利益", "基礎"], prerequisiteLessons: ["5-6"],
      question: "8桁精算表において「当期純利益」が発生した場合、損益計算書（P/L）欄と貸借対照表（B/S）欄のどちらに記入しますか。",
      options: [
        "損益計算書欄の借方 と 貸借対照表欄の貸方",
        "損益計算書欄の貸方 と 貸借対照表欄の借方",
        "損益計算書欄の貸方 と 貸借対照表欄の貸方",
        "損益計算書欄の借方 と 貸借対照表欄の借方"
      ],
      answerIndex: 0,
      explanation: "収益＞費用のとき、P/L欄は差額を借方に入れて左右を一致させ、B/S欄は純資産の増加として貸方に入れます。",
      commonMistake: "当期純損失の場合は逆に、P/L欄の貸方とB/S欄の借方に記入します。"
    },
    {
      id: "q-5-6-2", lessonId: "5-6", stage: 5, level: 1, type: "choice",
      tags: ["貸借対照表", "貸倒引当金", "減価償却累計額"], prerequisiteLessons: ["5-6"],
      question: "貸借対照表（B/S）における「貸倒引当金」および「減価償却累計額」の表示方法として正しいものはどれですか。",
      options: [
        "資産の部で、対象の資産（売掛金・建物など）の下から控除する形で表示する",
        "負債の部に表示する",
        "損益計算書（P/L）の費用に表示する",
        "純資産の部に表示する"
      ],
      answerIndex: 0,
      explanation: "貸倒引当金や減価償却累計額は資産の評価勘定であり、B/Sの資産の部で対象資産の下にマイナス（控除）表示します。",
      commonMistake: "精算表では貸方に並ぶため負債と勘違いしがちですが、B/Sでは資産の部の控除項目です。"
    },
    {
      id: "q-5-6-3", lessonId: "5-6", stage: 5, level: 1, type: "choice",
      tags: ["貸借対照表", "繰越商品", "商品"], prerequisiteLessons: ["5-6"],
      question: "精算表や総勘定元帳の「繰越商品」は、財務諸表の貸借対照表（B/S）ではどの表示科目で記載されますか。",
      options: ["商品", "売上原価", "仕入", "貯蔵品"],
      answerIndex: 0,
      explanation: "決算整理後の「繰越商品」残高（期末商品棚卸高）は、貸借対照表の資産の部に「商品」として表示します。",
      commonMistake: "損益計算書（P/L）の「仕入」も、表示上は「売上原価」と書き換えます。"
    },
    {
      id: "q-5-6-4", lessonId: "5-6", stage: 5, level: 2, type: "journal",
      tags: ["法人税等", "決算", "B/S・P/L"], prerequisiteLessons: ["5-6"],
      generator: function (useShuffle) {
        var amt = pick([60000, 90000, 120000], useShuffle);
        return {
          question: "決算にあたり、法人税、住民税及び事業税が " + fmt(amt) + "円と確定した（中間納付はなし）。必要な仕訳を行いなさい。",
          accountChoices: ["法人税、住民税及び事業税", "未払法人税等", "仮払法人税等", "租税公課", "現金"],
          debit: [{ account: "法人税、住民税及び事業税", amount: amt }],
          credit: [{ account: "未払法人税等", amount: amt }],
          explanation: "確定した法人税等は費用「法人税、住民税及び事業税」（借方）、未払分は負債「未払法人税等」（貸方）で計上します。",
          commonMistake: "法人税等は「租税公課」ではなく「法人税、住民税及び事業税」を使います。"
        };
      }
    },
    {
      id: "q-5-6-5", lessonId: "5-6", stage: 5, level: 2, type: "journal",
      tags: ["法人税等", "仮払法人税等", "未払法人税等"], prerequisiteLessons: ["5-6"],
      generator: function (useShuffle) {
        var p = pick([[100000, 40000], [150000, 60000], [200000, 80000]], useShuffle);
        var tax = p[0], prep = p[1], unpaid = tax - prep;
        return {
          question: "決算にあたり、法人税、住民税及び事業税が " + fmt(tax) + "円と確定した。なお、期中に中間納付した仮払法人税等 " + fmt(prep) + "円がある。",
          accountChoices: ["法人税、住民税及び事業税", "仮払法人税等", "未払法人税等", "租税公課", "現金"],
          debit: [{ account: "法人税、住民税及び事業税", amount: tax }],
          credit: [{ account: "仮払法人税等", amount: prep }, { account: "未払法人税等", amount: unpaid }],
          explanation: "年税額 " + fmt(tax) + "円を借方に計上し、仮払法人税等 " + fmt(prep) + "円を相殺、差額 " + fmt(unpaid) + "円を未払法人税等（貸方）とします。",
          commonMistake: "借方を差額の " + fmt(unpaid) + "円だけにしないよう、年税額全額を費用計上します。"
        };
      }
    },
    {
      id: "q-5-6-6", lessonId: "5-6", stage: 5, level: 2, type: "journal",
      tags: ["8桁精算表", "当期純利益", "繰越利益剰余金"], prerequisiteLessons: ["5-6"],
      generator: function (useShuffle) {
        var amt = pick([180000, 260000, 350000], useShuffle);
        return {
          question: "8桁精算表の完成に伴い、税引後当期純利益 " + fmt(amt) + "円を損益勘定から繰越利益剰余金勘定へ振り替える仕訳を行いなさい。",
          accountChoices: ["損益", "繰越利益剰余金", "資本金", "未払法人税等", "売上"],
          debit: [{ account: "損益", amount: amt }],
          credit: [{ account: "繰越利益剰余金", amount: amt }],
          explanation: "純利益は貸借対照表の純資産（繰越利益剰余金）を増加させるため、（借）損益 " + fmt(amt) + " ／（貸）繰越利益剰余金 " + fmt(amt) + " とします。",
          commonMistake: "当期純損失の場合は逆仕訳（借：繰越利益剰余金／貸：損益）になります。"
        };
      }
    }
  );
})();
