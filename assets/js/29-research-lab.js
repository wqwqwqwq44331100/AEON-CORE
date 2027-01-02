(() => {
    const dialog=document.getElementById('aeon-toolbox-dialog');
    const tabs=dialog?.querySelector('.aeon-toolbox-tabs');
    const panels=dialog?.querySelector('.aeon-toolbox-content');
    if(!dialog||!tabs||!panels||dialog.querySelector('[data-tool-tab="research"]'))return;
    const storageKey='aeon_core_research_lab_v1';
    const language=()=>['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG:['en','uk'].includes(document.documentElement.lang)?document.documentElement.lang:'ru';
    const copy={
        ru:{
            tab:'ИССЛЕДОВАНИЯ',
            kicker:'AEON / ИССЛЕДОВАТЕЛЬСКАЯ ЛАБОРАТОРИЯ',
            title:'ЛАБОРАТОРИЯ ИССЛЕДОВАНИЙ',
            intro:'Создавайте исследовательские планы, матрицы методологии и карты литературного обзора. Формируйте структуру работы, исследовательские вопросы и последовательность анализа.',
            topic:'ТЕМА ИССЛЕДОВАНИЯ',
            topicPlaceholder:'',
            goal:'ЦЕЛЬ ИССЛЕДОВАНИЯ',
            goalPlaceholder:'',
            method:'МЕТОДОЛОГИЧЕСКИЙ ПОДХОД',
            methods:[['qualitative','Качественный'],['quantitative','Количественный'],['mixed','Смешанный'],['design','Проектный и экспериментальный']],
            scope:'МАСШТАБ ИССЛЕДОВАНИЯ',
            scopes:[['focused','Узкая предметная область'],['comparative','Сравнительное исследование'],['longitudinal','Динамика во времени'],['exploratory','Разведочный анализ']],
            generate:'СОЗДАТЬ ИССЛЕДОВАТЕЛЬСКИЙ ПЛАН',
            matrix:'ПОСТРОИТЬ МАТРИЦУ МЕТОДОВ',
            review:'СОЗДАТЬ КАРТУ ЛИТЕРАТУРНОГО ОБЗОРА',
            random:'СЛУЧАЙНАЯ ТЕМА',
            copy:'КОПИРОВАТЬ',
            download:'СКАЧАТЬ TXT',
            clear:'ОЧИСТИТЬ',
            output:'РЕЗУЛЬТАТ ИССЛЕДОВАТЕЛЬСКОЙ ЛАБОРАТОРИИ',
            outputPlaceholder:'Выберите тип генерации и создайте исследовательский материал.',
            ready:'Лаборатория готова к работе.',
            generated:'Исследовательский материал создан локально.',
            copied:'Материал скопирован.',
            copyFailed:'Не удалось скопировать материал.',
            empty:'Сначала создайте исследовательский материал.',
            cleared:'Поля очищены.',
        },
        en:{
            tab:'RESEARCH LAB',
            kicker:'AEON / RESEARCH LABORATORY',
            title:'RESEARCH LABORATORY',
            intro:'Build research plans, methodology matrices, and literature-review maps. Organize project structure, research questions, and analysis workflows.',
            topic:'RESEARCH TOPIC',
            topicPlaceholder:'',
            goal:'RESEARCH OBJECTIVE',
            goalPlaceholder:'',
            method:'METHODOLOGICAL APPROACH',
            methods:[['qualitative','Qualitative'],['quantitative','Quantitative'],['mixed','Mixed methods'],['design','Design and experimental']],
            scope:'RESEARCH SCOPE',
            scopes:[['focused','Focused subject area'],['comparative','Comparative study'],['longitudinal','Change over time'],['exploratory','Exploratory analysis']],
            generate:'BUILD RESEARCH PLAN',
            matrix:'BUILD METHOD MATRIX',
            review:'BUILD LITERATURE REVIEW MAP',
            random:'RANDOM TOPIC',
            copy:'COPY',
            download:'DOWNLOAD TXT',
            clear:'CLEAR',
            output:'RESEARCH LAB OUTPUT',
            outputPlaceholder:'Choose a generation type to create a research document.',
            ready:'The laboratory is ready.',
            generated:'Research material generated locally.',
            copied:'Material copied.',
            copyFailed:'Could not copy the material.',
            empty:'Generate research material first.',
            cleared:'Fields cleared.',
        },
        uk:{
            tab:'ДОСЛІДЖЕННЯ',
            kicker:'AEON / ДОСЛІДНИЦЬКА ЛАБОРАТОРІЯ',
            title:'ДОСЛІДНИЦЬКА ЛАБОРАТОРІЯ',
            intro:'Створюйте дослідницькі плани, матриці методології та мапи огляду літератури. Формуйте структуру роботи, дослідницькі запитання й послідовність аналізу.',
            topic:'ТЕМА ДОСЛІДЖЕННЯ',
            topicPlaceholder:'',
            goal:'МЕТА ДОСЛІДЖЕННЯ',
            goalPlaceholder:'',
            method:'МЕТОДОЛОГІЧНИЙ ПІДХІД',
            methods:[['qualitative','Якісний'],['quantitative','Кількісний'],['mixed','Змішаний'],['design','Проєктний та експериментальний']],
            scope:'МАСШТАБ ДОСЛІДЖЕННЯ',
            scopes:[['focused','Вузька предметна галузь'],['comparative','Порівняльне дослідження'],['longitudinal','Зміни в часі'],['exploratory','Розвідувальний аналіз']],
            generate:'СТВОРИТИ ПЛАН ДОСЛІДЖЕННЯ',
            matrix:'ПОБУДУВАТИ МАТРИЦЮ МЕТОДІВ',
            review:'СТВОРИТИ КАРТУ ОГЛЯДУ ЛІТЕРАТУРИ',
            random:'ВИПАДКОВА ТЕМА',
            copy:'КОПІЮВАТИ',
            download:'ЗАВАНТАЖИТИ TXT',
            clear:'ОЧИСТИТИ',
            output:'РЕЗУЛЬТАТ ДОСЛІДНИЦЬКОЇ ЛАБОРАТОРІЇ',
            outputPlaceholder:'Оберіть тип генерації та створіть дослідницький матеріал.',
            ready:'Лабораторія готова до роботи.',
            generated:'Дослідницький матеріал створено локально.',
            copied:'Матеріал скопійовано.',
            copyFailed:'Не вдалося скопіювати матеріал.',
            empty:'Спочатку створіть дослідницький матеріал.',
            cleared:'Поля очищено.',
        }
    };
    const button=document.createElement('button');
    button.type='button';
    button.className='aeon-toolbox-tab aeon-feature-tab';
    button.id='aeon-research-tab';
    button.dataset.toolTab='research';
    button.setAttribute('role','tab');
    button.setAttribute('aria-selected','false');
    tabs.append(button);
    const panel=document.createElement('section');
    panel.className='aeon-toolbox-panel aeon-feature-panel aeon-research-panel';
    panel.id='aeon-research-panel';
    panel.dataset.toolPanel='research';
    panel.hidden=true;
    panel.innerHTML='<div class="aeon-feature-heading"><span class="aeon-toolbox-kicker" id="aeon-research-kicker"></span><h3 id="aeon-research-title"></h3><p id="aeon-research-intro"></p></div><div class="aeon-feature-grid"><div class="aeon-feature-fields"><label for="aeon-research-topic" id="aeon-research-topic-label"></label><input id="aeon-research-topic" maxlength="240"><label for="aeon-research-goal" id="aeon-research-goal-label"></label><textarea id="aeon-research-goal" rows="3" maxlength="1200"></textarea><label for="aeon-research-method" id="aeon-research-method-label"></label><select id="aeon-research-method"></select><label for="aeon-research-scope" id="aeon-research-scope-label"></label><select id="aeon-research-scope"></select><div class="aeon-feature-actions"><button type="button" class="primary" data-research-build="brief" id="aeon-research-generate"></button><button type="button" data-research-build="matrix" id="aeon-research-matrix"></button><button type="button" data-research-build="review" id="aeon-research-review"></button><button type="button" id="aeon-research-random"></button></div></div><div class="aeon-feature-output"><label for="aeon-research-output" id="aeon-research-output-label"></label><textarea id="aeon-research-output" rows="19" maxlength="180000" spellcheck="true"></textarea><div class="aeon-feature-actions"><button type="button" data-research-action="copy" id="aeon-research-copy"></button><button type="button" data-research-action="download" id="aeon-research-download"></button><button type="button" data-research-action="clear" id="aeon-research-clear"></button></div><div class="aeon-feature-status" id="aeon-research-status" role="status" aria-live="polite"></div></div></div>';
    panels.append(panel);
    const get=id=>document.getElementById(id);
    const topic=get('aeon-research-topic');
    const goal=get('aeon-research-goal');
    const method=get('aeon-research-method');
    const scope=get('aeon-research-scope');
    const output=get('aeon-research-output');
    const status=get('aeon-research-status');
    const words={
        qualitative:{
            ru:'Интервью, наблюдения, анализ документов и тематическое кодирование помогают раскрыть мотивы и контекст. Определите критерии отбора участников и процедуру сопоставления интерпретаций.',
            en:'Interviews, observations, document analysis, and thematic coding can reveal motives and context. Define participant selection criteria and a procedure for comparing interpretations.',
            uk:'Інтерв’ю, спостереження, аналіз документів і тематичне кодування допомагають розкрити мотиви та контекст. Визначте критерії добору учасників і процедуру зіставлення інтерпретацій.'
        },
        quantitative:{
            ru:'Операционализируйте переменные, определите измерительную шкалу, объём выборки и статистический метод. Заранее укажите критерии исключения и обработку пропущенных значений.',
            en:'Operationalize variables, define measurement scales, sample size, and statistical methods. State exclusion criteria and missing-data handling in advance.',
            uk:'Операціоналізуйте змінні, визначте шкалу вимірювання, обсяг вибірки та статистичний метод. Заздалегідь зазначте критерії виключення й спосіб обробки пропущених значень.'
        },
        mixed:{
            ru:'Объедините количественный этап для выявления закономерностей с качественным этапом для объяснения механизмов. Укажите порядок этапов и способ объединения результатов.',
            en:'Combine a quantitative phase to identify patterns with a qualitative phase to explain mechanisms. State the phase order and how the findings will be integrated.',
            uk:'Поєднайте кількісний етап для виявлення закономірностей із якісним етапом для пояснення механізмів. Укажіть послідовність етапів і спосіб об’єднання результатів.'
        },
        design:{
            ru:'Опишите прототип или вмешательство, исходную точку, контрольные условия, критерии приёмки и цикл итераций. Отделите техническую проверку от оценки воздействия на участников.',
            en:'Describe the prototype or intervention, baseline, control conditions, acceptance criteria, and iteration cycle. Separate technical validation from assessment of participant impact.',
            uk:'Опишіть прототип або втручання, початковий стан, контрольні умови, критерії приймання та цикл ітерацій. Відокремте технічну перевірку від оцінювання впливу на учасників.'
        }
    };
    const titles={
        ru:['Постановка задачи','Теоретическая рамка','Метод и процедура','Материалы и данные','План анализа','Качество и воспроизводимость','Этика и защита участников','Ограничения и риски','Ожидаемые результаты','Этапы и контрольные точки'],
        en:['Problem statement','Theoretical framework','Method and procedure','Materials and data','Analysis plan','Quality and reproducibility','Ethics and participant protection','Limitations and risks','Expected outputs','Stages and checkpoints'],
        uk:['Постановка проблеми','Теоретичні засади','Метод і процедура','Матеріали та дані','План аналізу','Якість і відтворюваність','Етика та захист учасників','Обмеження й ризики','Очікувані результати','Етапи та контрольні точки']
    };
    const randomTopics={
        ru:['Влияние интерфейсов на концентрацию внимания','Доступность цифровых образовательных материалов','Устойчивость городских общественных пространств','Принятие решений в условиях информационной перегрузки','Визуальная грамотность в интерактивной среде'],
        en:['How interfaces influence attention','Accessibility of digital learning materials','Resilience of urban public spaces','Decision-making under information overload','Visual literacy in interactive environments'],
        uk:['Вплив інтерфейсів на концентрацію уваги','Доступність цифрових навчальних матеріалів','Стійкість міських громадських просторів','Ухвалення рішень за умов інформаційного перевантаження','Візуальна грамотність в інтерактивному середовищі']
    };
    const current=()=>copy[language()];
    let generatedOutput='';
    let lastMode='';
    const save=()=>{
        try{localStorage.setItem(storageKey,JSON.stringify({topic:topic.value.slice(0,240),goal:goal.value.slice(0,1200),method:method.value,scope:scope.value,output:output.value.slice(0,180000),generatedMode:generatedOutput&&output.value===generatedOutput?lastMode:''}));}
        catch(error){status.textContent=language()==='en'?'Draft could not be saved in this browser.':language()==='uk'?'Не вдалося зберегти чернетку в цьому браузері.':'Не удалось сохранить черновик в этом браузере.';}
    };
    const setOptions=(select,items,selected)=>{
        const currentValue=selected||select.value;
        select.replaceChildren();
        items.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option);});
        select.value=items.some(item=>item[0]===currentValue)?currentValue:items[0][0];
    };
    const render=()=>{
        const l=current(),lang=language();
        button.textContent=l.tab;
        get('aeon-research-kicker').textContent=l.kicker;
        get('aeon-research-title').textContent=l.title;
        get('aeon-research-intro').textContent=l.intro;
        get('aeon-research-topic-label').textContent=l.topic;
        topic.placeholder=l.topicPlaceholder;
        get('aeon-research-goal-label').textContent=l.goal;
        goal.placeholder=l.goalPlaceholder;
        get('aeon-research-method-label').textContent=l.method;
        get('aeon-research-scope-label').textContent=l.scope;
        get('aeon-research-generate').textContent=l.generate;
        get('aeon-research-matrix').textContent=l.matrix;
        get('aeon-research-review').textContent=l.review;
        get('aeon-research-random').textContent=l.random;
        get('aeon-research-output-label').textContent=l.output;
        output.placeholder=l.outputPlaceholder;
        get('aeon-research-copy').textContent=l.copy;
        get('aeon-research-download').textContent=l.download;
        get('aeon-research-clear').textContent=l.clear;
        setOptions(method,l.methods,method.value||'qualitative');
        setOptions(scope,l.scopes,scope.value||'focused');
        if(!status.textContent)status.textContent=l.ready;
    };
    const clean=value=>value.trim().replace(/\s+/g,' ').slice(0,1200);

    const build=(mode)=>{
        const lang=language(),l=current();
        const subject=clean(topic.value)||({
            ru:'Исследование выбранной темы',
            en:'A study of a selected topic',
            uk:'Дослідження вибраної теми'
        }[lang]);
        const objective=clean(goal.value)||({
            ru:'Выявить основные механизмы, условия и измеримые результаты, связанные с темой.',
            en:'Identify the main mechanisms, conditions, and measurable outcomes related to the topic.',
            uk:'Визначити основні механізми, умови та вимірювані результати, пов’язані з темою.'
        }[lang]);
        const approach=words[method.value][lang];
        const locale={
            ru:{
                title:{brief:'ПАСПОРТ ИССЛЕДОВАНИЯ',matrix:'МАТРИЦА МЕТОДОВ И ИЗМЕРЕНИЙ',review:'КАРТА ЛИТЕРАТУРНОГО ОБЗОРА'},
                question:'Исследовательский вопрос',questionBody:'Каким образом и при каких условиях тема «'+subject+'» связана с поставленной целью?',
                objective:'Цель и границы',hypothesis:'Рабочая гипотеза',hypothesisBody:'Изменение выбранных условий может быть связано с измеримым изменением целевого результата. Это проверяемое предположение, а не установленный факт.',
                concepts:'Понятия и переменные',conceptsBody:'Определите центральное понятие, наблюдаемые индикаторы, независимые факторы, зависимые результаты и возможные смешивающие переменные. Укажите способ измерения или кодирования каждого элемента.',
                methodology:'Методология',sampling:'Выборка и материалы',samplingBody:'Определите генеральную совокупность, критерии включения и исключения, логику отбора, источники данных, версии инструментов и порядок ведения записей.',
                analysis:'Стратегия анализа',analysisBody:'Опишите очистку данных, кодирование или статистические тесты, критерии сравнения, представление неопределённости и работу с противоречивыми наблюдениями.',
                quality:'Контроль качества',qualityBody:'Заранее задайте индикаторы, фиксируйте отклонения, сохраняйте воспроизводимый ход анализа и отделяйте поисковые результаты от подтверждающих тестов.',
                ethics:'Этика и меры защиты',ethicsBody:'Проверьте информированное согласие, минимизацию данных, конфиденциальность, доступность, риск вреда и возможность отказаться от участия.',
                limits:'Ограничения и результаты',limitsBody:'Укажите, что дизайн не позволяет доказать, какие допущения остаются неопределёнными и какие результаты будут подготовлены: набор данных, анализ, отчёт или прототип.',
                selectedMethod:'Выбранный метод',unit:'Единица анализа',unitBody:'Определите, является ли единицей анализа человек, команда, документ, событие, система или временной интервал.',
                collection:'Сбор данных',collectionBody:'Укажите инструмент, основу выборки, график сбора, метаданные и проверки качества.',
                variables:'Переменные и индикаторы',variablesBody:'Независимый фактор: рассматриваемое условие или воздействие.\nЗависимый результат: измеряемый показатель.\nКонтрольные переменные: альтернативные влияния, которые необходимо учитывать.\nОперациональное определение: точное правило измерения каждого понятия.',
                procedure:'Процедура анализа',procedureBody:'Определите преобразования, правила кодирования, группы сравнения, обработку пропусков и критерии интерпретации значимых различий.',
                validity:'Угрозы достоверности',validityBody:'Необходимо явно отслеживать смещение отбора, ошибки измерения, смешивающие факторы, влияние наблюдателя, малую выборку и изменение контекста.',
                central:'Центральный вопрос обзора',centralBody:'Что известно по теме «'+subject+'», в чём сходятся результаты и какие вопросы остаются дискуссионными?',
                groups:'Группы поисковых понятий',groupsBody:'Основное понятие: '+subject+'\nТермины механизмов: причины, пути воздействия, посредники и эффекты.\nКонтекстные термины: группа, регион, период и условия.\nТермины методов: измерение, сравнение, оценка и воспроизведение.',
                inclusion:'Правила включения и исключения',inclusionBody:'До отбора задайте период публикации, язык, популяцию, методы, тип документа, релевантность и минимальные требования к качеству описания.',
                extraction:'Таблица извлечения данных',extractionBody:'Для каждого источника фиксируйте вопрос, дизайн, выборку, измерения, основной результат, неопределённость, ограничения, финансирование и конфликт интересов.',
                synthesis:'Тематический синтез',synthesisBody:'Группируйте свидетельства по механизмам, контекстам, методам и результатам. Сопоставляйте сходства и различия, а не просто перечисляйте публикации.',
                gaps:'Пробелы в исследованиях',gapsBody:'Ищите недостаточно представленные группы, короткие периоды наблюдения, несогласованные измерения, отсутствие повторений и необъяснённые противоречия.',
                verification:'Проверка и обобщение',verificationBody:'Отдавайте приоритет первичным исследованиям и официальным наборам данных, проверяйте библиографию и методы, отделяйте утверждение источника от собственной интерпретации. Генератор не ищет и не проверяет публикации.',
                scope:{focused:'Ограничьте работу одним явлением, контекстом и чётко заданной группой или единицей анализа.',comparative:'Сопоставьте не менее двух случаев по одинаковым критериям и объясните, почему сравнение корректно.',longitudinal:'Зафиксируйте временные точки, стабильные показатели и возможные внешние изменения.',exploratory:'Сначала уточните карту понятий и неопределённости; не делайте широких выводов по ограниченным наблюдениям.'}
            },
            en:{
                title:{brief:'RESEARCH DESIGN BRIEF',matrix:'METHOD AND MEASUREMENT MATRIX',review:'LITERATURE REVIEW MAP'},
                question:'Research question',questionBody:'How and under what conditions does “'+subject+'” relate to the stated objective?',
                objective:'Objective and scope',hypothesis:'Working hypothesis',hypothesisBody:'A clearly defined change in the selected conditions may be associated with a measurable difference in the target outcome. Treat this as a proposition to test, not an established fact.',
                concepts:'Concepts and variables',conceptsBody:'Define the central concept, observable indicators, independent factors, dependent outcomes, and relevant confounders. State how each item will be measured or coded.',
                methodology:'Methodology',sampling:'Sampling and materials',samplingBody:'Specify the population, inclusion and exclusion criteria, sampling logic, data sources, instrument versions, and record-keeping procedure.',
                analysis:'Analysis strategy',analysisBody:'Describe data cleaning, coding or statistical tests, comparison criteria, uncertainty reporting, and a plan for contradictory observations.',
                quality:'Quality controls',qualityBody:'Predefine indicators, record deviations, retain a reproducible analysis trail, and separate exploratory findings from confirmatory tests.',
                ethics:'Ethics and safeguards',ethicsBody:'Check informed consent, data minimization, privacy, accessibility, risk of harm, and the ability to withdraw where participants are involved.',
                limits:'Limitations and expected outputs',limitsBody:'State what the design cannot establish, which assumptions remain uncertain, and what deliverables will be produced: dataset, analysis, report, or prototype.',
                selectedMethod:'Selected method',unit:'Unit of analysis',unitBody:'Define whether the unit is a person, team, document, event, system, or time interval.',
                collection:'Data collection',collectionBody:'Specify the instrument, sampling frame, collection schedule, metadata, and quality checks.',
                variables:'Variables and indicators',variablesBody:'Independent factor: the condition or exposure being examined.\nDependent outcome: the result to be measured.\nControl variables: alternative influences to record.\nOperational definition: the exact rule used to measure each concept.',
                procedure:'Analysis procedure',procedureBody:'Define transformations, coding rules, comparison groups, treatment of missing values, and the threshold for interpreting meaningful differences.',
                validity:'Threats to validity',validityBody:'Selection bias, measurement error, confounding, observer effects, small samples, and context changes should be tracked explicitly.',
                central:'Central review question',centralBody:'What is known about “'+subject+'”, where do findings converge, and which questions remain contested?',
                groups:'Search concept groups',groupsBody:'Core concept: '+subject+'\nMechanism terms: causes, pathways, mediators, and effects.\nContext terms: population, location, period, and setting.\nMethod terms: measurement, comparison, evaluation, and replication.',
                inclusion:'Inclusion and exclusion rules',inclusionBody:'Define publication period, language, population, methods, document type, relevance, and minimum reporting quality before screening.',
                extraction:'Evidence extraction table',extractionBody:'For each source record: question, design, sample, measures, main result, uncertainty, limitations, funding, and conflicts of interest.',
                synthesis:'Thematic synthesis',synthesisBody:'Group evidence by mechanisms, contexts, methods, and outcomes. Compare similarities and differences rather than listing papers one by one.',
                gaps:'Research gaps',gapsBody:'Look for underrepresented groups, short follow-up periods, inconsistent measures, missing replications, and unexplained contradictory findings.',
                verification:'Verification and synthesis',verificationBody:'Prioritize primary studies and official datasets, verify bibliographic details, assess methods, and distinguish a source claim from your interpretation. This generator does not retrieve or verify publications.',
                scope:{focused:'Limit the work to one phenomenon, context, and clearly defined group or unit of analysis.',comparative:'Compare at least two cases using shared criteria and explain why the comparison is valid.',longitudinal:'Define time points, stable indicators, and possible external changes.',exploratory:'First map concepts and uncertainty; do not draw broad conclusions from limited observations.'}
            },
            uk:{
                title:{brief:'ПАСПОРТ ДОСЛІДЖЕННЯ',matrix:'МАТРИЦЯ МЕТОДІВ І ВИМІРЮВАНЬ',review:'МАПА ОГЛЯДУ ЛІТЕРАТУРИ'},
                question:'Дослідницьке запитання',questionBody:'Як і за яких умов тема «'+subject+'» пов’язана з визначеною метою?',
                objective:'Мета та межі',hypothesis:'Робоча гіпотеза',hypothesisBody:'Зміна вибраних умов може бути пов’язана з вимірюваною зміною цільового результату. Розглядайте це як припущення для перевірки, а не як установлений факт.',
                concepts:'Поняття та змінні',conceptsBody:'Визначте центральне поняття, спостережувані показники, незалежні чинники, залежні результати та можливі змішувальні змінні. Укажіть спосіб вимірювання або кодування кожного елемента.',
                methodology:'Методологія',sampling:'Вибірка та матеріали',samplingBody:'Визначте генеральну сукупність, критерії залучення й виключення, логіку добору, джерела даних, версії інструментів і порядок ведення записів.',
                analysis:'Стратегія аналізу',analysisBody:'Опишіть очищення даних, кодування або статистичні тести, критерії порівняння, подання невизначеності та спосіб роботи із суперечливими спостереженнями.',
                quality:'Контроль якості',qualityBody:'Заздалегідь визначте показники, фіксуйте відхилення, зберігайте відтворюваний перебіг аналізу й відокремлюйте пошукові результати від підтверджувальних тестів.',
                ethics:'Етика та заходи захисту',ethicsBody:'Перевірте інформовану згоду, мінімізацію даних, конфіденційність, доступність, ризик шкоди та можливість відмовитися від участі.',
                limits:'Обмеження й очікувані результати',limitsBody:'Зазначте, чого цей дизайн не дає змоги встановити, які припущення залишаються невизначеними та які результати буде підготовлено: набір даних, аналіз, звіт або прототип.',
                selectedMethod:'Обраний метод',unit:'Одиниця аналізу',unitBody:'Визначте, чи є одиницею аналізу людина, команда, документ, подія, система або часовий інтервал.',
                collection:'Збирання даних',collectionBody:'Укажіть інструмент, основу вибірки, графік збирання, метадані та перевірки якості.',
                variables:'Змінні та показники',variablesBody:'Незалежний чинник: умова або вплив, що розглядається.\nЗалежний результат: показник, який потрібно виміряти.\nКонтрольні змінні: альтернативні впливи, які слід зафіксувати.\nОпераційне визначення: точне правило вимірювання кожного поняття.',
                procedure:'Процедура аналізу',procedureBody:'Визначте перетворення даних, правила кодування, групи порівняння, обробку пропущених значень і поріг інтерпретації змістовних відмінностей.',
                validity:'Загрози валідності',validityBody:'Потрібно явно відстежувати зміщення добору, помилки вимірювання, змішувальні чинники, вплив спостерігача, малу вибірку та зміни контексту.',
                central:'Центральне запитання огляду',centralBody:'Що відомо про тему «'+subject+'», у чому збігаються результати та які питання залишаються дискусійними?',
                groups:'Групи пошукових понять',groupsBody:'Основне поняття: '+subject+'\nТерміни механізмів: причини, шляхи впливу, посередники та ефекти.\nКонтекстні терміни: група, місце, період та умови.\nТерміни методів: вимірювання, порівняння, оцінювання та відтворення.',
                inclusion:'Критерії залучення та виключення',inclusionBody:'До початку відбору визначте період публікацій, мову, популяцію, методи, тип документа, релевантність і мінімальні вимоги до якості опису.',
                extraction:'Таблиця вилучення даних',extractionBody:'Для кожного джерела фіксуйте запитання, дизайн, вибірку, вимірювання, основний результат, невизначеність, обмеження, фінансування та конфлікти інтересів.',
                synthesis:'Тематичний синтез',synthesisBody:'Групуйте свідчення за механізмами, контекстами, методами та результатами. Порівнюйте подібності й відмінності, а не просто перелічуйте публікації.',
                gaps:'Прогалини в дослідженнях',gapsBody:'Шукайте недостатньо представлені групи, короткі періоди спостереження, неузгоджені вимірювання, відсутність повторних досліджень і непояснені суперечливі результати.',
                verification:'Перевірка та узагальнення',verificationBody:'Надавайте перевагу первинним дослідженням і офіційним наборам даних, перевіряйте бібліографічні відомості й методи, відокремлюйте твердження джерела від власної інтерпретації. Цей генератор не шукає й не перевіряє публікації.',
                scope:{focused:'Обмежте роботу одним явищем, контекстом і чітко визначеною групою або одиницею аналізу.',comparative:'Порівняйте щонайменше два випадки за однаковими критеріями та поясніть коректність порівняння.',longitudinal:'Визначте часові точки, сталі показники та можливі зовнішні зміни.',exploratory:'Спочатку окресліть поняття й невизначеність; не робіть широких висновків з обмежених спостережень.'}
            }
        }[lang];
        const scopeText=locale.scope[scope.value];
        const section=(title,body)=>title+'\n'+body;
        let sections=[];
        if(mode==='brief'){
            sections=[
                section('01 · '+locale.question,locale.questionBody),
                section('02 · '+locale.objective,objective+'\n'+scopeText),
                section('03 · '+locale.hypothesis,locale.hypothesisBody),
                section('04 · '+locale.concepts,locale.conceptsBody),
                section('05 · '+locale.methodology,approach),
                section('06 · '+locale.sampling,locale.samplingBody),
                section('07 · '+locale.analysis,locale.analysisBody),
                section('08 · '+locale.quality,locale.qualityBody),
                section('09 · '+locale.ethics,locale.ethicsBody),
                section('10 · '+locale.limits,locale.limitsBody)
            ];
        }else if(mode==='matrix'){
            sections=[
                section(locale.objective,objective),
                section(locale.selectedMethod,approach),
                section(locale.unit,locale.unitBody),
                section(locale.collection,locale.collectionBody),
                section(locale.variables,locale.variablesBody),
                section(locale.procedure,locale.procedureBody),
                section(locale.validity,locale.validityBody)
            ];
        }else{
            sections=[
                section(locale.central,locale.centralBody),
                section(locale.groups,locale.groupsBody),
                section(locale.inclusion,locale.inclusionBody),
                section(locale.extraction,locale.extractionBody),
                section(locale.synthesis,locale.synthesisBody),
                section(locale.gaps,locale.gapsBody),
                section(locale.verification,locale.verificationBody)
            ];
        }
        output.value=[locale.title[mode],subject,'',...sections].join('\n\n');
        lastMode=mode;
        generatedOutput=output.value;
        status.textContent=l.generated;
        save();
    };
    const copyText=async()=>{
        if(!output.value.trim()){status.textContent=current().empty;return;}
        try{await navigator.clipboard.writeText(output.value);status.textContent=current().copied;}
        catch(error){
            output.focus();output.select();
            const ok=document.execCommand('copy');
            status.textContent=ok?current().copied:current().copyFailed;
        }
    };
    const download=()=>{
        if(!output.value.trim()){status.textContent=current().empty;return;}
        const blob=new Blob([output.value],{type:'text/plain;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const link=document.createElement('a');
        link.href=url;link.download='AEON_CORE_RESEARCH_LAB.txt';
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    const restore=()=>{
        try{
            const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
            if(saved&&typeof saved==='object'){
                if(typeof saved.topic==='string')topic.value=saved.topic.slice(0,240);
                if(typeof saved.goal==='string')goal.value=saved.goal.slice(0,1200);
                if(typeof saved.method==='string')method.value=saved.method;
                if(typeof saved.scope==='string')scope.value=saved.scope;
                if(typeof saved.output==='string')output.value=saved.output.slice(0,180000);
                if(['brief','matrix','review'].includes(saved.generatedMode)){lastMode=saved.generatedMode;generatedOutput=output.value;}
            }
        }catch(error){}
    };
    topic.addEventListener('input',save);
    goal.addEventListener('input',save);
    method.addEventListener('change',save);
    scope.addEventListener('change',save);
    output.addEventListener('input',()=>{if(output.value!==generatedOutput)generatedOutput='';save();});
    panel.querySelectorAll('[data-research-build]').forEach(control=>control.addEventListener('click',()=>build(control.dataset.researchBuild)));
    get('aeon-research-random').addEventListener('click',()=>{
        const list=randomTopics[language()];
        topic.value=list[Math.floor(Math.random()*list.length)];
        goal.value=language()==='en'?'Compare the main mechanisms and identify the conditions that change the outcome.':language()==='uk'?'Порівняти основні механізми та визначити умови, що змінюють результат.':'Сопоставить основные механизмы и определить условия, меняющие результат.';
        save();
    });
    get('aeon-research-copy').addEventListener('click',copyText);
    get('aeon-research-download').addEventListener('click',download);
    get('aeon-research-clear').addEventListener('click',()=>{
        topic.value='';goal.value='';output.value='';status.textContent=current().cleared;save();topic.focus();
    });
    render();
    restore();
    window.addEventListener('aeon:languagechange',()=>{
        const regenerate=Boolean(generatedOutput&&output.value===generatedOutput&&lastMode);
        render();
        if(regenerate)build(lastMode);
        else status.textContent=current().ready;
    });
})();