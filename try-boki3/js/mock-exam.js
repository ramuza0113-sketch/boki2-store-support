window.BokiApp = window.BokiApp || {};

window.BokiApp.dojos = [
  {
    id: "dojo-q1",
    title: "第1問特訓：3級仕訳道場",
    badge: "配点45点",
    description: "本番第1問で出題される仕訳問題を集中演習。勘定科目の選択と貸借一致の反射神経を鍛えます。",
    recommendedCount: 15,
    filter: function (q) { return q.type === "journal"; }
  },
  {
    id: "dojo-q2",
    title: "第2問特訓：補助簿・有高帳・伝票道場",
    badge: "配点20点",
    description: "補助簿の選択、商品有高帳（先入先出法・移動平均法）、3伝票制、勘定記入など第2問対策に特化。",
    recommendedCount: 10,
    filter: function (q) { return q.stage === 4 && q.level === 2; }
  },
  {
    id: "dojo-q3",
    title: "第3問特訓：決算整理・精算表道場",
    badge: "配点35点",
    description: "しーくりくりしー、貸倒引当金、減価償却、経過勘定など決算整理と精算表・財務諸表の計算を攻略。",
    recommendedCount: 10,
    filter: function (q) { return q.stage === 5 && q.level === 2; }
  },
  {
    id: "dojo-confuse",
    title: "紛らわしい勘定科目撃退道場",
    badge: "弱点克服",
    description: "未収金と売掛金、前払金と立替金、支払手形と手形借入金など失点しやすい論点を徹底仕分け。",
    recommendedCount: 10,
    filter: function (q) { return q.stage === 3 && q.level === 2; }
  },
  {
    id: "dojo-lv1",
    title: "基礎固め：Lv.1 スピード選択クイズ",
    badge: "スキマ時間",
    description: "全範囲の基本用語・ルール・ホームポジションをテンポよく確認できる選択式トレーニング。",
    recommendedCount: 12,
    filter: function (q) { return q.level === 1; }
  },
  {
    id: "dojo-all",
    title: "全範囲ミックス：Lv.2 実戦総合道場",
    badge: "総仕上げ",
    description: "仕訳・補助簿・勘定記入・決算整理まで全ステージの実戦問題をランダムに出題します。",
    recommendedCount: 15,
    filter: function (q) { return q.level === 2; }
  }
];

window.BokiApp.mockExams = [
  /* =====================================================================
     第1回 CBT本番模試（王道バランス編）
     ===================================================================== */
  {
    id: "mock-cbt-01",
    title: "第1回 CBT本番模試（王道バランス編）",
    subtitle: "精算表・B/S・P/L完成",
    description: "現金・商品売買・手形・固定資産・給料の王道仕訳から、王道の決算整理精算表まで網羅した標準難度セット。",
    durationSeconds: 3600,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（45点）",
        title: "第1問 仕訳問題（全15問・各3点／45点）",
        items: [
          {
            id: "m1-q1",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["1-2", "2-1"],
            question: "商品200,000円を売り上げ、代金は得意先振出の小切手で受け取った。なお、ただちに当座預金へ預け入れた。",
            accountChoices: ["現金", "当座預金", "普通預金", "売上", "売掛金"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 200000 }],
            credit: [{ account: "売上", amount: 200000 }],
            explanation: "他人振出小切手は通常「現金」ですが、受け取って「ただちに当座預金へ預け入れた」場合は借方を「当座預金」とします。"
          },
          {
            id: "m1-q2",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-2"],
            question: "商品150,000円を掛けで仕入れ、引取運賃（当社負担）5,000円を現金で支払った。",
            accountChoices: ["仕入", "発送費", "現金", "買掛金", "当座預金"],
            maxRows: 2,
            debit: [{ account: "仕入", amount: 155000 }],
            credit: [
              { account: "買掛金", amount: 150000 },
              { account: "現金", amount: 5000 }
            ],
            explanation: "仕入時の引取運賃（付随費用）は仕入原価に含めます。したがって仕入は155,000円です。"
          },
          {
            id: "m1-q3",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-2"],
            question: "先に掛けで売り上げていた商品代金のうち、品違いにより30,000円が返品された。",
            accountChoices: ["売上", "仕入", "売掛金", "買掛金", "現金"],
            maxRows: 1,
            debit: [{ account: "売上", amount: 30000 }],
            credit: [{ account: "売掛金", amount: 30000 }],
            explanation: "売上返品は売上時の逆仕訳を行い、借方に「売上」、貸方に「売掛金」を記録します。"
          },
          {
            id: "m1-q4",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-3"],
            question: "商品100,000円をクレジットカード決済で販売した。信販会社への決済手数料は売上代金の4%であり、販売時に計上する。",
            accountChoices: ["クレジット売掛金", "売掛金", "支払手数料", "売上", "受取手数料"],
            maxRows: 2,
            debit: [
              { account: "クレジット売掛金", amount: 96000 },
              { account: "支払手数料", amount: 4000 }
            ],
            credit: [{ account: "売上", amount: 100000 }],
            explanation: "手数料4,000円（100,000円×4%）を「支払手数料」に計上し、差し引いた96,000円を「クレジット売掛金」とします。"
          },
          {
            id: "m1-q5",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-4"],
            question: "商品180,000円を販売し、代金のうち先に受け取っていた手付金40,000円を差し引き、残額は掛けとした。",
            accountChoices: ["前受金", "前払金", "売掛金", "売上", "買掛金"],
            maxRows: 2,
            debit: [
              { account: "前受金", amount: 40000 },
              { account: "売掛金", amount: 140000 }
            ],
            credit: [{ account: "売上", amount: 180000 }],
            explanation: "販売前に受け取った手付金は「前受金」（負債）。商品引渡時に借方で取り崩します。"
          },
          {
            id: "m1-q6",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-5"],
            question: "買掛金120,000円の支払のため、約束手形を振り出して仕入先に交付した。",
            accountChoices: ["買掛金", "支払手形", "受取手形", "手形借入金", "当座預金"],
            maxRows: 1,
            debit: [{ account: "買掛金", amount: 120000 }],
            credit: [{ account: "支払手形", amount: 120000 }],
            explanation: "買掛金を決済するため約束手形を振り出したので、貸方は「支払手形」（負債）となります。"
          },
          {
            id: "m1-q7",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-1"],
            question: "営業用パソコン（備品）250,000円を購入し、代金は月末に支払うこととした。",
            accountChoices: ["備品", "消耗品費", "買掛金", "未払金", "現金"],
            maxRows: 1,
            debit: [{ account: "備品", amount: 250000 }],
            credit: [{ account: "未払金", amount: 250000 }],
            explanation: "商品以外の購入で代金を後払いにした場合は「買掛金」ではなく「未払金」（負債）を使います。"
          },
          {
            id: "m1-q8",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-2"],
            question: "従業員に対する今月分の給料300,000円から、所得税の源泉徴収額15,000円を差し引き、残額を普通預金から振り込んだ。",
            accountChoices: ["給料", "所得税預り金", "普通預金", "法定福利費", "立替金"],
            maxRows: 2,
            debit: [{ account: "給料", amount: 300000 }],
            credit: [
              { account: "所得税預り金", amount: 15000 },
              { account: "普通預金", amount: 285000 }
            ],
            explanation: "給料から天引きした源泉所得税は「所得税預り金」（負債）で処理します。"
          },
          {
            id: "m1-q9",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-3"],
            question: "従業員の出張に際し、旅費の概算額として現金50,000円を渡した。",
            accountChoices: ["仮払金", "仮受金", "旅費交通費", "立替金", "現金"],
            maxRows: 1,
            debit: [{ account: "仮払金", amount: 50000 }],
            credit: [{ account: "現金", amount: 50000 }],
            explanation: "金額や内訳が未確定の概算払いは「仮払金」（資産）として一時的に処理します。"
          },
          {
            id: "m1-q10",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-1"],
            question: "現金の実際有高を調べたところ、帳簿残高より3,000円少なかったため、原因を調査中である。",
            accountChoices: ["現金過不足", "雑損", "雑益", "現金", "当座預金"],
            maxRows: 1,
            debit: [{ account: "現金過不足", amount: 3000 }],
            credit: [{ account: "現金", amount: 3000 }],
            explanation: "期中に実際有高が帳簿より少ない場合は現金を減らし、借方に「現金過不足」を立てます。"
          },
          {
            id: "m1-q11",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-1"],
            question: "用度係から小口現金の支払報告（旅費交通費8,000円、通信費4,000円、消耗品費3,000円）を受けた。",
            accountChoices: ["旅費交通費", "通信費", "消耗品費", "小口現金", "当座預金"],
            maxRows: 3,
            debit: [
              { account: "旅費交通費", amount: 8000 },
              { account: "通信費", amount: 4000 },
              { account: "消耗品費", amount: 3000 }
            ],
            credit: [{ account: "小口現金", amount: 15000 }],
            explanation: "支払報告時に各費用を計上し、貸方で「小口現金」を減少させます。"
          },
          {
            id: "m1-q12",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-1"],
            question: "使用していた備品（取得原価200,000円、減価償却累計額140,000円）を80,000円で売却し、代金は月末に受け取る（間接法）。",
            accountChoices: ["未収金", "備品減価償却累計額", "備品", "固定資産売却益", "固定資産売却損"],
            maxRows: 2,
            debit: [
              { account: "未収金", amount: 80000 },
              { account: "備品減価償却累計額", amount: 140000 }
            ],
            credit: [
              { account: "備品", amount: 200000 },
              { account: "固定資産売却益", amount: 20000 }
            ],
            explanation: "帳簿価額は60,000円（200,000－140,000）。80,000円で売れたので差額20,000円は「固定資産売却益」です。"
          },
          {
            id: "m1-q13",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-5"],
            question: "銀行から運転資金200,000円を借り入れ、同額の約束手形を振り出した。なお、利息5,000円を差し引かれ、手取金が当座預金に振り込まれた。",
            accountChoices: ["当座預金", "支払利息", "手形借入金", "借入金", "支払手形"],
            maxRows: 2,
            debit: [
              { account: "当座預金", amount: 195000 },
              { account: "支払利息", amount: 5000 }
            ],
            credit: [{ account: "手形借入金", amount: 200000 }],
            explanation: "資金借入のための手形は「手形借入金」（負債）を使います。天引き利息は「支払利息」です。"
          },
          {
            id: "m1-q14",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-4"],
            question: "収入印紙10,000円と郵便切手2,000円を現金で購入し、ただちに全額を使用した。",
            accountChoices: ["租税公課", "通信費", "現金", "支払手数料", "消耗品費"],
            maxRows: 2,
            debit: [
              { account: "租税公課", amount: 10000 },
              { account: "通信費", amount: 2000 }
            ],
            credit: [{ account: "現金", amount: 12000 }],
            explanation: "収入印紙は「租税公課」、郵便切手は「通信費」で処理します。"
          },
          {
            id: "m1-q15",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-5"],
            question: "株式会社を設立し、株式200株を1株あたり10,000円で発行した。全額の払込みを受け、払込金は当座預金とした。",
            accountChoices: ["当座預金", "普通預金", "資本金", "繰越利益剰余金", "現金"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 2000000 }],
            credit: [{ account: "資本金", amount: 2000000 }],
            explanation: "株式発行による元手の払込みは「資本金」（純資産）の増加として貸方に記入します。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問 補助簿・有高帳・勘定記入・伝票（全5問・各4点／20点）",
        items: [
          {
            id: "m1-s2-q1",
            points: 4,
            type: "multi_choice",
            prerequisiteLessons: ["4-1"],
            question: "「商品100,000円を掛けで売り上げ、当店負担の発送費3,000円を現金で支払った。」この取引が記録される補助簿をすべて選びなさい。",
            options: ["現金出納帳", "当座預金出納帳", "売上帳", "売掛金元帳", "商品有高帳"],
            answerIndices: [0, 2, 3, 4],
            explanation: "現金の支払（現金出納帳）、商品の売上（売上帳）、売掛金の発生（売掛金元帳）、商品の払出（商品有高帳）の4つに記帳されます。"
          },
          {
            id: "m1-s2-q2",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-2"],
            question: "商品有高帳（先入先出法）について、次の取引後の期末残高金額を求めなさい。\n・4/1 前月繰越：10個（＠100円）\n・4/10 仕入：20個（＠120円）\n・4/20 売上：18個",
            fields: [
              { key: "ending_val", label: "期末商品残高金額", answer: 1440, unit: "円" }
            ],
            explanation: "先入先出法のため、4/1繰越10個と4/10仕入のうち8個が先に払い出されます。残るのは4/10仕入の12個×120円＝1,440円です。"
          },
          {
            id: "m1-s2-q3",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-3"],
            question: "3伝票制において、商品300,000円を売り上げ、うち100,000円は現金で、残額は掛けとした（一部現金取引・起票方法：全額を振替伝票で掛け売上としたうえ、入金伝票で現金回収とする方法）。このときの振替伝票の金額はいくらか。",
            fields: [
              { key: "slip_amt", label: "振替伝票の金額", answer: 300000, unit: "円" }
            ],
            explanation: "全額を一旦掛け売上とみなす方法では、振替伝票に（借）売掛金300,000／（貸）売上300,000と記入し、同時に入金伝票に100,000円を起票します。"
          },
          {
            id: "m1-s2-q4",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-4"],
            question: "「売掛金」勘定について、前期繰越が200,000円、当月の売上（掛け）が450,000円、売掛金の回収が380,000円、売上返品が20,000円であった。月末の「次期繰越（残高）」はいくらか。",
            fields: [
              { key: "ar_bal", label: "次期繰越（売掛金残高）", answer: 250000, unit: "円" }
            ],
            explanation: "借方合計（200,000＋450,000＝650,000）－貸方合計（380,000＋20,000＝400,000）＝250,000円となります。"
          },
          {
            id: "m1-s2-q5",
            points: 4,
            type: "journal",
            prerequisiteLessons: ["4-5"],
            question: "【訂正仕訳】備品120,000円を小切手を振り出して購入したが、誤って「（借）消耗品費 120,000／（貸）当座預金 120,000」と仕訳していた。正しい仕訳に訂正しなさい。",
            accountChoices: ["備品", "消耗品費", "当座預金", "現金", "未払金"],
            maxRows: 1,
            debit: [{ account: "備品", amount: 120000 }],
            credit: [{ account: "消耗品費", amount: 120000 }],
            explanation: "貸方の「当座預金」は正しいため、借方の誤り「消耗品費」を取り消して貸方に記入し、正しい「備品」を借方に記入します。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（35点）",
        title: "第3問 精算表・B/S・P/L完成（7項目・各5点／35点）",
        items: [
          {
            id: "m1-s3-q1",
            points: 5,
            type: "number",
            prerequisiteLessons: ["5-1", "5-2", "5-3", "5-4", "5-5"],
            question: "次の決算整理前残高試算表と決算整理事項にもとづき、決算整理後の各金額および当期純利益を求めなさい。（単位：円）",
            referenceHtml: `
              <div class="exam-ref-title">決算整理前残高試算表（X5年3月31日）</div>
              <table class="exam-data-table">
                <thead>
                  <tr><th class="num">借方</th><th>勘定科目</th><th class="num">貸方</th></tr>
                </thead>
                <tbody>
                  <tr><td class="num">180,000</td><td>現金</td><td class="num"></td></tr>
                  <tr><td class="num">420,000</td><td>当座預金</td><td class="num"></td></tr>
                  <tr><td class="num">350,000</td><td>売掛金</td><td class="num"></td></tr>
                  <tr><td class="num">120,000</td><td>繰越商品</td><td class="num"></td></tr>
                  <tr><td class="num">400,000</td><td>備品</td><td class="num"></td></tr>
                  <tr><td class="num"></td><td>買掛金</td><td class="num">240,000</td></tr>
                  <tr><td class="num"></td><td>貸倒引当金</td><td class="num">3,000</td></tr>
                  <tr><td class="num"></td><td>備品減価償却累計額</td><td class="num">160,000</td></tr>
                  <tr><td class="num"></td><td>資本金</td><td class="num">800,000</td></tr>
                  <tr><td class="num"></td><td>繰越利益剰余金</td><td class="num">97,000</td></tr>
                  <tr><td class="num"></td><td>売上</td><td class="num">2,680,000</td></tr>
                  <tr><td class="num"></td><td>受取利息</td><td class="num">20,000</td></tr>
                  <tr><td class="num">1,650,000</td><td>仕入</td><td class="num"></td></tr>
                  <tr><td class="num">520,000</td><td>給料</td><td class="num"></td></tr>
                  <tr><td class="num">260,000</td><td>支払家賃</td><td class="num"></td></tr>
                  <tr><td class="num">48,000</td><td>支払保険料</td><td class="num"></td></tr>
                  <tr><td class="num">52,000</td><td>水道光熱費</td><td class="num"></td></tr>
                  <tr><th class="num">4,000,000</th><th>合計</th><th class="num">4,000,000</th></tr>
                </tbody>
              </table>
              <div class="exam-ref-title" style="margin-top:12px;">決算整理事項</div>
              <ol style="margin:6px 0 0 20px; font-size:13px; line-height:1.6;">
                <li>現金の実際有高は178,000円であった。差額は原因不明のため雑損として処理する。</li>
                <li>期末商品棚卸高は150,000円である（売上原価は「仕入」の行で計算する）。</li>
                <li>売掛金の期末残高に対し、2%の貸倒引当金を差額補充法により設定する。</li>
                <li>備品について、定額法（耐用年数8年、残存価額ゼロ）により間接法で減価償却を行う。</li>
                <li>支払家賃の未払分20,000円を計上する。</li>
                <li>支払保険料の前払分12,000円を繰り延べる。</li>
              </ol>
            `,
            fields: [
              { key: "cogs", label: "売上原価（仕入）", answer: 1620000, unit: "円" },
              { key: "bad_debt_exp", label: "貸倒引当金繰入", answer: 4000, unit: "円" },
              { key: "depreciation", label: "減価償却費", answer: 50000, unit: "円" },
              { key: "rent_post", label: "支払家賃（整理後）", answer: 280000, unit: "円" },
              { key: "ins_post", label: "支払保険料（整理後）", answer: 36000, unit: "円" },
              { key: "accum_dep", label: "備品減価償却累計額（整理後）", answer: 210000, unit: "円" },
              { key: "net_income", label: "当期純利益", answer: 136000, unit: "円" }
            ],
            explanation: "売上原価＝1,650,000＋120,000－150,000＝1,620,000円。貸倒引当金繰入＝350,000×2%－3,000＝4,000円。減価償却費＝400,000÷8＝50,000円（累計額210,000円）。支払家賃（整理後）＝260,000＋20,000＝280,000円。支払保険料（整理後）＝48,000－12,000＝36,000円。雑損＝2,000円。収益合計2,700,000－費用合計2,564,000＝当期純利益136,000円。"
          }
        ]
      }
    ]
  },

  /* =====================================================================
     第2回 CBT本番模試（商品有高帳・月割計算編）
     ===================================================================== */
  {
    id: "mock-cbt-02",
    title: "第2回 CBT本番模試（商品有高帳・月割計算編）",
    subtitle: "決算整理後P/L・B/S作成",
    description: "電子記録債権、手形貸付、定額法月割計算、移動平均法など計算力を試す中級バランス模試。",
    durationSeconds: 3600,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（45点）",
        title: "第1問 仕訳問題（全15問・各3点／45点）",
        items: [
          {
            id: "m2-q1",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-5"],
            question: "得意先に対する売掛金160,000円について、電子記録債権の発生記録を行った。",
            accountChoices: ["電子記録債権", "電子記録債務", "受取手形", "売掛金", "当座預金"],
            maxRows: 1,
            debit: [{ account: "電子記録債権", amount: 160000 }],
            credit: [{ account: "売掛金", amount: 160000 }],
            explanation: "売掛金が電子記録債権に振り替わったため、借方に「電子記録債権」、貸方に「売掛金」とします。"
          },
          {
            id: "m2-q2",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-5"],
            question: "取引先に現金100,000円を貸し付け、借用証書の代わりに約束手形を受け取った。",
            accountChoices: ["手形貸付金", "貸付金", "受取手形", "現金", "当座預金"],
            maxRows: 1,
            debit: [{ account: "手形貸付金", amount: 100000 }],
            credit: [{ account: "現金", amount: 100000 }],
            explanation: "商品売買以外のお金の貸付けで手形を受け取った場合は「手形貸付金」（資産）を使います。"
          },
          {
            id: "m2-q3",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-4"],
            question: "商品250,000円を注文し、手付金として現金50,000円を支払った。",
            accountChoices: ["前払金", "前受金", "仕入", "買掛金", "現金"],
            maxRows: 1,
            debit: [{ account: "前払金", amount: 50000 }],
            credit: [{ account: "現金", amount: 50000 }],
            explanation: "商品を受け取る前に支払った手付金は「前払金」（資産）です。"
          },
          {
            id: "m2-q4",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-2"],
            question: "商品220,000円を掛けで売り上げ、先方負担の発送費4,000円を現金で立て替えて支払った（立替金勘定を使用）。",
            accountChoices: ["売掛金", "立替金", "発送費", "売上", "現金"],
            maxRows: 2,
            debit: [
              { account: "売掛金", amount: 220000 },
              { account: "立替金", amount: 4000 }
            ],
            credit: [
              { account: "売上", amount: 220000 },
              { account: "現金", amount: 4000 }
            ],
            explanation: "先方負担の送料を当社が立て替えた場合は「立替金」（資産）で処理します（指示により売掛金に加算する場合もあります）。"
          },
          {
            id: "m2-q5",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-2"],
            question: "仕入先から購入した商品に不良品があったため、25,000円分を返品し、買掛金から差し引いた。",
            accountChoices: ["買掛金", "仕入", "売上", "売掛金", "現金"],
            maxRows: 1,
            debit: [{ account: "買掛金", amount: 25000 }],
            credit: [{ account: "仕入", amount: 25000 }],
            explanation: "仕入返品は仕入時の逆仕訳（借）買掛金／（貸）仕入を行います。"
          },
          {
            id: "m2-q6",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-1"],
            question: "店舗用の土地3,000,000円を購入し、仲介手数料120,000円とともに当座預金口座から振り込んだ。",
            accountChoices: ["土地", "支払手数料", "建物", "当座預金", "普通預金"],
            maxRows: 1,
            debit: [{ account: "土地", amount: 3120000 }],
            credit: [{ account: "当座預金", amount: 3120000 }],
            explanation: "固定資産の購入に伴う仲介手数料・登記費用などの付随費用は取得原価に含めます。"
          },
          {
            id: "m2-q7",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-2"],
            question: "社会保険料の納付日になり、従業員負担分25,000円と会社負担分25,000円の合計50,000円を普通預金から納付した。",
            accountChoices: ["社会保険料預り金", "法定福利費", "普通預金", "給料", "租税公課"],
            maxRows: 2,
            debit: [
              { account: "社会保険料預り金", amount: 25000 },
              { account: "法定福利費", amount: 25000 }
            ],
            credit: [{ account: "普通預金", amount: 50000 }],
            explanation: "従業員負担分は「社会保険料預り金」の減少、会社負担分は「法定福利費」（費用）で計上します。"
          },
          {
            id: "m2-q8",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-3"],
            question: "当座預金口座に内容不明の入金60,000円があった。",
            accountChoices: ["当座預金", "仮受金", "仮払金", "売掛金", "前受金"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 60000 }],
            credit: [{ account: "仮受金", amount: 60000 }],
            explanation: "内容不明の入金は「仮受金」（負債）として一時処理します。"
          },
          {
            id: "m2-q9",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-3"],
            question: "先日、仮払金40,000円を渡していた従業員が出張から戻り、旅費交通費35,000円の精算報告を受け、残額を現金で受け取った。",
            accountChoices: ["旅費交通費", "現金", "仮払金", "雑損", "未収金"],
            maxRows: 2,
            debit: [
              { account: "旅費交通費", amount: 35000 },
              { account: "現金", amount: 5000 }
            ],
            credit: [{ account: "仮払金", amount: 40000 }],
            explanation: "仮払金40,000円を取り崩し、実際費用35,000円と返還現金5,000円を借方に記録します。"
          },
          {
            id: "m2-q10",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-1"],
            question: "銀行と当座借越契約（限度額500,000円）を結んでおり、当座預金残高が120,000円の状態で、仕入代金200,000円を小切手を振り出して支払った。",
            accountChoices: ["仕入", "当座預金", "当座借越", "買掛金", "現金"],
            maxRows: 2,
            debit: [{ account: "仕入", amount: 200000 }],
            credit: [{ account: "当座預金", amount: 200000 }],
            explanation: "3級の当座預金勘定は一勘定制のため、残高を超えても期中はそのまま貸方「当座預金」200,000円と記録します。"
          },
          {
            id: "m2-q11",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-4"],
            question: "本年度分の固定資産税第1期分30,000円を現金で納付した。",
            accountChoices: ["租税公課", "法人税等", "未払法人税等", "現金", "支払手数料"],
            maxRows: 1,
            debit: [{ account: "租税公課", amount: 30000 }],
            credit: [{ account: "現金", amount: 30000 }],
            explanation: "固定資産税・自動車税・印紙税などは「租税公課」（費用）で処理します。"
          },
          {
            id: "m2-q12",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-4"],
            question: "従業員が負担すべき生命保険料を会社が一時的に現金12,000円で立て替えて支払った。",
            accountChoices: ["立替金", "従業員立替金", "法定福利費", "現金", "前払金"],
            maxRows: 1,
            debit: [{ account: "立替金", amount: 12000 }],
            credit: [{ account: "現金", amount: 12000 }],
            explanation: "後で従業員から回収する予定のため、「立替金」（資産）を使用します。"
          },
          {
            id: "m2-q13",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-2"],
            question: "前期に発生していた売掛金18,000円が貸し倒れた。なお、貸倒引当金の残高は10,000円である。",
            accountChoices: ["貸倒引当金", "貸倒損失", "売掛金", "貸倒引当金繰入", "受取手形"],
            maxRows: 2,
            debit: [
              { account: "貸倒引当金", amount: 10000 },
              { account: "貸倒損失", amount: 8000 }
            ],
            credit: [{ account: "売掛金", amount: 18000 }],
            explanation: "前期以前発生の売掛金が貸し倒れたらまず貸倒引当金を取り崩し、足りない8,000円だけ「貸倒損失」とします。"
          },
          {
            id: "m2-q14",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-2"],
            question: "前期に貸倒処理済みの売掛金15,000円を、現金で回収した。",
            accountChoices: ["現金", "償却債権取立益", "貸倒損失", "貸倒引当金", "売掛金"],
            maxRows: 1,
            debit: [{ account: "現金", amount: 15000 }],
            credit: [{ account: "償却債権取立益", amount: 15000 }],
            explanation: "前期以前に貸倒処理した債権を回収したときは「償却債権取立益」（収益）とします。"
          },
          {
            id: "m2-q15",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-5"],
            question: "株主総会において、繰越利益剰余金から配当金150,000円を支払うこと、およびその10%を利益準備金として積み立てることが決議された。",
            accountChoices: ["繰越利益剰余金", "未払配当金", "利益準備金", "資本金", "現金"],
            maxRows: 2,
            debit: [{ account: "繰越利益剰余金", amount: 165000 }],
            credit: [
              { account: "未払配当金", amount: 150000 },
              { account: "利益準備金", amount: 15000 }
            ],
            explanation: "配当150,000円は「未払配当金」、その1/10の15,000円は「利益準備金」。合計165,000円を繰越利益剰余金から減らします。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問 補助簿・有高帳・勘定記入・伝票（全5問・各4点／20点）",
        items: [
          {
            id: "m2-s2-q1",
            points: 4,
            type: "multi_choice",
            prerequisiteLessons: ["4-1"],
            question: "「備品300,000円を購入し、代金のうち100,000円は小切手を振り出して支払い、残額は月末に支払うこととした。」この取引が記録される補助簿をすべて選びなさい。",
            options: ["当座預金出納帳", "現金出納帳", "仕入帳", "買掛金元帳", "固定資産台帳"],
            answerIndices: [0, 4],
            explanation: "小切手の振出（当座預金出納帳）と備品の取得（固定資産台帳）に記帳されます。商品ではないので仕入帳・買掛金元帳は使いません。"
          },
          {
            id: "m2-s2-q2",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-2"],
            question: "商品有高帳（移動平均法）について、次の取引後の平均単価（1個あたり）を求めなさい。\n・5/1 前月繰越：20個（＠100円）\n・5/10 仕入：30個（＠150円）",
            fields: [
              { key: "avg_price", label: "移動平均単価（1個あたり）", answer: 130, unit: "円" }
            ],
            explanation: "（20×100＋30×150）÷（20＋30）＝（2,000＋4,500）÷50＝6,500÷50＝130円。"
          },
          {
            id: "m2-s2-q3",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-3"],
            question: "3伝票制において、次の伝票から当日の「現金」の増加額はいくらか求めなさい。\n・入金伝票：売掛金回収 80,000円\n・出金伝票：買掛金支払 30,000円\n・入金伝票：受取利息 5,000円\n・振替伝票：（借）仕入 100,000／（貸）買掛金 100,000",
            fields: [
              { key: "cash_in", label: "現金の増加額（入金合計）", answer: 85000, unit: "円" }
            ],
            explanation: "現金の増加は入金伝票の合計額なので、80,000＋5,000＝85,000円です。"
          },
          {
            id: "m2-s2-q4",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-4", "5-4"],
            question: "「支払家賃」勘定について、当期支払額が390,000円（毎月30,000円）で、決算日時点で次期分1か月分の前払があった。決算整理後、「損益」勘定へ振り替えられる金額はいくらか。",
            fields: [
              { key: "rent_pl", label: "損益勘定振替額", answer: 360000, unit: "円" }
            ],
            explanation: "前払家賃30,000円を繰り延べるため、当期の費用として損益勘定に振り替えられる金額は390,000－30,000＝360,000円です。"
          },
          {
            id: "m2-s2-q5",
            points: 4,
            type: "journal",
            prerequisiteLessons: ["4-5"],
            question: "【訂正仕訳】買掛金50,000円の支払として小切手を振り出したが、誤って「（借）売掛金 50,000／（貸）当座預金 50,000」と記帳していた。訂正仕訳を行いなさい。",
            accountChoices: ["買掛金", "売掛金", "当座預金", "現金", "支払手形"],
            maxRows: 1,
            debit: [{ account: "買掛金", amount: 50000 }],
            credit: [{ account: "売掛金", amount: 50000 }],
            explanation: "誤った借方の「売掛金」を取り消して貸方に記入し、正しい「買掛金」を借方に記入します。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（35点）",
        title: "第3問 決算整理後P/L・B/S作成（7項目・各5点／35点）",
        items: [
          {
            id: "m2-s3-q1",
            points: 5,
            type: "number",
            prerequisiteLessons: ["5-1", "5-2", "5-3", "5-4", "5-5"],
            question: "次の決算整理前残高試算表と決算整理事項（会計期間：X5年4月1日～X6年3月31日）にもとづき、各項目を求めなさい。（単位：円）",
            referenceHtml: `
              <div class="exam-ref-title">決算整理前残高試算表（X6年3月31日）</div>
              <table class="exam-data-table">
                <thead>
                  <tr><th class="num">借方</th><th>勘定科目</th><th class="num">貸方</th></tr>
                </thead>
                <tbody>
                  <tr><td class="num">150,000</td><td>現金</td><td class="num"></td></tr>
                  <tr><td class="num">580,000</td><td>普通預金</td><td class="num"></td></tr>
                  <tr><td class="num">120,000</td><td>受取手形</td><td class="num"></td></tr>
                  <tr><td class="num">380,000</td><td>売掛金</td><td class="num"></td></tr>
                  <tr><td class="num">180,000</td><td>繰越商品</td><td class="num"></td></tr>
                  <tr><td class="num">1,200,000</td><td>建物</td><td class="num"></td></tr>
                  <tr><td class="num"></td><td>買掛金</td><td class="num">320,000</td></tr>
                  <tr><td class="num"></td><td>借入金</td><td class="num">400,000</td></tr>
                  <tr><td class="num"></td><td>貸倒引当金</td><td class="num">4,000</td></tr>
                  <tr><td class="num"></td><td>建物減価償却累計額</td><td class="num">300,000</td></tr>
                  <tr><td class="num"></td><td>資本金</td><td class="num">1,000,000</td></tr>
                  <tr><td class="num"></td><td>繰越利益剰余金</td><td class="num">136,000</td></tr>
                  <tr><td class="num"></td><td>売上</td><td class="num">3,400,000</td></tr>
                  <tr><td class="num"></td><td>受取手数料</td><td class="num">40,000</td></tr>
                  <tr><td class="num">2,140,000</td><td>仕入</td><td class="num"></td></tr>
                  <tr><td class="num">680,000</td><td>給料</td><td class="num"></td></tr>
                  <tr><td class="num">90,000</td><td>広告宣伝費</td><td class="num"></td></tr>
                  <tr><td class="num">18,000</td><td>支払利息</td><td class="num"></td></tr>
                  <tr><td class="num">62,000</td><td>消耗品費</td><td class="num"></td></tr>
                  <tr><th class="num">5,600,000</th><th>合計</th><th class="num">5,600,000</th></tr>
                </tbody>
              </table>
              <div class="exam-ref-title" style="margin-top:12px;">決算整理事項</div>
              <ol style="margin:6px 0 0 20px; font-size:13px; line-height:1.6;">
                <li>期末商品棚卸高は150個（先入先出法による評価単価1,000円/個）である。</li>
                <li>受取手形および売掛金の期末残高合計に対して、2%の貸倒引当金を差額補充法で設定する。</li>
                <li>建物について、定額法（耐用年数20年、残存価額ゼロ）により間接法で減価償却を行う。</li>
                <li>借入金400,000円（年利率6%、利払日：毎年1月1日・7月1日の後払い）について、X6年1月1日～3月31日の未払利息を月割計上する。</li>
                <li>消耗品の期末未使用高は12,000円である。</li>
                <li>受取手数料のうち10,000円は次期分であるため繰り延べる。</li>
              </ol>
            `,
            fields: [
              { key: "cogs", label: "売上原価（仕入）", answer: 2170000, unit: "円" },
              { key: "allowance_bal", label: "貸倒引当金（整理後残高）", answer: 10000, unit: "円" },
              { key: "depreciation", label: "減価償却費", answer: 60000, unit: "円" },
              { key: "accrued_int", label: "未払利息", answer: 6000, unit: "円" },
              { key: "supplies_exp", label: "消耗品費（整理後）", answer: 50000, unit: "円" },
              { key: "fee_post", label: "受取手数料（整理後）", answer: 30000, unit: "円" },
              { key: "net_income", label: "当期純利益", answer: 350000, unit: "円" }
            ],
            explanation: "売上原価＝2,140,000＋180,000－150,000＝2,170,000円。貸倒引当金＝(120,000＋380,000)×2%＝10,000円（繰入6,000円）。減価償却費＝1,200,000÷20＝60,000円。未払利息＝400,000×6%×3÷12＝6,000円。収益合計3,430,000－費用合計3,080,000＝当期純利益350,000円。"
          }
        ]
      }
    ]
  },

  /* =====================================================================
     第3回 CBT本番模試（総仕上げ・実戦編）
     ===================================================================== */
  {
    id: "mock-cbt-03",
    title: "第3回 CBT本番模試（総仕上げ・実戦編）",
    subtitle: "決算整理＆貸借対照表・損益計算書完成",
    description: "未処理事項の修正・仮受金整理・法人税等・経過勘定の月割まで本番さながらの総合実戦模試。",
    durationSeconds: 3600,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（45点）",
        title: "第1問 仕訳問題（全15問・各3点／45点）",
        items: [
          {
            id: "m3-q1",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-1"],
            question: "現金過不足（借方残高）4,000円のうち、3,000円は通信費の記入漏れであることが判明し、残額は決算において原因不明であった。",
            accountChoices: ["通信費", "雑損", "雑益", "現金過不足", "現金"],
            maxRows: 2,
            debit: [
              { account: "通信費", amount: 3000 },
              { account: "雑損", amount: 1000 }
            ],
            credit: [{ account: "現金過不足", amount: 4000 }],
            explanation: "現金過不足の借方残高を貸方で消し込み、判明した3,000円を通信費、原因不明の1,000円を「雑損」とします。"
          },
          {
            id: "m3-q2",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-2"],
            question: "商品300,000円を売り上げ、代金のうち100,000円は普通預金に振り込まれ、残額は電子記録債権として発生記録した。",
            accountChoices: ["普通預金", "電子記録債権", "受取手形", "売掛金", "売上"],
            maxRows: 2,
            debit: [
              { account: "普通預金", amount: 100000 },
              { account: "電子記録債権", amount: 200000 }
            ],
            credit: [{ account: "売上", amount: 300000 }],
            explanation: "代金の一部が普通預金、残額が電子記録債権なので、借方2行・貸方1行（売上）となります。"
          },
          {
            id: "m3-q3",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-3"],
            question: "信販会社から、先日のクレジットカード売上代金95,000円（販売時の手数料5,000円は計上済み）が普通預金口座に振り込まれた。",
            accountChoices: ["普通預金", "クレジット売掛金", "支払手数料", "売掛金", "売上"],
            maxRows: 1,
            debit: [{ account: "普通預金", amount: 95000 }],
            credit: [{ account: "クレジット売掛金", amount: 95000 }],
            explanation: "販売時に手数料を計上済みのため、回収時はクレジット売掛金95,000円をそのまま消し込むだけです。"
          },
          {
            id: "m3-q4",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-4"],
            question: "注文していた商品200,000円を受け取り、先に支払っていた前払金60,000円を差し引き、残額は小切手を振り出して支払った。",
            accountChoices: ["仕入", "前払金", "当座預金", "買掛金", "現金"],
            maxRows: 2,
            debit: [{ account: "仕入", amount: 200000 }],
            credit: [
              { account: "前払金", amount: 60000 },
              { account: "当座預金", amount: 140000 }
            ],
            explanation: "商品受取時に仕入200,000円を計上し、貸方で前払金を取り崩し、残額は小切手振出なので「当座預金」とします。"
          },
          {
            id: "m3-q5",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["2-5"],
            question: "期中において、保有していた受取手形100,000円が満期日を迎え、当座預金に振り込まれた。",
            accountChoices: ["当座預金", "受取手形", "電子記録債権", "売掛金", "現金"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 100000 }],
            credit: [{ account: "受取手形", amount: 100000 }],
            explanation: "手形の満期入金により、当座預金が増え受取手形が減ります。"
          },
          {
            id: "m3-q6",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-1"],
            question: "営業用車両（取得原価1,000,000円、減価償却累計額750,000円）を200,000円で売却し、代金は普通預金に振り込まれた（間接法）。",
            accountChoices: ["普通預金", "車両運搬具減価償却累計額", "固定資産売却損", "固定資産売却益", "車両運搬具"],
            maxRows: 3,
            debit: [
              { account: "普通預金", amount: 200000 },
              { account: "車両運搬具減価償却累計額", amount: 750000 },
              { account: "固定資産売却損", amount: 50000 }
            ],
            credit: [{ account: "車両運搬具", amount: 1000000 }],
            explanation: "帳簿価額250,000円に対し200,000円で売却したため、差額50,000円は「固定資産売却損」となります。"
          },
          {
            id: "m3-q7",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-1"],
            question: "倉庫の壁が一部損傷したため修繕を行い、代金45,000円を普通預金から支払った（通常の維持管理のための支出）。",
            accountChoices: ["修繕費", "建物", "消耗品費", "普通預金", "現金"],
            maxRows: 1,
            debit: [{ account: "修繕費", amount: 45000 }],
            credit: [{ account: "普通預金", amount: 45000 }],
            explanation: "原状回復・維持管理のための支出（収益的支出）は「修繕費」（費用）で処理します。"
          },
          {
            id: "m3-q8",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-2"],
            question: "従業員の給料から天引きしておいた源泉所得税38,000円を、現金で税務署に納付した。",
            accountChoices: ["所得税預り金", "租税公課", "法人税等", "現金", "普通預金"],
            maxRows: 1,
            debit: [{ account: "所得税預り金", amount: 38000 }],
            credit: [{ account: "現金", amount: 38000 }],
            explanation: "預かっていた源泉所得税を納付したので、「所得税預り金」（負債）を減らします。"
          },
          {
            id: "m3-q9",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-3"],
            question: "先日、内容不明として仮受金に計上していた50,000円が、売掛金の回収であったことが判明した。",
            accountChoices: ["仮受金", "売掛金", "前受金", "売上", "当座預金"],
            maxRows: 1,
            debit: [{ account: "仮受金", amount: 50000 }],
            credit: [{ account: "売掛金", amount: 50000 }],
            explanation: "内容判明時に借方で「仮受金」を取り消し、正しい貸方科目「売掛金」へ振り替えます。"
          },
          {
            id: "m3-q10",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-4"],
            question: "決算において、今年度の法人税・住民税および事業税の確定額が180,000円であった。なお、中間納付額（仮払法人税等）が80,000円計上されている。",
            accountChoices: ["法人税等", "仮払法人税等", "未払法人税等", "租税公課", "現金"],
            maxRows: 2,
            debit: [{ account: "法人税等", amount: 180000 }],
            credit: [
              { account: "仮払法人税等", amount: 80000 },
              { account: "未払法人税等", amount: 100000 }
            ],
            explanation: "年税額180,000円を借方「法人税等」とし、仮払分80,000円を取り崩し、差額100,000円を「未払法人税等」とします。"
          },
          {
            id: "m3-q11",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-3"],
            question: "決算において、備品（期中10月1日取得、取得原価360,000円、耐用年数6年、残存価額ゼロ、定額法・間接法）の当期分（10月～3月の6か月分）の減価償却費を計上する。",
            accountChoices: ["減価償却費", "備品減価償却累計額", "備品", "消耗品費", "建物減価償却累計額"],
            maxRows: 1,
            debit: [{ account: "減価償却費", amount: 30000 }],
            credit: [{ account: "備品減価償却累計額", amount: 30000 }],
            explanation: "年間償却費＝360,000÷6＝60,000円。期中6か月分のため月割で60,000×6÷12＝30,000円です。"
          },
          {
            id: "m3-q12",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-4"],
            question: "期首（X5年4月1日）の再振替仕訳を行う。前期末に「未払利息 12,000円」を計上していた。",
            accountChoices: ["未払利息", "支払利息", "前払利息", "未収利息", "受取利息"],
            maxRows: 1,
            debit: [{ account: "未払利息", amount: 12000 }],
            credit: [{ account: "支払利息", amount: 12000 }],
            explanation: "再振替仕訳は前期末の決算整理仕訳（借：支払利息／貸：未払利息）のちょうど逆仕訳を行います。"
          },
          {
            id: "m3-q13",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-4"],
            question: "決算日において、貸付金300,000円に対する当期分の未収利息6,000円を計上する。",
            accountChoices: ["未収利息", "受取利息", "前受利息", "未払利息", "現金"],
            maxRows: 1,
            debit: [{ account: "未収利息", amount: 6000 }],
            credit: [{ account: "受取利息", amount: 6000 }],
            explanation: "当期に発生しているが未入金の収益は見越し計上し、（借）未収利息／（貸）受取利息とします。"
          },
          {
            id: "m3-q14",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["5-5"],
            question: "決算において、当期純利益250,000円を「損益」勘定から「繰越利益剰余金」勘定へ振り替える。",
            accountChoices: ["損益", "繰越利益剰余金", "資本金", "利益準備金", "売上"],
            maxRows: 1,
            debit: [{ account: "損益", amount: 250000 }],
            credit: [{ account: "繰越利益剰余金", amount: 250000 }],
            explanation: "利益が出た場合は損益勘定の貸方残高を借方で消し、純資産の「繰越利益剰余金」の貸方に振り替えます。"
          },
          {
            id: "m3-q15",
            points: 3,
            type: "journal",
            prerequisiteLessons: ["3-5"],
            question: "株式を新たに100株（1株15,000円）発行して増資し、払込金は全額普通預金に預け入れた。",
            accountChoices: ["普通預金", "資本金", "繰越利益剰余金", "当座預金", "利益準備金"],
            maxRows: 1,
            debit: [{ account: "普通預金", amount: 1500000 }],
            credit: [{ account: "資本金", amount: 1500000 }],
            explanation: "増資による株式払込金は「資本金」（純資産）の増加として処理します。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問 補助簿・有高帳・勘定記入・伝票（全5問・各4点／20点）",
        items: [
          {
            id: "m3-s2-q1",
            points: 4,
            type: "multi_choice",
            prerequisiteLessons: ["4-1"],
            question: "「商品80,000円を掛けで仕入れ、引取運賃2,000円を現金で支払った。」この取引が記録される補助簿をすべて選びなさい。",
            options: ["現金出納帳", "仕入帳", "買掛金元帳", "商品有高帳", "売上帳"],
            answerIndices: [0, 1, 2, 3],
            explanation: "引取運賃の現金支払（現金出納帳）、掛け仕入（仕入帳・買掛金元帳）、商品の受入（商品有高帳）の4つに記帳されます。"
          },
          {
            id: "m3-s2-q2",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-2"],
            question: "商品有高帳（先入先出法）について、次の売上原価の合計を求めなさい。\n・6/1 繰越：10個（＠200円）\n・6/12 仕入：20個（＠220円）\n・6/25 売上：15個",
            fields: [
              { key: "cogs_fifo", label: "売上原価（6/25払出金額）", answer: 3100, unit: "円" }
            ],
            explanation: "6/1の10個（2,000円）と6/12の5個（5×220＝1,100円）を払い出すため、売上原価は合計3,100円です。"
          },
          {
            id: "m3-s2-q3",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-3"],
            question: "仕訳日計表を作成する際、以下の振替伝票と出金伝票から「買掛金」の借方合計額はいくらか。\n・出金伝票：買掛金支払 120,000円\n・振替伝票：（借）買掛金 80,000／（貸）支払手形 80,000\n・振替伝票：（借）仕入 150,000／（貸）買掛金 150,000",
            fields: [
              { key: "ap_dr", label: "買掛金 借方合計額", answer: 200000, unit: "円" }
            ],
            explanation: "出金伝票の120,000円と振替伝票の80,000円を合わせて、借方合計は200,000円です。"
          },
          {
            id: "m3-s2-q4",
            points: 4,
            type: "number",
            prerequisiteLessons: ["4-4", "5-1"],
            question: "「繰越商品」勘定の期首残高（借方）は160,000円であった。期末商品棚卸高が200,000円のとき、決算整理後の「仕入」勘定（売上原価）は当期仕入高2,400,000円に対していくらになるか。",
            fields: [
              { key: "cogs_calc", label: "売上原価（決算整理後仕入）", answer: 2360000, unit: "円" }
            ],
            explanation: "期首160,000＋当期仕入2,400,000－期末200,000＝2,360,000円となります。"
          },
          {
            id: "m3-s2-q5",
            points: 4,
            type: "journal",
            prerequisiteLessons: ["4-5"],
            question: "【訂正仕訳】広告宣伝費30,000円を現金で支払ったが、誤って「（借）消耗品費 30,000／（貸）現金 30,000」と処理していた。訂正仕訳を行いなさい。",
            accountChoices: ["広告宣伝費", "消耗品費", "現金", "通信費", "当座預金"],
            maxRows: 1,
            debit: [{ account: "広告宣伝費", amount: 30000 }],
            credit: [{ account: "消耗品費", amount: 30000 }],
            explanation: "貸方の「現金」は正しいため、借方の「消耗品費」を貸方に移して取り消し、「広告宣伝費」を借方に記入します。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（35点）",
        title: "第3問 決算整理＆B/S・P/L完成（7項目・各5点／35点）",
        items: [
          {
            id: "m3-s3-q1",
            points: 5,
            type: "number",
            prerequisiteLessons: ["5-1", "5-2", "5-3", "5-4", "5-5"],
            question: "次の決算整理前残高試算表と決算整理事項（会計期間：X5年4月1日～X6年3月31日）にもとづき、決算整理後の各金額および税引後当期純利益を求めなさい。（単位：円）",
            referenceHtml: `
              <div class="exam-ref-title">決算整理前残高試算表（X6年3月31日）</div>
              <table class="exam-data-table">
                <thead>
                  <tr><th class="num">借方</th><th>勘定科目</th><th class="num">貸方</th></tr>
                </thead>
                <tbody>
                  <tr><td class="num">210,000</td><td>現金</td><td class="num"></td></tr>
                  <tr><td class="num">490,000</td><td>当座預金</td><td class="num"></td></tr>
                  <tr><td class="num">450,000</td><td>売掛金</td><td class="num"></td></tr>
                  <tr><td class="num">200,000</td><td>貸付金</td><td class="num"></td></tr>
                  <tr><td class="num">160,000</td><td>繰越商品</td><td class="num"></td></tr>
                  <tr><td class="num">600,000</td><td>車両運搬具</td><td class="num"></td></tr>
                  <tr><td class="num">800,000</td><td>土地</td><td class="num"></td></tr>
                  <tr><td class="num"></td><td>買掛金</td><td class="num">380,000</td></tr>
                  <tr><td class="num"></td><td>仮受金</td><td class="num">50,000</td></tr>
                  <tr><td class="num"></td><td>貸倒引当金</td><td class="num">5,000</td></tr>
                  <tr><td class="num"></td><td>車両運搬具減価償却累計額</td><td class="num">240,000</td></tr>
                  <tr><td class="num"></td><td>資本金</td><td class="num">1,500,000</td></tr>
                  <tr><td class="num"></td><td>繰越利益剰余金</td><td class="num">215,000</td></tr>
                  <tr><td class="num"></td><td>売上</td><td class="num">4,050,000</td></tr>
                  <tr><td class="num"></td><td>受取地代</td><td class="num">60,000</td></tr>
                  <tr><td class="num">2,400,000</td><td>仕入</td><td class="num"></td></tr>
                  <tr><td class="num">720,000</td><td>給料</td><td class="num"></td></tr>
                  <tr><td class="num">390,000</td><td>支払家賃</td><td class="num"></td></tr>
                  <tr><td class="num">80,000</td><td>旅費交通費</td><td class="num"></td></tr>
                  <tr><th class="num">6,500,000</th><th>合計</th><th class="num">6,500,000</th></tr>
                </tbody>
              </table>
              <div class="exam-ref-title" style="margin-top:12px;">決算整理事項</div>
              <ol style="margin:6px 0 0 20px; font-size:13px; line-height:1.6;">
                <li>仮受金50,000円の全額は、得意先からの売掛金回収であったことが判明した。</li>
                <li>期末商品棚卸高は200,000円である（売上原価は「仕入」の行で計算する）。</li>
                <li>整理後の売掛金期末残高に対し、2%の貸倒引当金を差額補充法で設定する。</li>
                <li>車両運搬具について、定額法（耐用年数5年、残存価額ゼロ）により間接法で減価償却を行う（土地は減価償却しない）。</li>
                <li>貸付金200,000円はX5年10月1日に年利率3%で貸し付けたもの（満期一括受取）である。未収利息を月割計上する。</li>
                <li>支払家賃は毎月30,000円であり、決算整理前残高には次期分1か月分（30,000円）が含まれている。</li>
                <li>当期の法人税等80,000円を未払計上する。</li>
              </ol>
            `,
            fields: [
              { key: "ar_post", label: "売掛金（整理後）", answer: 400000, unit: "円" },
              { key: "cogs", label: "売上原価（仕入）", answer: 2360000, unit: "円" },
              { key: "bad_debt_exp", label: "貸倒引当金繰入", answer: 3000, unit: "円" },
              { key: "depreciation", label: "減価償却費", answer: 120000, unit: "円" },
              { key: "accrued_rcv_int", label: "未収利息", answer: 3000, unit: "円" },
              { key: "rent_post", label: "支払家賃（整理後）", answer: 360000, unit: "円" },
              { key: "net_income", label: "当期純利益（税引後）", answer: 390000, unit: "円" }
            ],
            explanation: "売上原価（仕入）＝2,400,000＋160,000－200,000＝2,360,000円。仮受金整理後の売掛金は400,000円。貸倒引当金繰入＝400,000×2%－5,000＝3,000円。減価償却費＝600,000÷5＝120,000円。支払家賃（整理後）＝390,000－30,000＝360,000円。未収利息＝200,000×3%×6÷12＝3,000円。税引前利益＝収益合計4,113,000－費用合計3,643,000＝470,000円。法人税等80,000円を差し引いた当期純利益は390,000円です。"
          }
        ]
      }
    ]
  }
];

/* normalize section intro */
(function(){
  (window.BokiApp.mockExams || []).forEach(function(ex){
    (ex.sections || []).forEach(function(s, i){
      if (!s.intro) s.intro = i === 0 ? "次の各取引について、もっとも適切な仕訳を勘定科目選択と金額入力で答えなさい。" : i === 1 ? "各問の指示に従って、該当する選択肢・金額・仕訳を答えなさい。" : "下記の決算整理前残高試算表と決算整理事項にもとづき、各金額を答えなさい。";
    });
  });
})();

/* normalize dojo descriptions */
(function () {
  const defaultDescs = {
    "dojo-q1": "第1問対策（配点45点）の3級仕訳問題をランダム出題。数字シャッフルで本質力を鍛えます。",
    "dojo-q2": "第2問対策（補助簿・伝票・勘定記入・証ひょう）のLv.2問題を集中特訓します。",
    "dojo-q3": "第3問対策（配点35点）の決算整理仕訳・精算表問題を集中トレーニング。",
    "dojo-confuse": "未払金/買掛金・立替金/預り金など、ひっかけやすい3級勘定科目を徹底演習。",
    "dojo-lv1": "スキマ時間にサクサク解けるLv.1感覚クイズを全範囲から出題します。",
    "dojo-all": "全30単元のLv.2実践問題からミックス出題！本番前の総合仕上げに最適。"
  };
  (window.BokiApp.dojos || []).forEach(function (d) {
    if (!d.desc) d.desc = d.description || defaultDescs[d.id] || "ランダム出題で実戦力を鍛えます。";
  });
})();