function showLesson(num) {
  const lessonDiv = document.getElementById("lesson");
  if (num === 1) {
    lessonDiv.innerHTML = `
      <h2>🗣️ Lektion 1: Begrüßung & Vorstellung</h2>
      <table>
        <tr><th>🇺🇦 Ukrainisch</th><th>🔤 Transliteration</th><th>🇩🇪 Deutsch</th></tr>
        <tr><td>Привіт</td><td>Pryvit</td><td>Hallo</td></tr>
        <tr><td>Доброго ранку</td><td>Dobroho ranku</td><td>Guten Morgen</td></tr>
        <tr><td>Мене звати...</td><td>Mene zvaty...</td><td>Ich heiße...</td></tr>
        <tr><td>Я з Австрії</td><td>Ya z Avstrii</td><td>Ich bin aus Österreich</td></tr>
        <tr><td>Як вас звати?</td><td>Yak vas zvaty?</td><td>Wie heißen Sie?</td></tr>
      </table>
    `;
  } else if (num === 2) {
    lessonDiv.innerHTML = `
      <h2>☕ Lektion 2: Café & Essen</h2>
      <table>
        <tr><th>🇺🇦 Ukrainisch</th><th>🔤 Transliteration</th><th>🇩🇪 Deutsch</th></tr>
        <tr><td>Кава</td><td>Kava</td><td>Kaffee</td></tr>
        <tr><td>Хліб</td><td>Khlib</td><td>Brot</td></tr>
        <tr><td>Скільки коштує?</td><td>Skil'ky koshtuye?</td><td>Wie viel kostet es?</td></tr>
        <tr><td>Я хочу каву, будь ласка.</td><td>Ya khochu kavu, bud' laska.</td><td>Ich möchte einen Kaffee, bitte.</td></tr>
      </table>
    `;
  }
    else if (num === 3) {
    lessonDiv.innerHTML = `
      <h2>🗺️ Lektion 3: Weg & Orte</h2>
      <table>
        <tr><th>🇺🇦 Ukrainisch</th><th>🔤 Transliteration</th><th>🇩🇪 Deutsch</th></tr>
        <tr><td>Де...</td><td>De...</td><td>Wo ist ...?</td></tr>
        <tr><td>ліворуч</td><td>livoruch</td><td>links</td></tr>
        <tr><td>праворуч</td><td>pravoruch</td><td>rechts</td></tr>
        <tr><td>прямо</td><td>pryamo</td><td>geradeaus</td></tr>
        <tr><td>тут</td><td>tut</td><td>hier</td></tr>
        <tr><td>там</td><td>tam</td><td>dort</td></tr>
        <tr><td>Де станція?</td><td>De stantsiya?</td><td>Wo ist die Station?</td></tr>
        <tr><td>Це недалеко?</td><td>Tse nedaleko?</td><td>Ist das weit?</td></tr>
      </table>
    `;
  }

  else if (num === 4) {
    lessonDiv.innerHTML = `
      <h2>💬 Lektion 4: Haben & Brauchen</h2>
      <table>
        <tr><th>🇺🇦</th><th>🔤</th><th>🇩🇪</th></tr>
        <tr><td>У мене є...</td><td>U mene ye...</td><td>Ich habe...</td></tr>
        <tr><td>Мені потрібно...</td><td>Meni potribno...</td><td>Ich brauche...</td></tr>
        <tr><td>У мене є квиток.</td><td>U mene ye kvytok.</td><td>Ich habe ein Ticket.</td></tr>
        <tr><td>Я хочу їсти.</td><td>Ya khochu yisty.</td><td>Ich möchte essen.</td></tr>
        <tr><td>Я хочу каву.</td><td>Ya khochu kavu.</td><td>Ich möchte Kaffee.</td></tr>
      </table>
    `;
  }

  else if (num === 5) {
    lessonDiv.innerHTML = `
      <h2>😊 Lektion 5: Small Talk & Gefühle</h2>
      <table>
        <tr><th>🇺🇦</th><th>🔤</th><th>🇩🇪</th></tr>
        <tr><td>Як справи?</td><td>Yak spravy?</td><td>Wie geht's?</td></tr>
        <tr><td>Добре</td><td>Dobre</td><td>Gut</td></tr>
        <tr><td>Погано</td><td>Pohano</td><td>Schlecht</td></tr>
        <tr><td>Я втомлений / втомлена</td><td>Ya vtomlenyi / vtomlena</td><td>Ich bin müde (m/f)</td></tr>
        <tr><td>Я щасливий / щаслива</td><td>Ya shchaslyvyi / shchaslyva</td><td>Ich bin glücklich</td></tr>
        <tr><td>Мені подобається музика.</td><td>Meni podobayetsya muzyka.</td><td>Mir gefällt Musik.</td></tr>
      </table>
    `;
  }

  else if (num === 6) {
    lessonDiv.innerHTML = `
      <h2>🗣️ Lektion 6: Eigene Sätze</h2>
      <p>Hier kannst du eigene Sätze üben. Versuch, aus allen vorherigen Lektionen neue Kombinationen zu bilden.</p>
      <ul>
        <li>Привіт! Мене звати [Dein Name].</li>
        <li>Я з Австрії.</li>
        <li>Я хочу каву, будь ласка.</li>
        <li>Де станція?</li>
        <li>Я втомлений, мені потрібно відпочити.</li>
      </ul>
    `;
  }

  else if (num === 7) {
    lessonDiv.innerHTML = `
      <h2>🔁 Lektion 7: Wiederholung</h2>
      <p>Wiederhole alle Wörter der Woche und bilde deine eigenen Dialoge!</p>
      <p>🎯 Aufgaben:</p>
      <ol>
        <li>Stell dich vor (Name, Herkunft, wie’s dir geht).</li>
        <li>Bestell etwas im Café.</li>
        <li>Frag nach dem Weg.</li>
        <li>Beschreib, was du hast / brauchst.</li>
      </ol>
    `;
  }
}
// =====================
// 📘 Einfaches Ukrainisch-Quiz
// =====================

const quizData = [
  {
    q: "Wie sagt man 'Danke' auf Ukrainisch?",
    options: ["Привіт", "Дякую", "Будь ласка", "Пробачте"],
    a: "Дякую"
  },
  {
    q: "Was bedeutet 'Привіт'?",
    options: ["Hallo", "Tschüss", "Guten Morgen", "Danke"],
    a: "Hallo"
  },
  {
    q: "Wie sagt man 'Kaffee' auf Ukrainisch?",
    options: ["Кава", "Хліб", "Молоко", "Вода"],
    a: "Кава"
  },
  {
    q: "Was heißt 'ліворуч'?",
    options: ["links", "rechts", "geradeaus", "hier"],
    a: "links"
  },
  {
    q: "Wie sagt man 'Ich heiße'?",
    options: ["Я втомлений", "Мене звати", "Я з Австрії", "Де станція?"],
    a: "Мене звати"
  },
  {
    q: "Was bedeutet 'Де станція?'?",
    options: ["Wo ist die Station?", "Wo ist das Café?", "Ich bin müde", "Ich heiße ..."],
    a: "Wo ist die Station?"
  },
  {
    q: "Wie sagt man 'Ich bin müde'?",
    options: ["Я втомлений", "Я щасливий", "Я голодний", "Я хочу каву"],
    a: "Я втомлений"
  }
];


let currentQuestion = 0;
let score = 0;

function startQuiz() {
  const quizDiv = document.getElementById("quiz");
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const quizDiv = document.getElementById("quiz");
  const q = quizData[currentQuestion];

  let optionsHtml = "";
  q.options.forEach((opt, index) => {
    optionsHtml += `<button onclick="checkAnswer('${opt}')">${opt}</button><br>`;
  });

  quizDiv.innerHTML = `
    <h2>Frage ${currentQuestion + 1} von ${quizData.length}</h2>
    <p>${q.q}</p>
    ${optionsHtml}
  `;
}


function checkAnswer(selected) {
  const correctAnswer = quizData[currentQuestion].a;
  const quizDiv = document.getElementById("quiz");

  if (selected === correctAnswer) {
    score++;
    quizDiv.innerHTML = `<p>✅ Richtig! (${correctAnswer})</p>`;
  } else {
    quizDiv.innerHTML = `<p>❌ Falsch. Richtige Antwort: <b>${correctAnswer}</b></p>`;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    setTimeout(showQuestion, 1500);
  } else {
    setTimeout(showResult, 1500);
  }
}


function showResult() {
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = `
    <h2>🎉 Fertig!</h2>
    <p>Du hast ${score} von ${quizData.length} Fragen richtig beantwortet.</p>
    <button onclick="startQuiz()">🔁 Nochmal spielen</button>
  `;
}
