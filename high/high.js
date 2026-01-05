window.onload = function () {
  // -----------------------------
  // 0. 학생 이름 설정
  // -----------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const studentNameValue = urlParams.get("studentName") || "이름 정보 없음";

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // =============================
  // 1. 데이터 세트 정의 (이미지 기반 320단어)
  // =============================

  // 세트 A (image_a9d72a.jpg 기반)
  const setA = [
    ["gentle", "온화한, 가벼운"],
    ["meanwhile", "그동안에"],
    ["delay", "연기하다, 지연"],
    ["consume", "먹다, 소모하다"],
    ["nevertheless", "그럼에도 불구하고"],
    ["genre", "장르"],
    ["series", "연속, 시리즈"],
    ["impressive", "인상적인"],
    ["poor", "부족한"],
    ["harmful", "해로운"],
    ["dismiss", "해고하다"],
    ["liar", "거짓말쟁이"],
    ["yeast", "효모균"],
    ["producer", "생산자"],
    ["through", "~에게 미치다"],
    ["temper", "성질, 태도"],
    ["terrace", "테라스"],
    ["everywhere", "모든 곳에"],
    ["ancient", "고대의"],
    ["veteran", "베테랑"],
    ["schoolyard", "운동장"],
    ["empire", "제국"],
    ["Halloween", "할로윈"],
    ["infographic", "인포그래픽"],
    ["overwork", "과로하다"],
    ["crane", "학, 기둥, 크레인"],
    ["thriller", "스릴러물"],
    ["case", "사건"],
    ["object", "물체, 목적"],
    ["passage", "통로, 구"],
    ["rust", "녹슬다"],
    ["jellyfish", "해파리"],
    ["split", "나누다"],
    ["semi", "반, 어느 정도의"],
    ["resident", "거주자"],
    ["seasonal", "계절적인"],
    ["extreme", "극심한"],
    ["echo", "메아리"],
    ["chop", "썰다"],
    ["galaxy", "은하계"],
    ["tip", "정보, 끝부분"],
    ["unplug", "플러그를 뽑다"],
    ["chemistry", "화학"],
    ["evil", "사악한"],
    ["photography", "사진술"],
    ["mute", "소리 없는"],
    ["electronic", "전자의"],
    ["reasonable", "타당한"],
    ["anger", "화, 분노"],
    ["attach", "붙이다"],
    ["campus", "캠퍼스"],
    ["migrate", "이동하다"],
    ["eye", "여론, 시선"],
    ["allergic", "알레르기가 있는"],
    ["snap", "딱 소리나다"],
    ["magnificent", "웅장한"],
    ["argue", "주장하다"],
    ["force", "힘"],
    ["latest", "최신의"],
    ["license", "면허"],
    ["puppet", "인형"],
    ["spray", "뿌리다"],
    ["exceed", "초과하다"],
    ["essential", "필수적인"],
    ["bail", "보석금"],
    ["nightmare", "악몽"],
    ["sheet", "한 장"],
    ["flyer", "전단"],
    ["gear", "장비"],
    ["destruction", "파괴"],
    ["marriage", "결혼"],
    ["lean", "기대다"],
    ["bathe", "목욕하다"],
    ["vivid", "생생한"],
    ["danger", "위험"],
    ["sensitive", "민감한"],
    ["confidence", "자신감"],
    ["specialty", "전문"],
    ["practical", "실용적인"],
    ["alley", "골목"],
    ["chum", "문, 추"],
    ["magician", "마술사"],
    ["pyramids", "피라미드"],
    ["mineral", "광물"],
    ["apricot", "살구"],
    ["metal", "금속"],
    ["marine", "해양의"],
    ["gloomy", "어두운"],
    ["inspection", "검사"],
    ["shuttle", "왕복선"],
    ["newly", "최신의"],
    ["instrument", "악기"],
    ["specially", "특별히"],
    ["convenient", "편리한"],
    ["awful", "무서운"],
    ["consumer", "소비자"],
    ["ink", "잉크"],
    ["landslide", "산사태"],
    ["rocket", "로켓"],
    ["wonder", "궁금하다"],
    ["microwave", "전자레인지"],
    ["research", "연구"],
    ["band", "띠, 밴드"],
    ["eggplant", "가지"],
    ["wrestling", "레슬링"],
    ["mixture", "혼합물"],
    ["health", "건강"],
    ["regulation", "규정"],
    ["cockroach", "바퀴벌레"],
    ["cheat", "속이다"],
    ["stinky", "악취나는"],
    ["check-up", "건강검진"],
    ["nearby", "시조"],
    ["size", "재다"],
    ["badly", "나쁘게"],
    ["anger", "노하게 하다"],
    ["nude", "나체"],
    ["hump", "혹"],
    ["analysis", "분석"],
    ["answered", "대답"],
    ["dusty", "먼지"],
    ["rural", "시골의"],
    ["charlish", "보초"],
    ["attach", "첨부하다"],
    ["slump", "수축하다"],
    ["heavenly", "천국 같은"],
    ["prisoner", "죄수"],
    ["puffy", "부풀어 오른"],
    ["ambitiously", "열정적으로"],
    ["bronze", "청동"],
    ["assemble", "조립하다"],
    ["pure", "순수한"],
    ["metallic", "금속의"],
    ["mean", "의미하다"],
    ["offline", "오프라인"],
    ["sink", "가라앉다"],
    ["supervisor", "감독관"],
    ["memorable", "무거운"],
    ["ear", "눈을 뜨다"],
    ["finish", "마무리"],
    ["addition", "추가"],
    ["occur", "발생하다"],
    ["barrier", "방해물"],
    ["wig", "날카로운"],
    ["envied", "부러운"],
    ["respond", "대답하다"],
    ["silk", "비단"],
    ["unfortunately", "불행하게도"],
    ["checkout", "계산대"],
    ["wire", "철사"],
    ["merchant", "상인"],
    ["antique", "금, 기스"],
    ["current", "현재의"],
    ["former", "이전의"],
    ["finale", "반대"],
    ["everybody", "누구든지"],
    ["waterproof", "방수의"],
    ["conflict", "갈등"],
    ["immediately", "즉시"],
    ["secondary", "이차적인"],
  ];

  // 세트 B (image_aaa5dc.jpg 기반)
  const setB = [
    ["hardcore", "강력한, 핵심적인"],
    ["chamber", "회의실"],
    ["hence", "이런 이유로"],
    ["domestic", "국내의, 가정의"],
    ["practical", "실행 가능한, 현실적인"],
    ["backlash", "반발"],
    ["agree", "동의하다, 찬성하다"],
    ["refurbish", "새로 꾸미다"],
    ["joyous", "아주 기뻐하는"],
    ["refuge", "피난처, 도피처"],
    ["allusion", "암시"],
    ["prospective", "유망한 / 다가오는"],
    ["restore", "회복시키다 / 복구하다"],
    ["buckle", "버클을 채우다"],
    ["astonish", "깜짝 놀라게 하다"],
    ["mundane", "일상적인, 평범한"],
    ["nocturnal", "야행성의"],
    ["summit", "정상 회담 / 정점"],
    ["afterward", "나중에, 그 후에"],
    ["merge", "합병하다"],
    ["decline", "축소, 하락, 변하다"],
    ["coercion", "강제, 강압"],
    ["turbine", "터빈"],
    ["mythology", "신화"],
    ["uplift", "들어 올리다 / 희망"],
    ["biologically", "생물학적으로"],
    ["cognitive", "인식의, 인지의"],
    ["exchanger", "교환기, 맞바꾸기"],
    ["finger tip", "손가락 끝"],
    ["situate", "위치시키다 / 고려하다"],
    ["collectively", "집단적으로"],
    ["behavior", "행동"],
    ["scarwork", "손상되는, 아파지는"],
    ["ensuing", "뒤이어 일어나는"],
    ["acceptance", "수용, 승인"],
    ["assumption", "추정, 가정"],
    ["imperative", "반드시 해야 하는"],
    ["strictly", "엄격히"],
    ["Thanksgiving", "추수감사절, 감사"],
    ["wag", "흔들다"],
    ["leakage", "누출, 누수"],
    ["happen", "발생하다"],
    ["definable", "정의할 수 있는"],
    ["amongst", "~사이에"],
    ["vanish", "사라지다"],
    ["domain", "영역(분야), 범위"],
    ["literature", "문학"],
    ["capitalism", "자본주의"],
    ["upright", "똑바른 / 수직으로 세운"],
    ["noticeable", "두드러진, 현저한"],
    ["appendix", "부록 / 부수물"],
    ["intact", "손상되지 않은"],
    ["twelve", "열두 전사"],
    ["aggregate", "수집한, 합계"],
    ["lawsuit", "소송, 고소"],
    ["vibe", "분위기, 느낌"],
    ["immature", "미성숙한"],
    ["faulty", "결함이 있는"],
    ["eyelid", "눈꺼풀"],
    ["youthful", "젊은"],
    ["blot", "오점 / 지우다"],
    ["discrete", "별개의"],
    ["surrender", "항복하다 / 양도"],
    ["investigation", "조사"],
    ["demolition", "파괴, 파멸"],
    ["promenade", "산책하다"],
    ["humor", "유머, 익살"],
    ["showcase", "전시 행사, 보여주다"],
    ["presumably", "아마"],
    ["tolerance", "허용, 내구성"],
    ["nonexistence", "그렇지 않은"],
    ["myth", "신화, 근거 없는 믿음"],
    ["carving", "조각물"],
    ["juvenile", "청소년"],
    ["pursue", "추구하다"],
    ["enforcement", "집행, 실시"],
    ["cushion", "쿠션, 방석"],
    ["negative", "부정적인"],
    ["saving", "절약, 저축"],
    ["cell", "두뇌, 전문 부서"],
    ["tropical", "열대지방의, 열대의"],
    ["locally", "현지에서"],
    ["advocate", "지지자, 지지하다"],
    ["cruel", "잔인한, 잔혹한"],
    ["plantation", "농장, 재배지"],
    ["nominee", "후보자"],
    ["union", "연합, 연맹"],
    ["governor", "주지사, 이사"],
    ["humble", "겸손한, 초라한"],
    ["controversy", "논란"],
    ["hesitate", "망설이다"],
    ["binge", "폭식, 탐닉하다"],
    ["explicitly", "명백하게, 명확히"],
    ["firsthand", "직접 체험, 직접의"],
    ["procedure", "절차(방법)"],
    ["army", "군대"],
    ["aboriginal", "(호주) 원주민"],
    ["shipment", "수송, 수송물"],
    ["unveiling", "공개, 발표"],
    ["crank", "크랭크"],
    ["crane", "크레인"],
    ["generator", "발전기"],
    ["intent", "의도(취지), 계획하다"],
    ["magnet", "자석"],
    ["tier", "요청체계 / 단계"],
    ["competitively", "비교적"],
    ["productivity", "생산성"],
    ["chorus", "합창, 후렴"],
    ["unsalted", "무염의"],
    ["edible", "먹을 수 있는"],
    ["ancient", "오래된, 고대"],
    ["advent", "도래, 출현"],
    ["crusty", "딱딱한 껍질이 있는"],
    ["punctual", "시간을 엄수하는"],
    ["envy", "부러워하다"],
    ["sharply", "선명하게, 뚜렷하게"],
    ["unroll", "풀다 / 나타내다"],
    ["present", "선물, 제시하다, 보여주다"],
    ["bleak", "암울한, 절망적인"],
    ["economy", "경제, 절약"],
    ["spacious", "폭넓은 공간"],
    ["numeral", "숫자"],
    ["shred", "조각나다, 찢기다"],
    ["remark", "언급, 주목하다"],
    ["mandatory", "의무적인"],
    ["explore", "탐험하다"],
    ["clue", "단서, 실마리"],
    ["deny", "부인하다"],
    ["abandon", "버리다"],
    ["recreate", "재창조하다, 재현하다"],
    ["loyal", "충성스러운"],
    ["chapel", "소예배당"],
    ["urine", "소변"],
    ["shakeable", "흔들릴 수 있는"],
    ["interrupt", "방해하다, 중단시키다"],
    ["scenery", "경치"],
    ["roast", "굽다, 볶다"],
    ["serve", "도움되다 / 서비스하다"],
    ["beyond", "~을 뛰어넘어"],
    ["enclosed", "동봉된, 포함된"],
    ["icebreaker", "어색함을 누그러뜨리기 위한 활동"],
    ["registration", "등록"],
    ["anxiety", "걱정, 불안"],
    ["endlessly", "끝없이"],
    ["stem", "줄기"],
    ["likelihood", "가능성"],
    ["theology", "신학"],
    ["determine", "결정하다"],
    ["treasure", "보물"],
    ["frequency", "주파수, 빈도"],
    ["precious", "귀중한"],
    ["rational", "합리적인"],
    ["luxurious", "호화로운"],
    ["bread", "빵"],
    ["pigment", "색소"],
    ["rarely", "희귀하게"],
    ["horrify", "소스라치게 만들다"],
    ["drastic", "과감한, 극단적인"],
    ["traditional", "전통적인"],
    ["timeless", "세월이 흘러도 변치 않는"],
  ];

  // 전체 데이터 통합
  const fullData = [...setA, ...setB];

  // -----------------------------
  // 2. 문제 생성 (사지선다)
  // 1~80: 영어 → 한글 / 81~160: 한글 → 영어
  // -----------------------------
  const allKor = fullData.map((d) => d[1]);
  const allEng = fullData.map((d) => d[0]);

  const questions = fullData.slice(0, 160).map((item, index) => {
    let title, correct, optionsPool;

    if (index < 80) {
      // 영어 -> 한국어
      title = item[0];
      correct = item[1];
      optionsPool = allKor;
    } else {
      // 한국어 -> 영어
      title = item[1];
      correct = item[0];
      optionsPool = allEng;
    }

    // 오답 3개 무작위 추출 (중복 제거)
    const wrongOnes = shuffle(optionsPool.filter((o) => o !== correct)).slice(
      0,
      3
    );
    const finalOptions = shuffle([correct, ...wrongOnes]);

    return {
      title: title,
      options: finalOptions,
      correctIndex: finalOptions.indexOf(correct),
    };
  });

  // -----------------------------
  // 3. 정답 테이블 생성 (4문제씩 가로)
  // -----------------------------
  const tbody = document.querySelector(".answer-table tbody");
  if (tbody) {
    tbody.innerHTML = "";
    const groupSize = 4;
    for (let i = 0; i < questions.length; i += groupSize) {
      const titleRow = document.createElement("tr");
      const answerRow = document.createElement("tr");

      titleRow.innerHTML = `<td style="background:#f3f4f6; font-weight:bold;">문제</td>`;
      answerRow.innerHTML = `<td style="background:#f3f4f6; font-weight:bold;">선택</td>`;

      for (let j = i; j < i + groupSize && j < questions.length; j++) {
        const titleTd = document.createElement("td");
        titleTd.id = "title-q" + (j + 1);
        titleTd.className = "question-title-cell";
        titleTd.textContent = questions[j].title;
        titleRow.appendChild(titleTd);

        const answerTd = document.createElement("td");
        answerTd.id = "answer-q" + (j + 1);
        answerTd.className = "answer";
        answerRow.appendChild(answerTd);
      }
      tbody.appendChild(titleRow);
      tbody.appendChild(answerRow);
    }
  }

  // -----------------------------
  // 4. 시험 상태 및 타이머 제어
  // -----------------------------
  let currentQuestion = 0;
  let selectedIndex = null;
  let correctCount = 0;
  let timeLeft = 20;
  let countdownInterval = null;

  const timerSpan = document.getElementById("timer-sec");
  const questionLabel = document.getElementById("questionLabel");
  const buttons = [
    document.querySelector(".one"),
    document.querySelector(".two"),
    document.querySelector(".three"),
    document.querySelector(".four"),
  ];

  function startTimer() {
    if (countdownInterval) clearInterval(countdownInterval);
    timeLeft = 20;
    if (timerSpan) timerSpan.textContent = timeLeft;

    countdownInterval = setInterval(() => {
      timeLeft--;
      if (timerSpan) timerSpan.textContent = timeLeft;
      if (timeLeft <= 0) handleAnswer(-1); // 시간 초과
    }, 1000);
  }

  function renderQuestion() {
    if (currentQuestion >= questions.length) {
      finishExam();
      return;
    }
    const q = questions[currentQuestion];
    selectedIndex = null;
    buttons.forEach((btn) => btn.classList.remove("selected"));

    if (questionLabel) questionLabel.textContent = q.title;
    q.options.forEach((opt, idx) => {
      if (buttons[idx]) buttons[idx].textContent = idx + 1 + ". " + opt;
    });
    startTimer();
  }

  function handleAnswer(choiceIdx) {
    if (countdownInterval) clearInterval(countdownInterval);
    const q = questions[currentQuestion];
    const qNum = currentQuestion + 1;
    const cell = document.getElementById("answer-q" + qNum);

    const selectedText = choiceIdx === -1 ? "-" : q.options[choiceIdx];
    const isCorrect = choiceIdx === q.correctIndex;

    if (cell) {
      cell.textContent = selectedText;
      if (!isCorrect) cell.classList.add("wrong-cell");
    }

    if (isCorrect) correctCount++;
    currentQuestion++;
    renderQuestion();
  }

  function finishExam() {
    if (countdownInterval) clearInterval(countdownInterval);
    document.querySelector(".quiz-container").style.display = "none";
    document.querySelector(".examOver").style.display = "block";
  }

  // -----------------------------
  // 5. 키보드 인터랙션 (1~4 & Space)
  // -----------------------------
  document.addEventListener("keydown", (e) => {
    if (currentQuestion >= questions.length) return;

    if (e.code === "Space") {
      e.preventDefault();
      if (selectedIndex !== null) handleAnswer(selectedIndex);
      return;
    }

    const keyToIndex = { 1: 0, 2: 1, 3: 2, 4: 3 };
    const idx = keyToIndex[e.key];
    if (idx !== undefined) {
      selectedIndex = idx;
      buttons.forEach((btn, i) => {
        i === idx
          ? btn.classList.add("selected")
          : btn.classList.remove("selected");
      });
    }
  });

  // -----------------------------
  // 6. 결과 처리 및 PDF 생성
  // -----------------------------
  window.resultOk = function () {
    const pw = prompt("결과 비밀번호(1234)를 입력하세요:");
    if (pw !== "1234") return;

    document.querySelector(".examOver").style.display = "none";
    document.querySelector(".answer-panel").style.display = "block";
    document.getElementById("result-name").textContent = studentNameValue;
    document.getElementById("result-correct").textContent = correctCount;
    document.getElementById("result-total").textContent = questions.length;

    setTimeout(() => {
      const element = document.querySelector(".answer-panel");
      html2canvas(element).then((canvas) => {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");
        const imgData = canvas.toDataURL("image/png");
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save(`${studentNameValue}_Junior_High_결과.pdf`);
      });
    }, 500);
  };

  renderQuestion();
};
