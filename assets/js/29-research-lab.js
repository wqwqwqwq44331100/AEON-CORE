(() => {
    const dialog=document.getElementById('aeon-toolbox-dialog');
    const tabs=dialog?.querySelector('.aeon-toolbox-tabs');
    const panels=dialog?.querySelector('.aeon-toolbox-content');
    if(!dialog||!tabs||!panels||dialog.querySelector('[data-tool-tab="research"]'))return;
    const storageKey='aeon_core_research_lab_v1';
    const language=()=>window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru';
    const copy={
        ru:{
            tab:'ИССЛЕДОВАНИЯ',
            kicker:'AEON / ИССЛЕДОВАТЕЛЬСКАЯ ЛАБОРАТОРИЯ',
            title:'ЛАБОРАТОРИЯ ИССЛЕДОВАНИЙ',
            intro:'Создавайте исследовательские планы, методологические матрицы и карты обзора литературы. Генерация выполняется локально и не выдаёт шаблон за проведённое исследование.',
            topic:'ТЕМА ИССЛЕДОВАНИЯ',
            topicPlaceholder:'Например: влияние цифровой среды на учебную мотивацию',
            goal:'ЦЕЛЬ ИССЛЕДОВАНИЯ',
            goalPlaceholder:'Что именно требуется выяснить или сравнить?',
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
            note:'Генератор создаёт структуру и рабочие гипотезы. Он не ищет источники, не собирает данные и не подтверждает достоверность выводов.'
        },
        en:{
            tab:'RESEARCH LAB',
            kicker:'AEON / RESEARCH LABORATORY',
            title:'RESEARCH LABORATORY',
            intro:'Build research plans, methodology matrices, and literature-review maps. Generation runs locally and does not present a template as completed research.',
            topic:'RESEARCH TOPIC',
            topicPlaceholder:'For example: how digital environments influence learning motivation',
            goal:'RESEARCH OBJECTIVE',
            goalPlaceholder:'What exactly should be investigated or compared?',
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
            note:'This generator creates a structure and working hypotheses. It does not search for sources, collect data, or verify conclusions.'
        },
        uk:{
            tab:'ДОСЛІДЖЕННЯ',
            kicker:'AEON / ДОСЛІДНИЦЬКА ЛАБОРАТОРІЯ',
            title:'ДОСЛІДНИЦЬКА ЛАБОРАТОРІЯ',
            intro:'Створюйте плани досліджень, методологічні матриці та карти огляду літератури. Генерація відбувається локально й не видає шаблон за завершене дослідження.',
            topic:'ТЕМА ДОСЛІДЖЕННЯ',
            topicPlaceholder:'Наприклад: вплив цифрового середовища на навчальну мотивацію',
            goal:'МЕТА ДОСЛІДЖЕННЯ',
            goalPlaceholder:'Що саме потрібно з’ясувати або порівняти?',
            method:'МЕТОДОЛОГІЧНИЙ ПІДХІД',
            methods:[['qualitative','Якісний'],['quantitative','Кількісний'],['mixed','Змішаний'],['design','Проєктний та експериментальний']],
            scope:'МАСШТАБ ДОСЛІДЖЕННЯ',
            scopes:[['focused','Вузька предметна область'],['comparative','Порівняльне дослідження'],['longitudinal','Зміни в часі'],['exploratory','Розвідувальний аналіз']],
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
            note:'Генератор створює структуру та робочі гіпотези. Він не шукає джерела, не збирає дані й не перевіряє висновки.'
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
    panel.innerHTML='<div class="aeon-feature-heading"><span class="aeon-toolbox-kicker" id="aeon-research-kicker"></span><h3 id="aeon-research-title"></h3><p id="aeon-research-intro"></p></div><div class="aeon-feature-grid"><div class="aeon-feature-fields"><label for="aeon-research-topic" id="aeon-research-topic-label"></label><input id="aeon-research-topic" maxlength="240"><label for="aeon-research-goal" id="aeon-research-goal-label"></label><textarea id="aeon-research-goal" rows="3" maxlength="1200"></textarea><label for="aeon-research-method" id="aeon-research-method-label"></label><select id="aeon-research-method"></select><label for="aeon-research-scope" id="aeon-research-scope-label"></label><select id="aeon-research-scope"></select><div class="aeon-feature-actions"><button type="button" class="primary" data-research-build="brief" id="aeon-research-generate"></button><button type="button" data-research-build="matrix" id="aeon-research-matrix"></button><button type="button" data-research-build="review" id="aeon-research-review"></button><button type="button" id="aeon-research-random"></button></div></div><div class="aeon-feature-output"><label for="aeon-research-output" id="aeon-research-output-label"></label><textarea id="aeon-research-output" rows="19" maxlength="180000" spellcheck="true"></textarea><div class="aeon-feature-actions"><button type="button" data-research-action="copy" id="aeon-research-copy"></button><button type="button" data-research-action="download" id="aeon-research-download"></button><button type="button" data-research-action="clear" id="aeon-research-clear"></button></div><div class="aeon-feature-status" id="aeon-research-status" role="status" aria-live="polite"></div></div></div><p class="aeon-feature-note" id="aeon-research-note"></p>';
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
    const save=()=>{
        try{localStorage.setItem(storageKey,JSON.stringify({topic:topic.value.slice(0,240),goal:goal.value.slice(0,1200),method:method.value,scope:scope.value,output:output.value.slice(0,180000)}));}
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
        get('aeon-research-note').textContent=l.note;
        setOptions(method,l.methods,method.value||'qualitative');
        setOptions(scope,l.scopes,scope.value||'focused');
        if(!status.textContent)status.textContent=l.ready;
    };
    const clean=value=>value.trim().replace(/\s+/g,' ').slice(0,1200);
    const build=(mode)=>{
        const lang=language(),l=current(),subject=clean(topic.value)|| (lang==='en'?'A study of a selected topic':'Исследование выбранной темы');
        const objective=clean(goal.value)||(lang==='en'?'Identify the main mechanisms, conditions, and measurable outcomes related to the topic.':lang==='uk'?'Визначити основні механізми, умови та вимірювані результати, пов’язані з темою.':'Выявить основные механизмы, условия и измеримые результаты, связанные с темой.');
        const approach=words[method.value][lang];
        const scopeText={
            ru:{focused:'Ограничьте работу одним явлением, контекстом и чётко заданной группой или единицей анализа.',comparative:'Сопоставьте не менее двух случаев по одинаковым критериям и объясните, почему сравнение корректно.',longitudinal:'Зафиксируйте временные точки, стабильные показатели и возможные внешние изменения.',exploratory:'Сначала уточните карту понятий и неопределённости; не делайте широких выводов по ограниченным наблюдениям.'},
            en:{focused:'Limit the work to one phenomenon, context, and clearly defined group or unit of analysis.',comparative:'Compare at least two cases using shared criteria and explain why the comparison is valid.',longitudinal:'Define time points, stable indicators, and possible external changes.',exploratory:'First map concepts and uncertainty; do not draw broad conclusions from limited observations.'},
            uk:{focused:'Обмежте роботу одним явищем, контекстом і чітко визначеною групою або одиницею аналізу.',comparative:'Порівняйте щонайменше два випадки за однаковими критеріями та поясніть коректність порівняння.',longitudinal:'Визначте часові точки, сталі показники та можливі зовнішні зміни.',exploratory:'Спочатку окресліть поняття й невизначеність; не робіть широких висновків з обмежених спостережень.'}
        }[lang][scope.value];
        const section=(title,body)=>title+'\n'+body;
        let documentTitle='',sections=[];
        if(mode==='brief'){
            documentTitle=lang==='en'?'RESEARCH DESIGN BRIEF':lang==='uk'?'ПАСПОРТ ДОСЛІДЖЕННЯ':'ПАСПОРТ ИССЛЕДОВАНИЯ';
            const content=[
                ['01 · '+(lang==='en'?'Research question':'Исследовательский вопрос'),lang==='en'?'How and under what conditions does “'+subject+'” relate to the stated objective?':'Каким образом и при каких условиях тема «'+subject+'» связана с поставленной целью?'],
                ['02 · '+(lang==='en'?'Objective and scope':'Цель и границы'),objective+'\n'+scopeText],
                ['03 · '+(lang==='en'?'Working hypothesis':'Рабочая гипотеза'),lang==='en'?'A clearly defined change in the selected conditions may be associated with a measurable difference in the target outcome. Treat this as a proposition to test, not an established fact.':'Изменение выбранных условий может быть связано с измеримым изменением целевого результата. Это проверяемое предположение, а не установленный факт.'],
                ['04 · '+(lang==='en'?'Concepts and variables':'Понятия и переменные'),lang==='en'?'Define the central concept, observable indicators, independent factors, dependent outcomes, and relevant confounders. State how each item will be measured or coded.':'Определите центральное понятие, наблюдаемые индикаторы, независимые факторы, зависимые результаты и возможные смешивающие переменные. Укажите способ измерения или кодирования каждого элемента.'],
                ['05 · '+(lang==='en'?'Methodology':'Методология'),approach],
                ['06 · '+(lang==='en'?'Sampling and materials':'Выборка и материалы'),lang==='en'?'Specify the population, inclusion and exclusion criteria, sampling logic, data sources, instrument versions, and record-keeping procedure.':'Определите генеральную совокупность, критерии включения и исключения, логику отбора, источники данных, версии инструментов и порядок ведения записей.'],
                ['07 · '+(lang==='en'?'Analysis strategy':'Стратегия анализа'),lang==='en'?'Describe data cleaning, coding or statistical tests, comparison criteria, uncertainty reporting, and a plan for contradictory observations.':'Опишите очистку данных, кодирование или статистические тесты, критерии сравнения, представление неопределённости и работу с противоречивыми наблюдениями.'],
                ['08 · '+(lang==='en'?'Quality controls':'Контроль качества'),lang==='en'?'Predefine indicators, record deviations, retain a reproducible analysis trail, and separate exploratory findings from confirmatory tests.':'Заранее задайте индикаторы, фиксируйте отклонения, сохраняйте воспроизводимый ход анализа и отделяйте поисковые результаты от подтверждающих тестов.'],
                ['09 · '+(lang==='en'?'Ethics and safeguards':'Этика и меры защиты'),lang==='en'?'Check informed consent, data minimization, privacy, accessibility, risk of harm, and the ability to withdraw where participants are involved.':'Проверьте информированное согласие, минимизацию данных, конфиденциальность, доступность, риск вреда и возможность отказаться от участия.'],
                ['10 · '+(lang==='en'?'Limits and expected outputs':'Ограничения и результаты'),lang==='en'?'State what the design cannot establish, which assumptions remain uncertain, and what deliverables will be produced: dataset, analysis, report, or prototype.':'Укажите, что дизайн не позволяет доказать, какие допущения остаются неопределёнными и какие результаты будут подготовлены: набор данных, анализ, отчёт или прототип.']
            ];
            sections=content.map(item=>section(item[0],item[1]));
        }else if(mode==='matrix'){
            documentTitle=lang==='en'?'METHOD AND MEASUREMENT MATRIX':lang==='uk'?'МАТРИЦЯ МЕТОДІВ І ВИМІРЮВАНЬ':'МАТРИЦА МЕТОДОВ И ИЗМЕРЕНИЙ';
            sections=[
                section(lang==='en'?'Research objective':'Цель исследования',objective),
                section(lang==='en'?'Selected method':'Выбранный метод',approach),
                section(lang==='en'?'Unit of analysis':'Единица анализа',lang==='en'?'Define whether the unit is a person, team, document, event, system, or time interval.':'Определите, является ли единицей анализа человек, команда, документ, событие, система или временной интервал.'),
                section(lang==='en'?'Data collection':'Сбор данных',lang==='en'?'Specify the instrument, sampling frame, collection schedule, metadata, and quality checks.':'Укажите инструмент, основу выборки, график сбора, метаданные и проверки качества.'),
                section(lang==='en'?'Variables and indicators':'Переменные и индикаторы',lang==='en'?'Independent factor: the condition or exposure being examined.\nDependent outcome: the result to be measured.\nControl variables: alternative influences to record.\nOperational definition: the exact rule used to measure each concept.':'Независимый фактор: рассматриваемое условие или воздействие.\nЗависимый результат: измеряемый показатель.\nКонтрольные переменные: альтернативные влияния, которые необходимо учитывать.\nОперациональное определение: точное правило измерения каждого понятия.'),
                section(lang==='en'?'Analysis procedure':'Процедура анализа',lang==='en'?'Define transformations, coding rules, comparison groups, treatment of missing values, and the threshold for interpreting meaningful differences.':'Определите преобразования, правила кодирования, группы сравнения, обработку пропусков и критерии интерпретации значимых различий.'),
                section(lang==='en'?'Threats to validity':'Угрозы достоверности',lang==='en'?'Selection bias, measurement error, confounding, observer effects, small samples, and context changes should be tracked explicitly.':'Необходимо явно отслеживать смещение отбора, ошибки измерения, смешивающие факторы, влияние наблюдателя, малую выборку и изменение контекста.')
            ];
        }else{
            documentTitle=lang==='en'?'LITERATURE REVIEW MAP':lang==='uk'?'КАРТА ОГЛЯДУ ЛІТЕРАТУРИ':'КАРТА ЛИТЕРАТУРНОГО ОБЗОРА';
            sections=[
                section(lang==='en'?'Central review question':'Центральный вопрос обзора',lang==='en'?'What is known about “'+subject+'”, where do findings converge, and which questions remain contested?':'Что известно по теме «'+subject+'», в чём сходятся результаты и какие вопросы остаются дискуссионными?'),
                section(lang==='en'?'Search concept groups':'Группы поисковых понятий',lang==='en'?'Core concept: '+subject+'\nMechanism terms: causes, pathways, mediators, and effects.\nContext terms: population, location, period, and setting.\nMethod terms: measurement, comparison, evaluation, and replication.':'Основное понятие: '+subject+'\nТермины механизмов: причины, пути воздействия, посредники и эффекты.\nКонтекстные термины: группа, регион, период и условия.\nТермины методов: измерение, сравнение, оценка и воспроизведение.'),
                section(lang==='en'?'Inclusion and exclusion rules':'Правила включения и исключения',lang==='en'?'Define publication period, language, population, methods, document type, relevance, and minimum reporting quality before screening.':'До отбора задайте период публикации, язык, популяцию, методы, тип документа, релевантность и минимальные требования к качеству описания.'),
                section(lang==='en'?'Evidence extraction table':'Таблица извлечения данных',lang==='en'?'For each source record: question, design, sample, measures, main result, uncertainty, limitations, funding, and conflicts of interest.':'Для каждого источника фиксируйте вопрос, дизайн, выборку, измерения, основной результат, неопределённость, ограничения, финансирование и конфликт интересов.'),
                section(lang==='en'?'Thematic synthesis':'Тематический синтез',lang==='en'?'Group evidence by mechanisms, contexts, methods, and outcomes. Compare similarities and differences rather than listing papers one by one.':'Группируйте свидетельства по механизмам, контекстам, методам и результатам. Сопоставляйте сходства и различия, а не просто перечисляйте публикации.'),
                section(lang==='en'?'Research gaps':'Пробелы в исследованиях',lang==='en'?'Look for underrepresented groups, short follow-up periods, inconsistent measures, missing replications, and unexplained contradictory findings.':'Ищите недостаточно представленные группы, короткие периоды наблюдения, несогласованные измерения, отсутствие повторений и необъяснённые противоречия.'),
                section(lang==='en'?'Verification and synthesis':'Проверка и обобщение',lang==='en'?'Prioritize primary studies and official datasets, verify bibliographic details, assess methods, and distinguish a source claim from your interpretation. This generator does not retrieve or verify publications.':'Отдавайте приоритет первичным исследованиям и официальным наборам данных, проверяйте библиографию и методы, отделяйте утверждение источника от собственной интерпретации. Генератор не ищет и не проверяет публикации.')
            ];
        }
        output.value=[documentTitle,subject,'',...sections,'',l.note].join('\n\n');
        if(window.AEON_LANG==='uk'&&typeof window.AEON_TRANSLATE==='function')output.value=window.AEON_TRANSLATE(output.value,'uk');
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
            }
        }catch(error){}
    };
    topic.addEventListener('input',save);
    goal.addEventListener('input',save);
    method.addEventListener('change',save);
    scope.addEventListener('change',save);
    output.addEventListener('input',save);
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
    window.addEventListener('aeon:languagechange',render);
})();