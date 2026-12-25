(() => {
    const studio=document.getElementById('studio');
    const controls=studio?.querySelector('.studio-controls');
    const output=document.getElementById('studio-output');
    if(!studio||!controls||!output||document.getElementById('aeon-generation-context'))return;

    const storageKey='aeon_core_generation_options_v1';
    const defaults={context:'systems',audience:'general',genre:'essay',structure:'logical',perspective:'balanced',depth:3,summary:true,definitions:true,example:true,counter:true,stakeholders:true,scenarios:true,questions:true,risk:true,metrics:true,glossary:true,evidence:true,roadmap:false,action:false,checklist:true};
    const allowed={
        context:['systems','academic','social','technology','ethics','culture','future','personal','environment'],
        audience:['general','beginner','student','professional','research'],
        genre:['essay','research','guide','case','dialogue','brief'],
        structure:['logical','problem','comparison','sequence','steps'],
        perspective:['balanced','critical','comparative','strategic','educational','creative','ethical','systems']
    };
    const copy={
        ru:{
            title:'РАСШИРЕННЫЙ КОНТЕКСТ ГЕНЕРАЦИИ',
            intro:'Настройте контекст, аудиторию, формат, логику и глубину. Выбранные параметры сохраняются локально и включаются в результат.',
            context:'КОНТЕКСТ ИССЛЕДОВАНИЯ',
            contexts:[['systems','Системный анализ'],['academic','Академический'],['social','Общественный'],['technology','Технологический'],['ethics','Этика и ответственность'],['culture','Культура и история'],['future','Сценарии будущего'],['personal','Личный опыт'],['environment','Экология и среда']],
            audience:'АУДИТОРИЯ',
            audiences:[['general','Широкая аудитория'],['beginner','Начальный уровень'],['student','Учащийся и студент'],['professional','Практик и специалист'],['research','Исследователь']],
            genre:'ФОРМАТ',
            genres:[['essay','Развёрнутое эссе'],['research','План исследования'],['guide','Практическое руководство'],['case','Разбор ситуации'],['dialogue','Диалог позиций'],['brief','Краткая аналитическая записка']],
            structure:'ЛОГИКА ИЗЛОЖЕНИЯ',
            perspective:'ПЕРСПЕКТИВА АНАЛИЗА',
            perspectives:[['balanced','Сбалансированная'],['critical','Критическая'],['comparative','Сравнительная'],['strategic','Стратегическая'],['educational','Обучающая'],['creative','Творческая'],['ethical','Этическая'],['systems','Системная']],
            structures:[['logical','Тезис — аргументы — вывод'],['problem','Проблема — причины — решения'],['comparison','Сравнение подходов'],['sequence','Контекст — изменения — последствия'],['steps','Пошаговое объяснение']],
            depth:'ГЛУБИНА РАСКРЫТИЯ',
            levels:['Кратко','Умеренно','Подробно','Глубоко','Максимально'],
            summary:'Добавить краткое резюме',
            definitions:'Добавить рабочие определения',
            example:'Добавить иллюстративный пример',
            counter:'Добавить контраргумент и ответ',
            stakeholders:'Добавить анализ заинтересованных сторон',
            scenarios:'Добавить альтернативные сценарии',
            questions:'Добавить вопросы для размышления',
            risk:'Добавить карту рисков и ограничений',
            metrics:'Добавить критерии оценки',
            glossary:'Добавить мини-глоссарий',
            evidence:'Добавить план проверки источников',
            roadmap:'Добавить этапы реализации',
            action:'Добавить практический план',
            checklist:'Добавить список проверки',
            reset:'СБРОСИТЬ ПАРАМЕТРЫ',
            saved:'Параметры сохранены в этом браузере.',
            failed:'Не удалось сохранить параметры генерации.'
        },
        en:{
            title:'EXTENDED GENERATION CONTEXT',
            intro:'Configure context, audience, format, reasoning, and depth. Your choices are saved locally and included in generated content.',
            context:'RESEARCH CONTEXT',
            contexts:[['systems','Systems analysis'],['academic','Academic'],['social','Social'],['technology','Technology'],['ethics','Ethics and accountability'],['culture','Culture and history'],['future','Future scenarios'],['personal','Personal experience'],['environment','Ecology and environment']],
            audience:'AUDIENCE',
            audiences:[['general','General audience'],['beginner','Beginner level'],['student','Learner and student'],['professional','Practitioner and specialist'],['research','Researcher']],
            genre:'FORMAT',
            genres:[['essay','Extended essay'],['research','Research outline'],['guide','Practical guide'],['case','Situation analysis'],['dialogue','Dialogue of positions'],['brief','Analytical brief']],
            structure:'REASONING STRUCTURE',
            perspective:'ANALYSIS PERSPECTIVE',
            perspectives:[['balanced','Balanced'],['critical','Critical'],['comparative','Comparative'],['strategic','Strategic'],['educational','Educational'],['creative','Creative'],['ethical','Ethical'],['systems','Systems thinking']],
            structures:[['logical','Thesis — arguments — conclusion'],['problem','Problem — causes — solutions'],['comparison','Compare approaches'],['sequence','Context — change — consequences'],['steps','Step-by-step explanation']],
            depth:'ANALYSIS DEPTH',
            levels:['Brief','Moderate','Detailed','Deep','Maximum'],
            summary:'Add an executive summary',
            definitions:'Add working definitions',
            example:'Add an illustrative example',
            counter:'Add a counterargument and response',
            stakeholders:'Add a stakeholder analysis',
            scenarios:'Add alternative scenarios',
            questions:'Add reflection questions',
            risk:'Add a risk and limitations map',
            metrics:'Add evaluation criteria',
            glossary:'Add a mini glossary',
            evidence:'Add an evidence verification plan',
            roadmap:'Add implementation stages',
            action:'Add a practical action plan',
            checklist:'Add a verification checklist',
            reset:'RESET SETTINGS',
            saved:'Preferences are saved in this browser.',
            failed:'Could not save generation settings.'
        },
        uk:{
            title:'РОЗШИРЕНИЙ КОНТЕКСТ ГЕНЕРАЦІЇ',
            intro:'Налаштуйте контекст, аудиторію, формат, логіку та глибину. Обрані параметри зберігаються локально й додаються до результату.',
            context:'КОНТЕКСТ ДОСЛІДЖЕННЯ',
            contexts:[['systems','Системний аналіз'],['academic','Академічний'],['social','Суспільний'],['technology','Технологічний'],['ethics','Етика та відповідальність'],['culture','Культура й історія'],['future','Сценарії майбутнього'],['personal','Особистий досвід'],['environment','Екологія та довкілля']],
            audience:'АУДИТОРІЯ',
            audiences:[['general','Широка аудиторія'],['beginner','Початковий рівень'],['student','Учень або студент'],['professional','Практик і фахівець'],['research','Дослідник']],
            genre:'ФОРМАТ',
            genres:[['essay','Розгорнуте есе'],['research','План дослідження'],['guide','Практичний посібник'],['case','Аналіз ситуації'],['dialogue','Діалог позицій'],['brief','Коротка аналітична записка']],
            structure:'ЛОГІКА ВИКЛАДУ',
            perspective:'ПЕРСПЕКТИВА АНАЛІЗУ',
            perspectives:[['balanced','Збалансована'],['critical','Критична'],['comparative','Порівняльна'],['strategic','Стратегічна'],['educational','Навчальна'],['creative','Творча'],['ethical','Етична'],['systems','Системна']],
            structures:[['logical','Теза — аргументи — висновок'],['problem','Проблема — причини — рішення'],['comparison','Порівняння підходів'],['sequence','Контекст — зміни — наслідки'],['steps','Покрокове пояснення']],
            depth:'ГЛИБИНА РОЗКРИТТЯ',
            levels:['Коротко','Помірно','Докладно','Глибоко','Максимально'],
            summary:'Додати короткий підсумок',
            definitions:'Додати робочі визначення',
            example:'Додати ілюстративний приклад',
            counter:'Додати контраргумент і відповідь',
            stakeholders:'Додати аналіз зацікавлених сторін',
            scenarios:'Додати альтернативні сценарії',
            questions:'Додати запитання для роздумів',
            risk:'Додати карту ризиків та обмежень',
            metrics:'Додати критерії оцінювання',
            glossary:'Додати мінісловник',
            evidence:'Додати план перевірки джерел',
            roadmap:'Додати етапи реалізації',
            action:'Додати практичний план дій',
            checklist:'Додати контрольний список',
            reset:'СКИНУТИ ПАРАМЕТРИ',
            saved:'Параметри збережено в цьому браузері.',
            failed:'Не вдалося зберегти параметри генерації.'
        }
    };
    const language=()=>copy[window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru'];
    const read=()=>{
        try{
            const stored=JSON.parse(localStorage.getItem(storageKey)||'null');
            if(!stored||typeof stored!=='object'||Array.isArray(stored))return {...defaults};
            const value={...defaults};
            for(const name of Object.keys(allowed))if(allowed[name].includes(stored[name]))value[name]=stored[name];
            if(Number.isInteger(stored.depth))value.depth=Math.max(1,Math.min(5,stored.depth));
            for(const name of ['summary','definitions','example','counter','stakeholders','scenarios','questions','risk','metrics','glossary','evidence','roadmap','action','checklist'])if(typeof stored[name]==='boolean')value[name]=stored[name];
            return value;
        }catch(error){
            return {...defaults};
        }
    };
    let settings=read();
    const panel=document.createElement('details');
    panel.id='aeon-generation-context';
    panel.className='aeon-generation-context';
    panel.innerHTML='<summary id="aeon-generation-context-title"></summary><div class="aeon-generation-context-body"><p id="aeon-generation-context-intro"></p><div class="aeon-generation-context-grid"><div><label for="aeon-generation-context-select" id="aeon-generation-context-label"></label><select id="aeon-generation-context-select" class="studio-input"></select></div><div><label for="aeon-generation-audience" id="aeon-generation-audience-label"></label><select id="aeon-generation-audience" class="studio-input"></select></div><div><label for="aeon-generation-genre" id="aeon-generation-genre-label"></label><select id="aeon-generation-genre" class="studio-input"></select></div><div><label for="aeon-generation-structure" id="aeon-generation-structure-label"></label><select id="aeon-generation-structure" class="studio-input"></select></div><div><label for="aeon-generation-perspective" id="aeon-generation-perspective-label"></label><select id="aeon-generation-perspective" class="studio-input"></select></div><div class="aeon-generation-depth"><label for="aeon-generation-depth-range"><span id="aeon-generation-depth-label"></span><strong id="aeon-generation-depth-value"></strong></label><input id="aeon-generation-depth-range" class="studio-range" type="range" min="1" max="5" step="1"></div></div><div class="aeon-generation-switches"><label><input id="aeon-generation-summary" type="checkbox"><span id="aeon-generation-summary-label"></span></label><label><input id="aeon-generation-definitions" type="checkbox"><span id="aeon-generation-definitions-label"></span></label><label><input id="aeon-generation-example" type="checkbox"><span id="aeon-generation-example-label"></span></label><label><input id="aeon-generation-counter" type="checkbox"><span id="aeon-generation-counter-label"></span></label><label><input id="aeon-generation-stakeholders" type="checkbox"><span id="aeon-generation-stakeholders-label"></span></label><label><input id="aeon-generation-scenarios" type="checkbox"><span id="aeon-generation-scenarios-label"></span></label><label><input id="aeon-generation-questions" type="checkbox"><span id="aeon-generation-questions-label"></span></label><label><input id="aeon-generation-risk" type="checkbox"><span id="aeon-generation-risk-label"></span></label><label><input id="aeon-generation-metrics" type="checkbox"><span id="aeon-generation-metrics-label"></span></label><label><input id="aeon-generation-glossary" type="checkbox"><span id="aeon-generation-glossary-label"></span></label><label><input id="aeon-generation-evidence" type="checkbox"><span id="aeon-generation-evidence-label"></span></label><label><input id="aeon-generation-roadmap" type="checkbox"><span id="aeon-generation-roadmap-label"></span></label><label><input id="aeon-generation-action" type="checkbox"><span id="aeon-generation-action-label"></span></label><label><input id="aeon-generation-checklist" type="checkbox"><span id="aeon-generation-checklist-label"></span></label></div><div class="aeon-generation-context-footer"><span id="aeon-generation-context-status" role="status" aria-live="polite"></span><button type="button" id="aeon-generation-context-reset"></button></div></div>';
    const anchor=controls.querySelector('.studio-button-row');
    if(anchor)controls.insertBefore(panel,anchor);
    const get=id=>document.getElementById(id);
    const renderOptions=(id,items,value)=>{
        const select=get(id);
        select.replaceChildren();
        items.forEach(([key,label])=>{
            const option=document.createElement('option');
            option.value=key;
            option.textContent=label;
            select.append(option);
        });
        select.value=value;
    };
    const save=()=>{
        settings.context=get('aeon-generation-context-select').value;
        settings.audience=get('aeon-generation-audience').value;
        settings.genre=get('aeon-generation-genre').value;
        settings.structure=get('aeon-generation-structure').value;
        settings.perspective=get('aeon-generation-perspective').value;
        settings.depth=Number(get('aeon-generation-depth-range').value);
        for(const name of ['summary','definitions','example','counter','stakeholders','scenarios','questions','risk','metrics','glossary','evidence','roadmap','action','checklist'])settings[name]=get('aeon-generation-'+name).checked;
        try{
            localStorage.setItem(storageKey,JSON.stringify({...settings,updatedAt:new Date().toISOString()}));
            get('aeon-generation-context-status').textContent=language().saved;
        }catch(error){
            get('aeon-generation-context-status').textContent=language().failed;
        }
    };
    const refreshLanguage=()=>{
        const l=language();
        get('aeon-generation-context-title').textContent=l.title;
        get('aeon-generation-context-intro').textContent=l.intro;
        get('aeon-generation-context-label').textContent=l.context;
        get('aeon-generation-audience-label').textContent=l.audience;
        get('aeon-generation-genre-label').textContent=l.genre;
        get('aeon-generation-structure-label').textContent=l.structure;
        get('aeon-generation-perspective-label').textContent=l.perspective;
        get('aeon-generation-depth-label').textContent=l.depth;
        get('aeon-generation-example-label').textContent=l.example;
        get('aeon-generation-counter-label').textContent=l.counter;
        get('aeon-generation-questions-label').textContent=l.questions;
        get('aeon-generation-action-label').textContent=l.action;
        get('aeon-generation-checklist-label').textContent=l.checklist;
        for(const name of ['summary','definitions','stakeholders','scenarios','risk','metrics','glossary','evidence','roadmap'])get('aeon-generation-'+name+'-label').textContent=l[name];
        get('aeon-generation-context-reset').textContent=l.reset;
        renderOptions('aeon-generation-context-select',l.contexts,settings.context);
        renderOptions('aeon-generation-audience',l.audiences,settings.audience);
        renderOptions('aeon-generation-genre',l.genres,settings.genre);
        renderOptions('aeon-generation-structure',l.structures,settings.structure);
        renderOptions('aeon-generation-perspective',l.perspectives,settings.perspective);
        get('aeon-generation-depth-range').value=String(settings.depth);
        get('aeon-generation-depth-value').textContent=l.levels[settings.depth-1];
        for(const name of ['summary','definitions','example','counter','stakeholders','scenarios','questions','risk','metrics','glossary','evidence','roadmap','action','checklist'])get('aeon-generation-'+name).checked=settings[name];
        get('aeon-generation-context-status').textContent=l.saved;
    };
    const store=()=>{
        save();
        const label=get('aeon-generation-depth-value');
        if(label)label.textContent=language().levels[settings.depth-1];
    };
    const selectIds={context:'context-select',audience:'audience',genre:'genre',structure:'structure',perspective:'perspective'};
    for(const name of Object.keys(allowed))get('aeon-generation-'+selectIds[name]).addEventListener('change',store);
    for(const name of ['summary','definitions','example','counter','stakeholders','scenarios','questions','risk','metrics','glossary','evidence','roadmap','action','checklist'])get('aeon-generation-'+name).addEventListener('change',store);
    get('aeon-generation-depth-range').addEventListener('input',()=>{
        settings.depth=Number(get('aeon-generation-depth-range').value);
        get('aeon-generation-depth-value').textContent=language().levels[settings.depth-1];
        save();
    });
    get('aeon-generation-context-reset').addEventListener('click',()=>{
        settings={...defaults};
        refreshLanguage();
        save();
    });
    const random=seed=>{
        let state=seed>>>0;
        return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
    };
    const pick=(items,rng)=>items[Math.floor(rng()*items.length)];
    const hash=value=>{
        let result=2166136261;
        for(let i=0;i<value.length;i++){result^=value.charCodeAt(i);result=Math.imul(result,16777619);}
        return result>>>0;
    };
    const text=(ru,en)=>window.AEON_LANG==='en'?en:window.AEON_LANG==='uk'&&typeof window.AEON_TRANSLATE==='function'?window.AEON_TRANSLATE(ru,'uk'):ru;
    const build=(topic,category,variation)=>{
        const rng=random(hash(String(topic)+'|'+String(category)+'|'+String(variation)+'|'+JSON.stringify(settings)));
        const context={
            systems:text('Системный контекст рассматривает связи между участниками, ресурсами, правилами, стимулами и обратными связями.','A systems context examines relationships among participants, resources, rules, incentives, and feedback loops.'),
            academic:text('Академический контекст требует определения предмета, границ исследования, терминов, метода и условий проверки утверждений.','An academic context defines the subject, research scope, terminology, method, and conditions for testing claims.'),
            social:text('Общественный контекст учитывает интересы разных групп, институты, неравенство возможностей и распределение последствий.','A social context considers the interests of different groups, institutions, unequal access, and how consequences are distributed.'),
            technology:text('Технологический контекст включает архитектуру инструментов, данные, ограничения платформы, безопасность, доступность и обслуживание.','A technology context includes tool architecture, data, platform limits, security, accessibility, and maintenance.'),
            ethics:text('Этический контекст ставит вопросы справедливости, согласия, прозрачности, ответственности и возможного вреда.','An ethical context raises questions of fairness, consent, transparency, accountability, and potential harm.'),
            culture:text('Культурный и исторический контекст рассматривает язык, традиции, источники, время и различия интерпретаций.','A cultural and historical context considers language, traditions, sources, time, and differences in interpretation.'),
            future:text('Сценарный контекст различает тенденции, допущения, неопределённость, альтернативные варианты и сигналы изменения.','A scenario context distinguishes trends, assumptions, uncertainty, alternative paths, and signals of change.'),
            personal:text('Личная перспектива связывает тему с опытом, мотивами, выбором, границами и индивидуальными обстоятельствами.','A personal perspective connects the subject with experience, motives, choices, boundaries, and individual circumstances.'),
            environment:text('Экологический контекст учитывает взаимозависимость природных и созданных человеком систем, ресурсы и долгосрочные последствия.','An environmental context considers the interdependence of natural and human systems, resources, and long-term effects.')
        }[settings.context];
        const audience={
            general:text('Материал рассчитан на широкую аудиторию: термины раскрываются по мере появления, а сложные связи поясняются примерами.','The material is written for a broad audience: terms are explained as they appear and complex relationships are supported with examples.'),
            beginner:text('Начните с базовых определений, объясняйте предпосылки и не требуйте предварительных знаний, которые не были введены.','Begin with basic definitions, explain assumptions, and avoid relying on prior knowledge that has not been introduced.'),
            student:text('Для учащегося выделите основные понятия, последовательность освоения, вопросы для самопроверки и возможное упражнение.','For a learner, highlight key concepts, a learning sequence, self-check questions, and a possible exercise.'),
            professional:text('Для специалиста укажите ограничения применения, ресурсы, критерии качества, эксплуатационные риски и измеримые результаты.','For a practitioner, specify operational limits, resources, quality criteria, implementation risks, and measurable outcomes.'),
            research:text('Исследовательская аудитория ожидает явных определений, проверяемых гипотез, ограничений метода и прозрачного обращения с неопределённостью.','A research audience expects explicit definitions, testable hypotheses, methodological limits, and transparent treatment of uncertainty.')
        }[settings.audience];
        const genre={
            essay:text('Формат эссе соединяет постановку вопроса, аргументированное развитие мысли, рассмотрение возражения и итоговый тезис.','The essay format connects a central question, a developed argument, a considered objection, and a concluding thesis.'),
            research:text('Исследовательский формат формулирует вопрос, рабочую гипотезу, метод, источники, критерии анализа и ограничения. Это план, а не отчёт о выполненном исследовании.','The research format defines a question, working hypothesis, method, sources, evaluation criteria, and limitations. This is a plan, not a report of completed research.'),
            guide:text('Руководство должно дать последовательность действий, условия начала, необходимые ресурсы, признаки результата и правила безопасной остановки.','A guide should provide a sequence of actions, prerequisites, required resources, outcome indicators, and safe stopping conditions.'),
            case:text('Разбор ситуации рассматривает условный пример, затронутые стороны, доступные варианты, ограничения и возможные последствия.','A case analysis examines a hypothetical example, affected parties, available options, constraints, and possible consequences.'),
            dialogue:text('Диалог сопоставляет сильные версии нескольких позиций, задаёт уточняющие вопросы и показывает, какие основания могли бы разрешить разногласие.','A dialogue compares strong versions of several positions, asks clarifying questions, and identifies what evidence could help resolve disagreement.'),
            brief:text('Краткая аналитическая записка содержит суть вопроса, ключевые факторы, варианты действий, риски и короткий вывод.','An analytical brief presents the core question, key factors, possible actions, risks, and a concise conclusion.')
        }[settings.genre];
        const perspective={
            balanced:text('Сбалансированная перспектива стремится представить сильные стороны нескольких объяснений, обозначить неопределённость и отделить оценку от наблюдения.','A balanced perspective presents the strongest parts of several explanations, states uncertainty, and separates evaluation from observation.'),
            critical:text('Критическая перспектива проверяет предпосылки, ищет пробелы в данных, анализирует власть и стимулы и задаёт вопрос о том, что могло бы опровергнуть центральный тезис.','A critical perspective tests assumptions, looks for data gaps, examines power and incentives, and asks what could disprove the central thesis.'),
            comparative:text('Сравнительная перспектива использует общие критерии, чтобы сопоставить подходы, условия применимости, побочные эффекты и компромиссы.','A comparative perspective uses shared criteria to compare approaches, conditions of use, side effects, and trade-offs.'),
            strategic:text('Стратегическая перспектива связывает цели, ресурсы, ограничения, последовательность решений, обратимость и возможные последствия.','A strategic perspective connects goals, resources, constraints, decision sequence, reversibility, and potential consequences.'),
            educational:text('Обучающая перспектива раскрывает понятия постепенно, связывает новое знание с примерами и включает этапы самопроверки.','An educational perspective introduces concepts progressively, connects new knowledge to examples, and includes self-check stages.'),
            creative:text('Творческая перспектива предлагает несколько разных рамок и необычных сочетаний идей, не выдавая их за проверенные факты.','A creative perspective offers multiple frames and unusual combinations of ideas without presenting them as verified facts.'),
            ethical:text('Этическая перспектива рассматривает согласие, справедливость, ответственность, возможный вред, распределение пользы и положение уязвимых сторон.','An ethical perspective considers consent, fairness, accountability, potential harm, distribution of benefits, and the position of vulnerable groups.'),
            systems:text('Системная перспектива анализирует взаимозависимости, задержки, обратные связи, побочные эффекты и поведение целого при изменении отдельных частей.','A systems perspective analyses interdependence, delays, feedback loops, side effects, and how the whole behaves when individual parts change.')
        }[settings.perspective];
        const structure={
            logical:text('Логика: тезис → основания → доказательства или примеры → возражение → взвешенный вывод.','Reasoning: thesis → grounds → evidence or examples → objection → qualified conclusion.'),
            problem:text('Логика: описание проблемы → условия возникновения → причины → варианты решения → критерии оценки.','Reasoning: describe the problem → identify conditions → examine causes → compare responses → define evaluation criteria.'),
            comparison:text('Логика: единые критерии → описание подходов → сильные стороны → ограничения → условия применимости.','Reasoning: shared criteria → describe approaches → strengths → limitations → conditions for application.'),
            sequence:text('Логика: исходный контекст → ключевые изменения → реакции участников → последствия → возможные дальнейшие сценарии.','Reasoning: initial context → key changes → responses → consequences → possible next scenarios.'),
            steps:text('Логика: определение → подготовка → последовательные шаги → контроль результата → корректировка.','Reasoning: define → prepare → follow steps → check the result → adjust.')
        }[settings.structure];
        const depthBank=[
            text('Границы: что входит в тему «'+topic+'», что остаётся за пределами и какие определения необходимо согласовать.','Scope: what is included in “'+topic+'”, what remains outside it, and which definitions need to be agreed upon.'),
            text('Допущения: какие положения принимаются на старте, насколько они обоснованы и что изменится при альтернативном допущении.','Assumptions: which premises are accepted initially, how well they are supported, and what changes under an alternative premise.'),
            text('Механизмы: какие процессы, стимулы и взаимосвязи могут объяснить наблюдаемое явление.','Mechanisms: which processes, incentives, and relationships may explain the observed phenomenon.'),
            text('Компромиссы: сопоставьте пользу, затраты, обратимость решения, затронутые стороны и распределение рисков.','Trade-offs: compare benefits, costs, reversibility, affected parties, and how risks are distributed.'),
            text('Ограничения: обозначьте пробелы данных, альтернативные объяснения, возможную предвзятость и условия пересмотра вывода.','Limitations: identify data gaps, alternative explanations, possible bias, and conditions that would require revising the conclusion.')
        ];
        const sections=[
            text('КОНТЕКСТ И РАМКА','CONTEXT AND SCOPE')+'\n'+context,
            text('АУДИТОРИЯ','AUDIENCE')+'\n'+audience,
            text('ФОРМАТ МАТЕРИАЛА','CONTENT FORMAT')+'\n'+genre,
            text('СТРУКТУРА РАССУЖДЕНИЯ','REASONING STRUCTURE')+'\n'+structure,
            text('ПЕРСПЕКТИВА АНАЛИЗА','ANALYSIS PERSPECTIVE')+'\n'+perspective,
            text('УГЛУБЛЁННЫЙ АНАЛИЗ','DEEPER ANALYSIS')+'\n'+depthBank.slice(0,settings.depth).map((line,index)=>(index+1)+'. '+line).join('\n\n')
        ];
        if(settings.summary)sections.push(text('КРАТКОЕ РЕЗЮМЕ','EXECUTIVE SUMMARY')+'\n'+text('Тема «'+topic+'» рассматривается через выбранную область, аудиторию и цель. Итоговая позиция должна отличать наблюдаемые сведения от предположений, учитывать альтернативные объяснения и сохранять границы применимости.','The subject “'+topic+'” is examined through the selected field, audience, and purpose. A sound conclusion should distinguish observations from assumptions, consider alternative explanations, and state its limits.'));
        if(settings.definitions)sections.push(text('РАБОЧИЕ ОПРЕДЕЛЕНИЯ','WORKING DEFINITIONS')+'\n'+[
            text('Предмет: явление, вопрос или процесс, который рассматривается в рамках темы.','Subject: the phenomenon, question, or process examined within the topic.'),
            text('Контекст: условия, временной масштаб и обстоятельства, влияющие на интерпретацию.','Context: the conditions, time scale, and circumstances that influence interpretation.'),
            text('Предположение: положение, которое используется в рассуждении и нуждается в явной проверке.','Assumption: a premise used in the argument that should be made explicit and tested.'),
            text('Критерий: признак, по которому сравниваются варианты или оценивается результат.','Criterion: a feature used to compare options or evaluate an outcome.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.stakeholders)sections.push(text('ЗАИНТЕРЕСОВАННЫЕ СТОРОНЫ','STAKEHOLDER PERSPECTIVES')+'\n'+[
            text('Непосредственные участники: люди и команды, которые принимают решение или взаимодействуют с результатом.','Direct participants: people and teams who make a decision or interact with its outcome.'),
            text('Организации и институты: структуры, задающие правила, ресурсы, доступ и ответственность.','Organizations and institutions: structures that shape rules, resources, access, and accountability.'),
            text('Косвенно затронутые группы: люди, которые несут последствия, даже если не участвуют в решении.','Indirectly affected groups: people who experience consequences even when they do not take part in the decision.'),
            text('Будущие пользователи и поколения: долгосрочные интересы, которые могут не совпадать с краткосрочными стимулами.','Future users and generations: long-term interests that may differ from short-term incentives.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.scenarios)sections.push(text('ВОЗМОЖНЫЕ СЦЕНАРИИ','POSSIBLE SCENARIOS')+'\n'+[
            text('Базовый сценарий: текущие условия в основном сохраняются, а изменения происходят постепенно.','Baseline scenario: current conditions largely persist and change occurs gradually.'),
            text('Альтернативный сценарий: одно из ключевых допущений меняется, и участникам приходится адаптировать подход.','Alternative scenario: one key assumption changes and participants must adapt their approach.'),
            text('Стресс-сценарий: несколько ограничений усиливаются одновременно, выявляя уязвимости и зависимые процессы.','Stress scenario: several constraints intensify at once, exposing vulnerabilities and dependencies.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n')+'\n'+text('Это исследовательские варианты, а не прогноз вероятности событий.','These are exploratory possibilities, not forecasts or probability estimates.'));
        if(settings.risk)sections.push(text('РИСКИ И ГРАНИЦЫ','RISKS AND LIMITATIONS')+'\n'+[
            text('Неполные данные: важная часть картины может отсутствовать или быть недоступной.','Incomplete data: important parts of the picture may be missing or unavailable.'),
            text('Смещение выборки: примеры могут непропорционально отражать опыт одной группы.','Sampling bias: examples may disproportionately represent the experience of one group.'),
            text('Ложная причинность: последовательность событий или корреляция сами по себе не доказывают причинную связь.','False causality: sequence or correlation alone does not establish a causal relationship.'),
            text('Неравномерные последствия: преимущества и издержки могут распределяться между сторонами по-разному.','Uneven impact: benefits and costs may be distributed differently across groups.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.metrics)sections.push(text('КРИТЕРИИ ОЦЕНКИ','EVALUATION CRITERIA')+'\n'+[
            text('Эффективность: приводит ли выбранный подход к заявленному результату?','Effectiveness: does the chosen approach produce the intended outcome?'),
            text('Доступность: могут ли затронутые группы реально воспользоваться результатом?','Accessibility: can affected groups actually use the outcome?'),
            text('Устойчивость: сохраняется ли результат при изменении условий и нагрузки?','Resilience: does the outcome hold when conditions or demands change?'),
            text('Обратимость: можно ли скорректировать решение без чрезмерных потерь?','Reversibility: can the decision be adjusted without disproportionate losses?'),
            text('Справедливость: кто получает пользу, кто несёт затраты и кто принимает решение?','Fairness: who benefits, who bears costs, and who makes the decision?')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.glossary)sections.push(text('МИНИ-ГЛОССАРИЙ','MINI GLOSSARY')+'\n'+[
            text('Допущение — исходное положение, принятое для построения рассуждения.','Assumption — a premise accepted for the purpose of an argument.'),
            text('Свидетельство — данные или наблюдение, поддерживающие либо ослабляющие утверждение.','Evidence — data or observation that supports or weakens a claim.'),
            text('Компромисс — ситуация, в которой улучшение одного показателя может ухудшить другой.','Trade-off — a situation in which improving one measure may worsen another.'),
            text('Неопределённость — предел знания о состоянии, причине или будущем результате.','Uncertainty — a limit on what is known about a state, cause, or future outcome.'),
            text('Обратная связь — влияние результата процесса на его дальнейшее развитие.','Feedback — the influence of a process outcome on its subsequent development.')
        ].join('\n'));
        if(settings.evidence)sections.push(text('ПЛАН ПРОВЕРКИ ИСТОЧНИКОВ','EVIDENCE VERIFICATION PLAN')+'\n'+[
            text('Начните с первичных документов, исходных наборов данных, официальной документации или прямых свидетельств, если они доступны.','Start with primary documents, original datasets, official documentation, or direct evidence where available.'),
            text('Для научных тем сопоставьте метод, выборку, ограничения и воспроизводимость исследования.','For scientific topics, compare methods, samples, limitations, and reproducibility.'),
            text('Сверьте ключевые утверждения с независимыми источниками, которые не повторяют один и тот же исходный материал.','Check key claims against independent sources that do not merely repeat the same original material.'),
            text('Укажите дату проверки и отделите подтверждённые сведения от интерпретаций и гипотез.','Record the verification date and separate confirmed information from interpretations and hypotheses.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n')+'\n'+text('Автоматически созданный материал не содержит проверенной библиографии. Этот список задаёт план проверки, а не перечень использованных источников.','This generated material does not include a verified bibliography. This section provides a verification plan, not a list of sources consulted.'));
        if(settings.roadmap)sections.push(text('ЭТАПЫ РЕАЛИЗАЦИИ','IMPLEMENTATION ROADMAP')+'\n'+[
            text('Уточнить цель, ограничения и критерии приемлемого результата.','Clarify the goal, constraints, and acceptable outcome criteria.'),
            text('Собрать исходные сведения и определить, чего пока не хватает.','Collect baseline information and identify what is still missing.'),
            text('Сравнить варианты и проверить последствия для разных участников.','Compare options and examine consequences for different participants.'),
            text('Провести небольшой обратимый тест, измерить результат и скорректировать план.','Run a small reversible test, measure the result, and adjust the plan.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.example)sections.push(text('ИЛЛЮСТРАТИВНЫЙ ПРИМЕР','ILLUSTRATIVE EXAMPLE')+'\n'+pick([
            text('Представим условную ситуацию, в которой участники по-разному оценивают тему «'+topic+'». Сопоставьте их цели, доступную информацию, ограничения и последствия каждого варианта. Пример служит пояснением и не описывает проверенное реальное событие.','Imagine a hypothetical situation in which participants assess “'+topic+'” differently. Compare their goals, available information, constraints, and the consequences of each option. This example is illustrative and does not describe a verified real event.'),
            text('В качестве модели рассмотрите небольшое решение, связанное с темой «'+topic+'». Запишите известные факты, предположения, затронутые стороны и обратимый шаг, который поможет проверить выбранное направление.','As a model, consider a small decision related to “'+topic+'”. Record known facts, assumptions, affected parties, and a reversible step that could test the chosen direction.')
        ],rng));
        if(settings.counter)sections.push(text('КОНТРАРГУМЕНТ И ОТВЕТ','COUNTERARGUMENT AND RESPONSE')+'\n'+text('Сильное возражение может указывать на исключение, недостающий интерес или альтернативную причину. Уточните условия, при которых оно справедливо, и покажите, следует ли сузить тезис или изменить исходное объяснение.','A strong objection may point to an exception, a missing interest, or an alternative cause. State when it is valid and whether the thesis should be narrowed or the initial explanation revised.'));
        if(settings.questions)sections.push(text('ВОПРОСЫ ДЛЯ ПРОДОЛЖЕНИЯ','QUESTIONS FOR FURTHER INQUIRY')+'\n'+[
            text('Какое исходное допущение сильнее всего влияет на вывод?','Which initial assumption has the greatest effect on the conclusion?'),
            text('Чья точка зрения или какие данные пока отсутствуют?','Whose perspective or which evidence is currently missing?'),
            text('Какое наблюдение могло бы заставить пересмотреть позицию?','What observation could require a revision of this position?'),
            text('Какие последствия проявятся только в долгосрочной перспективе?','Which consequences may emerge only in the long term?'),
            text('Какой критерий оценки может быть несправедлив к одной из затронутых сторон?','Which evaluation criterion might be unfair to one affected group?'),
            text('Какое минимальное наблюдение помогло бы проверить центральную гипотезу?','What minimal observation could help test the central hypothesis?')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.action)sections.push(text('ПРАКТИЧЕСКИЙ ПЛАН','PRACTICAL ACTION PLAN')+'\n'+[
            text('Определите один проверяемый результат.','Define one verifiable outcome.'),
            text('Запишите исходные условия, ресурсы и ограничения.','Record the initial conditions, resources, and constraints.'),
            text('Сравните два или три реалистичных варианта и риски.','Compare two or three realistic options and their risks.'),
            text('Проверьте небольшой обратимый шаг и оцените результат.','Test a small reversible step and review the result.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.checklist)sections.push(text('КОНТРОЛЬНЫЙ СПИСОК','VERIFICATION CHECKLIST')+'\n'+[
            text('Отделены наблюдения от интерпретаций.','Observations are separated from interpretations.'),
            text('Проверены основные термины и исходные допущения.','Key terms and initial assumptions have been checked.'),
            text('Обозначены альтернативные объяснения и ограничения.','Alternative explanations and limitations are stated.'),
            text('Вывод не выходит за пределы доступных оснований.','The conclusion does not exceed the available support.')
        ].map(item=>'□ '+item).join('\n'));
        sections.push(text('ПРИЧИННО-СЛЕДСТВЕННАЯ КАРТА','CAUSAL PATHWAY MAP')+'\n'+[
            text('Исходные условия: какие обстоятельства предшествуют рассматриваемому изменению?','Baseline conditions: which circumstances precede the change being examined?'),
            text('Механизм: через какие действия, процессы или стимулы может возникать результат?','Mechanism: through which actions, processes, or incentives might the outcome emerge?'),
            text('Промежуточные звенья: какие события связывают исходное условие с наблюдаемым результатом?','Intermediate links: which events connect the initial condition with the observed outcome?'),
            text('Обратная связь: как полученный результат может изменить дальнейшее поведение системы?','Feedback: how could the outcome change the subsequent behaviour of the system?'),
            text('Альтернативы: какие другие причины способны объяснить ту же картину?','Alternatives: which other causes could explain the same pattern?')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.scenarios)sections.push(text('ПРОВЕРКА ЧУВСТВИТЕЛЬНОСТИ СЦЕНАРИЕВ','SCENARIO SENSITIVITY CHECK')+'\n'+[
            text('Измените одно ключевое допущение и проследите, сохраняется ли основной вывод.','Change one key assumption and check whether the main conclusion still holds.'),
            text('Проверьте, меняется ли результат при другой группе, временном масштабе или контексте.','Test whether the result changes for another group, time scale, or context.'),
            text('Отметьте условия, при которых выбранный подход перестаёт работать.','Identify the conditions under which the chosen approach no longer works.'),
            text('Разделите устойчивые наблюдения, чувствительные оценки и спекулятивные сценарии.','Separate robust observations, sensitive estimates, and speculative scenarios.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        if(settings.metrics)sections.push(text('ШКАЛА КАЧЕСТВА РЕЗУЛЬТАТА','OUTPUT QUALITY RUBRIC')+'\n'+[
            text('Точность: утверждения соответствуют доступным сведениям и не расширяют их смысл.','Accuracy: claims match available information and do not overstate it.'),
            text('Прослеживаемость: видно, какие основания поддерживают каждый важный вывод.','Traceability: the grounds supporting each important conclusion are visible.'),
            text('Полнота: рассмотрены существенные альтернативы, ограничения и затронутые стороны.','Coverage: material alternatives, limitations, and affected parties are considered.'),
            text('Практичность: следующий шаг конкретен, соразмерен и допускает проверку.','Practicality: the next step is concrete, proportionate, and testable.'),
            text('Калибровка: уровень уверенности соответствует качеству и объёму свидетельств.','Calibration: confidence matches the quality and amount of evidence.')
        ].map((item,index)=>(index+1)+'. '+item).join('\n'));
        return sections.join('\n\n');
    };
    window.AEON_BUILD_CONTEXT=(topic,category,variation)=>build(topic,category,variation);
    window.addEventListener('aeon:languagechange',refreshLanguage);
    const refreshImportedPreferences=()=>{settings=read();refreshLanguage();};
    window.addEventListener('storage',event=>{
        if(event.key!==storageKey)return;
        refreshImportedPreferences();
    });
    window.addEventListener('aeon:preferences-imported',refreshImportedPreferences);
    refreshLanguage();
})();