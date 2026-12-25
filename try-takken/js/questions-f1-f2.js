(function () {
  "use strict";

  window.TakkenApp = window.TakkenApp || {};
  window.TakkenApp.questions = window.TakkenApp.questions || [];

  function pick(arr, useShuffle, fixedIdx) {
    if (!useShuffle) return arr[fixedIdx || 0];
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffleOptions(correctText, distractors, useShuffle, fixedPos) {
    const uniq = [];
    for (let i = 0; i < distractors.length; i++) {
      if (distractors[i] !== correctText && uniq.indexOf(distractors[i]) === -1) {
        uniq.push(distractors[i]);
      }
    }
    const base = [correctText].concat(uniq.slice(0, 3));
    if (!useShuffle) {
      const pos = typeof fixedPos === "number" ? fixedPos % 4 : 0;
      const out = base.slice(1);
      out.splice(pos, 0, correctText);
      return { options: out, answerIndex: pos };
    }
    const arr = base.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return { options: arr, answerIndex: arr.indexOf(correctText) };
  }

  window.TakkenApp.questions.push(
    // =========================================================
    // Stage 1: 宅建業法 (1-1 〜 1-10) 60問
    // =========================================================

    // --- 1-1: 宅建業の免許 ---
    {
      id: "tk-q-1-1-1",
      stage: 1,
      lessonId: "1-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "次のうち、[[宅地建物取引業]]の免許が必要となる取引はどれか。",
      options: [
        "自己所有のアパートを不特定多数に反復継続して賃貸する行為",
        "他人が所有する分譲マンションの賃貸借を反復継続して媒介する行為",
        "農家である自己所有の農地を一度だけ隣人に売却する行為",
        "金融機関が抵当権の実行として不動産を一度だけ競売にかける行為"
      ],
      answerIndex: 1,
      explanation: "[[宅地建物取引業]]は、宅地・建物の売買・交換、または売買・交換・貸借の代理・媒介を「業として」行うものです。自ら貸主となる賃貸は含まれませんが、賃貸の「媒介・代理」を反復継続して行う場合は免許が必要です。",
      commonMistake: "「自ら貸借」と「貸借の媒介・代理」を混同しないようにしましょう。"
    },
    {
      id: "tk-q-1-1-2",
      stage: 1,
      lessonId: "1-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "事務所をA県内に本店1カ所・支店2カ所、さらにB県内に案内所（契約行為なし・物件案内のみ）を1カ所設置して宅建業を営む場合、必要な免許権者はどれか。",
      options: [
        "A県知事",
        "B県知事",
        "国土交通大臣",
        "A県知事およびB県知事の双方"
      ],
      answerIndex: 0,
      explanation: "宅建業法の「事務所」に当たる本店・支店がA県内のみであれば[[都道府県知事免許]]（A県知事）です。契約行為や申込みを受けない案内所は事務所に当たらず、免許権者の判定では数えません。",
      commonMistake: "契約行為や申込みを受けない案内所は「事務所」ではなく、免許権者の判定では数えません。"
    },
    {
      id: "tk-q-1-1-3",
      stage: 1,
      lessonId: "1-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[免許換え]]に関する記述として、正しいものはどれか。",
      options: [
        "免許換え後の免許の有効期間は、従前の免許の残存期間となる",
        "知事免許から大臣免許へ免許換えをする場合、直接国土交通大臣へ申請する",
        "免許換えの申請後は、新しい免許証の交付前であっても旧免許で変更後の事務所で営業できる",
        "免許換えにより新たな免許を受けると、有効期間は新たに5年となる"
      ],
      answerIndex: 3,
      explanation: "[[免許換え]]によって新たに免許を取得した場合、有効期間は残存期間ではなく新たに5年間となります。また、大臣免許への申請は主たる事務所の所在地を管轄する都道府県知事を経由します。",
      commonMistake: "更新と免許換えのいずれも有効期間は5年ですが、免許換えは「新たに5年」で計算します。"
    },
    {
      id: "tk-q-1-1-4",
      stage: 1,
      lessonId: "1-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建業免許の[[欠格事由]]に関する次の記述のうち、誤っているものはどれか。",
      options: [
        "破産手続開始の決定を受けて復権を得ない者は、免許を受けることができない",
        "宅建業法違反で罰金の刑に処せられ、執行終了から5年を経過しない者は免許を受けられない",
        "禁錮以上の刑に処せられた場合、過失犯であっても執行終了から5年を経過するまで免許を受けられない",
        "道路交通法違反で罰金の刑に処せられ、執行終了から3年経過した者は免許を受けられない"
      ],
      answerIndex: 3,
      explanation: "罰金刑による[[欠格事由]]は、宅建業法違反や暴力団対策法違反、傷害罪・暴行罪・脅迫罪・背任罪などに限定されます。道路交通法違反の罰金刑だけでは欠格事由に該当しません。",
      commonMistake: "「禁錮以上＝罪名問わず」「罰金＝特定犯罪のみ」の区別が超頻出です。"
    },
    {
      id: "tk-q-1-1-5",
      stage: 1,
      lessonId: "1-1",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "甲県知事免許のA社が、甲県内の本店を維持したまま乙県内に支店（契約業務あり）を新設した。",
            correct: "甲県知事を経由して国土交通大臣へ免許換えを申請する",
            wrongs: [
              "乙県知事へ直接免許換えを申請する",
              "甲県知事の免許のままでよく、乙県に届出だけを行う",
              "甲県知事免許の更新時期まで待機してから大臣免許へ切り替える"
            ],
            expl: "2以上の都道府県に事務所を置くことになるため、[[国土交通大臣免許]]への[[免許換え]]が必要です。申請は主たる事務所がある甲県知事を経由します。"
          },
          {
            setup: "国土交通大臣免許のB社が、丙県内の支店を廃止し、事務所が丁県内の本店のみとなった。",
            correct: "丁県知事へ直接免許換えを申請する",
            wrongs: [
              "国土交通大臣へ免許換えを申請する",
              "丙県知事を経由して丁県知事へ免許換えを申請する",
              "大臣免許のまま営業を継続できる"
            ],
            expl: "1つの都道府県のみに事務所を置くことになったため、[[都道府県知事免許]]（丁県知事）への[[免許換え]]が必要です。申請先は丁県知事へ直接行います。"
          },
          {
            setup: "戊県知事免許のC社が、戊県内の本店を廃止して己県内に本店を移転した。",
            correct: "己県知事へ直接免許換えを申請する",
            wrongs: [
              "戊県知事を経由して己県知事へ免許換えを申請する",
              "戊県知事免許は全国共通なので変更届だけでよい",
              "国土交通大臣へ免許換えを申請する"
            ],
            expl: "知事免許から他県知事免許への[[免許換え]]は、移転先の都道府県知事（己県知事）へ直接申請します。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: `${c.setup} この場合の手続きとして正しいものはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "「どこを経由するか」：大臣免許への変更のみ本店所在地の知事経由、知事免許への変更は直接申請です。"
        };
      }
    },
    {
      id: "tk-q-1-1-6",
      stage: 1,
      lessonId: "1-1",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const years = pick([1, 2, 3, 4], useShuffle, 1);
        const remain = 5 - years;
        return {
          question: `[[宅地建物取引業]]の免許の有効期間は5年である。A社が免許取得からちょうど${years}年経過した時点で[[免許換え]]により新免許の交付を受けた場合、新免許の有効期間は何年か（数値のみ入力）。`,
          fields: [{ label: "新免許の有効期間", unit: "年", answer: 5 }],
          explanation: `[[免許換え]]で新しく交付される免許の有効期間は、旧免許の残存期間（${remain}年）ではなく、新たに5年となります。`,
          commonMistake: `残存期間の${remain}年と答えないよう注意しましょう。`
        };
      }
    },

    // --- 1-2: 宅地建物取引士 ---
    {
      id: "tk-q-1-2-1",
      stage: 1,
      lessonId: "1-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[宅地建物取引士]]の独占業務に含まれないものはどれか。",
      options: [
        "重要事項説明（35条）を行うこと",
        "重要事項説明書（35条書面）に記名すること",
        "契約書（37条書面）に記名すること",
        "不動産売買契約の価格交渉を代理して行うこと"
      ],
      answerIndex: 3,
      explanation: "[[宅地建物取引士]]の独占業務は、①[[重要事項説明]]、②35条書面への[[記名]]、③[[37条書面]]への[[記名]]の3つのみです。価格交渉の代理は一般の従業者でも行えます。",
      commonMistake: "「37条書面の説明」は宅建士の独占業務ではなく、そもそも説明義務がありません。"
    },
    {
      id: "tk-q-1-2-2",
      stage: 1,
      lessonId: "1-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[宅建士証]]の有効期間および提示義務に関する記述として、正しいものはどれか。",
      options: [
        "宅建士証の有効期間は10年間である",
        "重要事項説明を行う際は、相手方から請求がなくても宅建士証を提示しなければならない",
        "IT重説の場合は、宅建士証の画面提示を省略できる",
        "取引関係者から請求があったときは、宅建士証を提示する義務はない"
      ],
      answerIndex: 1,
      explanation: "[[宅建士証]]の有効期間は5年です。[[重要事項説明]]（[[IT重説]]を含む）の際は請求がなくても提示義務があり、取引関係者から請求があったときも提示が必要です。",
      commonMistake: "IT重説でもカメラ越しに相手方が内容を確認できるよう提示が必要です。"
    },
    {
      id: "tk-q-1-2-3",
      stage: 1,
      lessonId: "1-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[専任の宅地建物取引士]]の設置義務に関する記述として、誤っているものはどれか。",
      options: [
        "事務所では、業務従事者5人に1人以上の割合で設置しなければならない",
        "契約を締結し又は申込みを受ける案内所等では、業務従事者の数にかかわらず1人以上設置する",
        "専任の宅建士が退職等で不足した場合、2週間以内に補充等の措置をとらなければならない",
        "他社の役員を兼務していても、形式的に名簿へ載せれば専任の宅建士と認められる"
      ],
      answerIndex: 3,
      explanation: "[[専任の宅地建物取引士]]は「常勤性」と「専従性」が必要です。他社で常勤勤務しているなど、専従できない者を名義だけ載せることは認められません。",
      commonMistake: "不足時の補充期限は「2週間以内」です（変更届の30日以内と混同注意）。"
    },
    {
      id: "tk-q-1-2-4",
      stage: 1,
      lessonId: "1-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建士資格登録の要件（実務経験）として、原則として必要な宅地・建物の取引に関する実務経験期間は何年以上か。",
      options: [
        "6カ月以上",
        "1年以上",
        "2年以上",
        "3年以上"
      ],
      answerIndex: 2,
      explanation: "試験合格後に[[宅地建物取引士]]の登録を受けるには、原則として2年以上の実務経験（または国土交通大臣が認める登録実務講習の修了）が必要です。",
      commonMistake: "実務経験2年以上は「登録申請前10年以内」の期間でカウントします。"
    },
    {
      id: "tk-q-1-2-5",
      stage: 1,
      lessonId: "1-2",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const staff = pick([11, 16, 21, 26, 31], useShuffle, 0);
        const need = Math.ceil(staff / 5);
        return {
          question: `ある宅建業者の事務所に、宅建業の業務に従事する者が合計${staff}人いる。この事務所に設置しなければならない[[専任の宅地建物取引士]]の最低人数は何人か。`,
          fields: [{ label: "必要な専任宅建士", unit: "人", answer: need }],
          explanation: `事務所では業務従事者5人に1人以上の[[専任の宅地建物取引士]]が必要です。${staff} ÷ 5 = ${(staff / 5).toFixed(1)}（端数切上げ）より、最低${need}人となります。`,
          commonMistake: "端数を切り捨てて計算しないよう必ず「切り上げ」で求めましょう。"
        };
      }
    },
    {
      id: "tk-q-1-2-6",
      stage: 1,
      lessonId: "1-2",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const mainStaff = pick([6, 12, 18], useShuffle, 1);
        const booths = pick([1, 2, 3], useShuffle, 1);
        const mainNeed = Math.ceil(mainStaff / 5);
        const total = mainNeed + booths;
        return {
          question: `本店（業務従事者${mainStaff}人）と、契約・申込みを行う[[案内所等]]${booths}カ所（各案内所の従事者は2人ずつ）を同時に開設する場合、会社全体で最低何人の[[専任の宅地建物取引士]]が必要か。`,
          fields: [{ label: "会社全体の最低人数", unit: "人", answer: total }],
          explanation: `本店は${mainStaff} ÷ 5 を切り上げて${mainNeed}人、契約等を行う[[案内所等]]は1カ所につき1人以上なので${booths}人です。合計 ${mainNeed} + ${booths} = ${total}人となります。`,
          commonMistake: "案内所等は「5人に1人」ではなく「1カ所ごとに1人以上」です。"
        };
      }
    },

    // --- 1-3: 営業保証金・保証協会 ---
    {
      id: "tk-q-1-3-1",
      stage: 1,
      lessonId: "1-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[営業保証金]]を供託する際、主たる事務所（本店）1カ所につき必要な供託額はいくらか。",
      options: [
        "30万円",
        "60万円",
        "500万円",
        "1,000万円"
      ],
      answerIndex: 3,
      explanation: "[[営業保証金]]は主たる事務所（本店）1,000万円、従たる事務所（支店）1カ所につき500万円です。60万円・30万円は保証協会の[[弁済業務保証金分担金]]です。",
      commonMistake: "営業保証金（1,000万/500万）と分担金（60万/30万）の取り違えに注意。"
    },
    {
      id: "tk-q-1-3-2",
      stage: 1,
      lessonId: "1-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "保証協会の社員となった宅建業者が納付する[[弁済業務保証金分担金]]について、正しいものはどれか。",
      options: [
        "本店60万円・支店1カ所につき30万円を、金銭で納付する",
        "本店60万円・支店1カ所につき30万円を、国債等の有価証券で納付できる",
        "本店1,000万円・支店1カ所につき500万円を、現金で納付する",
        "支店を廃止したときは、直ちに保証協会から分担金を取り戻せる"
      ],
      answerIndex: 0,
      explanation: "[[弁済業務保証金分担金]]は、本店60万円・支店1カ所につき30万円を「金銭のみ」で納付します（有価証券は不可）。営業保証金の供託は有価証券でも可能です。",
      commonMistake: "営業保証金＝有価証券OK、分担金＝金銭のみ！ここが超頻出です。"
    },
    {
      id: "tk-q-1-3-3",
      stage: 1,
      lessonId: "1-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "保証協会が社員から[[弁済業務保証金分担金]]の納付を受けた場合、何日以内に供託所へ[[弁済業務保証金]]を供託しなければならないか。",
      options: [
        "1週間以内",
        "2週間以内",
        "30日以内",
        "3カ月以内"
      ],
      answerIndex: 0,
      explanation: "保証協会は、社員から分担金の納付を受けた日から「1週間以内」に[[弁済業務保証金]]を供託しなければなりません。",
      commonMistake: "還付後の不足額納付（2週間以内）と混同しないようにしましょう。"
    },
    {
      id: "tk-q-1-3-4",
      stage: 1,
      lessonId: "1-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[営業保証金]]から還付が行われ不足額が生じた場合、宅建業者は通知を受けた日から何日以内に不足額を供託しなければならないか。",
      options: [
        "1週間以内",
        "2週間以内",
        "30日以内",
        "60日以内"
      ],
      answerIndex: 1,
      explanation: "還付により[[営業保証金]]に不足が生じたときは、免許権者からの通知を受けた日から「2週間以内」に不足額を供託しなければなりません。",
      commonMistake: "さらに、不足額の供託後「2週間以内」に免許権者へ届出が必要です。"
    },
    {
      id: "tk-q-1-3-5",
      stage: 1,
      lessonId: "1-3",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const branches = pick([1, 2, 3, 4], useShuffle, 1);
        const total = 1000 + branches * 500;
        return {
          question: `保証協会に加入せず営業する宅建業者が、本店1カ所と支店${branches}カ所を設置している。供託すべき[[営業保証金]]の総額は何万円か。`,
          fields: [{ label: "営業保証金の総額", unit: "万円", answer: total }],
          explanation: `本店1,000万円 ＋ 支店${branches}カ所 × 500万円 ＝ ${total.toLocaleString()}万円です。`,
          commonMistake: "単位が「万円」であることを確認しましょう。"
        };
      }
    },
    {
      id: "tk-q-1-3-6",
      stage: 1,
      lessonId: "1-3",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const branches = pick([2, 3, 4, 5], useShuffle, 0);
        const total = 60 + branches * 30;
        return {
          question: `保証協会の社員である宅建業者が、本店1カ所と支店${branches}カ所を設置する場合に納付する[[弁済業務保証金分担金]]の総額は何万円か。`,
          fields: [{ label: "分担金の総額", unit: "万円", answer: total }],
          explanation: `本店60万円 ＋ 支店${branches}カ所 × 30万円 ＝ ${total}万円です。これを金銭で保証協会へ納付します。`,
          commonMistake: "営業保証金（1,000万＋500万×支店）と混同しないようにしましょう。"
        };
      }
    },

    // --- 1-4: 業務上の規制・案内所等 ---
    {
      id: "tk-q-1-4-1",
      stage: 1,
      lessonId: "1-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "事務所ごとに備え付ける[[従業者名簿]]について、記載が不要とされている事項はどれか。",
      options: [
        "従業者の氏名",
        "従業者証明書番号",
        "住所・生年月日・性別",
        "主たる職務内容"
      ],
      answerIndex: 2,
      explanation: "法改正により、個人情報保護の観点から[[従業者名簿]]の記載事項から「住所・生年月日・性別」は削除されています。なお最終記載から10年間保存し、取引関係者から請求があれば閲覧させなければなりません。",
      commonMistake: "宅建士資格登録簿と混同して「住所は必要」と誤認しやすい論点です。"
    },
    {
      id: "tk-q-1-4-2",
      stage: 1,
      lessonId: "1-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建業法上の[[帳簿]]に関する記述として、正しいものはどれか。",
      options: [
        "取引関係者から請求があれば、帳簿を閲覧させなければならない",
        "各事業年度の末日に閉鎖し、原則として閉鎖後5年間保存する",
        "自ら売主となる新築住宅の帳簿も、保存期間は3年間である",
        "本店に一括保存すれば、支店には備え付けなくてよい"
      ],
      answerIndex: 1,
      explanation: "[[帳簿]]は事務所ごとに備え付け、各事業年度の末日閉鎖後5年間（自ら売主となる新築住宅は10年間）保存します。秘密保持のため取引関係者への閲覧義務はありません。",
      commonMistake: "閲覧義務：[[従業者名簿]]＝あり／[[帳簿]]＝なし。"
    },
    {
      id: "tk-q-1-4-3",
      stage: 1,
      lessonId: "1-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "契約を締結し、または申込みを受ける[[案内所等]]を開設する場合、業務開始の何日前までに届出が必要か。",
      options: [
        "5日前まで",
        "7日前まで",
        "10日前まで",
        "30日前まで"
      ],
      answerIndex: 2,
      explanation: "契約や申込みを行う[[案内所等]]を設置する場合は、業務開始の「10日前まで」に免許権者および案内所所在地の都道府県知事へ届け出なければなりません。",
      commonMistake: "専任宅建士の設置（1人以上）と標識掲示も必須です。"
    },
    {
      id: "tk-q-1-4-4",
      stage: 1,
      lessonId: "1-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[過大広告の禁止]]および[[取引態様の明示]]に関する記述として、正しいものはどれか。",
      options: [
        "取引態様の明示は、広告を行うときのみ必要で、注文を受けたときは不要である",
        "過大広告の禁止に違反しても、実際に契約に至らなければ宅建業法違反にならない",
        "未完成物件の広告は、開発許可や建築確認を受ける前であっても開始できる",
        "広告をするときおよび注文を受けたときは、売主・代理・媒介の別を明示しなければならない"
      ],
      answerIndex: 3,
      explanation: "[[取引態様の明示]]は「広告をするとき」と「注文を受けたとき」の双方で必要です。また、[[過大広告の禁止]]は実際の契約成立の有無を問わず違反となります。",
      commonMistake: "未完成物件は原則として開発許可・建築確認の後でなければ広告できません。"
    },
    {
      id: "tk-q-1-4-5",
      stage: 1,
      lessonId: "1-4",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "A社が自ら売主として新築分譲住宅を売却した際の[[帳簿]]の閉鎖後保存期間はどれか。",
            correct: "10年間",
            wrongs: ["3年間", "5年間", "7年間"],
            expl: "[[帳簿]]の保存期間は原則5年ですが、宅建業者が「自ら売主」となる新築住宅に関する取引は例外的に閉鎖後10年間保存しなければなりません。"
          },
          {
            q: "B社が中古マンションの売買媒介を行った際の[[帳簿]]の閉鎖後保存期間はどれか。",
            correct: "5年間",
            wrongs: ["2年間", "3年間", "10年間"],
            expl: "中古マンションの売買媒介は原則どおり、事業年度末日閉鎖後5年間の保存です。"
          },
          {
            q: "事務所ごとに備え付ける[[従業者名簿]]について、最終記載日から必要な保存期間はどれか。",
            correct: "10年間",
            wrongs: ["3年間", "5年間", "7年間"],
            expl: "[[従業者名簿]]は最終の記載をした日から10年間保存しなければなりません。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 2);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "名簿＝最終記載から10年、帳簿＝閉鎖後5年（新築自ら売主のみ10年）。"
        };
      }
    },
    {
      id: "tk-q-1-4-6",
      stage: 1,
      lessonId: "1-4",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "他県に設けた分譲マンションのモデルルームで「売買契約の締結」を行う場合、必要な措置の組み合わせはどれか。",
            correct: "専任宅建士1人以上・標識掲示・業務開始10日前までの届出",
            wrongs: [
              "標識掲示のみ（届出・専任宅建士は不要）",
              "専任宅建士5人に1人以上・業務開始30日前までの届出",
              "営業保証金500万円の追加供託・標識掲示"
            ],
            expl: "契約締結や申込みを受ける[[案内所等]]では、専任宅建士1人以上・標識掲示・10日前までの届出が義務付けられます（支店ではないため保証金の追加供託は不要）。"
          },
          {
            q: "分譲地の現地に設けた[[案内所等]]で「物件の説明・案内のみ（契約や申込みは受けない）」を行う場合、必要なものはどれか。",
            correct: "標識の掲示（専任宅建士・事前届出は不要）",
            wrongs: [
              "専任宅建士1人以上・標識掲示・10日前届出",
              "標識掲示および30日前届出",
              "何も不要（標識の掲示も不要）"
            ],
            expl: "契約・申込みを受けない案内所等でも「標識の掲示」だけは必要ですが、専任宅建士の設置や事前届出は不要です。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "契約・申込みの有無で「専任宅建士」「10日前届出」の要否が変わります。"
        };
      }
    },

    // --- 1-5: 媒介契約 ---
    {
      id: "tk-q-1-5-1",
      stage: 1,
      lessonId: "1-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[専任媒介契約]]を締結した宅建業者に課される[[レインズ]]（指定流通機構）への登録期限はどれか。",
      options: [
        "契約締結日から休業日を含めて5日以内",
        "契約締結日から休業日を除いて5日以内",
        "契約締結日から休業日を除いて7日以内",
        "登録義務はない"
      ],
      answerIndex: 2,
      explanation: "[[専任媒介契約]]は契約締結日の翌日から起算して、休業日を除き7日以内に[[レインズ]]へ登録しなければなりません。5日以内は[[専属専任媒介契約]]です。",
      commonMistake: "専任＝7日・2週間に1回／専属専任＝5日・1週間に1回。"
    },
    {
      id: "tk-q-1-5-2",
      stage: 1,
      lessonId: "1-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "依頼者（売主）が自ら発見した相手方と売買契約を結ぶ「自己発見取引」が禁止される媒介契約はどれか。",
      options: [
        "一般媒介契約のみ",
        "専任媒介契約のみ",
        "専属専任媒介契約のみ",
        "専任媒介契約と専属専任媒介契約の双方"
      ],
      answerIndex: 2,
      explanation: "自己発見取引まで禁止されるのは[[専属専任媒介契約]]だけです。[[一般媒介契約]]と[[専任媒介契約]]では、売主が自分で見つけた買主と直接契約できます。",
      commonMistake: "「専任」は他社依頼NGだが自己発見OK、と正確に覚えましょう。"
    },
    {
      id: "tk-q-1-5-3",
      stage: 1,
      lessonId: "1-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[専任媒介契約]]または[[専属専任媒介契約]]の有効期間の上限はどれか。",
      options: [
        "1カ月以内",
        "3カ月以内",
        "6カ月以内",
        "1年以内"
      ],
      answerIndex: 1,
      explanation: "[[専任媒介契約]]・[[専属専任媒介契約]]の有効期間は3カ月以内です。これより長い期間を定めた場合でも3カ月に短縮されます。",
      commonMistake: "更新も依頼者の申出により3カ月以内で行い、自動更新特約は無効です。"
    },
    {
      id: "tk-q-1-5-4",
      stage: 1,
      lessonId: "1-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "媒介契約書面に関する記述として、正しいものはどれか。",
      options: [
        "貸借の媒介契約にも、宅建業法34条の2の媒介契約書面交付義務がある",
        "専任媒介契約の業務処理状況の報告は、2週間に1回以上行う必要がある",
        "一般媒介契約では、書面交付の義務はない",
        "レインズへの登録は、成約後30日以内に行えばよい"
      ],
      answerIndex: 1,
      explanation: "[[専任媒介契約]]では、依頼者に対して2週間に1回以上（休業日含む）業務処理状況を報告しなければなりません。なお貸借の媒介には媒介契約書面の交付義務はなく、成約時は「遅滞なく」レインズへ通知します。",
      commonMistake: "貸借の媒介には34条の2（媒介契約規制）が適用除外です。"
    },
    {
      id: "tk-q-1-5-5",
      stage: 1,
      lessonId: "1-5",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            type: "専任媒介契約",
            days: "7日以内（休業日を除く）",
            report: "2週間に1回以上",
            selfFind: "可能",
            wrongs: [
              "5日以内（休業日を除く）・1週間に1回以上・不可",
              "7日以内（休業日を含む）・1週間に1回以上・可能",
              "登録義務なし・報告義務なし・可能"
            ]
          },
          {
            type: "専属専任媒介契約",
            days: "5日以内（休業日を除く）",
            report: "1週間に1回以上",
            selfFind: "不可",
            wrongs: [
              "7日以内（休業日を除く）・2週間に1回以上・可能",
              "5日以内（休業日を含む）・2週間に1回以上・不可",
              "3日以内（休業日を除く）・1週間に1回以上・可能"
            ]
          },
          {
            type: "一般媒介契約",
            days: "登録義務なし",
            report: "報告義務なし",
            selfFind: "可能",
            wrongs: [
              "7日以内（休業日を除く）・2週間に1回以上・可能",
              "5日以内（休業日を除く）・1週間に1回以上・不可",
              "登録義務なし・1カ月に1回以上・不可"
            ]
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const correct = `${c.days}・${c.report}・${c.selfFind}`;
        const s = shuffleOptions(correct, c.wrongs, useShuffle, 1);
        return {
          question: `[[${c.type}]]における「レインズ登録期限・業務処理状況報告・自己発見取引」の正しい組み合わせはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: `[[${c.type}]]のルールは、[[レインズ]]登録が「${c.days}」、報告義務が「${c.report}」、自己発見取引が「${c.selfFind}」です。`,
          commonMistake: "「休業日を除く（レインズ）」か「休業日を含む（報告）」かの区別にも注意。"
        };
      }
    },
    {
      id: "tk-q-1-5-6",
      stage: 1,
      lessonId: "1-5",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const requested = pick([4, 5, 6, 12], useShuffle, 1);
        return {
          question: `売主と宅建業者が[[専任媒介契約]]を締結する際、合意により有効期間を「${requested}カ月」と定めた。宅建業法上、この契約の有効期間は何カ月となるか。`,
          fields: [{ label: "法上の有効期間", unit: "カ月", answer: 3 }],
          explanation: `[[専任媒介契約]]の有効期間の上限は3カ月です。${requested}カ月と定めても、超過部分は無効となり「3カ月」に短縮されます。`,
          commonMistake: `契約書に${requested}カ月と書いてあっても、そのまま有効にはなりません。`
        };
      }
    },

    // --- 1-6: 35条重要事項説明・IT重説 ---
    {
      id: "tk-q-1-6-1",
      stage: 1,
      lessonId: "1-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建業法35条の[[重要事項説明]]について、宅建士の押印の要否として正しいものはどれか（2026年基準）。",
      options: [
        "記名および実印での押印が必要である",
        "記名および認印での押印が必要である",
        "宅建士の記名は必要だが、押印は不要である",
        "押印さえあれば、宅建士の記名は省略できる"
      ],
      answerIndex: 2,
      explanation: "法改正により、35条書面（重要事項説明書）は説明を行う[[宅地建物取引士]]の[[記名]]が必要ですが、押印は不要となりました。",
      commonMistake: "「記名押印が必要」とする古い知識のひっかけに注意しましょう。"
    },
    {
      id: "tk-q-1-6-2",
      stage: 1,
      lessonId: "1-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "買主・借主が「宅建業者」である場合における35条[[重要事項説明]]の取扱いとして、正しいものはどれか。",
      options: [
        "口頭での説明は不要だが、35条書面の交付（または電磁的提供）は必要である",
        "説明も書面交付も完全に不要となる",
        "一般消費者と同様に、説明と書面交付の双方が必須である",
        "宅建士証の提示のみ省略できる"
      ],
      answerIndex: 0,
      explanation: "相手方が宅建業者である場合、35条の口頭による説明は不要ですが、[[記名]]済みの35条書面の交付（または[[電磁的方法による提供]]）は引き続き必要です。",
      commonMistake: "プロ相手でも「書面交付（記名済み）」までは免除されません。"
    },
    {
      id: "tk-q-1-6-3",
      stage: 1,
      lessonId: "1-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[IT重説]]（テレビ会議等を活用した重要事項説明）を実施する際の要件として、誤っているものはどれか。",
      options: [
        "双方が図面等の説明書面を確認しながら説明できること",
        "双方が音声および映像を十分に認識し、双方向でやりとりできること",
        "相手方から請求がなくても、宅建士証を画面に提示すること",
        "相手方の事前承諾があれば、宅建士証の提示を省略できる"
      ],
      answerIndex: 3,
      explanation: "[[IT重説]]でも、説明を行う[[宅地建物取引士]]は[[宅建士証]]をカメラ越しに相手方が確認できるよう提示する義務があり、承諾があっても省略できません。",
      commonMistake: "対面の重要事項説明と同等の環境確保が必要です。"
    },
    {
      id: "tk-q-1-6-4",
      stage: 1,
      lessonId: "1-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "35条書面の[[電磁的方法による提供]]に関する記述として、正しいものはどれか。",
      options: [
        "相手方の承諾を得れば、PDF等の電子データで提供することができる",
        "売買契約では利用できるが、賃貸借契約では利用できない",
        "相手方の承諾がなくても、メール添付で送信すれば交付とみなされる",
        "電子データで提供する場合は、宅建士の記名は不要となる"
      ],
      answerIndex: 0,
      explanation: "相手方の事前承諾を得ることで、35条書面も売買・貸借を問わず[[電磁的方法による提供]]が可能です。その場合でも[[宅地建物取引士]]の[[記名]]に相当する措置は必要です。",
      commonMistake: "必ず「相手方の事前承諾」が必要です。"
    },
    {
      id: "tk-q-1-6-5",
      stage: 1,
      lessonId: "1-6",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "建物の売買における35条[[重要事項説明]]で、必ず説明しなければならない事項はどれか。",
            correct: "水防法に基づくハザードマップにおける対象物件の所在地",
            wrongs: [
              "天災その他不可抗力による損害の負担に関する定め",
              "引渡しの時期",
              "代金の支払の時期および方法"
            ],
            expl: "ハザードマップ（水害リスク）は35条の重要事項説明事項です。引渡時期や代金の支払時期・方法、不可抗力による損害負担は[[37条書面]]の記載事項です。"
          },
          {
            q: "建物の貸借における35条[[重要事項説明]]で、説明が「不要」な事項はどれか。",
            correct: "建物の引渡しの時期",
            wrongs: [
              "契約期間および契約の更新に関する事項",
              "敷金その他いかなる名義をもって授受されるかを問わず契約終了時に精算することとされている金銭",
              "台所、浴室、便所その他の設備の整備の状況"
            ],
            expl: "「引渡しの時期」は[[37条書面]]の必要的記載事項であり、35条の重要事項説明事項ではありません。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 2);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "35条（契約判断材料）と37条（契約内容の確認）を明確に区別しましょう。"
        };
      }
    },
    {
      id: "tk-q-1-6-6",
      stage: 1,
      lessonId: "1-6",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "宅建業者Aが自ら売主となり、一般の個人Bに対して新築マンションを販売する場合、35条書面の説明・交付を行うべき相手方は誰か。",
            correct: "買主であるBに対してのみ必要",
            wrongs: [
              "売主であるAと買主Bの双方に必要",
              "買主Bに宅建士の資格がなければAにのみ必要",
              "重要事項説明は契約締結後に行えばよい"
            ],
            expl: "[[重要事項説明]]は「契約成立前」に「買主（または借主）」に対して行います。自ら売主のAに説明する必要はありません。"
          },
          {
            q: "宅建業者Aが売主の依頼を受け、宅建業者Bが買主としてマンションを購入する場合、35条の対応として正しいものはどれか。",
            correct: "Bへの口頭説明は省略できるが、記名済み35条書面の交付は必要",
            wrongs: [
              "Bが業者なので説明も書面交付も不要",
              "Bに対しても口頭説明と宅建士証提示が必須",
              "35条書面に宅建士の押印をしなければ無効"
            ],
            expl: "相手方が宅建業者である場合、口頭説明は不要ですが[[記名]]済み書面の交付（または承諾のもと[[電磁的方法による提供]]）は必要です。押印は不要です。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "35条は「契約前」・37条は「契約後遅滞なく」です。"
        };
      }
    },

    // --- 1-7: 37条書面 ---
    {
      id: "tk-q-1-7-1",
      stage: 1,
      lessonId: "1-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[37条書面]]（契約書面）に関する記述として、正しいものはどれか（2026年基準）。",
      options: [
        "宅建士による口頭での説明が必要である",
        "宅建士の記名は必要だが、押印は不要である",
        "相手方が宅建業者であれば交付を省略できる",
        "買主にのみ交付すればよく、売主への交付は不要である"
      ],
      answerIndex: 1,
      explanation: "[[37条書面]]は契約締結後に遅滞なく、売主・買主（または貸主・借主）の双方に交付します。宅建士による説明は不要ですが、[[記名]]は必要（押印不要）です。",
      commonMistake: "35条（買主・借主のみ、説明あり）と37条（双方交付、説明なし）の比較が定番です。"
    },
    {
      id: "tk-q-1-7-2",
      stage: 1,
      lessonId: "1-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "建物の売買における[[37条書面]]の「必要的記載事項（定めがなくても必ず記載）」はどれか。",
      options: [
        "代金以外の金銭の授受に関する定め",
        "契約の解除に関する定め",
        "損害賠償額の予定または違約金に関する定め",
        "宅地または建物の引渡しの時期"
      ],
      answerIndex: 3,
      explanation: "「引渡しの時期」は売買の[[37条書面]]の必要的記載事項です。解除・違約金・代金以外の金銭は「定めがあるとき」に記載する任意的記載事項です。",
      commonMistake: "必要的＝当事者・物件・代金額/支払時期方法・引渡時期・移転登記申請時期。"
    },
    {
      id: "tk-q-1-7-3",
      stage: 1,
      lessonId: "1-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[37条書面]]に記名する宅建士について、正しいものはどれか。",
      options: [
        "必ず専任の宅建士が記名しなければならない",
        "35条書面に記名した宅建士と同一の者でなければならない",
        "専任でなくても、また35条書面と別の宅建士であってもよい",
        "代表者であれば宅建士でなくても記名できる"
      ],
      answerIndex: 2,
      explanation: "[[37条書面]]に[[記名]]する[[宅地建物取引士]]は、専任である必要はなく、また35条説明を担当した宅建士と別の宅建士であっても構いません。",
      commonMistake: "専任宅建士限定ではありません。"
    },
    {
      id: "tk-q-1-7-4",
      stage: 1,
      lessonId: "1-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[37条書面]]の[[電磁的方法による提供]]に関する記述として、正しいものはどれか。",
      options: [
        "相手方の承諾があれば、電子データで提供することができる",
        "35条書面は電子化できるが、37条書面は紙での交付が必須である",
        "電子データで提供する場合は、売主・買主いずれか一方の承諾で足りる",
        "賃貸借契約では電磁的方法による提供は禁止されている"
      ],
      answerIndex: 0,
      explanation: "法改正により、[[37条書面]]も相手方の承諾を得ることで売買・貸借を問わず[[電磁的方法による提供]]が可能になっています。",
      commonMistake: "双方に交付する以上、それぞれの承諾が必要です。"
    },
    {
      id: "tk-q-1-7-5",
      stage: 1,
      lessonId: "1-7",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "建物の「貸借」における[[37条書面]]で、定めがあるにもかかわらず記載を要しないものはどれか。",
            correct: "移転登記の申請の時期",
            wrongs: [
              "借賃の額ならびにその支払の時期および方法",
              "契約の解除に関する定め",
              "損害賠償額の予定または違約金に関する定め"
            ],
            expl: "「移転登記の申請の時期」は売買・交換特有の必要的記載事項であり、貸借の[[37条書面]]では不要です。"
          },
          {
            q: "売買における[[37条書面]]の「任意的記載事項（定めがあるときに記載）」として正しいものはどれか。",
            correct: "契約不適合を担保すべき責任の履行に関する定め",
            wrongs: [
              "当事者の氏名および住所",
              "代金の額ならびにその支払の時期および方法",
              "当該宅地または建物を特定するために必要な表示"
            ],
            expl: "契約不適合責任に関する定めは、定めがある場合に[[37条書面]]へ記載する任意的記載事項です。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "貸借では「所有権移転登記」が発生しない点を思い浮かべれば即答できます。"
        };
      }
    },
    {
      id: "tk-q-1-7-6",
      stage: 1,
      lessonId: "1-7",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "A社が自ら売主、B社（宅建業者）が買主となる売買契約において、[[37条書面]]の取扱いはどうなるか。",
            correct: "A社・B社の双方に対し、記名済み（押印不要）の37条書面を交付する",
            wrongs: [
              "業者間取引なので37条書面の交付は不要",
              "買主B社へのみ交付すれば足りる",
              "記名に加えて代表者印の押印が必須である"
            ],
            expl: "業者間取引であっても[[37条書面]]の交付義務は免除されず、宅建士の[[記名]]（押印不要）が必須です。"
          },
          {
            q: "売主C（個人）と買主D（個人）の売買を宅建業者Eが媒介した。[[37条書面]]に記名すべき者は誰か。",
            correct: "媒介業者Eの宅地建物取引士",
            wrongs: [
              "売主Cと買主Dの双方",
              "売主Cの代理人のみ",
              "宅建業者Eの代表者（宅建士資格なし）"
            ],
            expl: "[[37条書面]]には、その取引に関与した宅建業者の[[宅地建物取引士]]が[[記名]]します（押印は不要）。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 3);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "「誰が記名するか」と「業者間でも交付必須か」の2点をセットで確認しましょう。"
        };
      }
    },

    // --- 1-8: 8種制限① クーリング・オフ＆手付金等保全 ---
    {
      id: "tk-q-1-8-1",
      stage: 1,
      lessonId: "1-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建業者が自ら売主となる売買契約に適用される[[8種制限]]の適用対象として、正しいものはどれか。",
      options: [
        "買主が宅建業者である場合にも適用される",
        "宅建業者が自ら売主で、買主が宅建業者以外の場合に適用される",
        "宅建業者が売買の媒介をする場合にも適用される",
        "個人が売主で、宅建業者が買主となる場合に適用される"
      ],
      answerIndex: 1,
      explanation: "[[8種制限]]は「宅建業者が自ら売主」かつ「買主が宅建業者以外（一般消費者等）」の取引にのみ適用されます。業者間取引や媒介は適用除外です。",
      commonMistake: "取引の当事者（プロか素人か）を問題文の冒頭で必ずチェックしましょう。"
    },
    {
      id: "tk-q-1-8-2",
      stage: 1,
      lessonId: "1-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[クーリング・オフ]]の効力発生時期および日数として、正しいものはどれか。",
      options: [
        "告知書面を受け取った日から8日以内に、買主が書面を発したときに効力を生じる",
        "告知書面を受け取った日から8日以内に、書面が売主に到達したときに効力を生じる",
        "契約締結日から8日以内であれば、口頭で解除しても効力を生じる",
        "告知書面を受け取った日から10日以内に書面を発すればよい"
      ],
      answerIndex: 0,
      explanation: "[[クーリング・オフ]]は、書面で告知された日から起算して8日以内に、買主が「書面を発したとき（発信主義）」に効力を生じます。",
      commonMistake: "起算日は「契約日」ではなく「告知書面を受け取った日」です。"
    },
    {
      id: "tk-q-1-8-3",
      stage: 1,
      lessonId: "1-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "自ら売主制限における[[手付金等保全措置]]が必要となる基準として、正しいものはどれか。",
      options: [
        "未完成物件：5%超かつ1,000万円超／完成物件：10%超かつ1,000万円超",
        "未完成物件：5%超または1,000万円超／完成物件：10%超または1,000万円超",
        "未完成物件：10%超または1,000万円超／完成物件：20%超または1,000万円超",
        "未完成・完成を問わず、代金の5%超の場合のみ必要"
      ],
      answerIndex: 1,
      explanation: "[[手付金等保全措置]]は、未完成物件で「代金の5%超 または 1,000万円超」、完成物件で「代金の10%超 または 1,000万円超」を受け取る前に講じる必要があります。",
      commonMistake: "「かつ」ではなく「または」です！ここが宅建試験の最頻出ひっかけです。"
    },
    {
      id: "tk-q-1-8-4",
      stage: 1,
      lessonId: "1-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[クーリング・オフ]]ができなくなる「事務所等」に該当する場所はどれか。",
      options: [
        "買主の自宅（買主からの申出によるもの）",
        "喫茶店（買主が静かに話したいと指定）",
        "売主が設置した土地に定着しないテント張りの現地案内所",
        "ホテルのロビー"
      ],
      answerIndex: 0,
      explanation: "買主の申出により「買主の自宅または勤務先」で契約・申込みを行った場合は[[クーリング・オフ]]できません。喫茶店・ホテルロビー・テント張り案内所は原則クーリング・オフ可能です。",
      commonMistake: "「土地に定着していないテント張り」は事務所等に当たりません。"
    },
    {
      id: "tk-q-1-8-5",
      stage: 1,
      lessonId: "1-8",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([4000, 5000, 6000, 8000], useShuffle, 0);
        const pct = Math.round(priceMan * 0.05);
        const threshold = Math.min(pct, 1000);
        return {
          question: `宅建業者が自ら売主となり、未完成物件（代金${priceMan.toLocaleString()}万円）を一般個人に販売する。保全措置なしで受け取れる手付金等の上限は何万円か。`,
          fields: [{ label: "保全不要の上限額", unit: "万円", answer: threshold }],
          explanation: `未完成物件の[[手付金等保全措置]]基準は「5%超 または 1,000万円超」です。${priceMan.toLocaleString()}万円 × 5% ＝ ${pct}万円なので、これと1,000万円のうち小さい方の${threshold}万円以下であれば保全措置は不要です。`,
          commonMistake: "5%と1,000万円の「小さい方」までが保全不要ラインです。"
        };
      }
    },
    {
      id: "tk-q-1-8-6",
      stage: 1,
      lessonId: "1-8",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([3000, 5000, 8000, 12000], useShuffle, 1);
        const pct = Math.round(priceMan * 0.1);
        const threshold = Math.min(pct, 1000);
        return {
          question: `宅建業者が自ら売主となり、完成物件（代金${priceMan.toLocaleString()}万円）を一般個人に販売する。保全措置なしで受け取れる手付金等の上限は何万円か。`,
          fields: [{ label: "保全不要の上限額", unit: "万円", answer: threshold }],
          explanation: `完成物件の[[手付金等保全措置]]基準は「10%超 または 1,000万円超」です。${priceMan.toLocaleString()}万円 × 10% ＝ ${pct}万円なので、1,000万円と比較して小さい方の${threshold}万円まで保全措置不要です。`,
          commonMistake: "完成物件の「10%」と未完成物件の「5%」を混同しないようにしましょう。"
        };
      }
    },

    // --- 1-9: 8種制限② 契約不適合特約・損害賠償予定・割賦・所有権留保・他人物 ---
    {
      id: "tk-q-1-9-1",
      stage: 1,
      lessonId: "1-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[契約不適合責任の特約制限]]において、自ら売主となる宅建業者が買主に不利な特約を定めた場合の効果はどれか。",
      options: [
        "契約全体が無効となる",
        "特約部分のみ無効となり、民法の原則（知った時から1年以内に通知）に戻る",
        "引渡しから2年間に自動的に変更される",
        "買主の同意があれば有効である"
      ],
      answerIndex: 1,
      explanation: "[[契約不適合責任の特約制限]]では、通知期間を「引渡しから2年以上」とする特約のみ有効です。これに反する特約は無効となり、民法の原則（知った時から1年以内に通知）が適用されます。",
      commonMistake: "無効になっても「2年」になるわけではなく「民法原則（知ってから1年）」に戻ります。"
    },
    {
      id: "tk-q-1-9-2",
      stage: 1,
      lessonId: "1-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "自ら売主制限における[[損害賠償額の予定]]と違約金の制限について、正しいものはどれか。",
      options: [
        "損害賠償額の予定と違約金はそれぞれ20%まで、合計40%まで定められる",
        "両者の合算額が代金の20%を超える場合、特約全体が無効となる",
        "両者の合算額が代金の20%を超える場合、超過部分のみが無効となる",
        "買主が法人（宅建業者以外）であれば上限20%の制限は適用されない"
      ],
      answerIndex: 2,
      explanation: "[[損害賠償額の予定]]と違約金の合算額は代金の20%以内としなければならず、超えた場合は「超過部分のみ無効」となります（20%までの部分は有効）。",
      commonMistake: "法人であっても宅建業者でなければ8種制限が適用されます。"
    },
    {
      id: "tk-q-1-9-3",
      stage: 1,
      lessonId: "1-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[他人物売買の制限]]について、例外的に自ら売主が自己の所有に属しない物件の売買契約を締結できる場合はどれか。",
      options: [
        "売主が将来その物件を買い受ける予定と口頭で説明した場合",
        "その物件を取得する契約を締結している場合（未完成物件は保全措置も必要）",
        "買主が価格の50%を値引きすることに同意した場合",
        "物件の所有者が売主の親族である場合"
      ],
      answerIndex: 1,
      explanation: "[[他人物売買の制限]]は原則禁止ですが、売主がその物件を取得する契約を締結している場合（未完成物件はさらに[[手付金等保全措置]]を講じている場合）には例外的に認められます。",
      commonMistake: "「取得契約（予約含む）」を締結していれば停止条件付きを除き有効です。"
    },
    {
      id: "tk-q-1-9-4",
      stage: 1,
      lessonId: "1-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[割賦販売契約]]における契約解除の制限および[[所有権留保の禁止]]について、正しいものはどれか。",
      options: [
        "割賦金の支払いが1日でも遅れたら、無催告で契約を解除できる",
        "割賦販売契約の解除には、30日以上の相当期間を定めた書面での催告が必要である",
        "引渡しまでに代金の20%を超えて受領していれば、所有権を留保できない",
        "所有権留保の禁止には、抵当権設定等の担保提供があっても例外はない"
      ],
      answerIndex: 1,
      explanation: "[[割賦販売契約]]の解除には「30日以上の相当期間を定めた書面による催告」が必要です。また[[所有権留保の禁止]]は「代金の30%超」を受領している場合に適用されます。",
      commonMistake: "30日以上の書面催告・30%超の2つの「30」をセットで覚えましょう。"
    },
    {
      id: "tk-q-1-9-5",
      stage: 1,
      lessonId: "1-9",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([3000, 4000, 5000, 6000], useShuffle, 0);
        const setPct = pick([25, 30], useShuffle, 0);
        const limit = Math.round(priceMan * 0.2);
        const setAmt = Math.round(priceMan * (setPct / 100));
        return {
          question: `宅建業者が自ら売主となり、代金${priceMan.toLocaleString()}万円の住宅を一般個人に売る契約で、違約金を代金の${setPct}%（${setAmt.toLocaleString()}万円）と定めた。有効と認められる違約金の上限額は何万円か。`,
          fields: [{ label: "有効な違約金の上限", unit: "万円", answer: limit }],
          explanation: `[[損害賠償額の予定]]と違約金の合算上限は代金の20%までです。${priceMan.toLocaleString()}万円 × 20% ＝ ${limit.toLocaleString()}万円までが有効となり、超過部分（${(setAmt - limit).toLocaleString()}万円）のみ無効です。`,
          commonMistake: "特約全体が無効になって0円になるわけではありません。"
        };
      }
    },
    {
      id: "tk-q-1-9-6",
      stage: 1,
      lessonId: "1-9",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([2000, 3000, 4000, 5000], useShuffle, 1);
        const maxHand = Math.round(priceMan * 0.2);
        return {
          question: `宅建業者が自ら売主となる代金${priceMan.toLocaleString()}万円の売買契約（買主は一般個人）で、買主から受領できる「手付金」の法的な上限額は何万円か。`,
          fields: [{ label: "手付金の上限額", unit: "万円", answer: maxHand }],
          explanation: `[[8種制限]]では、自ら売主の宅建業者は代金の20%を超える手付金を受領できません。${priceMan.toLocaleString()}万円 × 20% ＝ ${maxHand.toLocaleString()}万円が上限です。`,
          commonMistake: "手付金の額の上限（20%）と、保全措置基準（未完成5%/完成10%）を区別しましょう。"
        };
      }
    },

    // --- 1-10: 報酬限度額・空家特例・監督処分・瑕疵担保履行法 ---
    {
      id: "tk-q-1-10-1",
      stage: 1,
      lessonId: "1-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "令和6年7月改正の[[低廉な空家等の特例]]（2026年基準）について、正しいものはどれか。",
      options: [
        "対象となる売買価格は税抜400万円以下で、売主からのみ最大19.8万円を受領できる",
        "対象となる売買価格は税抜800万円以下で、事前承諾があれば売主・買主それぞれから最大税込33万円を受領できる",
        "対象となる売買価格は税込800万円以下で、買主からは通常計算式を超える額を受領できない",
        "事前承諾があれば、金額の上限なく任意に報酬を請求できる"
      ],
      answerIndex: 1,
      explanation: "令和6年7月改正の[[低廉な空家等の特例]]により、税抜800万円以下の売買について、依頼者の事前承諾を得れば売主・買主それぞれから媒介1回あたり最大税抜30万円（税込33万円）を受領できます。",
      commonMistake: "旧基準（400万円以下・売主のみ・税込19.8万円）のひっかけに要注意！"
    },
    {
      id: "tk-q-1-10-2",
      stage: 1,
      lessonId: "1-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "令和6年7月改正の[[長期の空家等の貸借特例]]において、貸主から受領できる報酬上限（課税業者）はどれか。",
      options: [
        "借賃の1カ月分（税込1.1倍）",
        "借賃の2カ月分（税込2.2倍）",
        "借賃の3カ月分（税込3.3倍）",
        "一律税込33万円"
      ],
      answerIndex: 1,
      explanation: "[[長期の空家等の貸借特例]]では、事前承諾を得ることで貸主から最大で借賃1カ月分の2.2倍（税抜2カ月分）を受領できます。",
      commonMistake: "借主から受領できる上限は従来どおり原則借賃の1.1倍以内です。"
    },
    {
      id: "tk-q-1-10-3",
      stage: 1,
      lessonId: "1-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "宅建業者に対する[[監督処分]]のうち、業務停止処分の期間の上限はどれか。",
      options: [
        "3カ月以内",
        "6カ月以内",
        "1年以内",
        "2年以内"
      ],
      answerIndex: 2,
      explanation: "[[監督処分]]には指示処分・業務停止処分・免許取消処分の3段階があり、業務停止処分の期間は「1年以内」です。",
      commonMistake: "宅建士に対する事務禁止処分の上限も同様に「1年以内」です。"
    },
    {
      id: "tk-q-1-10-4",
      stage: 1,
      lessonId: "1-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[住宅瑕疵担保履行法]]に基づき、新築住宅を供給する宅建業者（売主）に義務付けられる資力確保措置はどれか。",
      options: [
        "供託または保険加入",
        "連帯保証人の設定のみ",
        "営業保証金の倍額供託",
        "専任宅建士の増員"
      ],
      answerIndex: 0,
      explanation: "[[住宅瑕疵担保履行法]]では、新築住宅を売主として引き渡す宅建業者に「保証金の供託」または「保険加入」の資力確保措置と、基準日ごとの届出が義務付けられています。",
      commonMistake: "中古住宅の売買や賃貸物件は資力確保措置の対象外です。"
    },
    {
      id: "tk-q-1-10-5",
      stage: 1,
      lessonId: "1-10",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([2000, 3000, 4000, 5000], useShuffle, 1);
        const taxExcluded = priceMan * 0.03 + 6;
        const taxIncluded = Math.round(taxExcluded * 1.1 * 10) / 10;
        return {
          question: `課税業者が、税抜${priceMan.toLocaleString()}万円の中古マンションの売買を媒介（片手：売主からのみ受領）した。受領できる[[報酬限度額]]（税込）は何万円か。`,
          fields: [{ label: "報酬限度額（税込）", unit: "万円", answer: taxIncluded }],
          explanation: `税抜400万円超の速算式は「売買価格 × 3% ＋ 6万円」に消費税1.1を掛けます。(${priceMan.toLocaleString()} × 0.03 ＋ 6) × 1.1 ＝ ${taxExcluded} × 1.1 ＝ ${taxIncluded}万円です。`,
          commonMistake: "「× 1.1」の消費税計算を忘れないようにしましょう。"
        };
      }
    },
    {
      id: "tk-q-1-10-6",
      stage: 1,
      lessonId: "1-10",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const priceMan = pick([300, 500, 600, 750], useShuffle, 1);
        return {
          question: `令和6年7月改正の[[低廉な空家等の特例]]に基づき、課税業者が税抜${priceMan}万円の空き家の売買を双方媒介（売主・買主双方から事前承諾あり）した場合、売主と買主の「両方から合計で」受領できる最大報酬額（税込）は何万円か。`,
          fields: [{ label: "双方合計の最大報酬（税込）", unit: "万円", answer: 66 }],
          explanation: `税抜800万円以下の低廉な空家等では、売主・買主それぞれから最大税込33万円（税抜30万円）を受領できます。双方から受領する合計上限は 33万円 × 2 ＝ 66万円です。`,
          commonMistake: "片方の上限33万円と双方合計上限66万円を問題文でよく読み分けましょう。"
        };
      }
    },

    // =========================================================
    // Stage 2: 権利関係（民法等） (2-1 〜 2-10) 60問
    // =========================================================

    // --- 2-1: 制限行為能力者・意思表示 ---
    {
      id: "tk-q-2-1-1",
      stage: 2,
      lessonId: "2-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[心裡留保]]（真意でない意思表示）の効果として、民法上正しいものはどれか。",
      options: [
        "常に無効である",
        "原則有効だが、相手方が悪意または有過失のときは無効となる",
        "善意の第三者に対しても無効を対抗できる",
        "相手方が善意でも、表意者は常に取消しができる"
      ],
      answerIndex: 1,
      explanation: "[[心裡留保]]は原則有効です。ただし、相手方が表意者の真意を知り（悪意）、または知ることができた（有過失）ときは無効となります。なお、その無効は善意の第三者には対抗できません。",
      commonMistake: "無効であっても「善意の第三者」には対抗できない点に注意しましょう。"
    },
    {
      id: "tk-q-2-1-2",
      stage: 2,
      lessonId: "2-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[虚偽表示]]（通謀虚偽表示）による無効を対抗できない第三者の要件として、正しいものはどれか。",
      options: [
        "善意であれば足り、無過失や登記は不要",
        "善意かつ無過失であることが必要",
        "善意かつ登記を備えていることが必要",
        "悪意であっても登記を備えていれば保護される"
      ],
      answerIndex: 0,
      explanation: "[[虚偽表示]]の当事者間では無効ですが、その無効は「善意の第三者」に対抗できません（民法94条2項）。過失の有無（無過失）までは要求されません。",
      commonMistake: "虚偽表示＝善意でOK／[[詐欺]]・[[錯誤]]＝善意無過失が必要です。"
    },
    {
      id: "tk-q-2-1-3",
      stage: 2,
      lessonId: "2-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[詐欺]]または[[強迫]]による意思表示の取消しと、取消し前の善意無過失の第三者との関係について正しいものはどれか。",
      options: [
        "詐欺・強迫ともに善意無過失の第三者に対抗できる",
        "詐欺・強迫ともに善意無過失の第三者に対抗できない",
        "詐欺は善意無過失の第三者に対抗できないが、強迫は対抗できる",
        "詐欺は善意無過失の第三者に対抗できるが、強迫は対抗できない"
      ],
      answerIndex: 2,
      explanation: "[[詐欺]]による取消しは取消し前の善意無過失の第三者に対抗できませんが、[[強迫]]による取消しは表意者の保護を優先するため、善意無過失の第三者にも対抗できます。",
      commonMistake: "「詐欺＝第三者優先」「強迫＝被害者優先」と明確に覚えましょう。"
    },
    {
      id: "tk-q-2-1-4",
      stage: 2,
      lessonId: "2-1",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[制限行為能力者]]に関する記述として、正しいものはどれか。",
      options: [
        "成年被後見人が行った日用品の購入は、後見人が取り消すことができる",
        "未成年者が法定代理人の同意を得ずに行った契約は、原則として取り消すことができる",
        "被保佐人が不動産を売却する場合、保佐人の同意は不要である",
        "制限行為能力者の取消しは、善意無過失の第三者に対抗できない"
      ],
      answerIndex: 1,
      explanation: "[[制限行為能力者]]のうち、未成年者が法定代理人の同意なく行った法律行為（単に権利を得・義務を免れる行為等を除く）は取り消せます。なお、成年被後見人の日用品購入は取消し不可です。",
      commonMistake: "制限行為能力による取消しは、善意無過失の第三者にも対抗できます。"
    },
    {
      id: "tk-q-2-1-5",
      stage: 2,
      lessonId: "2-1",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "AはBと通謀してA所有の土地をBに仮装売却し、登記をBに移した。その後Bは事情を知らないC（善意・有過失）に同土地を売却した。",
            correct: "AはCに対してAB間の売買の無効を主張できない",
            wrongs: [
              "Cに過失があるため、AはCに対して無効を主張できる",
              "AB間の契約は有効なので、AはCに所有権を主張できる",
              "Cが登記を備えていなければ、AはCに無効を主張できる"
            ],
            expl: "[[虚偽表示]]（通謀虚偽表示）の無効は「善意の第三者」に対抗できません。第三者Cに過失があっても善意であれば保護されます。"
          },
          {
            setup: "AはBに強迫されてA所有の土地をBに売却し、登記をBに移した。取消し前にBは事情を知らないC（善意・無過失）に同土地を転売した。",
            correct: "AはAB間の契約を取り消し、Cに対して所有権を主張できる",
            wrongs: [
              "Cが善意無過失であるため、AはCに対抗できない",
              "AはCが登記を備える前であれば対抗できない",
              "強迫による契約は取消し前でも常に無効であり、追認できない"
            ],
            expl: "[[強迫]]による取消しは、取消し前の善意無過失の第三者Cにも対抗できます。"
          },
          {
            setup: "AはBに詐欺されてA所有の土地をBに売却し、登記をBに移した。取消し前にBは事情を知らないC（善意・無過失）に同土地を転売した。",
            correct: "Aは詐欺による取消しをCに対抗できない",
            wrongs: [
              "Aは詐欺による取消しをCに対抗できる",
              "Bが詐欺をした場合、AB間の売買は最初から無効である",
              "AはCに対して無償で土地の返還を請求できる"
            ],
            expl: "[[詐欺]]による取消しは、取消し前の善意無過失の第三者Cには対抗できません。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: `${c.setup} この場合の法律関係として正しいものはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "A→B→Cの三角関係を図に描き、Bの行為が虚偽・詐欺・強迫のどれか確認しましょう。"
        };
      }
    },
    {
      id: "tk-q-2-1-6",
      stage: 2,
      lessonId: "2-1",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "Aが[[錯誤]]により土地の売買契約を締結したが、その錯誤についてAに重大な過失があった。しかし、相手方BもAが錯誤に陥っていることを知っていた（悪意）。",
            correct: "Aは錯誤による取消しができる",
            wrongs: [
              "Aに重大な過失があるため、Aは絶対に取り消せない",
              "錯誤は取消しではなく常に無効である",
              "Bの悪意の有無にかかわらず契約は確定有効となる"
            ],
            expl: "[[錯誤]]による取消しは、表意者に重大な過失があるときは原則不可ですが、相手方が悪意または重大な過失であった場合（または共通錯誤）は例外的に取り消せます。"
          },
          {
            setup: "Aは新駅ができると誤信して土地を購入した（動機の錯誤）が、その動機を契約時に売主Bへ表示しておらず、黙示の表示もなかった。",
            correct: "Aは錯誤による取消しをすることができない",
            wrongs: [
              "Aは動機を問わずいつでも取り消すことができる",
              "売主Bが土地を安く売っていた場合は常に取り消せる",
              "Aが個人であれば表示がなくても取り消せる"
            ],
            expl: "動機の[[錯誤]]による取消しは、その事情が法律行為の基礎とされていることが「表示されていたとき」に限り認められます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 正しい結論はどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "改正民法により、錯誤の効果は「無効」ではなく「取消し」となっています。"
        };
      }
    },

    // --- 2-2: 代理・無権代理・表見代理と時効 ---
    {
      id: "tk-q-2-2-1",
      stage: 2,
      lessonId: "2-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[無権代理]]行為について、相手方が本人に対して相当の期間を定めて追認するかどうかを催告し、期間内に確答がなかったときの効果はどれか。",
      options: [
        "追認したものとみなされる",
        "追認を拒絶したものとみなされる",
        "契約は有効に確定する",
        "相手方は無権代理人へ常に損害賠償しか請求できない"
      ],
      answerIndex: 1,
      explanation: "[[無権代理]]で相手方が本人へ追認の催告をし、相当期間内に確答がないときは「追認を拒絶したものとみなす」と規定されています。",
      commonMistake: "制限行為能力者本人の保護者への催告（原則追認みなし）と混同しないようにしましょう。"
    },
    {
      id: "tk-q-2-2-2",
      stage: 2,
      lessonId: "2-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[無権代理]]における相手方の「取消権」に関する記述として、正しいものはどれか。",
      options: [
        "相手方が悪意であっても取消しできる",
        "本人が追認した後であっても取消しできる",
        "相手方が善意であれば、本人が追認しない間は取り消すことができる",
        "相手方が過失なく善意であっても取消しはできない"
      ],
      answerIndex: 2,
      explanation: "相手方の取消権は、相手方が「善意」であり、かつ「本人が追認しない間」に限り行使できます（無過失は不要）。",
      commonMistake: "取消権＝善意のみ（過失あってもOK）。催告権＝悪意でもOK！"
    },
    {
      id: "tk-q-2-2-3",
      stage: 2,
      lessonId: "2-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[表見代理]]の成立要件として、相手方に求められる主観的要件はどれか。",
      options: [
        "悪意であること",
        "善意であれば足り、過失があってもよい",
        "善意かつ無過失であること",
        "本人からの書面承諾を得ていること"
      ],
      answerIndex: 2,
      explanation: "[[表見代理]]は外観を信頼した相手方を保護し本人に責任を負わせる制度であるため、相手方は「善意かつ無過失（正当な理由）」である必要があります。",
      commonMistake: "表見代理が成立しても、相手方から無権代理人の責任を追及する選択肢も残ります。"
    },
    {
      id: "tk-q-2-2-4",
      stage: 2,
      lessonId: "2-2",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "一般の債権の[[消滅時効]]の原則的な期間（主観的起算点／客観的起算点）はどれか。",
      options: [
        "知った時から3年／行使できる時から5年",
        "知った時から5年／行使できる時から10年",
        "知った時から5年／行使できる時から20年",
        "知った時から10年／行使できる時から20年"
      ],
      answerIndex: 1,
      explanation: "一般債権の[[消滅時効]]は、債権者が権利を行使できることを「知った時から5年」、または権利を行使できる時から「10年」のいずれか早い方が経過すると完成します。",
      commonMistake: "不法行為による損害賠償（知ってから3年・行為から20年）と区別しましょう。"
    },
    {
      id: "tk-q-2-2-5",
      stage: 2,
      lessonId: "2-2",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "無権代理人Bが本人Aの不動産をCに売却した後、Aが死亡し、BがAを「単独相続」した。",
            correct: "売買契約は当然に有効となる",
            wrongs: [
              "BはAの立場として追認を拒絶できる",
              "契約は確定的に無効となる",
              "Cが善意無過失のときのみ有効となる"
            ],
            expl: "[[無権代理]]人が本人を単独相続した場合、信義則上自ら追認拒絶することは許されず、契約は当然に有効となります。"
          },
          {
            setup: "無権代理人Bが本人Aの不動産をCに売却した後、Bが死亡し、本人AがBを「単独相続」した。",
            correct: "Aは追認を拒絶できる（ただし損害賠償責任等は承継し得る）",
            wrongs: [
              "売買契約は当然に有効となる",
              "Aは追認拒絶をすることはできない",
              "Cは無権代理を理由にAの土地を無償取得できる"
            ],
            expl: "本人が無権代理人を相続した場合、本人自身の追認拒絶権は失われません（ただし無権代理人の損害賠償債務は相続します）。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 判例上、正しい結論はどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "「無権代理人が本人を相続＝当然有効」「本人が無権代理人を相続＝追認拒絶OK」。"
        };
      }
    },
    {
      id: "tk-q-2-2-6",
      stage: 2,
      lessonId: "2-2",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            state: "善意・無過失",
            total: 10,
            elapsed: 6,
            explNote: "占有開始時に善意・無過失であれば、[[取得時効]]の期間は10年です。"
          },
          {
            state: "悪意（自分の土地でないと知りながら）",
            total: 20,
            elapsed: 12,
            explNote: "占有開始時に悪意（または有過失）の場合、[[取得時効]]の期間は20年です。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const remain = c.total - c.elapsed;
        return {
          question: `Aは他人の土地を所有の意思をもって平穏・公然に占有開始し（占有開始時に${c.state}）、現在${c.elapsed}年が経過している。[[取得時効]]が完成するまであと何年必要か。`,
          fields: [{ label: "時効完成までの残り年数", unit: "年", answer: remain }],
          explanation: `${c.explNote}${c.total} − ${c.elapsed} ＝ ${remain}年がさらに必要です。`,
          commonMistake: "善意・無過失は「10年」、悪意・有過失は「20年」で計算します。"
        };
      }
    },

    // --- 2-3: 物権変動・対抗要件177条・相続と登記 ---
    {
      id: "tk-q-2-3-1",
      stage: 2,
      lessonId: "2-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "不動産の二重譲渡において、第一買主が登記なくして第二買主に所有権を対抗できるのはどのような場合か。",
      options: [
        "第二買主が第一買主への売却を単に知っていた場合（単なる悪意）",
        "第二買主が第一買主より先に代金を支払っていない場合",
        "第二買主が背信的悪意者にあたる場合",
        "第一買主が先に引渡しを受けていた場合"
      ],
      answerIndex: 2,
      explanation: "不動産の[[対抗要件]]は登記（民法177条）です。単なる悪意の第二買主でも先に登記を備えれば優先しますが、[[背信的悪意者]]に対しては登記なく所有権を対抗できます。",
      commonMistake: "動産の対抗要件（引渡し）と異なり、不動産は「登記」が対抗要件です。"
    },
    {
      id: "tk-q-2-3-2",
      stage: 2,
      lessonId: "2-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[詐欺]]による売買契約の取消しと、登記を要する第三者との関係として正しいものはどれか。",
      options: [
        "取消し「後」に売主（詐欺者）から買い受けた第三者とは、登記の前後で優劣を決する",
        "取消し「後」の第三者は善意無過失であれば登記なく保護される",
        "取消し「前」の第三者は常に悪意であっても保護される",
        "取消しによる復帰的物権変動には、いかなる場合も登記は不要である"
      ],
      answerIndex: 0,
      explanation: "取消し「前」の第三者（[[詐欺]]）は善意無過失なら登記不要で保護されますが、取消し「後」に転売を受けた第三者とは二重譲渡類似の対抗関係となり、先に[[対抗要件]]（登記）を備えた方が勝ちます。",
      commonMistake: "取消しの「前」か「後」かを必ず問題文で線引きしましょう。"
    },
    {
      id: "tk-q-2-3-3",
      stage: 2,
      lessonId: "2-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "不動産売買契約の「解除」と第三者との関係（民法545条1項ただし書・177条）として正しいものはどれか。",
      options: [
        "解除「前」の第三者は、善意でなければ保護されない",
        "解除「前」の第三者は、善意・悪意を問わず「登記」を備えていれば保護される",
        "解除「後」の第三者は、解除を知らなければ登記がなくても保護される",
        "解除は当事者間だけでなく第三者の権利も常に消滅させる"
      ],
      answerIndex: 1,
      explanation: "解除「前」に利害関係を有した第三者は、解除した者への対抗のため「登記」が必要ですが、善意・悪意は問いません。一方、解除「後」の第三者とは[[対抗要件]]（登記）の先後で決します。",
      commonMistake: "取消し前の第三者（[[詐欺]]）は「善意無過失・登記不要」、解除前の第三者は「善意悪意不問・登記必要」。"
    },
    {
      id: "tk-q-2-3-4",
      stage: 2,
      lessonId: "2-3",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "改正民法における相続・遺産分割と[[対抗要件]]（登記）のルールとして正しいものはどれか（2026年基準）。",
      options: [
        "遺産分割で取得した権利は、法定相続分を超える部分も含め登記なく第三者に対抗できる",
        "法定相続分を超える部分の取得は、登記をしなければ第三者に対抗できない",
        "遺言（特定財産承継遺言）による取得は、登記がなくても第三者に対抗できる",
        "共同相続の法定相続分については、登記がなければ第三者に対抗できない"
      ],
      answerIndex: 1,
      explanation: "改正民法899条の2により、遺産分割や遺言等による権利承継であっても、[[法定相続分]]を「超える部分」については、[[対抗要件]]（登記）を備えなければ第三者に対抗できません。",
      commonMistake: "法定相続分までは登記不要、法定相続分を超える部分は登記必須！"
    },
    {
      id: "tk-q-2-3-5",
      stage: 2,
      lessonId: "2-3",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "AがBに甲土地を売却した後（未登記）、Bが引渡しを受けた。その後AはCにも甲土地を二重譲渡し、Cが先に所有権移転登記を備えた（Cは単なる悪意）。BはCに所有権を主張できるか。",
            correct: "主張できない（登記を備えたCが優先する）",
            wrongs: [
              "引渡しを受けているため主張できる",
              "Cが悪意であるため主張できる",
              "先に契約したBが常に優先する"
            ],
            expl: "二重譲渡では、先に[[対抗要件]]（登記）を備えたCが優先します。Cが単なる悪意にとどまる場合は自由競争の範囲内です。"
          },
          {
            q: "Aが甲土地を所有しているが、Bが勝手にA名義の書類を偽造してBへ登記を移し、さらにCへ転売して登記も移転した。AはCに所有権を主張できるか。",
            correct: "登記なくしてCに所有権を主張できる（無権利者からの譲受）",
            wrongs: [
              "Cが善意無過失であればAは主張できない",
              "登記がCにあるためAは主張できない",
              "Cが代金を完済していればCが優先する"
            ],
            expl: "無権利者Bには元々所有権がないため、Bから譲り受けたCも所有権を取得できません。不動産登記には公信力がないため、Aは登記なくして主張できます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "二重譲渡（対抗関係）と無権利者（登記に公信力なし）をしっかり区別しましょう。"
        };
      }
    },
    {
      id: "tk-q-2-3-6",
      stage: 2,
      lessonId: "2-3",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "BがA所有の土地を占有し[[取得時効]]が完成した「後」に、Aがその土地をCに売却してCが所有権移転登記を備えた。",
            correct: "Bは登記がないため、Cに時効取得を対抗できない",
            wrongs: [
              "Bは時効取得なので登記なくCに対抗できる",
              "Cが善意無過失の場合にのみBは対抗できない",
              "Aに譲渡する権限がないためCは無権利者である"
            ],
            expl: "時効完成「後」の第三者Cと時効取得者Bは二重譲渡類似の対抗関係となります。先に[[対抗要件]]（登記）を備えたCが優先します。"
          },
          {
            setup: "共同相続人B・C（法定相続分各1/2）が甲土地を相続し、遺産分割でBが単独所有することになったが未登記のまま、Cが自己の持分1/2をDに売却しDが持分移転登記を備えた。",
            correct: "Bは法定相続分（1/2）を超える部分について、Dに対抗できない",
            wrongs: [
              "Bは遺産分割の遡及効により、登記なくDに全所有権を対抗できる",
              "Dが悪意であればBは常に全所有権を対抗できる",
              "Cの売却は最初から無効でありDは何も取得できない"
            ],
            expl: "遺産分割による[[法定相続分]]を超える部分の取得は、[[対抗要件]]（登記）がなければ第三者Dに対抗できません（民法899条の2）。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 判例・改正民法上、正しい結論はどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "時効完成「前」なら登記不要、完成「後」なら登記必要です。"
        };
      }
    },

    // --- 2-4: 共有・相隣関係 ---
    {
      id: "tk-q-2-4-1",
      stage: 2,
      lessonId: "2-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "令和民法改正後の[[共有]]において、「共有物の形状または効用の著しい変更を伴わない軽微変更」を行うために必要な要件はどれか（2026年基準）。",
      options: [
        "各共有者が単独で行うことができる",
        "各共有者の持分の価格の過半数で決定できる",
        "共有者の頭数の過半数で決定できる",
        "共有者全員の同意が必須である"
      ],
      answerIndex: 1,
      explanation: "[[共有]]のルールは、保存行為＝単独、管理・軽微変更＝持分価格の過半数、重大な変更・処分＝全員同意です。",
      commonMistake: "「頭数」の過半数ではなく「持分価格」の過半数です！"
    },
    {
      id: "tk-q-2-4-2",
      stage: 2,
      lessonId: "2-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[共有]]物の「保存行為」として、各共有者が単独でできるものはどれか。",
      options: [
        "不法占拠者に対する共有物全体の明渡し請求",
        "共有不動産全体の売却",
        "共有建物の大規模な建替え",
        "共有不動産への抵当権設定（全体）"
      ],
      answerIndex: 0,
      explanation: "不法占拠者に対する明渡し請求や雨漏りの修繕など、共有物の現状を維持する「保存行為」は各共有者が単独で行えます。",
      commonMistake: "売却・建替え・全体への抵当権設定は全員の同意が必要です。"
    },
    {
      id: "tk-q-2-4-3",
      stage: 2,
      lessonId: "2-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "令和民法改正後の[[相隣関係]]において、隣地の竹木の「枝」が境界線を越えてきた場合に関する正しい記述はどれか（2026年基準）。",
      options: [
        "枝は常に無催告で直ちに自ら切り取ることができる",
        "枝はどのような場合であっても所有者が自ら切り取ることはできない",
        "竹木所有者に催告して相当期間内に切除しないとき等は、土地所有者が自ら切り取ることができる",
        "根も枝も必ず家庭裁判所の許可を得なければ切り取れない"
      ],
      answerIndex: 2,
      explanation: "改正民法の[[相隣関係]]では、根は無催告で切除でき、枝も「催告後相当期間内に切除されないとき」「竹木所有者が分からない・所在不明のとき」「急迫の事情があるとき」は土地所有者が自ら切り取れます。",
      commonMistake: "改正前の「枝は切れない（切除請求のみ）」という古い知識に注意！"
    },
    {
      id: "tk-q-2-4-4",
      stage: 2,
      lessonId: "2-4",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[相隣関係]]における「竹木の根」および「公道に至るための他人の土地の通行権（袋地通行権）」について正しいものはどれか。",
      options: [
        "隣地の竹木の根が境界線を越えたときは、催告することなく自ら切り取ることができる",
        "隣地の竹木の根を切り取る場合でも、必ず竹木所有者の承諾が必要である",
        "袋地通行権を行使する場合、公道に至るまで最も距離が短ければ損害が大きい場所でも通行できる",
        "分割によって袋地が生じた場合でも、他の分割者の土地以外を自由に通行できる"
      ],
      answerIndex: 0,
      explanation: "[[相隣関係]]上、隣地から越境してきた竹木の「根」は無催告で自ら切除できます。また、袋地通行権は通行のために必要であり、かつ他の土地のために損害が最も少ない場所と方法を選ばなければなりません。",
      commonMistake: "根＝無催告切除OK、枝＝催告後相当期間経過等の要件が必要。"
    },
    {
      id: "tk-q-2-4-5",
      stage: 2,
      lessonId: "2-4",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "土地をA（持分4/10）、B（持分3/10）、C（持分3/10）が[[共有]]している。形状・効用の著しい変更を伴わない軽微変更を行いたい。",
            correct: "BとCの同意（合計6/10）があれば決定できる",
            wrongs: [
              "Aの同意（4/10）のみで決定できる",
              "A・B・C全員の同意がなければ決定できない",
              "AとBの同意があっても頭数2/3なので不可"
            ],
            expl: "軽微変更は持分価格の過半数（5/10超）で決定できます。B(3/10)＋C(3/10)＝6/10は過半数を超えるため決定可能です。"
          },
          {
            setup: "土地をA（持分6/10）、B（持分2/10）、C（持分2/10）が[[共有]]している。共有物の管理行為（砂利道補修等）を行いたい。",
            correct: "Aのみ（6/10）の決定で行うことができる",
            wrongs: [
              "頭数が3人中1人なのでA単独では決定できない",
              "BとCの同意（4/10）があれば決定できる",
              "全員の同意が必須である"
            ],
            expl: "管理行為は「頭数」ではなく「持分価格」の過半数で決まります。Aの持分は6/10で過半数を超えているため、Aだけで決定できます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 正しいものはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "共有の過半数は「人数」ではなく必ず「持分の合計」で判定しましょう。"
        };
      }
    },
    {
      id: "tk-q-2-4-6",
      stage: 2,
      lessonId: "2-4",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "[[共有]]物の分割請求について、当事者間で「分割をしない」旨の特約をする場合、その期間の上限は何年か。",
            correct: "5年以内（更新も5年以内）",
            wrongs: [
              "3年以内（更新不可）",
              "10年以内（更新も10年以内）",
              "上限の定めはない"
            ],
            expl: "[[共有]]物の不分割特約の期間は5年を超えることができず、更新する場合も更新時から5年以内と定められています。"
          },
          {
            q: "改正民法の[[相隣関係]]において、隣地の竹木の枝が越境しているが、竹木の所有者が不明（所在も不明）である場合、土地所有者はどうできるか。",
            correct: "催告をせずに、自らその枝を切り取ることができる",
            wrongs: [
              "所有者が判明するまで一切切り取ることができない",
              "必ず裁判所の許可を得なければ切り取れない",
              "市区町村長へ買取りを請求するしかない"
            ],
            expl: "改正民法233条3項により、①催告後相当期間内に切除しないとき、②竹木所有者を知ることができず・所在を知ることができないとき、③急迫の事情があるときは、土地所有者が自ら枝を切り取れます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "共有不分割特約＝5年以内、枝の例外切除3要件をセットで押さえましょう。"
        };
      }
    },

    // --- 2-5: 抵当権・法定地上権・根抵当権・連帯保証/個人根保証 ---
    {
      id: "tk-q-2-5-1",
      stage: 2,
      lessonId: "2-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[抵当権]]の性質に関する記述として、正しいものはどれか。",
      options: [
        "抵当権を設定すると、設定者は抵当不動産を使用収益できなくなる",
        "債務者以外の第三者（物上保証人）の不動産に抵当権を設定することができる",
        "抵当権は被担保債権が消滅しても存続する",
        "抵当権には物上代位性がない"
      ],
      answerIndex: 1,
      explanation: "[[抵当権]]は占有を移転しないため、設定者は引き続き使用収益できます。また債務者以外の第三者（物上保証人）の不動産にも設定可能です。",
      commonMistake: "抵当権には附従性・随伴性・不可分性・物上代位性があります。"
    },
    {
      id: "tk-q-2-5-2",
      stage: 2,
      lessonId: "2-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[法定地上権]]が成立するための要件として、誤っているものはどれか。",
      options: [
        "抵当権設定当時に土地の上に建物が存在していること",
        "抵当権設定当時に土地と建物が同一の所有者に属していたこと",
        "土地と建物の双方に必ず登記がなされていること",
        "競売の結果、土地と建物の所有者が別々になったこと"
      ],
      answerIndex: 2,
      explanation: "[[法定地上権]]の成立には、①設定当時の建物存在、②設定当時の土地・建物同一所有者、③一方または双方への[[抵当権]]設定、④競売による所有者分離が必要です。建物の登記は必須ではありません。",
      commonMistake: "更地に抵当権設定後に建物を建てた場合は法定地上権は成立しません。"
    },
    {
      id: "tk-q-2-5-3",
      stage: 2,
      lessonId: "2-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[連帯保証]]人について認められない抗弁権・利益の組み合わせとして正しいものはどれか。",
      options: [
        "催告の抗弁権・検索の抗弁権・分別の利益がいずれもない",
        "催告の抗弁権はないが、検索の抗弁権はある",
        "分別の利益はあるが、催告の抗弁権はない",
        "通常の保証人と同様に、催告・検索の抗弁権が認められる"
      ],
      answerIndex: 0,
      explanation: "[[連帯保証]]人には、催告の抗弁権・検索の抗弁権・分別の利益の3つがいずれもありません。",
      commonMistake: "通常の保証人との最大の違いがこの3点の有無です。"
    },
    {
      id: "tk-q-2-5-4",
      stage: 2,
      lessonId: "2-5",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "賃貸借契約の保証人など、個人が「個人根保証契約」を締結する際の必須要件はどれか。",
      options: [
        "必ず公正証書で締結すること",
        "極度額を必ず書面等により定めること",
        "保証期間を必ず10年以上とすること",
        "連帯保証人の配偶者の同意書を添付すること"
      ],
      answerIndex: 1,
      explanation: "個人の根保証契約（個人根保証）では、必ず書面等により「[[極度額]]」を定めなければ効力を生じません（無効）。",
      commonMistake: "公正証書が必須なのは事業用融資の個人保証等の一定の場合です。"
    },
    {
      id: "tk-q-2-5-5",
      stage: 2,
      lessonId: "2-5",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "A所有の更地（建物なし）にBが1番[[抵当権]]を設定し登記した。その後Aがその土地上に建物を建築した。",
            correct: "競売されても法定地上権は成立しない",
            wrongs: [
              "競売されれば法定地上権が当然に成立する",
              "建物が登記されていれば法定地上権が成立する",
              "Bの承諾があれば法定地上権が成立する"
            ],
            expl: "[[抵当権]]設定当時に土地上に建物が存在しなかったため、[[法定地上権]]は成立しません。"
          },
          {
            setup: "A所有の土地とその上のA所有の建物について、土地のみにBが[[抵当権]]を設定した。その後競売でCが土地を買い受けた。",
            correct: "建物のために法定地上権が成立する",
            wrongs: [
              "建物にも抵当権を設定していないため成立しない",
              "Cは直ちにAに対して建物収去を請求できる",
              "建物が未登記であれば成立しない"
            ],
            expl: "設定当時に建物が存在し、土地・建物がともにA所有であれば、土地のみの[[抵当権]]実行でも[[法定地上権]]が成立します。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 2);
        return {
          question: `${c.setup} 正しい結論はどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "必ず「抵当権設定当時」を基準に建物の有無と所有者を確認しましょう。"
        };
      }
    },
    {
      id: "tk-q-2-5-6",
      stage: 2,
      lessonId: "2-5",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const limit = pick([1000, 1500, 2000, 3000], useShuffle, 1);
        const debt = limit + pick([500, 800, 1000], useShuffle, 0);
        return {
          question: `極度額${limit.toLocaleString()}万円の[[根抵当権]]が設定されている不動産が競売され、元本・利息・遅延損害金の合計が${debt.toLocaleString()}万円になっていた。この根抵当権者が優先弁済を受けられる上限額は何万円か。`,
          fields: [{ label: "優先弁済の上限額", unit: "万円", answer: limit }],
          explanation: `[[根抵当権]]は、元本・利息・遅延損害金のすべてを合わせて「極度額」までしか優先弁済を受けられません。よって上限は${limit.toLocaleString()}万円です。`,
          commonMistake: "通常の抵当権（最後の2年分の利息等）と異なり、根抵当権はすべて含めて極度額で頭打ちです。"
        };
      }
    },

    // --- 2-6: 売買・契約不適合責任・債務不履行・解除・手付解除 ---
    {
      id: "tk-q-2-6-1",
      stage: 2,
      lessonId: "2-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "民法上の[[契約不適合責任]]において、引き渡された目的物が契約に適合しない場合に買主が請求できないものはどれか。",
      options: [
        "履行の追完請求（修補・代替物引渡し等）",
        "催告等を経た代金減額請求",
        "売主の帰責事由がある場合の損害賠償請求",
        "知った時から何年経過しても無制限に可能な不適合通知"
      ],
      answerIndex: 3,
      explanation: "[[契約不適合責任]]（種類・品質）の担保責任を追及するには、原則として買主が「不適合を知った時から1年以内」に売主へ通知する必要があります。",
      commonMistake: "数量・権利の不適合には「知った時から1年以内」の通知制限はありません。"
    },
    {
      id: "tk-q-2-6-2",
      stage: 2,
      lessonId: "2-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "民法上の[[手付解除]]について、相手方が「履行に着手」した後の取扱いはどうなるか。",
      options: [
        "買主は手付放棄によりいつでも解除できる",
        "売主は手付倍額を提供すればいつでも解除できる",
        "履行に着手した当事者は解除できないが、まだ着手していない相手方は手付解除できる",
        "双方が手付解除をできなくなる"
      ],
      answerIndex: 2,
      explanation: "[[手付解除]]は「相手方が契約の履行に着手するまで」可能です。自分が履行に着手していても、相手方がまだ着手していなければ手付解除できます。",
      commonMistake: "「自分」ではなく「相手方」の履行着手が基準です！"
    },
    {
      id: "tk-q-2-6-3",
      stage: 2,
      lessonId: "2-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "改正民法における[[債務不履行]]の「損害賠償請求」および「契約の解除」と帰責事由の関係として正しいものはどれか。",
      options: [
        "損害賠償請求も契約解除も、債務者の帰責事由が必要である",
        "損害賠償請求には債務者の帰責事由が必要だが、契約解除には原則として帰責事由は不要である",
        "契約解除には帰責事由が必要だが、損害賠償請求には不要である",
        "損害賠償請求も契約解除も、債務者の帰責事由は一切不要である"
      ],
      answerIndex: 1,
      explanation: "改正民法では、[[債務不履行]]による損害賠償請求には債務者の帰責事由が必要ですが、契約の解除は（債権者に帰責事由がある場合を除き）債務者の帰責事由がなくても可能です。",
      commonMistake: "「損害賠償＝帰責事由いる」「解除＝帰責事由いらない」。"
    },
    {
      id: "tk-q-2-6-4",
      stage: 2,
      lessonId: "2-6",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[契約不適合責任]]に基づく「代金減額請求」を行うための原則的な手続きはどれか。",
      options: [
        "買主が相当の期間を定めて履行の追完を催告し、その期間内に追完がないときに請求できる",
        "追完が可能であっても、直ちに催告なく代金減額を請求できる",
        "売主が善意無過失であれば代金減額を請求できない",
        "引渡しから3カ月以内に裁判所へ訴えなければならない"
      ],
      answerIndex: 0,
      explanation: "[[契約不適合責任]]の代金減額請求は、原則として相当期間を定めて追完の催告をしたにもかかわらず追完がないときに請求できます（追完不能などの場合は無催告可）。",
      commonMistake: "代金減額は「原則催告あり、追完不能等は例外的に無催告」。"
    },
    {
      id: "tk-q-2-6-5",
      stage: 2,
      lessonId: "2-6",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const deposit = pick([100, 150, 200, 300], useShuffle, 2);
        const refund = deposit * 2;
        return {
          question: `買主が売主に解約手付${deposit}万円を交付した。売主が相手方（買主）の履行着手前に[[手付解除]]をする場合、売主が買主へ現実に提供すべき金額は何万円か。`,
          fields: [{ label: "売主が現実に提供すべき額", unit: "万円", answer: refund }],
          explanation: `売主から[[手付解除]]を行うには、受け取った手付金の「倍額」を口頭だけでなく現実に提供しなければなりません。${deposit}万円 × 2 ＝ ${refund}万円です。`,
          commonMistake: "「倍額の返還」とは別に手付金を返すのではなく、合計で倍額を提供します。"
        };
      }
    },
    {
      id: "tk-q-2-6-6",
      stage: 2,
      lessonId: "2-6",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "売買契約で引き渡された建物の屋根に雨漏り（品質の不適合）があり、買主はこれを発見した。",
            correct: "原則として、不適合を知った時から1年以内に売主へ通知しなければならない",
            wrongs: [
              "引渡しから1年以内に修補を完了させなければならない",
              "売主の悪意・重過失の有無にかかわらず、通知期間制限はない",
              "雨漏りは追完請求の対象とならず損害賠償のみ請求できる"
            ],
            expl: "種類または品質に関する[[契約不適合責任]]では、買主が不適合を知った時から1年以内にその旨を売主へ通知しないと権利が失われます（売主が悪意・重過失の場合を除く）。"
          },
          {
            setup: "売買契約で引き渡された土地の面積が、契約書記載より大幅に不足していた（数量の不適合）。",
            correct: "「知った時から1年以内の通知」の期間制限は適用されない",
            wrongs: [
              "知った時から6カ月以内に通知しなければ権利が消滅する",
              "知った時から1年以内に通知しなければ権利が消滅する",
              "数量不足の場合は代金減額請求をすることができない"
            ],
            expl: "[[契約不適合責任]]のうち「数量」や「権利」の不適合には、知った時から1年以内の通知期間制限は適用されません（一般の[[消滅時効]]の制限は受けます）。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 民法上、正しいものはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "1年通知制限は「種類・品質」のみ、「数量・権利」は制限なし！"
        };
      }
    },

    // --- 2-7: 契約各論 ---
    {
      id: "tk-q-2-7-1",
      stage: 2,
      lessonId: "2-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "民法上の[[賃貸借]]契約の存続期間の上限は何年か。",
      options: [
        "20年",
        "30年",
        "50年",
        "上限なし"
      ],
      answerIndex: 2,
      explanation: "改正民法により、[[賃貸借]]の存続期間の上限は50年と定められています（更新も50年以内）。",
      commonMistake: "改正前の「20年」と混同しないようにしましょう。"
    },
    {
      id: "tk-q-2-7-2",
      stage: 2,
      lessonId: "2-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[敷金]]の返還債務と賃貸建物の明渡し債務の関係として、正しいものはどれか。",
      options: [
        "同時履行の関係にある",
        "建物の明渡しが先履行であり、同時履行の関係にない",
        "敷金の返還が先履行であり、返還されるまで明渡しを拒める",
        "賃料の滞納があっても敷金を充当することはできない"
      ],
      answerIndex: 1,
      explanation: "[[敷金]]は明渡し完了までの未払賃料・原状回復費用等を担保するため、建物の明渡しが先履行（同時履行ではない）となります。",
      commonMistake: "借主は「敷金を返すまで出ていかない」と主張できません。"
    },
    {
      id: "tk-q-2-7-3",
      stage: 2,
      lessonId: "2-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[使用貸借]]（無償で物を借りる契約）が借主の死亡によってどうなるか、正しいものはどれか。",
      options: [
        "相続人に承継されて存続する",
        "借主の死亡によって終了し、相続人に承継されない",
        "貸主の同意がなくても相続人がそのまま住み続けられる",
        "期間の定めがあれば相続人が引き継ぐ"
      ],
      answerIndex: 1,
      explanation: "[[使用貸借]]は無償の人的信頼関係に基づく契約のため、借主の死亡により終了し、相続人に承継されません。",
      commonMistake: "有償の[[賃貸借]]は借主死亡でも原則相続人に承継されます。"
    },
    {
      id: "tk-q-2-7-4",
      stage: 2,
      lessonId: "2-7",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "賃借人による無断[[転貸借]]について、賃貸人による契約解除が制限されるのはどのような場合か。",
      options: [
        "転借人が善意無過失であれば解除できない",
        "賃貸人に対する背信行為と認めるに足りない特段の事情がある場合",
        "転貸借の期間が1年未満であれば常に解除できない",
        "転貸料が賃料と同額以下であれば解除できない"
      ],
      answerIndex: 1,
      explanation: "無断[[転貸借]]は原則として解除事由ですが、判例上「賃貸人に対する背信行為と認めるに足りない特段の事情」があるときは解除できません（信頼関係破壊の法理）。",
      commonMistake: "無断転貸で「即100%解除可能」と断定している肢は誤りです。"
    },
    {
      id: "tk-q-2-7-5",
      stage: 2,
      lessonId: "2-7",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const deposit = pick([30, 40, 50, 60], useShuffle, 1);
        const unpaidRent = pick([5, 10, 12], useShuffle, 1);
        const repair = pick([4, 6, 8], useShuffle, 0);
        const refund = deposit - unpaidRent - repair;
        return {
          question: `借主が貸主に[[敷金]]${deposit}万円を預けていた。賃貸借終了・明渡し後、未払賃料が${unpaidRent}万円、借主負担の通常損耗を超える修繕費が${repair}万円確定した。貸主が返還すべき敷金残額は何万円か。`,
          fields: [{ label: "返還すべき敷金残額", unit: "万円", answer: refund }],
          explanation: `明渡し完了後に未払債務を控除した残額を返還します。${deposit} − ${unpaidRent} − ${repair} ＝ ${refund}万円です。`,
          commonMistake: "通常損耗や経年変化は借主負担ではない点もあわせて押さえましょう。"
        };
      }
    },
    {
      id: "tk-q-2-7-6",
      stage: 2,
      lessonId: "2-7",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "建物の[[請負]]契約において、仕事が「完成する前」に注文者ができることはどれか。",
            correct: "請負人に生じた損害を賠償して、いつでも契約を解除できる",
            wrongs: [
              "請負人の同意がなければ一切解除できない",
              "損害賠償をせずに無償で解除できる",
              "契約解除は仕事完成後に限られる"
            ],
            expl: "[[請負]]契約では、注文者は仕事完成前であれば、いつでも損害を賠償して契約を解除できます。"
          },
          {
            q: "適法な[[転貸借]]（賃貸人の承諾あり）において、原賃貸借が「賃借人の債務不履行」で解除された場合、転借人への対抗はどうなるか。",
            correct: "賃貸人は転借人にも終了を対抗でき、明渡しを請求できる",
            wrongs: [
              "転借人には一切対抗できない",
              "転借人の同意がなければ原賃貸借を解除できない",
              "賃貸人は転借人に敷金を倍額返還する必要がある"
            ],
            expl: "合意解除と異なり、債務不履行解除の場合は転借人に対しても契約終了を対抗できます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 2);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "合意解除＝転借人に対抗不可／債務不履行解除＝転借人に対抗可。"
        };
      }
    },

    // --- 2-8: 借地借家法① 普通借地権と定期借地3類型 ---
    {
      id: "tk-q-2-8-1",
      stage: 2,
      lessonId: "2-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[普通借地権]]の存続期間（当初／1回目の更新／2回目以降の更新）の法定下限の組み合わせはどれか。",
      options: [
        "30年／20年／10年",
        "20年／10年／5年",
        "50年／30年／20年",
        "30年／30年／30年"
      ],
      answerIndex: 0,
      explanation: "[[普通借地権]]の存続期間は、当初30年、1回目の更新20年、2回目以降の更新10年が下限です（これより長い期間を合意するのは有効）。",
      commonMistake: "「30・20・10」の黄金数字は暗記必須です。"
    },
    {
      id: "tk-q-2-8-2",
      stage: 2,
      lessonId: "2-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[事業用定期借地権]]の存続期間と契約方式として正しいものはどれか。",
      options: [
        "50年以上・書面（公正証書以外も可）",
        "10年以上50年未満・必ず公正証書で締結",
        "10年以上30年以下・口頭でも有効",
        "30年以上・公正証書は不要"
      ],
      answerIndex: 1,
      explanation: "[[事業用定期借地権]]は、専ら事業用建物の所有を目的とし、存続期間「10年以上50年未満」、必ず「公正証書」によって締結する必要があります。",
      commonMistake: "公正証書が必須なのは事業用だけ！[[一般定期借地権]]は普通の書面でOKです。"
    },
    {
      id: "tk-q-2-8-3",
      stage: 2,
      lessonId: "2-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[普通借地権]]の[[対抗要件]]（第三者への対抗力）として、借地借家法10条で認められているものはどれか。",
      options: [
        "借地権自体の登記がなくても、その土地上に借地権者名義で登記された建物を所有すること",
        "借地人の配偶者名義で登記された建物を所有すること",
        "建物の引渡しのみを受けていること（登記なし）",
        "地主に対して口頭で対抗力を主張すること"
      ],
      answerIndex: 0,
      explanation: "[[普通借地権]]は、借地権の登記がなくても、借地権者がその土地上に「自己名義で登記された建物」を所有していれば第三者に対抗できます（家族名義や未登記建物では不可）。",
      commonMistake: "表題登記（表示登記）でも対抗力は認められますが、必ず「借地権者本人名義」が必要です。"
    },
    {
      id: "tk-q-2-8-4",
      stage: 2,
      lessonId: "2-8",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "定期借地権3類型の一つである「建物譲渡特約付借地権」の要件として正しいものはどれか。",
      options: [
        "存続期間は50年以上・必ず公正証書で締結する",
        "存続期間は30年以上・口頭（書面不要）でも締結できる",
        "存続期間は10年以上50年未満・専ら事業用限定",
        "存続期間は20年以上・更新がある"
      ],
      answerIndex: 1,
      explanation: "建物譲渡特約付借地権は、設定から「30年以上」経過した日に建物を相当の対価で地主に譲渡する特約で、[[一般定期借地権]]（50年以上・書面）や[[事業用定期借地権]]（10〜50年未満・公正証書）と異なり口頭でも締結可能です。",
      commonMistake: "3類型の契約方式：一般＝書面、事業用＝公正証書、建物譲渡＝方式不問（口頭OK）。"
    },
    {
      id: "tk-q-2-8-5",
      stage: 2,
      lessonId: "2-8",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            type: "一般定期借地権",
            correct: "存続期間50年以上・書面（公正証書以外も可）・居住用にも利用可",
            wrongs: [
              "存続期間10年以上50年未満・必ず公正証書・事業用限定",
              "存続期間30年以上・口頭でも可・更新あり",
              "存続期間20年以上・必ず公正証書・建物買取請求権あり"
            ]
          },
          {
            type: "事業用定期借地権",
            correct: "存続期間10年以上50年未満・必ず公正証書・専ら事業用限定",
            wrongs: [
              "存続期間50年以上・書面（公正証書以外も可）・居住用にも利用可",
              "存続期間5年以上30年以下・書面（公正証書不要）・居住用可",
              "存続期間10年以上50年未満・口頭でも有効・事業用限定"
            ]
          },
          {
            type: "建物譲渡特約付借地権",
            correct: "存続期間30年以上・書面不要（口頭も可）・居住用にも利用可",
            wrongs: [
              "存続期間50年以上・必ず公正証書・事業用限定",
              "存続期間10年以上50年未満・書面必須・事業用限定",
              "存続期間20年以上・公正証書必須・更新あり"
            ]
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 1);
        return {
          question: `${c.type}の要件として正しい組み合わせはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: `${c.type}の要件は「${c.correct}」です。`,
          commonMistake: "一般定借（50年以上・普通書面）・事業用（10〜50年未満・公正証書）・建物譲渡（30年以上・口頭OK）を対比して覚えましょう。"
        };
      }
    },
    {
      id: "tk-q-2-8-6",
      stage: 2,
      lessonId: "2-8",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const specified = pick([10, 15, 20, 25], useShuffle, 2);
        return {
          question: `[[普通借地権]]の設定契約で、当事者が存続期間を「${specified}年」と定めた。借地借家法上、この契約の当初存続期間は何年となるか。`,
          fields: [{ label: "法上の当初存続期間", unit: "年", answer: 30 }],
          explanation: `[[普通借地権]]の当初存続期間は最低30年です。${specified}年と短く定めても強行規定により「30年」となります。`,
          commonMistake: `30年より短い期間（${specified}年）の定めは無効となり、30年に引き上げられます。`
        };
      }
    },

    // --- 2-9: 借地借家法② 普通借家と定期建物賃貸借 ---
    {
      id: "tk-q-2-9-1",
      stage: 2,
      lessonId: "2-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[普通借家契約]]（期間の定めなし）において、貸主から解約の申入れを行う場合の法定予告期間は何か月前か。",
      options: [
        "1カ月前",
        "3カ月前",
        "6カ月前",
        "1年前"
      ],
      answerIndex: 2,
      explanation: "[[普通借家契約]]の貸主からの解約申入れは「正当事由」を備えたうえで「6カ月前」に行う必要があります（借主からの解約申入れは3カ月前）。",
      commonMistake: "貸主＝6カ月前＋正当事由、借主＝3カ月前（正当事由不要）。"
    },
    {
      id: "tk-q-2-9-2",
      stage: 2,
      lessonId: "2-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[定期建物賃貸借]]（定期借家）を適法に成立させるために必要な事前説明について、正しいものはどれか。",
      options: [
        "契約書とは別に、更新がない旨を記載した書面を交付して説明しなければならない",
        "公正証書で契約すれば、事前説明は省略できる",
        "口頭で「更新なし」と伝えれば書面交付は不要",
        "電磁的方法による事前説明は一切認められない"
      ],
      answerIndex: 0,
      explanation: "[[定期建物賃貸借]]では、契約書とは別の書面（承諾があれば電磁的方法可）を事前に交付し、更新がなく期間満了で終了する旨を説明しなければなりません。",
      commonMistake: "事前説明を欠くと「更新がない旨の定め」が無効となり、普通借家扱いになります。"
    },
    {
      id: "tk-q-2-9-3",
      stage: 2,
      lessonId: "2-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "建物[[賃貸借]]における[[対抗要件]]（借家権の対抗力）および造作買取請求権に関する記述として正しいものはどれか。",
      options: [
        "借家権は、登記がなくても建物の「引渡し」があれば第三者に対抗できる",
        "借家権は、住民票を移していても建物の登記がなければ対抗できない",
        "造作買取請求権を排除する特約は、借主に不利なため無効である",
        "賃貸人の承諾を得ずに取り付けた造作でも買取請求ができる"
      ],
      answerIndex: 0,
      explanation: "建物の借家権は、登記がなくても「建物の引渡し」を受けていれば第三者（新所有者等）に対抗できます（借地借家法31条）。また、造作買取請求権は任意規定であり特約で排除可能です。",
      commonMistake: "借地＝建物登記、借家＝建物引渡し！また建物買取請求は排除不可、造作買取請求は排除可。"
    },
    {
      id: "tk-q-2-9-4",
      stage: 2,
      lessonId: "2-9",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[普通借家契約]]における借賃増減額請求権の特約に関する記述として正しいものはどれか。",
      options: [
        "「一定期間借賃を増額しない」特約は無効である",
        "「一定期間借賃を減額しない」特約は有効である",
        "「一定期間借賃を増額しない」特約は有効だが、「減額しない」特約は無効である",
        "定期建物賃貸借でも「借賃を減額しない」特約は無効である"
      ],
      answerIndex: 2,
      explanation: "[[普通借家契約]]では、借主に有利な「増額しない特約」は有効、借主に不利な「減額しない特約」は無効です。なお[[定期建物賃貸借]]では、借賃改定に関する特約があれば減額しない特約も有効です。",
      commonMistake: "普通借家＝減額しない特約は無効／定期借家＝減額しない特約も有効。"
    },
    {
      id: "tk-q-2-9-5",
      stage: 2,
      lessonId: "2-9",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            setup: "床面積150㎡の居住用マンションを[[定期建物賃貸借]]で借りていた借主が、転勤というやむを得ない事情により自己の生活本拠として使用することが困難になった。",
            correct: "1カ月前の解約申入れにより中途解約できる",
            wrongs: [
              "定期借家なのでいかなる事情でも中途解約できない",
              "6カ月前に申し入れれば中途解約できる",
              "床面積が100㎡を超えているため中途解約できない"
            ],
            expl: "[[定期建物賃貸借]]では、①居住用建物、②床面積200㎡未満、③転勤・療養・親族の介護等やむを得ない事情の3要件を満たせば、特約がなくても1カ月前の申入れで中途解約できます。"
          },
          {
            setup: "床面積250㎡の居住用戸建てを[[定期建物賃貸借]]で借りていた借主が、転勤を理由に法律上の中途解約権を行使したい。",
            correct: "床面積が200㎡以上のため、法律上の中途解約権は認められない",
            wrongs: [
              "居住用であれば床面積を問わず1カ月前に解約できる",
              "3カ月前に申し入れれば解約できる",
              "転勤であれば貸主の承諾不要でいつでも即解約できる"
            ],
            expl: "[[定期建物賃貸借]]の法定中途解約権は「床面積200㎡未満」の居住用建物に限られます。250㎡では認められません。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 0);
        return {
          question: `${c.setup} 借地借家法上、正しいものはどれか。`,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "定期借家の中途解約3要件：居住用＋200㎡未満＋やむを得ない事情＝1カ月前申入れ。"
        };
      }
    },
    {
      id: "tk-q-2-9-6",
      stage: 2,
      lessonId: "2-9",
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            q: "[[普通借家契約]]で当事者が契約期間を「6カ月」と定めた場合、借地借家法上どう扱われるか。",
            correct: "期間の定めがない賃貸借とみなされる",
            wrongs: [
              "最短期間の1年に延長される",
              "契約全体が無効となる",
              "定期建物賃貸借として扱われる"
            ],
            expl: "[[普通借家契約]]で1年未満の期間を定めた場合、「期間の定めがない賃貸借」とみなされます。なお[[定期建物賃貸借]]は1年未満の期間でも有効です。"
          },
          {
            q: "[[定期建物賃貸借]]で契約期間を「6カ月」と定めて適法に締結（書面・事前説明あり）した場合、どう扱われるか。",
            correct: "6カ月の定期建物賃貸借として有効である",
            wrongs: [
              "1年未満なので期間の定めがない賃貸借になる",
              "1年未満なので1年に延長される",
              "1年未満の定期借家は法律上禁止されている"
            ],
            expl: "[[定期建物賃貸借]]は、普通借家と異なり「1年未満」の期間でも有効に締結できます。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        const s = shuffleOptions(c.correct, c.wrongs, useShuffle, 2);
        return {
          question: c.q,
          options: s.options,
          answerIndex: s.answerIndex,
          explanation: c.expl,
          commonMistake: "1年未満の定め：普通借家＝期間の定めなし／定期借家＝そのまま有効。"
        };
      }
    },

    // --- 2-10: 区分所有法・相続/遺留分・相続登記3年義務化 ---
    {
      id: "tk-q-2-10-1",
      stage: 2,
      lessonId: "2-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[区分所有法]]上、規約の設定・変更・廃止および共用部分の「重大な変更」に必要な集会の決議要件はどれか。",
      options: [
        "区分所有者および議決権の各過半数",
        "区分所有者および議決権の各3/4以上",
        "区分所有者および議決権の各4/5以上",
        "区分所有者全員の同意"
      ],
      answerIndex: 1,
      explanation: "[[区分所有法]]では、規約の設定・変更・廃止と共用部分の重大変更は「区分所有者および議決権の各3/4以上」の特別決議が必要です。",
      commonMistake: "建替え決議は「各4/5以上」、管理・軽微変更は「各過半数」です。"
    },
    {
      id: "tk-q-2-10-2",
      stage: 2,
      lessonId: "2-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[区分所有法]]における集会の招集通知は、原則として会日の少なくとも何週間前までに発しなければならないか。",
      options: [
        "1週間前まで",
        "2週間前まで",
        "3週間前まで",
        "1カ月前まで"
      ],
      answerIndex: 0,
      explanation: "原則として集会の招集通知は会日の少なくとも「1週間前」までに発します（規約で伸縮可）。なお建替え決議を含む集会は2カ月前までに通知が必要です。",
      commonMistake: "通常集会＝1週間前（規約で伸縮可）、建替え集会＝2カ月前（延長のみ可）。"
    },
    {
      id: "tk-q-2-10-3",
      stage: 2,
      lessonId: "2-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[法定相続分]]として、相続人が「配偶者」と「直系尊属（父・母）」である場合の正しい割合はどれか。",
      options: [
        "配偶者1/2・直系尊属1/2",
        "配偶者2/3・直系尊属1/3",
        "配偶者3/4・直系尊属1/4",
        "配偶者4/5・直系尊属1/5"
      ],
      answerIndex: 1,
      explanation: "[[法定相続分]]は、配偶者と子＝1/2・1/2、配偶者と直系尊属＝2/3・1/3、配偶者と兄弟姉妹＝3/4・1/4です。",
      commonMistake: "「子1/2 → 親2/3 → 兄弟3/4」と配偶者の取り分が増える順番で覚えましょう。"
    },
    {
      id: "tk-q-2-10-4",
      stage: 2,
      lessonId: "2-10",
      level: 1,
      type: "choice",
      hasShuffle: false,
      question: "[[相続登記の申請義務化]]（2026年基準）において、登記申請期限と正当な理由なく怠った場合の過料の上限はどれか。",
      options: [
        "1年以内・5万円以下の過料",
        "3年以内・10万円以下の過料",
        "3年以内・50万円以下の過料",
        "5年以内・10万円以下の過料"
      ],
      answerIndex: 1,
      explanation: "[[相続登記の申請義務化]]により、自己のために相続開始があったことを知り、かつ不動産の所有権を取得したことを知った日から「3年以内」に登記申請しなければならず、正当な理由なく怠ると「10万円以下の過料」が科されます。",
      commonMistake: "「3年以内・10万円以下」をセットで確実に押さえましょう。"
    },
    {
      id: "tk-q-2-10-5",
      stage: 2,
      lessonId: "2-10",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { action: "規約の変更", num: 3, den: 4, total: 40, explNote: "規約の変更は区分所有者および議決権の各3/4以上の賛成が必要です。" },
          { action: "建替え決議", num: 4, den: 5, total: 50, explNote: "建替え決議は区分所有者および議決権の各4/5以上の賛成が必要です。" }
        ];
        const c = pick(cases, useShuffle, 0);
        const need = Math.ceil((c.total * c.num) / c.den);
        return {
          question: `区分所有者${c.total}人（各1議決権・全員同一条件）の分譲マンションで「${c.action}」を可決させるには、[[区分所有法]]上、最低何人以上の賛成が必要か。`,
          fields: [{ label: `${c.action}に必要な最低人数`, unit: "人", answer: need }],
          explanation: `${c.explNote}${c.total} × ${c.num} ÷ ${c.den} ＝ ${need}人以上となります。`,
          commonMistake: "規約変更・重大変更は3/4（75%）、建替え決議は4/5（80%）です。"
        };
      }
    },
    {
      id: "tk-q-2-10-6",
      stage: 2,
      lessonId: "2-10",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            estate: 3600,
            prompt: "相続人は配偶者1人と子2人である。[[法定相続分]]による「子1人あたり」の相続額は何万円か。",
            label: "子1人あたりの法定相続分",
            ans: 900,
            expl: "配偶者が1/2、子全体で1/2です。子が2人いるため、子1人あたりの[[法定相続分]]は 1/2 ÷ 2 ＝ 1/4 となり、3,600万円 × 1/4 ＝ 900万円です。",
            mistake: "子全体の金額（1/2）ではなく「子1人あたり（1/4）」を答えましょう。"
          },
          {
            estate: 2400,
            prompt: "相続人は配偶者1人と子1人（全員遺留分あり）。全財産を第三者に遺贈する遺言があった場合、配偶者が請求できる[[遺留分]]の額は何万円か。",
            label: "配偶者の遺留分額",
            ans: 600,
            expl: "直系尊属のみでない場合の総体的[[遺留分]]は1/2です。配偶者の[[法定相続分]]は1/2なので、配偶者の遺留分率は 1/2 × 1/2 ＝ 1/4 となり、2,400万円 × 1/4 ＝ 600万円です。",
            mistake: "「法定相続分 × 遺留分率（1/2）」の2段階計算を忘れないようにしましょう。"
          }
        ];
        const c = pick(cases, useShuffle, 0);
        return {
          question: `遺産総額が${c.estate.toLocaleString()}万円で、${c.prompt}`,
          fields: [{ label: c.label, unit: "万円", answer: c.ans }],
          explanation: c.expl,
          commonMistake: c.mistake
        };
      }
    }
  );
})();
