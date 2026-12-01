
const gifts = [
  {
    day: 1,
    title: "Сладкое начало",
    icon: "🍫",
    label: "Сладость",
    image: "images/day1-snickers.jpg.webp",
    text: `Моя любимая, я хочу, чтобы весь этот месяц тебя сопровождала маленькая сладость.

Поэтому я приготовила для тебя 30 Snickers — по одному на каждый день декабря.

Пусть каждый батончик напоминает тебе, что даже на расстоянии я думаю о тебе, хочу радовать тебя и делать твои дни чуточку слаще.

И это только начало нашего маленького приключения. ❤️`,
    note: "Один день — одна сладость — одно напоминание о моей любви."
  },
  {
    day: 2,
    title: "Моя любимая звезда",
    icon: "✦",
    label: "Мини-игра",
    interactive: "stars",
    text: "В этой маленькой вселенной спрятаны пять звёзд. Найди их все, чтобы увидеть моё послание."
  },
  {
    day: 3,
    title: "Письмо тебе",
    icon: "💌",
    label: "Письмо",
    text: `Я иногда думаю о том, насколько удивительным было наше знакомство.

Среди миллионов людей мы нашли друг друга. И теперь ты — человек, которому я хочу рассказывать о своём дне, с которым хочу делиться радостью и которому хочется дарить всю свою нежность.

Я не обещаю, что каждый день будет идеальным. Но я обещаю, что мои чувства к тебе настоящие.

Спасибо, что ты есть в моей жизни. Я люблю тебя. ❤️`
  },
  {
    day: 4,
    title: "Сладкое удовольствие",
    icon: "🎟️",
    label: "Купон",
    text: `Этот купон даёт тебе право выбрать маленькое сладкое удовольствие для нашего совместного вечера.

Ты выбираешь сладость, а я с удовольствием разделю этот момент с тобой.`,
    note: "Маленький купон на большое удовольствие."
  },
  {
    day: 5,
    title: "Две половинки",
    icon: "🦎",
    label: "Подарок",
    image: "images/day5-axolotl.jpg.webp",
    text: `У нас теперь есть два маленьких аксолотля.

Один будет с тобой, второй — со мной. Они будут напоминать нам друг о друге, даже когда нас разделяют километры.

Но есть одно условие: свой брелок ты должна будешь подарить мне лично, когда мы наконец встретимся.

Я хочу, чтобы у нас было что-то одинаковое, но при этом очень особенное. ❤️`
  },
  {
    day: 6,
    title: "Наша история",
    icon: "📷",
    label: "Воспоминание",
    image: "images/day6-memory.jpg",
    text: `У каждой истории есть моменты, которые хочется сохранить навсегда.

Сегодня я хочу напомнить тебе об одном из наших моментов.

Я могу забыть какие-то мелочи, но мне никогда не хочется забывать то чувство, которое ты даришь мне.`
  },
  {
  day: 7,
  title: "Собери свою награду ♡",
  text: "У меня для тебя кое-что особенное. Собери открытку по кусочкам и узнай, что я приготовила для тебя.",
  interactive: "couponPuzzle"
},
  {
    day: 8,
    title: "Твой маленький хранитель",
    icon: "🦭",
    label: "Подарок",
    image: "images/day8-seal.jpg.webp",
    text: `Знакомься, это твой маленький хранитель тепла.

Когда меня не будет рядом, ты сможешь обнимать его, прижимать к себе и вспоминать, что где-то есть человек, который очень хочет тебя обнять по-настоящему.

Пусть он станет твоим маленьким спутником. ❤️`
  },
  {
    day: 9,
    title: "10 причин улыбнуться",
    icon: "♡",
    label: "Признание",
    text: `1. Потому что ты — это ты.
2. Потому что у тебя особенная улыбка.
3. Потому что мне нравится твой голос.
4. Потому что с тобой хочется говорить обо всём.
5. Потому что ты умеешь делать мой день лучше.
6. Потому что ты вдохновляешь меня.
7. Потому что мне интересен твой мир.
8. Потому что я люблю твои маленькие привычки.
9. Потому что я горжусь тобой.
10. Потому что я люблю тебя — и мне не нужна для этого причина.`
  },
  {
    day: 10,
    title: "Книга твоих мыслей",
    icon: "📖",
    label: "Подарок",
    image: "images/day10-notebook.jpg.webp",
    text: `Это будет твоя маленькая территория.

Записывай сюда мечты, желания, планы, переживания, обиды и даже то, о чём сложно говорить вслух.

Когда мы встретимся, ты сможешь передать мне этот блокнот. Мы вместе прочитаем его.

Я хочу знать, о чём ты мечтаешь, помогать тебе исполнять желания и быть рядом, когда что-то тревожит.

Твои мысли важны для меня. Все до одной. ❤️`
  },
  {
    day: 11,
    title: "Наша галактика",
    icon: "🌌",
    label: "Космос",
    text: `Представь, что где-то далеко существует целая галактика, посвящённая нам.

У каждой звезды в ней есть своё значение: знакомство, первые разговоры, признания, наши встречи и все мечты о будущем.

И если бы мне пришлось выбрать одну звезду, я бы выбрала ту, которая напоминает мне о тебе.`
  },
  {
    day: 12,
    title: "Книжное счастье",
    icon: "📚",
    label: "Подарок",
    image: "images/day12-books.jpg.webp",
    text: `Я знаю, как сильно ты любишь читать.

Поэтому сегодня я дарю тебе сертификат на книги номиналом 1000 рублей.

Выбери ту историю, в которую тебе захочется погрузиться. Надеюсь, она подарит тебе столько же эмоций, сколько ты даришь мне. ❤️`
  },
  {
    day: 13,
    title: "Вечер по твоим правилам",
    icon: "🎟️",
    label: "Особенный купон",
    text: `Сегодня я дарю тебе целый вечер.

Но не просто вечер — а вечер, который пройдёт именно так, как захочешь ты.

Ты выбираешь, что мы будем делать, что смотреть, о чём говорить, во что играть и как проведём наше время.

Никаких обязательных сценариев и никаких чужих правил.

Сегодня твои желания — наш план.

Я хочу подарить тебе своё время, внимание и возможность почувствовать себя самой главной. ❤️`,
    note: "Купон действует на один вечер. Дату выберем вместе."
  },
  {
    day: 14,
    title: "Насколько хорошо ты меня знаешь?",
    icon: "❔",
    label: "Викторина",
    interactive: "quiz",
    text: "Давай проверим, насколько хорошо ты знаешь свою любимую."
  },
  {
    day: 15,
    title: "Если бы я могла…",
    icon: "✨",
    label: "Мечта",
    image: "images/day15-skotch.jpg.webp",
    text: `Я знаю, как тебе нравится скрапбукинг, поэтому захотела добавить немного красоты в твои творческие моменты.

Пусть этот скотч поможет тебе украшать страницы, сохранять воспоминания и создавать что-то особенное.

Мне нравится, когда ты занимаешься тем, что приносит тебе радость. ❤️.`
  },
  {
    day: 16,
    title: "Сладкий перерыв",
    icon: "🎟️",
    label: "Купон",
    text: `Маленькие аксолотли для твоих маленьких и больших творческих идей.

Пусть они поселятся в твоём блокноте, украсят страницы и будут напоминать тебе обо мне.

А каждый раз, когда ты будешь использовать их, знай: даже в самых маленьких деталях я хочу быть частью твоего мира. ❤️`
  },
  {
    day: 17,
    title: "Момент, который я храню",
    icon: "📸",
    label: "Воспоминание",
    image: "images/day17-memory.jpg.webp",
    text: `Есть моменты, которые остаются с нами намного дольше, чем длятся сами.

Сегодня я хочу вспомнить один из таких моментов.

Я дорожу нашей историей. И даже если впереди ещё много страниц, мне уже нравится то, что мы написали вместе.`
  },
  {
    day: 18,
    title: "Немного света",
    icon: "💡",
    label: "Подарок",
    image: "images/day18-lamp.jpg.webp",
    text: `Я знаю, что иногда темнота может быть неприятной.

Поэтому хочу подарить тебе маленький источник света.

Пусть эта лампа освещает твоё пространство и напоминает, что даже в самые тёмные моменты ты не одна.

Я очень хочу однажды быть рядом и самой включать тебе свет. ❤️`
  },
  {
    day: 19,
    title: "Секретное послание",
    icon: "🔐",
    label: "Секретное слово",
    interactive: "secret",
    text: `Сегодня я спрятала для тебя одно секретное слово.

Оно связано с тем, что кажется бесконечным.
В нём живут планеты, звёзды и далёкие галактики.
Именно туда мы сегодня отправимся в нашем маленьком приключении.

Какое это слово?`
  },
  {
    day: 20,
    title: "Украшения твоих страниц",
    icon: "📝",
    label: "Маленькие детальки",
    image: "images/day20-stickers.jpg.webp",
    text: `Маленькие аксолотли для твоих маленьких и больших творческих идей.

Пусть они поселятся в твоём блокноте, украсят страницы и будут напоминать тебе обо мне.

А каждый раз, когда ты будешь использовать их, знай: даже в самых маленьких деталях я хочу быть частью твоего мира. ❤️`
  },
  {
    day: 21,
    title: "Ты прекрасна",
    icon: "🌷",
    label: "Признание",
    text: `Я хочу, чтобы ты иногда смотрела на себя моими глазами.

Чтобы замечала, какая ты красивая, интересная, талантливая и особенная.

Мне нравится твоя индивидуальность, твои мысли, твои увлечения и даже те мелочи, которые ты сама можешь не замечать.

Пожалуйста, никогда не забывай, что ты достойна любви, заботы и счастья.`
  },
  {
    day: 22,
    title: "Маленькая сказка",
    icon: "🧸",
    label: "Подарок",
    image: "images/day22-keychain.jpg.webp",
    text: `Я выбрала этот брелок не просто так.

Он связан с твоим любимым мультфильмом и сказкой, а ещё с тем, с чем я ассоциирую тебя.

Мне захотелось, чтобы у тебя была маленькая вещь, которая будет радовать тебя каждый раз, когда ты на неё посмотришь. ❤️`
  },
  {
    day: 23,
    title: "Если бы мы были рядом",
    icon: "🌙",
    label: "Мечта",
    text: `Представь наш обычный день вместе.

Мы просыпаемся, никуда не торопимся, завтракаем, спорим о том, что посмотреть, гуляем, смеёмся и возвращаемся домой.

А вечером просто лежим рядом и разговариваем обо всём на свете.

Звучит совершенно обычно, но для меня это одна из самых дорогих мечт.`
  },
  {
    day: 24,
    title: "Подарок на выбор",
    icon: "🎟️",
    label: "Купон",
    text: `Сегодня ты можешь выбрать один особенный сюрприз или занятие для нашего следующего совместного вечера.

Я хочу, чтобы у тебя была возможность самой решить, чего тебе хочется.

Твоё желание — мой маленький план. ❤️`
  },
  {
    day: 25,
    title: "Моё рождественское желание",
    icon: "🎄",
    label: "Письмо",
    text: `В этот праздничный день я хочу загадать одно желание.

Чтобы у нас было больше возможностей быть рядом, обнимать друг друга, создавать общие воспоминания и строить наше будущее.

Я не знаю, каким будет каждый следующий день, но знаю, что хочу встречать их с тобой в своей жизни.

С Рождеством, моя любовь. ❤️`
  },
  {
    day: 26,
    title: "Собери наше сердце",
    icon: "🧩",
    label: "Мини-игра",
    interactive: "puzzle",
    text: "Собери все части нашего маленького сердца."
  },
  {
    day: 27,
    title: "Всё, за что я тебя люблю",
    icon: "❤️",
    label: "Признание",
    text: `Я люблю тебя за то, какая ты есть.

За твои мысли, за твою улыбку, за твой голос, за твои увлечения, за твои мечты.

За наши разговоры и за то, как ты умеешь делать даже обычный день особенным.

И даже если я буду перечислять причины бесконечно, мне всё равно будет мало слов, чтобы объяснить, насколько ты мне дорога.`
  },
  {
    day: 28,
    title: "Неожиданное желание",
    icon: "🎟️",
    label: "Купон",
    text: `Сегодня у тебя есть право загадать одно небольшое желание.

Это может быть что-то милое, смешное, вкусное или просто приятное.

Я постараюсь исполнить его настолько хорошо, насколько смогу.

Потому что видеть твою улыбку — уже подарок для меня. ❤️`
  },
  {
    day: 29,
    title: "До нашей встречи",
    icon: "🤍",
    label: "Письмо",
    text: `Я часто представляю нашу следующую встречу.

Как впервые увижу тебя, как подойду, как обниму и наконец перестану скучать по прикосновениям.

Наверное, мне захочется остановить время хотя бы на несколько минут.

Я очень жду этого дня.

И надеюсь, что однажды расстояние останется только воспоминанием.`
  },
  {
    day: 30,
    title: "Последняя загадка года",
    icon: "🔎",
    label: "Загадка",
    interactive: "final",
    text: "Ты почти добралась до конца нашего маленького приключения. Реши последнюю загадку."
  },
  {
    day: 31,
    title: "Ты моё самое дорогое чудо",
    icon: "🎆",
    label: "Финал",
    image: "images/day31-finale.jpg.webp",
    text: `Моя любимая, вот и подошёл к концу наш маленький декабрьский календарь.

Каждый день я хотела подарить тебе немного радости, улыбку, воспоминание или напоминание о том, насколько сильно ты мне дорога.

Я хочу, чтобы следующий год принёс нам больше встреч, больше объятий, больше общих историй и исполнения наших желаний.

Спасибо, что ты есть.

С Новым годом, моя любовь.

Я люблю тебя. Сегодня, завтра и во все наши следующие дни. ❤️`
  }
];

const welcomeScreen = document.getElementById("welcomeScreen");
const calendarScreen = document.getElementById("calendarScreen");
const calendarGrid = document.getElementById("calendarGrid");
const giftModal = document.getElementById("giftModal");
const giftContent = document.getElementById("giftContent");

document.getElementById("openButton").addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  calendarScreen.classList.remove("hidden");
  createCalendar();
});

document.getElementById("backButton").addEventListener("click", () => {
  calendarScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
});

document.getElementById("closeButton").addEventListener("click", closeGift);

giftModal.addEventListener("click", (event) => {
  if (event.target === giftModal) closeGift();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeGift();
});

function closeGift() {
  giftModal.classList.add("hidden");
}

/* Доступность дней по календарной дате */
function isDayUnlocked(day) {
  const now = new Date();
  const unlockDate = new Date(2026, 11, day, 0, 0, 0);

  return now >= unlockDate;
}

function createCalendar() {
  calendarGrid.innerHTML = "";

  gifts.forEach((gift) => {
    const unlocked = isDayUnlocked(gift.day);
    const button = document.createElement("button");

    button.className = unlocked ? "day-cell" : "day-cell locked";
    button.disabled = !unlocked;

    button.innerHTML = `
      <span class="day-number">${gift.day}</span>
      <span class="day-icon">${unlocked ? gift.icon : "🔒"}</span>
      <span class="day-label">${unlocked ? gift.label : "Скоро"}</span>
    `;

    if (unlocked) {
      button.addEventListener("click", () => openGift(gift));
    }

    calendarGrid.appendChild(button);
  });
}

function openGift(gift) {
  if (!isDayUnlocked(gift.day)) return;

  let imageHTML = "";

  if (gift.image) {
    imageHTML = `
      <img
        class="gift-image"
        src="${gift.image}"
        alt="Подарок ${gift.day} декабря"
        onerror="this.style.display='none'"
        onclick="openImage(this.src)"
      >
    `;
  }

  giftContent.innerHTML = `
    <p class="gift-day">ДЕНЬ ${gift.day} · ДЕКАБРЯ</p>
    <h2 class="gift-title">${gift.title}</h2>
    ${imageHTML}
    <p class="gift-text">${gift.text}</p>
    ${gift.note ? `<p class="gift-note">${gift.note}</p>` : ""}
    <div id="interactiveArea"></div>
    <button class="gift-button" id="giftDone">Обнять тебя ♡</button>
  `;

  document.getElementById("giftDone").addEventListener("click", closeGift);

 if (gift.interactive) {
    showInteractive(gift.interactive);

}

  giftModal.classList.remove("hidden");
}

function openImage(src) {
  if (!src) return;
  window.open(src, "_blank");
}

function showInteractive(type) {
  const area = document.getElementById("interactiveArea");

  if (type === "stars") {
    area.innerHTML = `
      <div class="interactive-area">
        <p>Найди все пять звёздочек ✨</p>
        <div id="starsGame">
          ${[1, 2, 3, 4, 5].map(n =>
            `<button class="star-choice" data-star="${n}">✦</button>`
          ).join("")}
        </div>
        <p class="quiz-result" id="starsResult">Найдено: 0 из 5</p>
        <p id="starMessage" class="gift-note"></p>
      </div>
    `;
}
    const messages = [
      "Я люблю твою улыбку.",
      "Ты сделала мой мир теплее.",
      "Я храню наши воспоминания.",
      "Я мечтаю о наших совместных приключениях.",
      "Никогда не забывай, насколько ты особенная."
    ];

    let found = 0;

    area.querySelectorAll(".star-choice").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("found")) return;

        button.classList.add("found");
        button.textContent = "★";
        found++;

        document.getElementById("starsResult").textContent =
          `Найдено: ${found} из 5`;

        document.getElementById("starMessage").textContent =
          messages[Number(button.dataset.star) - 1];

        if (found === 5) {
          document.getElementById("starMessage").textContent =
            "Ты нашла все звёзды! И каждая из них напоминает мне о тебе. Ты — моя самая любимая звезда. ❤️";
        }
      });
    });
  }

  if (type === "quiz") {
    area.innerHTML = `
      <div class="interactive-area">
        <p>Какой ответ лучше всего описывает мои чувства к тебе?</p>
        <button class="choice-button" data-answer="wrong">Ты просто часть моего дня</button>
        <button class="choice-button" data-answer="right">Ты очень важная часть моей жизни</button>
        <button class="choice-button" data-answer="wrong">Я иногда о тебе вспоминаю</button>
        <p class="quiz-result" id="quizResult"></p>
      </div>
    `;

    area.querySelectorAll(".choice-button").forEach((button) => {
      button.addEventListener("click", () => {
        document.getElementById("quizResult").textContent =
          button.dataset.answer === "right"
            ? "Правильно! Ты для меня намного больше, чем просто часть дня. ❤️"
            : "Попробуй ещё раз, любимая. Ты знаешь, что значишь для меня гораздо больше.";
      });
    });
  }

  if (type === "puzzle") {
    area.innerHTML = `
      <div class="interactive-area">
        <p>Нажми на части по порядку от 1 до 4.</p>
        <div id="puzzleGame">
          <button class="choice-button puzzle-piece" data-piece="3">♡ 3</button>
          <button class="choice-button puzzle-piece" data-piece="1">♡ 1</button>
          <button class="choice-button puzzle-piece" data-piece="4">♡ 4</button>
          <button class="choice-button puzzle-piece" data-piece="2">♡ 2</button>
        </div>
        <p class="quiz-result" id="puzzleResult">Собрано: 0 из 4</p>
      </div>
    `;

    let next = 1;

    area.querySelectorAll(".puzzle-piece").forEach((button) => {
      button.addEventListener("click", () => {
        if (Number(button.dataset.piece) === next) {
          button.disabled = true;
          button.style.opacity = ".4";
          next++;

          document.getElementById("puzzleResult").textContent =
            next === 5
              ? "Получилось! Наше сердце всегда будет целым, пока мы бережём друг друга. ❤️"
              : `Собрано: ${next - 1} из 4`;
        } else {
          document.getElementById("puzzleResult").textContent =
            "Эта часть пока не подходит. Попробуй другую!";
        }
      });
    });
  }

  if (type === "secret") {
    area.innerHTML = `
      <div class="interactive-area">
        <p>Введи секретное слово из подсказки:</p>

        <input
          id="secretInput"
          class="secret-input"
          type="text"
          placeholder="Твоё секретное слово..."
          autocomplete="off"
        >

        <br>

        <button class="choice-button" id="secretCheck">
          Проверить слово
        </button>

        <p class="quiz-result" id="secretResult"></p>
      </div>
    `;

    const secretInput = document.getElementById("secretInput");
    const secretCheck = document.getElementById("secretCheck");
    const secretResult = document.getElementById("secretResult");

    function checkSecret() {
      const answer = secretInput.value
        .trim()
        .toLocaleUpperCase("ru-RU")
        .replaceAll("Ё", "Е");

      if (answer === "КОСМОС") {
        secretResult.textContent =
          "Ты разгадала! ✨ А знаешь, что самое прекрасное в моей вселенной? Ты. Я люблю тебя! ❤️";

        secretInput.disabled = true;
        secretCheck.disabled = true;
      } else {
        secretResult.textContent =
          "Не совсем, любимая. Вспомни подсказку и попробуй ещё раз. ♡";
      }
    }

    secretCheck.addEventListener("click", checkSecret);

    secretInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") checkSecret();
    });
  }

  if (type === "final") {
    area.innerHTML = `
      <div class="interactive-area">
        <p>Что самое ценное я хочу взять с собой в следующий год?</p>
        <button class="choice-button final-choice">Дорогие вещи</button>
        <button class="choice-button final-choice">Новые достижения</button>
        <button class="choice-button final-choice">Тебя и нашу любовь</button>
        <p class="quiz-result" id="finalResult"></p>
      </div>
    `;

    area.querySelectorAll(".final-choice").forEach((button) => {
      button.addEventListener("click", () => {
        document.getElementById("finalResult").textContent =
          button.textContent === "Тебя и нашу любовь"
            ? "Именно так. Я хочу, чтобы в следующем году мы стали ещё ближе. ❤️"
            : "Это тоже важно, но есть кое-что намного дороже. Подумай ещё.";
      });
    });
  }

function createStars() {
  const container = document.getElementById("stars");

  for (let i = 0; i < 145; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.opacity = Math.random();
    container.appendChild(star);
  }
}

function updateCountdown() {
  const now = new Date();
  const target = new Date(2026, 11, 1, 0, 0, 0);
  const countdown = document.getElementById("countdown");

  if (now < target) {
    const days = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    countdown.textContent = `До начала декабря: ${days} дн.`;
  } else {
    countdown.textContent = "Наш декабрь уже начался ♡";
  }
}
createStars();
createCalendar();
updateCountdown();
