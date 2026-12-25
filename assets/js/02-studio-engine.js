
(() => {
    const studio = {
        active: false,
        variation: 0,
        current: null,
        idleTimer: null,
        failedUnlocks: 0,
        blockedUntil: 0
    };
    const studioVariationKey='aeon_core_studio_variation_counter_v1';
    try {
        const savedVariation=Number(localStorage.getItem(studioVariationKey)||0);
        if(Number.isFinite(savedVariation))studio.variation=Math.max(0,Math.floor(savedVariation));
    } catch(error) {}
    const advanceStudioVariation=()=>{
        studio.variation=Math.max(studio.variation+1,Date.now());
        try{localStorage.setItem(studioVariationKey,String(studio.variation));}catch(error){}
        return studio.variation;
    };

    const topics = [
        'свобода в цифровом мире',
        'память и идентичность',
        'человек перед лицом времени',
        'этика искусственного интеллекта',
        'границы личной реальности',
        'тишина как форма познания',
        'выбор и ответственность',
        'порядок внутри хаоса',
        'будущее человеческого сознания',
        'одиночество в информационном потоке',
        'истина и субъективное восприятие',
        'природа перемен и становления',
        'границы искусственного интеллекта и человеческой ответственности',
        'память как реконструкция прошлого',
        'этика наблюдения и право на приватность',
        'личность в мире цифровых двойников',
        'время ожидания и время действия',
        'свобода в условиях социальных ограничений',
        'различие между фактом и интерпретацией',
        'доверие и проверка свидетельств',
        'технологический прогресс и цена удобства',
        'смысл труда в автоматизированном обществе',
        'ответственность перед будущими поколениями',
        'границы знания и роль сомнения',
        'одиночество и связь в цифровой среде',
        'справедливость и конфликт интересов',
        'природа творчества и происхождение нового',
        'язык как средство понимания и ограничения',
        'внимание как ограниченный ресурс',
        'устойчивость личности во время перемен',
        'отношение человека к неизвестному',
        'разница между контролем и заботой'
    ];

    const phraseBank = {
        meditative: {
            opening: [
                'Размышляя о {topic}, мы постепенно замечаем неочевидное движение мысли: наблюдатель меняется вместе с тем, что пытается понять.',
                'Внимательное созерцание темы «{topic}» начинается с паузы, в которой привычные определения перестают казаться окончательными.',
                'Тема «{topic}» раскрывается не как готовый ответ, а как тихое пространство между вопросом и пережитым опытом.'
            ],
            tension: [
                'Внешняя определённость обещает устойчивость, однако внутренний опыт напоминает, что любая форма находится в движении.',
                'Чем сильнее разум стремится закрепить значение, тем заметнее становится изменчивость самого процесса понимания.',
                'Противоречие возникает между желанием обладать ясностью и необходимостью оставаться открытым неизвестному.'
            ],
            turn: [
                'Вместо немедленного вывода возникает возможность наблюдать собственные реакции без автоматического согласия с ними.',
                'Поворот происходит тогда, когда внимание перестаёт искать подтверждение и начинает различать связи.',
                'Осознанная пауза превращает неопределённость из угрозы в пространство свободного исследования.'
            ],
            ending: [
                'Так смысл не закрывает вопрос, а делает его более точным и человечным.',
                'Именно в этой открытости появляется спокойная способность выбирать следующий шаг.',
                'Понимание становится не владением истиной, а ответственным отношением к ней.'
            ]
        },
        dialectical: {
            opening: [
                'Проблема «{topic}» существует в напряжении противоположных тенденций: каждая сторона обнаруживает ограниченность другой.',
                'Чтобы исследовать тему «{topic}», необходимо удержать конфликт между устойчивостью и изменением, а не устранять его заранее.',
                'Диалектическое рассмотрение «{topic}» начинается с признания того, что противоположности могут быть взаимно обусловлены.'
            ],
            tension: [
                'Тезис стремится закрепить порядок, антитезис раскрывает его цену, а поспешный синтез рискует скрыть неразрешённые противоречия.',
                'Одна позиция защищает предсказуемость, другая требует преобразования; обе становятся неполными, когда претендуют на абсолютность.',
                'Конфликт не исчезает от выбора одной стороны: он меняет форму и возвращается в структуре самого решения.'
            ],
            turn: [
                'Синтез становится продуктивным лишь тогда, когда сохраняет знание о цене обеих позиций и создаёт новый критерий действия.',
                'Разрешение заключается не в компромиссе ради покоя, а в преобразовании условий, породивших противоречие.',
                'Новая позиция должна объяснять не только победу одной стороны, но и то, что было истинным в отвергнутой.'
            ],
            ending: [
                'Следовательно, развитие измеряется качеством преобразования, а не громкостью окончательного ответа.',
                'Противоречие становится инструментом мышления, когда помогает точнее увидеть структуру проблемы.',
                'Целостность здесь означает способность удержать различие, не превращая его во вражду.'
            ]
        },
        existential: {
            opening: [
                'Вопрос «{topic}» касается не только устройства мира, но и того, каким человеком становится тот, кто принимает решение.',
                'Тема «{topic}» обретает реальный вес там, где абстрактное рассуждение встречается с личной ответственностью.',
                'Разговор о «{topic}» неизбежно приводит к границе между обстоятельствами, которые нам даны, и выбором, за который отвечаем мы.'
            ],
            tension: [
                'Человек не выбирает все условия своего существования, но участвует в создании значения собственных поступков.',
                'Стремление избежать риска может сохранить привычный порядок, однако вместе с ним способно исчезнуть пространство самостоятельного действия.',
                'Свобода не отменяет ограничений; она обнаруживается в способе отвечать на них.'
            ],
            turn: [
                'Ответственность начинается с признания последствий, а не с поиска безошибочной позиции.',
                'Выбор становится осмысленным, когда человек видит не только желаемый результат, но и цену пути к нему.',
                'Принятие конечности времени помогает отделить действительно важное от бесконечного откладывания.'
            ],
            ending: [
                'Смысл формируется поступком, который можно объяснить и за который можно отвечать.',
                'В этом и состоит практическая глубина свободы: не отсутствие границ, а осознанное действие внутри них.',
                'Подлинная позиция проявляется не в декларации, а в последовательности решений.'
            ]
        },
        analytical: {
            opening: [
                'Для анализа темы «{topic}» полезно разделить наблюдаемые факты, интерпретации и ценностные предположения.',
                'Рассмотрение «{topic}» требует определить масштаб проблемы, условия её возникновения и критерии, по которым оценивается результат.',
                'Тема «{topic}» становится яснее, если рассматривать её как систему взаимосвязанных факторов, а не как единичное событие.'
            ],
            tension: [
                'Смешение причин и следствий создаёт ложную простоту, поэтому каждое утверждение следует проверять на альтернативные объяснения.',
                'Модель может быть полезной, но её выводы зависят от качества исходных данных и явно сформулированных допущений.',
                'Корреляция, субъективное впечатление и доказанная причинная связь не должны подменять друг друга.'
            ],
            turn: [
                'Более надёжный подход фиксирует неопределённость, сравнивает гипотезы и пересматривает вывод при появлении новых данных.',
                'Практическое решение следует оценивать по проверяемым критериям, возможным побочным эффектам и обратимости.',
                'Качество вывода повышается, когда он допускает проверку и заранее определяет условия собственного опровержения.'
            ],
            ending: [
                'Итоговая модель должна оставаться инструментом исследования, а не заменой самой реальности.',
                'Рациональность проявляется не в отсутствии сомнения, а в дисциплинированной работе с ним.',
                'Точность мышления начинается с честного обозначения того, что известно, а что пока остаётся гипотезой.'
            ]
        },
        poetic: {
            opening: [
                '«{topic}» звучит как далёкий сигнал в пространстве, где каждая мысль оставляет световой след.',
                'В образе «{topic}» встречаются тень и сияние, словно мир на мгновение показывает собственную изнанку.',
                'Тема «{topic}» похожа на дверь без ручки: она открывается не усилием, а изменением взгляда.'
            ],
            tension: [
                'Память удерживает очертания прошлого, но время незаметно переписывает границы каждого воспоминания.',
                'Порядок рисует карту, хаос стирает маршрут, и между ними рождается возможность нового движения.',
                'Слова пытаются поймать переживание, однако самое важное продолжает жить за пределами названного.'
            ],
            turn: [
                'Тогда тишина становится не пустотой, а чистым листом для следующего решения.',
                'И в отражении исчезает прежний образ: вместо него проступает путь, который ещё предстоит пройти.',
                'Свет не уничтожает тень — он показывает, какую форму она принимала всё это время.'
            ],
            ending: [
                'Так из разрозненных мгновений складывается узор, которому не требуется последнее слово.',
                'И каждый новый взгляд продолжает рисунок, не отменяя уже прожитых линий.',
                'Мир остаётся открытым, пока человек способен задавать ему честные вопросы.'
            ]
        }
    };

    phraseBank.meditative.opening.push('Когда мы обращаемся к теме «{topic}», полезно не торопиться с определением: сначала стоит заметить, какие стороны вопроса остаются в тени.', 'Тема «{topic}» открывается через внимательное различение: между тем, что произошло, тем, что мы почувствовали, и тем, какой смысл придали событию.', 'Размышление о «{topic}» начинается с признания сложности: один опыт редко исчерпывает явление целиком.');
    phraseBank.meditative.tension.push('Желание обрести окончательную ясность сталкивается с тем, что человеческое понимание развивается вместе с опытом.', 'Покой может быть опорой, но превращение привычки в непререкаемое правило закрывает путь к пересмотру.');
    phraseBank.meditative.turn.push('Полезный поворот — задать себе вопрос, какие предположения незаметно направляют внимание.', 'Вместо борьбы с неопределённостью можно обозначить, что уже известно, что остаётся открытым и какой следующий шаг разумен.');
    phraseBank.meditative.ending.push('Зрелое понимание оставляет место для уточнения и не боится новых свидетельств.', 'Смысл становится живым, когда помогает внимательнее относиться к людям и последствиям своих решений.');
    phraseBank.dialectical.opening.push('Тема «{topic}» обнаруживает противоречие между двумя требованиями, каждое из которых имеет собственные основания.', 'Диалектическое исследование «{topic}» начинается с вопроса о том, какие условия делают противоположные позиции возможными.');
    phraseBank.dialectical.tension.push('Попытка устранить одну сторону конфликта часто переносит проблему в другую область и оставляет её причину нетронутой.', 'Сильное возражение не разрушает рассуждение, а показывает, какие его предпосылки нуждаются в уточнении.');
    phraseBank.dialectical.turn.push('Продуктивный синтез не стирает различия, а объясняет, при каких условиях каждая позиция оказывается убедительной.', 'Новый взгляд должен учитывать последствия обеих крайностей и предложить проверяемый способ действовать.');
    phraseBank.dialectical.ending.push('Развитие мысли видно по точности различений, а не по категоричности формулировок.', 'Противоречие становится ресурсом, когда помогает пересмотреть устройство самой проблемы.');
    phraseBank.existential.opening.push('Вопрос «{topic}» становится личным там, где человеку приходится выбирать не в отвлечённой модели, а среди реальных ограничений.', 'Тема «{topic}» касается того, каким образом человек принимает собственную конечность и отвечает за сделанный выбор.');
    phraseBank.existential.tension.push('Можно стремиться переложить ответственность на обстоятельства, но такой шаг не отменяет последствий и уменьшает пространство самостоятельного решения.', 'Личная свобода не гарантирует успеха и не устраняет риск, однако позволяет осознанно определить собственную позицию.');
    phraseBank.existential.turn.push('Выбор приобретает смысл, когда человек способен объяснить его основания и признать последствия.', 'Ответственный шаг начинается с различения того, что изменить возможно, а что необходимо принять как исходное условие.');
    phraseBank.existential.ending.push('Смысл не выдаётся заранее: он проявляется в последовательности поступков и отношении к другим.', 'Достоинство решения определяется не только результатом, но и честностью перед теми, кого оно затрагивает.');
    phraseBank.analytical.opening.push('Исследование «{topic}» начинается с определения терминов, масштаба проблемы и критериев, по которым будет оцениваться аргумент.', 'Чтобы понять «{topic}», необходимо выяснить, какие данные доступны, какие допущения приняты и что могло бы опровергнуть исходную гипотезу.');
    phraseBank.analytical.tension.push('Наблюдаемая связь ещё не доказывает причинность, а убедительный пример не всегда представляет типичный случай.', 'Чем сложнее система, тем важнее учитывать обратные связи, побочные эффекты и неопределённость измерения.');
    phraseBank.analytical.turn.push('Надёжная позиция сравнивает конкурирующие объяснения и указывает, какие новые данные изменили бы вывод.', 'Следует проверить гипотезу на контрпримере и отдельно оценить цену ошибки для разных участников.');
    phraseBank.analytical.ending.push('Сильный вывод обозначает не только то, что подтверждено, но и пределы собственной применимости.', 'Рациональный анализ остаётся открытым к исправлению, когда появляются более точные сведения.');
    phraseBank.poetic.opening.push('Тема «{topic}» возникает как тонкая линия между тем, что можно назвать, и тем, что пока ощущается лишь как направление.', 'В образе «{topic}» соединяются след прошлого и возможность будущего, но ни один из них не отменяет настоящего мгновения.');
    phraseBank.poetic.tension.push('Свет очерчивает форму, однако именно тень показывает, где проходит её граница.', 'Память сохраняет отдельные фрагменты, а воображение связывает их в картину, которую ещё предстоит проверить опытом.');
    phraseBank.poetic.turn.push('Новый смысл появляется не как готовый ответ, а как способность увидеть знакомое с иной стороны.', 'Пауза между мыслью и поступком становится пространством, в котором можно выбрать направление.');
    phraseBank.poetic.ending.push('Идея остаётся открытой, пока её можно соотнести с жизнью, а не только с красивой формой.', 'Образ завершает композицию, но оставляет вопрос, который продолжает звучать за пределами текста.');

    const safeTopic = value => String(value || '').replace(/[<>]/g, '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
    const makeRandom = seed => {
        let state = seed >>> 0;
        return () => {
            state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
            return state / 4294967296;
        };
    };
    const choose = (arr, random) => arr[Math.floor(random() * arr.length)];

    const composeText = (topic, tone, length, key) => {
        if (window.AEON_LANG === 'uk') {
            const styles = {
                meditative: {
                    opening:[
                        'Коли ми розмірковуємо про «{topic}», помічаємо тонкий рух думки: спостерігач змінюється разом із тим, що намагається зрозуміти.',
                        'Уважне осмислення теми «{topic}» починається з паузи, у якій звичні визначення вже не здаються остаточними.',
                        'Тема «{topic}» — не готова відповідь, а простір між запитанням і прожитим досвідом.'
                    ],
                    tension:[
                        'Зовнішня певність обіцяє стабільність, тоді як внутрішній досвід нагадує: кожна форма постійно змінюється.',
                        'Що сильніше розум намагається зафіксувати сенс, то виразніше проступає мінлива природа розуміння.',
                        'Виникає напруга між прагненням ясності та потребою залишатися відкритими до невідомого.'
                    ],
                    turn:[
                        'Замість поспішати з висновком, можна спостерігати за власними реакціями, не погоджуючись із ними автоматично.',
                        'Поворот настає тоді, коли увага перестає шукати підтвердження й починає помічати зв’язки.',
                        'Свідома пауза перетворює невизначеність із загрози на простір вільного дослідження.'
                    ],
                    ending:[
                        'Сенс не закриває запитання, а робить його точнішим і ближчим до людського досвіду.',
                        'Така відкритість формує спокійну здатність обирати наступний крок.',
                        'Розуміння стає не володінням істиною, а відповідальним ставленням до неї.'
                    ]
                },
                dialectical:{
                    opening:[
                        'Проблема «{topic}» постає в напрузі протилежних тенденцій, кожна з яких виявляє межі іншої.',
                        'Щоб дослідити «{topic}», варто втримати суперечність між сталістю та зміною, не усуваючи її завчасно.',
                        'Діалектичний погляд на «{topic}» починається з визнання взаємної залежності протилежностей.'
                    ],
                    tension:[
                        'Теза прагне встановити порядок, антитеза виявляє його ціну, а передчасний синтез може приховати невирішені суперечності.',
                        'Одна позиція захищає передбачуваність, інша вимагає перетворення; обидві стають неповними, коли претендують на абсолютність.',
                        'Вибір одного боку не зникає конфлікт: він змінює форму й повертається в самій структурі рішення.'
                    ],
                    turn:[
                        'Продуктивний синтез зберігає розуміння ціни обох позицій і створює новий критерій для дії.',
                        'Розв’язання полягає не в компромісі заради спокою, а в перетворенні умов, що породили суперечність.',
                        'Нова позиція має пояснювати не лише перевагу одного боку, а й те, що було слушним у відкинутій позиції.'
                    ],
                    ending:[
                        'Розвиток думки вимірюється якістю перетворення, а не категоричністю остаточної відповіді.',
                        'Суперечність стає інструментом мислення, коли допомагає точніше побачити будову проблеми.',
                        'Цілісність означає здатність зберігати відмінності, не перетворюючи їх на ворожнечу.'
                    ]
                },
                existential:{
                    opening:[
                        'Запитання «{topic}» стосується не лише того, як влаштований світ, а й того, ким ми стаємо, ухвалюючи рішення.',
                        'Тема «{topic}» набуває справжньої ваги там, де абстрактне міркування зустрічається з особистою відповідальністю.',
                        'Розмова про «{topic}» неминуче доходить до межі між заданими обставинами та вибором, за який ми відповідаємо.'
                    ],
                    tension:[
                        'Людина не обирає всіх умов свого існування, але бере участь у наданні сенсу власним учинкам.',
                        'Уникнення ризику може зберегти звичний порядок, однак водночас звузити простір самостійної дії.',
                        'Свобода не скасовує обмежень; вона виявляється у способі відповідати на них.'
                    ],
                    turn:[
                        'Відповідальність починається з розрізнення того, що неможливо змінити, і того, на що ми ще можемо вплинути.',
                        'Осмислений вибір не усуває невизначеність: він визнає її та приймає наслідки.',
                        'Людина стає активним учасником творення сенсу, а не пасивним результатом обставин.'
                    ],
                    ending:[
                        'Цінність рішення виявляється не лише в результаті, а й у чесності шляху, що до нього привів.',
                        'Свідоме життя потребує і свободи вибору, і готовності відповідати за нього.',
                        'Наступний крок стає зрозумілішим, коли можливість поєднується з відповідальністю.'
                    ]
                },
                analytical:{
                    opening:[
                        'Аналіз теми «{topic}» потребує розділення початкових припущень, доступних доказів і висновків, зроблених на їх основі.',
                        'Тема «{topic}» стає зрозумілішою, коли її складові розглядають як частини взаємопов’язаної системи.',
                        'Щоб зрозуміти «{topic}», потрібно визначити проблему, її умови та зіставити конкуруючі пояснення.'
                    ],
                    tension:[
                        'Просте пояснення може бути зручним, але часто не враховує контекст, конфлікт інтересів і непередбачені наслідки.',
                        'Наявні докази можуть підтримувати кілька тлумачень, тому силу аргументу визначає спосіб його перевірки.',
                        'Модель корисна лише доти, доки її припущення залишаються видимими й відкритими до перегляду.'
                    ],
                    turn:[
                        'Аналіз стає сильнішим, коли кожне твердження пов’язане з доказами, а альтернативні пояснення також розглянуті.',
                        'Уважне зіставлення показує не лише те, на що вказують дані, а й те, чого вони не можуть довести.',
                        'Корисний висновок відокремлює перевірену інформацію від інтерпретації та невизначеності.'
                    ],
                    ending:[
                        'Підсумкова оцінка має назвати найпереконливіше пояснення та межі наявних доказів.',
                        'Ясність виникає завдяки прозорому методу, явним припущенням і висновкам, співмірним із фактами.',
                        'Якісний аналіз не приховує невизначеність, а показує, де потрібне подальше дослідження.'
                    ]
                },
                poetic:{
                    opening:[
                        'Ідея «{topic}» розгортається, мов тихий сигнал у просторі між пам’яттю та можливістю.',
                        'У темі «{topic}» знайомі форми починають змінюватися, відкриваючи новий візерунок під поверхнею.',
                        'Запитання про «{topic}» відкриває горизонт, де думка зустрічається з образом, а тиша набуває значення.'
                    ],
                    tension:[
                        'Світло шукає межу, а тінь нагадує, що кожна форма залежить від контрасту.',
                        'Мить прагне завмерти, проте час знову змінює обриси того, що ми пам’ятаємо.',
                        'Видимий світ пропонує відповідь, але невисловлена частина досвіду залишає запитання живим.'
                    ],
                    turn:[
                        'Новий сенс з’являється, коли окремі враження починають складатися у пов’язаний візерунок.',
                        'Образ змінюється, коли увага переходить від поверхні до зв’язків, які його утримують.',
                        'Те, що здавалося завершенням, стає порогом до іншого способу бачити.'
                    ],
                    ending:[
                        'Композиція згасає, але запитання залишається запрошенням продовжити шлях.',
                        'Думка стає виразною, коли знаходить форму, не втрачаючи свободи.',
                        'Сенс — не остаточна точка, а напрям, за яким можна рухатися.'
                    ]
                }
            };
            const bank=styles[tone]||styles.meditative;
            const random=makeRandom(hashStr(String(key)+'|'+topic+'|'+tone+'|'+studio.variation));
            const opening=choose(bank.opening,random).replaceAll('{topic}',topic);
            const tension=choose(bank.tension,random);
            const turn=choose(bank.turn,random);
            const ending=choose(bank.ending,random);
            const extra=[
                'На практиці це означає розрізняти намір, дію та наслідки: жоден із цих елементів не гарантує інших.',
                'Будь-яка модель залишається неповною, якщо ігнорує контекст, інтереси залучених людей і можливість переглянути рішення.',
                'Спостерігач формує опис не тому, що створює всі факти, а тому, що обирає мову, якою їх пояснює.',
                'Важить не лише отриманий висновок, а й шлях, яким його сформували та перевірили.',
                'Зміна масштабу запитання змінює і відповідь: особистий досвід, суспільні системи й історичні процеси потребують різних критеріїв.'
            ];
            const extraOne=choose(extra,random);
            const extraTwo=choose(extra.filter(item=>item!==extraOne),random);
            const paragraphs=length==='short'
                ?[opening,tension,turn,ending]
                :length==='long'
                    ?[opening,tension,extraOne,'Перший рівень аналізу показує внутрішню логіку теми «'+topic+'». Другий визначає зовнішні умови, які посилюють або обмежують цю логіку. Третій повертає увагу до людини, що ухвалює рішення в конкретній ситуації.',turn,extraTwo,ending]
                    :[opening,tension,extraOne,turn,ending];
            return {
                text:[paragraphs.join('\\n\\n'),typeof window.AEON_BUILD_CONTEXT==='function'?window.AEON_BUILD_CONTEXT(topic,key,studio.variation):''].filter(Boolean).join('\\n\\n'),
                explanation:'Тему «'+topic+'» розглянуто в стилі «'+({meditative:'споглядальному',dialectical:'діалектичному',existential:'екзистенційному',analytical:'аналітичному',poetic:'поетичному'})[tone]+'». Композиція поєднує початкове запитання, внутрішню напругу, можливий поворот думки та практичний наслідок. Це авторське процедурне формулювання, а не твердження про науково доведений факт.',
                dialectic:'Теза: '+opening+' Антитеза: '+tension+' Синтез: '+turn+' '+ending,
                phenomenology:'Феноменологічний фокус: як тема «'+topic+'» переживається зсередини, які очікування спрямовують увагу та які деталі можуть залишатися поза увагою автоматичної оцінки.',
                corollary:'Практичний наслідок: перш ніж діяти, назвіть власне припущення, перевірте його альтернативним поясненням і визначте наслідки обраного шляху.',
                axiom:'АКСІОМА СТУДІЇ: ясність потребує розрізнення факту, інтерпретації та вибору.',
                manifest:'Маніфест: досліджувати глибше, формулювати твердження обережніше, діяти свідоміше.'
            };
        }
        if (window.AEON_LANG === 'en') {
            const styles = {
                meditative: {
                    opening: [
                        'When we reflect on {topic}, we begin to notice a subtle movement of thought: the observer changes along with what they seek to understand.',
                        'A careful look at “{topic}” begins with a pause in which familiar definitions no longer seem final.',
                        'The subject of “{topic}” is not a ready-made answer, but a quiet space between a question and lived experience.'
                    ],
                    tension: [
                        'External certainty promises stability, while inner experience reminds us that every form is constantly changing.',
                        'The more strongly the mind tries to fix a meaning, the more visible the changing nature of understanding becomes.',
                        'A tension appears between the desire for clarity and the need to remain open to the unknown.'
                    ],
                    turn: [
                        'Instead of rushing to a conclusion, we can observe our reactions without automatically agreeing with them.',
                        'The turning point comes when attention stops searching for confirmation and begins to recognize connections.',
                        'A conscious pause turns uncertainty from a threat into a space for free inquiry.'
                    ],
                    ending: [
                        'Meaning does not close the question; it makes the question more precise and more human.',
                        'This openness creates the calm ability to choose the next step.',
                        'Understanding becomes not possession of truth, but a responsible relationship with it.'
                    ]
                },
                dialectical: {
                    opening: [
                        'The problem of “{topic}” exists in the tension between opposing tendencies, each revealing the limits of the other.',
                        'To examine “{topic}”, we must hold the conflict between stability and change instead of removing it too quickly.',
                        'A dialectical view of “{topic}” begins by recognizing that opposites may depend on one another.'
                    ],
                    tension: [
                        'A thesis seeks to establish order, an antithesis reveals its cost, and a premature synthesis may conceal unresolved contradictions.',
                        'One position protects predictability while another demands transformation; both become incomplete when they claim to be absolute.',
                        'Choosing one side does not make conflict disappear: it changes its form and returns within the decision itself.'
                    ],
                    turn: [
                        'A productive synthesis preserves awareness of the cost of both positions and creates a new criterion for action.',
                        'Resolution is not compromise for the sake of calm, but a transformation of the conditions that created the contradiction.',
                        'A new position should explain not only why one side prevailed, but also what was valid in the position it rejected.'
                    ],
                    ending: [
                        'Development is therefore measured by the quality of transformation, not by the volume of a final answer.',
                        'Contradiction becomes a tool of thought when it helps us see the structure of a problem more clearly.',
                        'Wholeness means preserving difference without turning it into hostility.'
                    ]
                },
                existential: {
                    opening: [
                        'The question of “{topic}” concerns not only how the world works, but also who we become when we make a choice.',
                        'The subject of “{topic}” gains real weight where abstract reasoning meets personal responsibility.',
                        'A conversation about “{topic}” inevitably reaches the boundary between given circumstances and the choices for which we are responsible.'
                    ],
                    tension: [
                        'A person does not choose every condition of existence, but still takes part in giving meaning to their actions.',
                        'Avoiding risk may preserve a familiar order, yet it can also remove the space for independent action.',
                        'Freedom does not eliminate limits; it makes our response to those limits meaningful.'
                    ],
                    turn: [
                        'Responsibility begins when we distinguish what cannot be changed from what remains within our influence.',
                        'A meaningful choice does not erase uncertainty; it acknowledges it and still accepts the consequences.',
                        'The individual becomes an active participant in shaping meaning rather than a passive result of circumstances.'
                    ],
                    ending: [
                        'The value of a decision is revealed not only by its outcome, but also by the honesty of the path that led to it.',
                        'A conscious life requires both freedom of choice and readiness to answer for that choice.',
                        'The next step becomes clearer when possibility is joined with responsibility.'
                    ]
                },
                analytical: {
                    opening: [
                        'An analysis of “{topic}” requires separating the initial assumptions, available evidence, and conclusions drawn from them.',
                        'The subject of “{topic}” becomes clearer when its components are examined as parts of a connected system.',
                        'To understand “{topic}”, we must define the problem, identify its conditions, and compare competing explanations.'
                    ],
                    tension: [
                        'A simple explanation may be convenient, but it often overlooks context, conflicting interests, and unintended consequences.',
                        'The available evidence can support several interpretations, so the strength of an argument depends on how it is tested.',
                        'A model is useful only while its assumptions remain visible and open to revision.'
                    ],
                    turn: [
                        'The analysis becomes stronger when each claim is connected to evidence and alternative explanations are considered.',
                        'A careful comparison reveals not only what the data suggest, but also what they cannot establish.',
                        'A useful conclusion distinguishes verified information from interpretation and uncertainty.'
                    ],
                    ending: [
                        'The final assessment should state both the strongest explanation and the limits of the available evidence.',
                        'Clarity comes from a transparent method, explicit assumptions, and conclusions proportionate to the facts.',
                        'A good analysis does not hide uncertainty; it shows where further inquiry is needed.'
                    ]
                },
                poetic: {
                    opening: [
                        'The idea of “{topic}” unfolds like a quiet signal moving through the space between memory and possibility.',
                        'Within “{topic}”, familiar forms begin to shift, revealing a new pattern beneath the surface.',
                        'The question of “{topic}” opens a horizon where thought meets image and silence becomes meaningful.'
                    ],
                    tension: [
                        'Light seeks a boundary, while shadow reminds it that every form depends on contrast.',
                        'A moment wants to remain still, yet time keeps reshaping the outline of what we remember.',
                        'The visible world offers an answer, but the unspoken part of experience keeps the question alive.'
                    ],
                    turn: [
                        'A new meaning appears when separate impressions begin to form a connected pattern.',
                        'The image changes as attention moves from its surface toward the relations that hold it together.',
                        'What seemed like an ending becomes a threshold to another way of seeing.'
                    ],
                    ending: [
                        'The composition fades, but the question remains as an invitation to continue.',
                        'A thought becomes vivid when it finds a form without losing its freedom.',
                        'Meaning is not a final point, but a direction that can be followed.'
                    ]
                }
            };
            const bank = styles[tone] || styles.meditative;
            const random = makeRandom(hashStr(String(key) + '|' + topic + '|' + tone + '|' + studio.variation));
            const opening = choose(bank.opening, random).replaceAll('{topic}', topic);
            const tension = choose(bank.tension, random);
            const turn = choose(bank.turn, random);
            const ending = choose(bank.ending, random);
            const extra = [
                'In practical terms, this requires distinguishing intention, action, and consequences: none of them guarantees the others.',
                'Any model remains incomplete when it ignores context, the interests of those involved, and the possibility of revising a decision.',
                'An observer shapes an account not by creating every fact, but by choosing the language used to describe it.',
                'The path by which a conclusion was formed and tested matters as much as the conclusion itself.',
                'Changing the scale of a question also changes the answer: personal experience, social systems, and historical processes require different criteria.'
            ];
            const extraOne = choose(extra, random);
            const extraTwo = choose(extra.filter(item => item !== extraOne), random);
            const paragraphs = length === 'short'
                ? [opening, tension, turn, ending]
                : length === 'long'
                    ? [opening, tension, extraOne, 'The first level of analysis reveals the inner logic of “' + topic + '”. The second identifies external conditions that strengthen or limit that logic. The third returns attention to the person making a decision in a concrete situation.', turn, extraTwo, ending]
                    : [opening, tension, extraOne, turn, ending];
            return {
                text: [paragraphs.join('\n\n'), typeof window.AEON_BUILD_CONTEXT === 'function' ? window.AEON_BUILD_CONTEXT(topic, key, studio.variation) : ''].filter(Boolean).join('\n\n'),
                explanation: 'The subject “' + topic + '” is explored in a ' + ({meditative:'contemplative',dialectical:'dialectical',existential:'existential',analytical:'analytical',poetic:'poetic'})[tone] + ' style. The composition connects the initial question, an internal tension, a possible shift in thinking, and a practical implication. This is an original procedural formulation, not a claim of scientifically established fact.',
                dialectic: 'Thesis: ' + opening + ' Antithesis: ' + tension + ' Synthesis: ' + turn + ' ' + ending,
                phenomenology: 'Phenomenological focus: how “' + topic + '” is experienced from within, which expectations guide attention, and which details may be overlooked by automatic judgment.',
                corollary: 'Practical implication: before acting, state your own assumption, test it against an alternative explanation, and identify the consequences of the path you choose.',
                axiom: 'STUDIO AXIOM: clarity requires distinguishing fact, interpretation, and choice.',
                manifest: 'Manifesto: investigate more deeply, make claims more carefully, and act more consciously.'
            };
        }
        const bank = phraseBank[tone] || phraseBank.meditative;
        const random = makeRandom(hashStr(`${key}|${topic}|${tone}|${studio.variation}`));
        const opening = choose(bank.opening, random).replaceAll('{topic}', topic);
        const tension = choose(bank.tension, random);
        const turn = choose(bank.turn, random);
        const ending = choose(bank.ending, random);
        const extra = [
            `В практическом измерении это требует различать намерение, действие и последствия: одно не гарантирует другого.`,
            `Любая модель остаётся неполной, если не учитывает контекст, интересы участников и возможность пересмотра решения.`,
            `Наблюдатель влияет на картину не потому, что создаёт все факты, а потому, что выбирает язык их описания.`,
            `Поэтому важен не только полученный вывод, но и путь, которым он был сформирован и проверен.`,
            `Изменение масштаба вопроса меняет и ответ: личный опыт, общественная система и исторический процесс требуют разных критериев.`
        ];
        const extraOne = choose(extra, random);
        const extraTwo = choose(extra.filter(x => x !== extraOne), random);
        const paragraphs = length === 'short'
            ? [opening, tension, turn, ending]
            : length === 'long'
                ? [opening, tension, extraOne, `Первый уровень анализа показывает внутреннюю логику темы «${topic}». Второй выявляет внешние условия, которые усиливают или ограничивают эту логику. Третий возвращает внимание к человеку, принимающему решение в конкретной ситуации.`, turn, extraTwo, ending]
                : [opening, tension, extraOne, turn, ending];
        const title = paragraphs.join('\n\n');
        const explanation = `Тема «${topic}» рассматривается в стиле «${({meditative:'созерцательный',dialectical:'диалектический',existential:'экзистенциальный',analytical:'аналитический',poetic:'поэтический'})[tone]}». Композиция связывает исходный вопрос, внутреннее противоречие, возможный поворот мышления и практическое следствие. Это авторская процедурная формулировка, а не утверждение о научно доказанном факте.`;
        const dialectic = `Тезис: ${opening} Антитезис: ${tension} Синтез: ${turn} ${ending}`;
        const phenomenology = `Феноменологический фокус: как тема «${topic}» переживается изнутри, какие ожидания направляют внимание и какие детали остаются незамеченными при автоматической оценке.`;
        const corollary = `Практическое следствие: прежде чем действовать, сформулируйте собственное допущение, проверьте его на альтернативном объяснении и обозначьте последствия выбранного пути.`;
        const axiom = `АКСИОМА СТУДИИ: ясность требует различать факт, интерпретацию и выбор.`;
        const manifest = `Манифест: исследовать глубже, утверждать осторожнее, действовать осознаннее.`;
        const extendedContext = typeof window.AEON_BUILD_CONTEXT === 'function' ? window.AEON_BUILD_CONTEXT(topic, key, studio.variation) : '';
        return { text: [title, extendedContext].filter(Boolean).join('\n\n'), explanation, dialectic, phenomenology, corollary, axiom, manifest };
    };

    const artPalettes = {
        orbital: ['#00e5ff', '#a78bfa', '#f8fafc'],
        fractal: ['#7c3aed', '#22d3ee', '#f0abfc'],
        architecture: ['#38bdf8', '#f59e0b', '#f8fafc'],
        organic: ['#34d399', '#a3e635', '#f0fdfa'],
        neural: ['#60a5fa', '#e879f9', '#67e8f9']
    };

    const drawAdvancedArt = (canvas, data, preview = false) => {
        if (!canvas || !data) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width;
        const h = canvas.height;
        const style = document.getElementById('studio-art-style')?.value || 'orbital';
        const detail = Number(document.getElementById('studio-detail')?.value || 4);
        const random = makeRandom(hashStr(`${data.id}|${data.subjectWord}|${style}|${studio.variation}|AEON_ART`));
        const palette = artPalettes[style] || artPalettes.orbital;
        const cx = w * (0.42 + random() * 0.16);
        const cy = h * (0.37 + random() * 0.2);
        ctx.clearRect(0, 0, w, h);
        const base = ctx.createLinearGradient(0, 0, w, h);
        base.addColorStop(0, '#05070d');
        base.addColorStop(.48, data.imgMix || '#172033');
        base.addColorStop(1, '#030407');
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .72);
        glow.addColorStop(0, palette[0] + '72');
        glow.addColorStop(.42, palette[1] + '20');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 110 + detail * 35; i++) {
            const x = random() * w;
            const y = random() * h;
            const r = .5 + random() * (detail > 4 ? 2.3 : 1.5);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fillStyle = palette[i % palette.length];
            ctx.globalAlpha = .12 + random() * .48;
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = palette[0];
        ctx.fillStyle = palette[1];
        ctx.shadowColor = palette[0];
        ctx.shadowBlur = preview ? 10 : 20;
        ctx.lineWidth = Math.max(1, w / 700);
        if (style === 'orbital') {
            for (let i = 0; i < 9 + detail * 2; i++) {
                ctx.save();
                ctx.rotate(random() * Math.PI);
                ctx.beginPath();
                ctx.ellipse(0, 0, w * (.12 + i * .035), h * (.08 + i * .021), random() * .6, 0, Math.PI * 2);
                ctx.globalAlpha = .2 + random() * .55;
                ctx.strokeStyle = palette[i % 3];
                ctx.stroke();
                ctx.restore();
            }
            for (let i = 0; i < 20 + detail * 4; i++) {
                const a = random() * Math.PI * 2;
                const r = w * (.18 + random() * .38);
                ctx.beginPath();
                ctx.arc(Math.cos(a) * r, Math.sin(a) * r * .72, 2 + random() * 4, 0, Math.PI * 2);
                ctx.fillStyle = palette[i % 3];
                ctx.globalAlpha = .8;
                ctx.fill();
            }
        } else if (style === 'fractal') {
            const branch = (x, y, angle, length, depth) => {
                if (depth <= 0 || length < 3) return;
                const nx = x + Math.cos(angle) * length;
                const ny = y + Math.sin(angle) * length;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(nx, ny);
                ctx.globalAlpha = .18 + depth * .055;
                ctx.strokeStyle = palette[depth % 3];
                ctx.lineWidth = Math.max(.7, depth * .55);
                ctx.stroke();
                branch(nx, ny, angle - (.34 + random() * .3), length * (.68 + random() * .08), depth - 1);
                branch(nx, ny, angle + (.34 + random() * .3), length * (.68 + random() * .08), depth - 1);
            };
            for (let i = 0; i < 5 + detail; i++) branch((random() - .5) * w * .6, h * (.18 + random() * .1), -Math.PI / 2 + (random() - .5) * .3, w * .17, 6);
            for (let i = 0; i < 12; i++) {
                ctx.beginPath();
                ctx.arc(0, 0, w * (.05 + i * .035), 0, Math.PI * 2);
                ctx.globalAlpha = .18 + random() * .3;
                ctx.strokeStyle = palette[i % 3];
                ctx.stroke();
            }
        } else if (style === 'architecture') {
            for (let i = 0; i < 20 + detail * 4; i++) {
                const x = (random() - .5) * w * .9;
                const y = (random() - .5) * h * .85;
                const rw = w * (.035 + random() * .16);
                const rh = h * (.025 + random() * .13);
                ctx.globalAlpha = .1 + random() * .38;
                ctx.strokeStyle = palette[i % 3];
                ctx.strokeRect(x, y, rw, rh);
                if (i % 3 === 0) {
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + rw, y + rh);
                    ctx.moveTo(x + rw, y);
                    ctx.lineTo(x, y + rh);
                    ctx.stroke();
                }
            }
            for (let i = 0; i < 7; i++) {
                const r = w * (.1 + i * .055);
                ctx.globalAlpha = .25;
                ctx.strokeStyle = palette[i % 3];
                ctx.strokeRect(-r, -r * .72, r * 2, r * 1.44);
            }
        } else if (style === 'organic') {
            for (let i = 0; i < 25 + detail * 4; i++) {
                const a = random() * Math.PI * 2;
                const radius = w * (.08 + random() * .38);
                const x = Math.cos(a) * radius;
                const y = Math.sin(a) * radius * .72;
                const r = w * (.015 + random() * .08);
                ctx.beginPath();
                ctx.ellipse(x, y, r, r * (.45 + random()), a, 0, Math.PI * 2);
                ctx.globalAlpha = .15 + random() * .35;
                ctx.strokeStyle = palette[i % 3];
                ctx.stroke();
            }
            for (let i = 0; i < 18; i++) {
                ctx.beginPath();
                for (let j = 0; j <= 180; j++) {
                    const t = j / 180 * Math.PI * 2;
                    const r = w * (.08 + i * .022) * (1 + .12 * Math.sin(t * (3 + i % 5) + i));
                    const x = Math.cos(t) * r;
                    const y = Math.sin(t) * r * .72;
                    if (!j) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.globalAlpha = .1 + random() * .2;
                ctx.strokeStyle = palette[i % 3];
                ctx.stroke();
            }
        } else {
            const nodes = [];
            for (let i = 0; i < 35 + detail * 8; i++) nodes.push({x:(random()-.5)*w*.9,y:(random()-.5)*h*.75,r:2+random()*5});
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < w * .2) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.globalAlpha = .32 * (1 - dist / (w * .2));
                        ctx.strokeStyle = palette[(i + j) % 3];
                        ctx.stroke();
                    }
                }
            }
            nodes.forEach((node, i) => {
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
                ctx.fillStyle = palette[i % 3];
                ctx.globalAlpha = .85;
                ctx.fill();
            });
        }
        ctx.restore();
        const border = w * .035;
        ctx.globalAlpha = .62;
        ctx.strokeStyle = palette[0];
        ctx.lineWidth = Math.max(1, w / 800);
        ctx.strokeRect(border, border, w - border * 2, h - border * 2);
        ctx.globalAlpha = .8;
        ctx.fillStyle = '#f6f8fc';
        ctx.font = `${Math.max(11, w * .016)}px monospace`;
        ctx.fillText(`AEON CORE  /  ${String(data.id).toUpperCase()}`, border * 1.7, border * 2.5);
        ctx.globalAlpha = .58;
        ctx.font = `${Math.max(9, w * .012)}px monospace`;
        ctx.fillText(`${style.toUpperCase()} • ${String(data.domain || 'SYNTHESIS').slice(0, 32)}`, border * 1.7, border * 3.15);
        ctx.textAlign = 'right';
        ctx.fillText(`SIG ${String(data.sig || '').slice(0, 16)}`, w - border * 1.7, h - border * 1.7);
        ctx.textAlign = 'left';
        ctx.globalAlpha = 1;
    };

    const renderStudioResult = () => {
        const q = currentBlock;
        if (!q) return;
        const topicInput = document.getElementById('studio-topic');
        const topic = safeTopic(topicInput?.value);
        const tone = document.getElementById('studio-tone')?.value || 'meditative';
        const length = document.getElementById('studio-length')?.value || 'medium';
        if (!topic) {
            showToast(window.AEON_LANG === 'en' ? 'Enter a topic to generate content' : 'Введите тему для генерации');
            topicInput?.focus();
            return;
        }
        const result = composeText(topic, tone, length, q.id);
        const english = window.AEON_LANG === 'en';
        const ukrainian = window.AEON_LANG === 'uk';
        const localize = value => ukrainian && typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(value,'uk') : value;
        const localizeValue = value => {
            if (typeof value === 'string') return localize(value);
            if (Array.isArray(value)) return value.map(localizeValue);
            if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key,item]) => [key,localizeValue(item)]));
            return value;
        };
        if (ukrainian) for (const key of Object.keys(result)) result[key] = result[key];
        Object.assign(q, result);
        q.studioMaterial = result.text;
        q.subjectWord = topic;
        q.domain = (english ? {meditative:'CONTEMPLATIVE PHILOSOPHY',dialectical:'DIALECTICS OF OPPOSITES',existential:'EXISTENTIAL ANALYSIS',analytical:'SYSTEMS ANALYSIS',poetic:'POETIC ONTOLOGY'} : ukrainian ? {meditative:'ФІЛОСОФІЯ СПОГЛЯДАННЯ',dialectical:'ДІАЛЕКТИКА ПРОТИЛЕЖНОСТЕЙ',existential:'ЕКЗИСТЕНЦІЙНИЙ АНАЛІЗ',analytical:'СИСТЕМНИЙ АНАЛІЗ',poetic:'ПОЕТИЧНА ОНТОЛОГІЯ'} : {meditative:'ФИЛОСОФИЯ СОЗЕРЦАНИЯ',dialectical:'ДИАЛЕКТИКА ПРОТИВОПОЛОЖНОСТЕЙ',existential:'ЭКЗИСТЕНЦИАЛЬНЫЙ АНАЛИЗ',analytical:'СИСТЕМНЫЙ АНАЛИЗ',poetic:'ПОЭТИЧЕСКАЯ ОНТОЛОГИЯ'})[tone];
        q.author = `AEON STUDIO • ${(english ? {meditative:'CONTEMPLATION',dialectical:'DIALECTICS',existential:'EXISTENCE',analytical:'ANALYSIS',poetic:'POETICS'} : ukrainian ? {meditative:'СПОГЛЯДАННЯ',dialectical:'ДІАЛЕКТИКА',existential:'ІСНУВАННЯ',analytical:'АНАЛІЗ',poetic:'ПОЕТИКА'} : {meditative:'CONTEMPLATION',dialectical:'DIALECTICS',existential:'EXISTENCE',analytical:'ANALYSIS',poetic:'POETICS'})[tone]}`;
        q.philosophyContext = ukrainian ? {
            name:q.domain,
            angle:'Тему «'+topic+'» розглянуто через її передумови, практичні наслідки та перспективи людей, яких вона стосується.',
            core:'Щоб прояснити тему «'+topic+'», визначте межі поняття й відокремте спостереження від інтерпретацій перед формулюванням висновків.',
            tension:'Зрозуміле пояснення спрощує складне питання, але може не врахувати контекст, компроміси, конкуруючі інтереси або докази, що суперечать початковому погляду.',
            example:'Уявімо рішення, пов’язане з темою «'+topic+'». Порівняйте цілі, доступну інформацію, обмеження та ймовірні наслідки для кожного учасника.',
            visual:'Візуальна структура показує зв’язки між поняттями. Повторювані форми позначають закономірності, перетини — взаємодію, а відкритий простір — те, що залишається невизначеним.',
            question:'Яке припущення щодо теми «'+topic+'» найважливіше перевірити та які докази могли б змінити поточне тлумачення?',
            limit:'Поняттєва модель є інструментом для роздумів, а не повним описом кожної людини чи ситуації.'
        } : getPhilosophyContext(q.domain, topic, `${q.id}|${studio.variation}`);
        q.archetype = (english ? {orbital:'Orbital structure',fractal:'Fractal structure',architecture:'Cyber architecture',organic:'Organic form',neural:'Neural network'} : ukrainian ? {orbital:'Орбітальна структура',fractal:'Фрактальна структура',architecture:'Кіберархітектура',organic:'Органічна форма',neural:'Нейронна мережа'} : {orbital:'Орбитальная структура',fractal:'Фрактальная структура',architecture:'Кибер-архитектура',organic:'Органическая форма',neural:'Нейронная сеть'})[document.getElementById('studio-art-style')?.value || 'orbital'];
        q.sig = computeSig(`${q.id}|${q.text}|${q.author}`);
        studio.current = {
            topic,
            tone,
            length,
            artStyle: document.getElementById('studio-art-style')?.value || 'orbital',
            architecture: document.getElementById('studio-architecture')?.value || 'balanced',
            variationLevel: Number(document.getElementById('studio-variation-level')?.value || 3)
        };
        studio.active = true;
        const title = document.querySelector('.quote-content');
        const author = document.querySelector('.quote-author');
        if (title) title.textContent = `«${q.text}»`;
        if (author) author.textContent = `${q.author} • ${english ? 'School' : 'Школа'}: ${q.domain}`;
        const exp = document.querySelector('.quote-explanation');
        if (exp) {
            const ps = exp.querySelectorAll('p');
            if (ps[0]) ps[0].textContent = q.explanation;
            if (ps[1]) ps[1].textContent = q.dialectic;
            if (ps[2]) ps[2].textContent = q.phenomenology;
            if (ps[3]) ps[3].textContent = q.corollary;
            const ax = exp.querySelector('.axiom-block');
            const mf = exp.querySelector('.manifest-block');
            if (ax) ax.textContent = q.axiom;
            if (mf) mf.textContent = q.manifest;
        }
        const domain = document.querySelector('.domain-pill');
        if (domain) domain.textContent = q.domain;
        const hud = document.querySelector('.visual-hud span:first-child');
        const sigHud = document.querySelector('.visual-hud span:last-child');
        if (hud) hud.textContent = `${english ? 'ARCHETYPE' : 'АРХЕТИП'}: ${q.archetype}`;
        if (sigHud) sigHud.textContent = `SIG: ${q.sig.slice(0, 10)}`;
        const philosophyPanel = document.getElementById('philosophy-context');
        if (philosophyPanel) philosophyPanel.innerHTML = renderPhilosophyContext(q);
        const visualCaption = document.querySelector('.visual-caption');
        if (visualCaption) visualCaption.innerHTML = buildVisualCaption(q);
        const mainCanvas = document.getElementById('main-art-canvas');
        const previewCanvas = document.getElementById('studio-preview-canvas');
        drawAdvancedArt(mainCanvas, q);
        drawAdvancedArt(previewCanvas, q, true);
        const output = document.getElementById('studio-output');
        if (output) output.value = `«${q.text}»\n\n${q.explanation}\n\n${q.dialectic}\n\n${q.phenomenology}\n\n${q.corollary}\n\n${q.axiom}\n${q.manifest}\n\n${philosophyContextPlainText(q)}\n\n${english ? 'INTERNAL ATTRIBUTION' : ukrainian ? 'ВНУТРІШНЯ АТРИБУЦІЯ' : 'ВНУТРЕННЯЯ МАРКИРОВКА'}\n— ${q.author}\nID: ${q.id}\nSIG: ${q.sig}`;
        const status = document.getElementById('studio-output-status');
        const studioWordCount=(q.studioMaterial||'').trim().split(/\s+/).filter(Boolean).length;
        if (status) status.textContent = english ? `READY • ${studioWordCount} WORDS • ${q.text.length} CHARACTERS` : ukrainian ? `ГОТОВО • ${studioWordCount} СЛІВ • ${q.text.length} СИМВОЛІВ` : `ГОТОВО • ${studioWordCount} СЛОВ • ${q.text.length} СИМВОЛОВ`;
        window.dispatchEvent(new CustomEvent('aeon:studio-generated',{detail:{topic,language:english?'en':ukrainian?'uk':'ru',words:studioWordCount}}));
        const save = document.querySelector('.btn-save');
        if (save) save.textContent = db.some(x => x.id === q.id) ? (english ? '★ IN VAULT' : ukrainian ? '★ У СЕЙФІ' : '★ В СЕЙФЕ') : (english ? '☆ SAVE' : ukrainian ? '☆ ЗБЕРЕГТИ' : '☆ СОХРАНИТЬ');
        updateSecurityDashboard();
    };

    const applyCurrentStudio = () => {
        if (studio.active && studio.current) {
            const input = document.getElementById('studio-topic');
            const tone = document.getElementById('studio-tone');
            const length = document.getElementById('studio-length');
            const art = document.getElementById('studio-art-style');
            const architecture = document.getElementById('studio-architecture');
            const variationLevel = document.getElementById('studio-variation-level');
            if (input) input.value = studio.current.topic;
            if (tone) tone.value = studio.current.tone;
            if (length) length.value = studio.current.length;
            if (art) art.value = studio.current.artStyle;
            if (architecture) architecture.value = studio.current.architecture || 'balanced';
            if (variationLevel) variationLevel.value = String(studio.current.variationLevel || 3);
            const variationLabel = document.getElementById('studio-variation-level-value');
            if (variationLabel && variationLevel) variationLabel.textContent = variationLevel.value;
            renderStudioResult();
        } else if (currentBlock) {
            drawAdvancedArt(document.getElementById('studio-preview-canvas'), currentBlock, true);
        }
    };

    const randomTopic = () => {
        const englishTopics = ['The future of human consciousness','Ethics of artificial intelligence','Freedom and responsibility','Memory and personal identity','Technology and society','How scientific ideas are tested','Creativity in a digital world','The limits of knowledge'];
        const pool = window.AEON_LANG === 'en' ? englishTopics : topics;
        const topic = pool[Math.floor(Math.random() * pool.length)];
        const input = document.getElementById('studio-topic');
        if (input) input.value = topic;
    };

    const downloadStudioImage = () => {
        const canvas = document.getElementById('main-art-canvas');
        if (!canvas || !currentBlock) return showToast(window.AEON_LANG === 'en' ? 'Generate an image first' : 'Сначала создайте изображение');
        canvas.toBlob(blob => {
            if (!blob) return showToast(window.AEON_LANG === 'en' ? 'Could not prepare the PNG image' : 'Не удалось подготовить PNG');
            downloadBlob(blob, `AEON_STUDIO_${currentBlock.id}.png`);
            showToast(window.AEON_LANG === 'en' ? 'Procedural image saved as PNG' : 'Процедурное изображение сохранено в PNG');
        }, 'image/png');
    };

    const updateSecurityDashboard = () => {
        const grid = document.getElementById('security-status-grid');
        if (!grid) return;
        let storage = false;
        try {
            const key = `aeon_security_probe_${Date.now()}`;
            localStorage.setItem(key, '1');
            storage = localStorage.getItem(key) === '1';
            localStorage.removeItem(key);
        } catch (e) {}
        const subtle = Boolean(window.crypto && window.crypto.subtle);
        const secure = Boolean(window.isSecureContext);
        const english = window.AEON_LANG === 'en';
        const rows = [
            ['WEB CRYPTO', subtle ? (english ? 'AVAILABLE' : 'ДОСТУПЕН') : (english ? 'UNAVAILABLE' : 'НЕДОСТУПЕН'), subtle],
            ['SECURE CONTEXT', secure ? 'HTTPS / SECURE' : (english ? 'NOT CONFIRMED' : 'НЕ ПОДТВЕРЖДЁН'), secure],
            ['LOCAL STORAGE', storage ? (english ? 'AVAILABLE' : 'ДОСТУПЕН') : (english ? 'RESTRICTED' : 'ОГРАНИЧЕН'), storage],
            ['VAULT', isVaultLocked ? (english ? 'LOCKED' : 'ЗАБЛОКИРОВАН') : vaultPassphrase ? (english ? 'MASTER PASSWORD ACTIVE' : 'МАСТЕР-ПАРОЛЬ АКТИВЕН') : (english ? 'NO MASTER PASSWORD' : 'БЕЗ МАСТЕР-ПАРОЛЯ'), Boolean(vaultPassphrase) || isVaultLocked]
        ];
        grid.innerHTML = rows.map(([label, value, ok]) => `<div class="security-status-item"><span>${label}</span><strong class="${ok ? 'ok' : 'warn'}">${value}</strong></div>`).join('');
    };

    const baseSetPassword = window.setVaultPassphrase;
    window.setVaultPassphrase = async () => {
        const input = document.getElementById('vault-new-pass');
        const password = input?.value || '';
        const classes = [/[a-z]/.test(password), /[A-Z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
        if (password.length < 12 || classes < 3) {
            showToast(window.AEON_LANG === 'en' ? 'Use at least 12 characters and 3 character groups: lowercase, uppercase, digits, or symbols' : 'Используйте не менее 12 символов и минимум 3 типа: строчные, заглавные, цифры, специальные знаки');
            input?.focus();
            return;
        }
        await baseSetPassword();
        updateSecurityDashboard();
        resetInactivityTimer();
    };

    const baseUnlock = window.unlockVaultWithPassphrase;
    window.unlockVaultWithPassphrase = async () => {
        const now = Date.now();
        if (now < studio.blockedUntil) {
            showToast(window.AEON_LANG === 'en' ? `Too many attempts. Try again in ${Math.ceil((studio.blockedUntil - now) / 1000)} sec.` : `Слишком много попыток. Повторите через ${Math.ceil((studio.blockedUntil - now) / 1000)} сек.`);
            return;
        }
        const wasLocked = isVaultLocked;
        await baseUnlock();
        if (wasLocked && isVaultLocked) {
            studio.failedUnlocks++;
            if (studio.failedUnlocks >= 5) {
                studio.failedUnlocks = 0;
                studio.blockedUntil = Date.now() + 30000;
                showToast(window.AEON_LANG === 'en' ? 'A temporary pause follows five failed attempts' : 'Временная пауза после пяти неудачных попыток');
            }
        } else if (!isVaultLocked) {
            studio.failedUnlocks = 0;
            studio.blockedUntil = 0;
            resetInactivityTimer();
        }
        updateSecurityDashboard();
    };

    const baseImport = window.importJSON;
    window.importJSON = event => {
        const file = event?.target?.files?.[0];
        if (file && file.size > 5 * 1024 * 1024) {
            showToast(window.AEON_LANG === 'en' ? 'File too large: the maximum import size is 5 MB' : 'Файл слишком большой: максимальный размер импорта 5 МБ');
            event.target.value = '';
            return;
        }
        if (file && !/\.(json|aeon)$/i.test(file.name)) {
            showToast(window.AEON_LANG === 'en' ? 'Only JSON and AEON files are supported' : 'Поддерживаются только файлы JSON и AEON');
            event.target.value = '';
            return;
        }
        return baseImport(event);
    };

    const baseToggleSave = window.toggleSave;
    window.toggleSave = async id => {
        if (!studio.active || !currentBlock || currentBlock.id !== id) return baseToggleSave(id);
        if (isVaultLocked) {
            showToast(window.AEON_LANG === 'en' ? 'The vault is locked • Unlock it first' : 'Сейф заблокирован • Сначала откройте его');
            return;
        }
        const index = db.findIndex(item => item.id === id);
        const previous = db.slice();
        if (index >= 0) {
            db.splice(index, 1);
        } else {
            const item = { ...currentBlock, savedAt: new Date().toISOString(), url: `${location.href.split('#')[0]}#${id}` };
            db.push(item);
        }
        try {
            await persistVault();
            drawLib();
            draw();
            applyCurrentStudio();
            showToast(index >= 0 ? (window.AEON_LANG === 'en' ? 'Entry removed from the vault' : 'Запись удалена из сейфа') : (window.AEON_LANG === 'en' ? 'Studio block saved to the encrypted vault' : 'Студийный блок сохранён в зашифрованный сейф'));
        } catch (error) {
            db = previous;
            drawLib();
            draw();
            applyCurrentStudio();
            showToast(window.AEON_LANG === 'en' ? 'Could not save the Studio block' : 'Не удалось сохранить студийный блок');
        }
    };

    function resetInactivityTimer() {
        if (studio.idleTimer) clearTimeout(studio.idleTimer);
        if (!vaultPassphrase || isVaultLocked) return;
        studio.idleTimer = setTimeout(() => {
            if (vaultPassphrase && !isVaultLocked) {
                window.lockVault();
                showToast(window.AEON_LANG === 'en' ? 'Vault locked automatically after 10 minutes of inactivity' : 'Сейф автоматически заблокирован после 10 минут бездействия');
                updateSecurityDashboard();
            }
        }, 10 * 60 * 1000);
    }

    ['pointerdown', 'keydown', 'touchstart'].forEach(eventName => {
        document.addEventListener(eventName, resetInactivityTimer, { passive: true });
    });

    document.getElementById('studio-generate')?.addEventListener('click', () => {
        const input = document.getElementById('studio-topic');
        if (!safeTopic(input?.value)) {
            showToast(window.AEON_LANG === 'en' ? 'Enter a topic or choose a random one' : 'Введите тему или выберите случайную');
            input?.focus();
            return;
        }
        advanceStudioVariation();
        window.generateNew();
        setTimeout(() => {
            if (currentBlock) renderStudioResult();
            document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
    });

    document.getElementById('studio-random-topic')?.addEventListener('click', randomTopic);
    document.getElementById('studio-variation')?.addEventListener('click', () => {
        if (!currentBlock) return;
        advanceStudioVariation();
        if (!studio.active) {
            const topic = safeTopic(document.getElementById('studio-topic')?.value) || currentBlock.subjectWord || 'смысл и реальность';
            document.getElementById('studio-topic').value = topic;
            studio.active = true;
            studio.current = {
                topic,
                tone: document.getElementById('studio-tone').value,
                length: document.getElementById('studio-length').value,
                artStyle: document.getElementById('studio-art-style').value,
                architecture: document.getElementById('studio-architecture')?.value || 'balanced',
                variationLevel: Number(document.getElementById('studio-variation-level')?.value || 3)
            };
        }
        renderStudioResult();
    });
    document.getElementById('studio-reset')?.addEventListener('click', () => {
        studio.active = false;
        studio.current = null;
        studio.variation = 0;
        document.getElementById('studio-output').value = '';
        document.getElementById('studio-output-status').textContent = window.AEON_LANG === 'en' ? 'DEFAULT MODE' : 'БАЗОВЫЙ РЕЖИМ';
        window.generateNew();
        setTimeout(() => {
            if (currentBlock) {
                drawAdvancedArt(document.getElementById('studio-preview-canvas'), currentBlock, true);
                document.getElementById('studio-topic').value = '';
            }
        }, 80);
    });
    document.getElementById('studio-detail')?.addEventListener('input', event => {
        document.getElementById('studio-detail-value').textContent = event.target.value;
        if (currentBlock) {
            if (studio.active) renderStudioResult();
            else drawAdvancedArt(document.getElementById('studio-preview-canvas'), currentBlock, true);
        }
    });
    document.getElementById('studio-art-style')?.addEventListener('change', () => {
        if (studio.active) renderStudioResult();
        else if (currentBlock) drawAdvancedArt(document.getElementById('studio-preview-canvas'), currentBlock, true);
    });
    document.getElementById('studio-architecture')?.addEventListener('change', () => {
        if (studio.active) renderStudioResult();
    });
    document.getElementById('studio-variation-level')?.addEventListener('change', () => {
        if (studio.active) renderStudioResult();
    });
    document.getElementById('studio-copy')?.addEventListener('click', () => {
        const value = document.getElementById('studio-output')?.value || '';
        if (!value) return showToast(window.AEON_LANG === 'en' ? 'Generate text first' : 'Сначала создайте текст');
        copyText(value, window.AEON_LANG === 'en' ? 'Studio text copied' : 'Текст студии скопирован');
    });
    document.getElementById('studio-download-art')?.addEventListener('click', downloadStudioImage);
    document.getElementById('studio-save-block')?.addEventListener('click', () => {
        if (!currentBlock) return;
        if (!studio.active) {
            const input = document.getElementById('studio-topic');
            if (!safeTopic(input?.value)) return showToast(window.AEON_LANG === 'en' ? 'Generate a Studio block first' : 'Сначала создайте студийный блок');
            renderStudioResult();
        }
        window.toggleSave(currentBlock.id);
    });
    document.getElementById('security-refresh')?.addEventListener('click', () => {
        updateSecurityDashboard();
        showToast(window.AEON_LANG === 'en' ? 'Local configuration check refreshed' : 'Проверка локальной конфигурации обновлена');
    });

    const headerActions = document.querySelector('.header-actions');
    if (headerActions && !document.getElementById('security-nav-btn')) {
        const securityButton = document.createElement('button');
        securityButton.type = 'button';
        securityButton.className = 'btn';
        securityButton.id = 'security-nav-btn';
        securityButton.textContent = window.AEON_LANG === 'en' ? 'Security' : 'Безопасность';
        securityButton.addEventListener('click', () => document.getElementById('security-center')?.scrollIntoView({ behavior: 'smooth' }));
        headerActions.appendChild(securityButton);
        const studioButton = document.createElement('button');
        studioButton.type = 'button';
        studioButton.className = 'btn';
        studioButton.textContent = window.AEON_LANG === 'en' ? 'Studio' : 'Студия';
        studioButton.addEventListener('click', () => document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }));
        headerActions.appendChild(studioButton);
    }

    if (typeof legalData !== 'undefined') {
        legalData.privacy.c = `<p><strong>Локальная обработка:</strong> процедурные тексты и изображения формируются в браузере. Встроенный генератор не отправляет пользовательскую тему на внешний ИИ API. Сторонняя загрузка Google Fonts удалена.</p><p><strong>Хранение:</strong> архив находится в localStorage профиля браузера. Режим мастер-пароля шифрует содержимое AES-256-GCM с ключом PBKDF2-SHA-512. Режим без мастер-пароля использует локальный ключ, который хранится в том же профиле, и не защищает от доступа к профилю или выполнения вредоносного кода на странице.</p><p><strong>Сетевые ограничения:</strong> HTML содержит базовую CSP meta-политику, но она не заменяет защитные HTTP-заголовки. Директива frame-ancestors должна задаваться сервером. При открытии внешних ссылок браузер может покинуть приложение.</p><p><strong>Удаление:</strong> удаление записей из архива не заменяет безопасное удаление данных из резервных копий, истории файлов или синхронизируемого профиля браузера.</p>`;
        legalData.antitheft.c = `<p><strong>Реальные меры:</strong> шифрование содержимого архива при использовании мастер-пароля, проверка аутентичности AES-GCM, ограничение размера импорта, проверка формата данных, безопасное текстовое отображение пользовательской темы и автоблокировка сейфа после бездействия.</p><p><strong>Ограничения браузера:</strong> отключение контекстного меню и перетаскивания не предотвращает копирование исходного кода, использование DevTools, запись экрана или создание снимка. Canvas не является DRM-системой. Клиентский код не может надёжно скрыть секреты от владельца устройства или вредоносного расширения.</p><p><strong>Контроль целостности:</strong> AES-GCM обнаруживает изменения зашифрованного контейнера. Внутренний SIG — контрольный отпечаток для маркировки, а не независимая криптографическая подпись автора.</p>`;
        legalData.ai.c = `<p><strong>Текущий механизм:</strong> философские тексты собираются локальным процедурным алгоритмом из встроенных словарей, смысловых шаблонов и выбранной темы. Изображения рисуются локально на HTML5 Canvas математическими примитивами.</p><p><strong>Архитектура обработки:</strong> смысловые конструкции, графические композиции и музыкальные последовательности формируются локальными генеративными подсистемами на основе заданной темы и параметров композиции.</p>`;
        legalData.copyright.c += `<p><strong>Важно:</strong> текстовые и визуальные ID/SIG служат внутренней атрибуцией проекта и сами по себе не доказывают юридическое авторство или дату создания. Для доказуемого подтверждения публикации используйте независимую временную метку или сервис цифровой подписи.</p>`;
        legalData.stats.c = `<p>Диагностика показывает только доступность функций в текущем браузере и не является аудитом безопасности.</p><div class="status-grid"><div class="status-item">Web Crypto<br><span class="status-ok">${window.crypto?.subtle ? '● ДОСТУПЕН' : '● НЕДОСТУПЕН'}</span></div><div class="status-item">Secure Context<br><span class="status-ok">${window.isSecureContext ? '● ПОДТВЕРЖДЁН' : '● НЕ ПОДТВЕРЖДЁН'}</span></div><div class="status-item">Vault<br><span class="status-ok">${isVaultLocked ? '● LOCKED' : vaultPassphrase ? '● PASSWORD ACTIVE' : '● DEVICE KEY'}</span></div></div><p>Для полной защиты при публикации дополнительно настройте HTTP security headers на сервере.</p>`;
        legalData.security = {
            t: 'Центр безопасности и модель угроз',
            c: `<p><strong>Шифрование архива:</strong> AES-256-GCM с ключом, полученным из мастер-пароля через PBKDF2-SHA-512. Соль и вектор инициализации генерируются случайно для каждого контейнера.</p><p><strong>Пароль:</strong> новый мастер-пароль должен содержать минимум 12 символов и не менее трёх категорий символов. После 10 минут бездействия открытый сейф автоматически блокируется.</p><p><strong>Защита импорта:</strong> файлы больше 5 МБ отклоняются, принимаются только JSON и AEON. Данные проходят структурную проверку перед сохранением.</p><p><strong>Модель угроз:</strong> эти меры помогают защитить локальный архив в обычном браузерном сценарии, но не защищают от вредоносного ПО, расширений браузера, компрометации устройства, XSS в самом приложении или доступа к открытой сессии.</p><p><strong>Публикация:</strong> для серверного размещения нужны HTTPS и HTTP security headers. CSP meta не обеспечивает frame-ancestors.</p><p><strong>Независимый аудит:</strong> не проводился. Не храните здесь данные, защита которых требует сертифицированной или аудированной системы.</p>`
        };
    }

    const footerLinks = document.querySelector('.legal-links');
    if (footerLinks && !footerLinks.querySelector('[data-security-link]')) {
        const link = document.createElement('a');
        link.href = '#security-center';
        link.textContent = window.AEON_LANG === 'en' ? 'Security center' : 'Центр безопасности';
        link.dataset.securityLink = 'true';
        footerLinks.appendChild(link);
    }

    window.addEventListener('hashchange', () => {
        requestAnimationFrame(() => requestAnimationFrame(applyCurrentStudio));
    });
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            updateSecurityDashboard();
            if (currentBlock) {
                drawAdvancedArt(document.getElementById('studio-preview-canvas'), currentBlock, true);
                const status = document.getElementById('studio-output-status');
                if (status) status.textContent = window.AEON_LANG === 'en' ? 'BASE ENGINE READY' : 'БАЗОВЫЙ ДВИЖОК ГОТОВ';
            }
        }, 120);
    });
    window.addEventListener('aeon:languagechange', updateSecurityDashboard);
    window.addEventListener('pageshow', updateSecurityDashboard);
    window.addEventListener('storage', updateSecurityDashboard);
})();
