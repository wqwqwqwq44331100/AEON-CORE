(() => {
    const dialog=document.getElementById('aeon-toolbox-dialog');
    const tabs=dialog?.querySelector('.aeon-toolbox-tabs');
    const panels=dialog?.querySelector('.aeon-toolbox-content');
    if(!dialog||!tabs||!panels||dialog.querySelector('[data-tool-tab="storyboard"]'))return;
    const storageKey='aeon_core_storyboard_studio_v1';
    const language=()=>['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG:['en','uk'].includes(document.documentElement.lang)?document.documentElement.lang:'ru';
    const copy={
        ru:{
            tab:'РАСКАДРОВКА',
            kicker:'AEON / СТУДИЯ ВИЗУАЛЬНОГО СЦЕНАРИЯ',
            title:'СТУДИЯ РАСКАДРОВКИ',
            intro:'Преобразуйте идею в последовательность сцен с композицией кадра, движением камеры, текстом, звуком и переходами. Создавайте сценарии для презентаций, роликов, уроков и визуальных объяснений.',
            topic:'ИДЕЯ ИЛИ ТЕМА',
            topicPlaceholder:'',
            format:'ФОРМАТ ИСТОРИИ',
            formats:[['explainer','Объясняющий ролик'],['lesson','Учебный материал'],['trailer','Кинематографичный тизер'],['presentation','Визуальная презентация']],
            mood:'ВИЗУАЛЬНЫЙ ТОН',
            moods:[['cinematic','Кинематографичный'],['editorial','Редакционный'],['minimal','Минималистичный'],['documentary','Документальный']],
            scenes:'КОЛИЧЕСТВО СЦЕН',
            countOptions:[['4','4 сцены'],['6','6 сцен'],['8','8 сцен']],
            generate:'СОЗДАТЬ РАСКАДРОВКУ',
            variation:'НОВАЯ ВЕРСИЯ',
            copy:'КОПИРОВАТЬ',
            download:'СКАЧАТЬ TXT',
            clear:'ОЧИСТИТЬ',
            output:'СЦЕНАРИЙ И РАСКАДРОВКА',
            outputPlaceholder:'Задайте тему и создайте последовательность кадров.',
            ready:'Студия готова к работе.',
            generated:'Раскадровка создана локально.',
            copied:'Раскадровка скопирована.',
            copyFailed:'Не удалось скопировать раскадровку.',
            empty:'Сначала создайте раскадровку.',
            cleared:'Сценарий очищен.',
            production:'ПРОИЗВОДСТВЕННАЯ КАРТА',
        },
        en:{
            tab:'STORYBOARD',
            kicker:'AEON / VISUAL STORY STUDIO',
            title:'STORYBOARD STUDIO',
            intro:'Turn an idea into a sequence of scenes with framing, camera movement, text, sound, and transitions. Build storyboards for presentations, videos, lessons, and visual explanations.',
            topic:'IDEA OR TOPIC',
            topicPlaceholder:'',
            format:'STORY FORMAT',
            formats:[['explainer','Explainer video'],['lesson','Learning material'],['trailer','Cinematic trailer'],['presentation','Visual presentation']],
            mood:'VISUAL TONE',
            moods:[['cinematic','Cinematic'],['editorial','Editorial'],['minimal','Minimal'],['documentary','Documentary']],
            scenes:'NUMBER OF SCENES',
            countOptions:[['4','4 scenes'],['6','6 scenes'],['8','8 scenes']],
            generate:'CREATE STORYBOARD',
            variation:'NEW VARIATION',
            copy:'COPY',
            download:'DOWNLOAD TXT',
            clear:'CLEAR',
            output:'SCRIPT AND STORYBOARD',
            outputPlaceholder:'Enter a topic and create a sequence of shots.',
            ready:'The studio is ready.',
            generated:'Storyboard generated locally.',
            copied:'Storyboard copied.',
            copyFailed:'Could not copy the storyboard.',
            empty:'Create a storyboard first.',
            cleared:'Storyboard cleared.',
            production:'PRODUCTION MAP',
        },
        uk:{
            tab:'РОЗКАДРУВАННЯ',
            kicker:'AEON / СТУДІЯ ВІЗУАЛЬНОГО СЦЕНАРІЮ',
            title:'СТУДІЯ РОЗКАДРУВАННЯ',
            intro:'Перетворюйте ідею на послідовність сцен із композицією кадру, рухом камери, текстом, звуком і переходами. Створюйте сценарії для презентацій, відео, уроків і візуальних пояснень.',
            topic:'ІДЕЯ АБО ТЕМА',
            topicPlaceholder:'',
            format:'ФОРМАТ ІСТОРІЇ',
            formats:[['explainer','Пояснювальне відео'],['lesson','Навчальний матеріал'],['trailer','Кінематографічний тизер'],['presentation','Візуальна презентація']],
            mood:'ВІЗУАЛЬНИЙ ТОН',
            moods:[['cinematic','Кінематографічний'],['editorial','Редакційний'],['minimal','Мінімалістичний'],['documentary','Документальний']],
            scenes:'КІЛЬКІСТЬ СЦЕН',
            countOptions:[['4','4 сцени'],['6','6 сцен'],['8','8 сцен']],
            generate:'СТВОРИТИ РОЗКАДРУВАННЯ',
            variation:'НОВИЙ ВАРІАНТ',
            copy:'КОПІЮВАТИ',
            download:'ЗАВАНТАЖИТИ TXT',
            clear:'ОЧИСТИТИ',
            output:'СЦЕНАРІЙ І РОЗКАДРУВАННЯ',
            outputPlaceholder:'Укажіть тему та створіть послідовність кадрів.',
            ready:'Студія готова до роботи.',
            generated:'Розкадрування створено локально.',
            copied:'Розкадрування скопійовано.',
            copyFailed:'Не вдалося скопіювати розкадрування.',
            empty:'Спочатку створіть розкадрування.',
            cleared:'Сценарій очищено.',
            production:'ВИРОБНИЧА КАРТА',
        }
    };
    const beats={
        ru:[
            ['ОТКРЫТИЕ','Широкий установочный кадр задаёт пространство и масштаб темы. Главный визуальный символ появляется постепенно.','Медленный наезд или плавное раскрытие композиции.','Короткий вопрос, который формулирует центральную идею.','Мягкий вход звука, затем спокойный переход.'],
            ['КОНТЕКСТ','Покажите исходную ситуацию, среду и условия, без которых тема будет непонятна.','Панорама с переходом к одной детали.','Объясните, где и при каких условиях возникает рассматриваемое явление.','Появление подписи через мягкое затемнение.'],
            ['МЕХАНИЗМ','Разделите сложную идею на несколько связанных элементов и покажите движение между ними.','Параллакс, последовательное приближение или простая схема.','Раскройте причинную последовательность, не выдавая предположение за установленный факт.','Ритмичная смена планов по смысловым блокам.'],
            ['ПОВОРОТ','Добавьте контрастный пример, альтернативную точку зрения или изменение исходного условия.','Смена ракурса и короткая визуальная пауза.','Покажите, что меняется при другой перспективе или допущении.','Контрастный переход с короткой паузой.'],
            ['ПОСЛЕДСТВИЯ','Покажите практическое значение, разные точки зрения и возможные компромиссы.','Серия средних планов с акцентом на последствия.','Объясните, кого затрагивает результат и какие ограничения важно учитывать.','Плавный переход между визуальными уровнями.'],
            ['ВЫВОД','Соберите основные элементы в цельную композицию и вернитесь к исходному символу.','Медленный отъезд к общему плану.','Завершите ясным тезисом и вопросом для самостоятельного размышления.','Затухание звука и спокойный финальный кадр.'],
            ['ПОДТВЕРЖДЕНИЕ','Отделите наблюдаемые сведения от интерпретаций и покажите, что требует проверки.','Крупные планы подписей, данных или документов без вымышленных цифр.','Назовите вид свидетельств, которые помогли бы проверить центральные утверждения.','Аккуратные текстовые врезки без перегрузки кадра.'],
            ['ОТКРЫТЫЙ ФИНАЛ','Оставьте пространство для альтернативного сценария и следующего вопроса.','Статичный или медленно движущийся финальный символ.','Укажите, что ещё неизвестно и какое наблюдение может изменить вывод.','Длиннее удержите финальный кадр и завершите плавным затемнением.']
        ],
        en:[
            ['OPENING','A wide establishing frame sets the space and scale of the topic. The main visual motif emerges gradually.','A slow push-in or a gentle reveal of the composition.','A concise question that introduces the central idea.','A soft audio entrance followed by a calm transition.'],
            ['CONTEXT','Show the initial situation, environment, and conditions needed to understand the topic.','A panoramic view that moves toward one detail.','Explain where and under which conditions the phenomenon appears.','A caption enters through a gentle fade.'],
            ['MECHANISM','Break the complex idea into connected elements and show how they interact.','Parallax, sequential close-ups, or a simple visual diagram.','Explain the causal sequence without presenting an assumption as established fact.','A rhythmic sequence of shots aligned with each idea.'],
            ['TURNING POINT','Introduce a contrasting example, an alternative perspective, or a changed initial condition.','A shift in angle followed by a brief visual pause.','Show what changes under a different perspective or assumption.','A contrasting transition with a short pause.'],
            ['CONSEQUENCES','Show practical significance, different perspectives, and possible trade-offs.','A series of medium shots focused on consequences.','Explain who is affected and which limitations matter.','A smooth transition between visual layers.'],
            ['CONCLUSION','Bring the elements together and return to the opening visual motif.','A slow pull-back to a wide frame.','End with a clear thesis and a question for further reflection.','Fade the sound and hold a calm final frame.'],
            ['VERIFICATION','Separate observable information from interpretation and show what still needs checking.','Close-ups of labels, data, or documents without invented figures.','Name the type of evidence that could test the central claims.','Careful text overlays that keep the frame readable.'],
            ['OPEN ENDING','Leave room for an alternative scenario and a follow-up question.','A static or slowly moving closing motif.','State what remains unknown and which observation could change the conclusion.','Hold the final frame longer and end with a gentle fade.']
        ],
        uk:[
            ['ВІДКРИТТЯ','Загальний початковий кадр задає простір і масштаб теми. Головний візуальний символ поступово з’являється в композиції.','Повільне наближення камери або плавне розкриття композиції.','Коротке запитання, що формулює центральну ідею.','М’який вступ звуку та спокійний перехід.'],
            ['КОНТЕКСТ','Покажіть початкову ситуацію, середовище й умови, без яких тему важко зрозуміти.','Панорама з переходом до однієї деталі.','Поясніть, де та за яких умов виникає явище.','Поява підпису через плавне затемнення.'],
            ['МЕХАНІЗМ','Розділіть складну ідею на пов’язані елементи й покажіть взаємодію між ними.','Паралакс, послідовне наближення або проста візуальна схема.','Поясніть причинно-наслідкову послідовність, не подаючи припущення як доведений факт.','Ритмічна зміна планів відповідно до смислових блоків.'],
            ['ПОВОРОТНИЙ МОМЕНТ','Додайте контрастний приклад, альтернативну перспективу або зміну початкової умови.','Зміна ракурсу та коротка візуальна пауза.','Покажіть, що змінюється за іншої перспективи або припущення.','Контрастний перехід із короткою паузою.'],
            ['НАСЛІДКИ','Покажіть практичне значення, різні погляди та можливі компроміси.','Серія середніх планів з акцентом на наслідках.','Поясніть, кого стосується результат і які обмеження слід врахувати.','Плавний перехід між візуальними шарами.'],
            ['ВИСНОВОК','Об’єднайте основні елементи в цілісну композицію та поверніться до початкового символу.','Повільне віддалення камери до загального плану.','Завершіть чіткою тезою та запитанням для подальших роздумів.','Затухання звуку й спокійний фінальний кадр.'],
            ['ПЕРЕВІРКА','Відокремте спостережувану інформацію від інтерпретації та покажіть, що ще потрібно перевірити.','Крупні плани підписів, даних або документів без вигаданих чисел.','Назвіть тип доказів, які допомогли б перевірити основні твердження.','Лаконічні текстові вставки, що не перевантажують кадр.'],
            ['ВІДКРИТИЙ ФІНАЛ','Залиште місце для альтернативного сценарію та наступного запитання.','Статичний або повільно рухомий фінальний символ.','Укажіть, що досі невідомо та яке спостереження може змінити висновок.','Довше утримуйте фінальний кадр і завершіть плавним затемненням.']
        ]
    };
    const tones={
        ru:{
            cinematic:'Контрастный свет, выразительная глубина, плавная камера и ограниченная палитра.',
            editorial:'Чёткая типографика, модульная сетка, точные подписи и ясная иерархия.',
            minimal:'Мало объектов, свободное пространство, крупные акценты и короткие фразы.',
            documentary:'Наблюдательная композиция, естественный темп и явное отделение фактов от реконструкции.'
        },
        en:{
            cinematic:'Contrasting light, strong depth, smooth camera motion, and a restrained palette.',
            editorial:'Clear typography, a modular grid, precise captions, and a readable hierarchy.',
            minimal:'Few objects, generous negative space, strong focal points, and short phrases.',
            documentary:'Observational framing, natural pacing, and a clear separation between facts and reconstruction.'
        },
        uk:{
            cinematic:'Контрастне світло, виразна глибина, плавний рух камери й стримана палітра.',
            editorial:'Чітка типографіка, модульна сітка, точні підписи та зрозуміла ієрархія.',
            minimal:'Мінімум об’єктів, багато вільного простору, виразні акценти й короткі фрази.',
            documentary:'Спостережлива композиція, природний темп і чітке відокремлення фактів від реконструкції.'
        }
    };
    const button=document.createElement('button');
    button.type='button';
    button.className='aeon-toolbox-tab aeon-feature-tab';
    button.id='aeon-storyboard-tab';
    button.dataset.toolTab='storyboard';
    button.setAttribute('role','tab');
    button.setAttribute('aria-selected','false');
    tabs.append(button);
    const panel=document.createElement('section');
    panel.className='aeon-toolbox-panel aeon-feature-panel aeon-storyboard-panel';
    panel.id='aeon-storyboard-panel';
    panel.dataset.toolPanel='storyboard';
    panel.hidden=true;
    panel.innerHTML='<div class="aeon-feature-heading"><span class="aeon-toolbox-kicker" id="aeon-storyboard-kicker"></span><h3 id="aeon-storyboard-title"></h3><p id="aeon-storyboard-intro"></p></div><div class="aeon-feature-grid"><div class="aeon-feature-fields"><label for="aeon-storyboard-topic" id="aeon-storyboard-topic-label"></label><input id="aeon-storyboard-topic" maxlength="240"><label for="aeon-storyboard-format" id="aeon-storyboard-format-label"></label><select id="aeon-storyboard-format"></select><label for="aeon-storyboard-tone" id="aeon-storyboard-tone-label"></label><select id="aeon-storyboard-tone"></select><label for="aeon-storyboard-count" id="aeon-storyboard-count-label"></label><select id="aeon-storyboard-count"></select><div class="aeon-feature-actions"><button type="button" class="primary" id="aeon-storyboard-generate"></button><button type="button" id="aeon-storyboard-variation"></button></div></div><div class="aeon-feature-output"><label for="aeon-storyboard-output" id="aeon-storyboard-output-label"></label><textarea id="aeon-storyboard-output" rows="21" maxlength="180000" spellcheck="true"></textarea><div class="aeon-feature-actions"><button type="button" id="aeon-storyboard-copy"></button><button type="button" id="aeon-storyboard-download"></button><button type="button" id="aeon-storyboard-clear"></button></div><div class="aeon-feature-status" id="aeon-storyboard-status" role="status" aria-live="polite"></div></div></div>';
    panels.append(panel);
    const get=id=>document.getElementById(id);
    const topic=get('aeon-storyboard-topic'),format=get('aeon-storyboard-format'),tone=get('aeon-storyboard-tone'),count=get('aeon-storyboard-count'),output=get('aeon-storyboard-output'),status=get('aeon-storyboard-status');
    let variation=0;
    let generatedOutput='';
    let generatedVariation=0;
    const current=()=>copy[language()];
    const setOptions=(select,items,selected)=>{
        const previous=selected||select.value;
        select.replaceChildren();
        items.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option);});
        select.value=items.some(item=>item[0]===previous)?previous:items[0][0];
    };
    const save=()=>{
        try{localStorage.setItem(storageKey,JSON.stringify({topic:topic.value.slice(0,240),format:format.value,tone:tone.value,count:count.value,output:output.value.slice(0,180000),variation,generated:Boolean(generatedOutput&&output.value===generatedOutput),generatedVariation}));}
        catch(error){status.textContent=language()==='en'?'Could not save this draft in the browser.':language()==='uk'?'Не вдалося зберегти чернетку в браузері.':'Не удалось сохранить черновик в браузере.';}
    };
    const render=()=>{
        const l=current(),lang=language();
        button.textContent=l.tab;
        get('aeon-storyboard-kicker').textContent=l.kicker;
        get('aeon-storyboard-title').textContent=l.title;
        get('aeon-storyboard-intro').textContent=l.intro;
        get('aeon-storyboard-topic-label').textContent=l.topic;
        topic.placeholder=l.topicPlaceholder;
        get('aeon-storyboard-format-label').textContent=l.format;
        get('aeon-storyboard-tone-label').textContent=l.mood;
        get('aeon-storyboard-count-label').textContent=l.scenes;
        get('aeon-storyboard-output-label').textContent=l.output;
        output.placeholder=l.outputPlaceholder;
        get('aeon-storyboard-generate').textContent=l.generate;
        get('aeon-storyboard-variation').textContent=l.variation;
        get('aeon-storyboard-copy').textContent=l.copy;
        get('aeon-storyboard-download').textContent=l.download;
        get('aeon-storyboard-clear').textContent=l.clear;
        setOptions(format,l.formats,format.value||'explainer');
        setOptions(tone,l.moods,tone.value||'cinematic');
        setOptions(count,l.countOptions,count.value||'6');
        if(!status.textContent)status.textContent=l.ready;
    };
    const clean=value=>value.trim().replace(/\s+/g,' ').slice(0,1000);
    const create=(preserveVariation=false,selectedVariation=variation)=>{
        const lang=language(),l=current(),subject=clean(topic.value)||(lang==='en'?'A new idea':lang==='uk'?'Нова ідея':'Новая идея');
        const sceneCount=Number(count.value)||6;
        const sequence=beats[lang];
        const start=(selectedVariation*3+subject.length)%sequence.length;
        const formatLabel=l.formats.find(item=>item[0]===format.value)?.[1]||format.value;
        const toneText=tones[lang][tone.value];
        const formatIntro={
            ru:{
                explainer:'Цель: последовательно раскрыть сложную тему простым визуальным языком.',
                lesson:'Цель: провести зрителя от исходного понятия к самостоятельной проверке понимания.',
                trailer:'Цель: создать эмоциональный ритм, обозначить конфликт идей и оставить сильный финальный образ.',
                presentation:'Цель: разделить материал на ясные визуальные тезисы, которые можно обсуждать по отдельности.'
            },
            en:{
                explainer:'Goal: explain a complex topic step by step through accessible visual language.',
                lesson:'Goal: guide the viewer from an initial concept to an independent comprehension check.',
                trailer:'Goal: create an emotional rhythm, introduce a conceptual tension, and leave a strong closing image.',
                presentation:'Goal: divide the material into clear visual points that can be discussed independently.'
            },
            uk:{
                explainer:'Мета: послідовно пояснити складну тему зрозумілою візуальною мовою.',
                lesson:'Мета: провести глядача від початкового поняття до самостійної перевірки розуміння.',
                trailer:'Мета: створити емоційний ритм, окреслити суперечність ідей і завершити виразним образом.',
                presentation:'Мета: поділити матеріал на чіткі візуальні тези, які можна обговорювати окремо.'
            }
        }[lang][format.value];
        const sections=[
            lang==='en'?'AEON CORE STORYBOARD':lang==='uk'?'РОЗКАДРУВАННЯ AEON CORE':'РАСКАДРОВКА AEON CORE',
            subject,
            (lang==='en'?'Format: ':lang==='uk'?'Формат: ':'Формат: ')+formatLabel,
            (lang==='en'?'Visual direction: ':lang==='uk'?'Візуальний напрям: ':'Визуальное направление: ')+toneText,
            formatIntro,
            ''
        ];
        for(let index=0;index<sceneCount;index++){
            const beat=sequence[(start+index)%sequence.length];
            const number=String(index+1).padStart(2,'0');
            sections.push(
                (lang==='en'?'SCENE ':lang==='uk'?'СЦЕНА ':'СЦЕНА ')+number+' · '+beat[0],
                (lang==='en'?'Frame and composition: ':lang==='uk'?'Кадр і композиція: ':'Кадр и композиция: ')+beat[1],
                (lang==='en'?'Camera and motion: ':lang==='uk'?'Камера та рух: ':'Камера и движение: ')+beat[2],
                (lang==='en'?'Narration or caption: ':lang==='uk'?'Озвучення або підпис: ':'Текст или дикторская реплика: ')+beat[3],
                (lang==='en'?'Sound and transition: ':lang==='uk'?'Звук і перехід: ':'Звук и переход: ')+beat[4],
                (lang==='en'?'Accessibility: ':lang==='uk'?'Доступність: ':'Доступность: ')+(lang==='en'?'Keep on-screen text readable, provide captions, and describe essential visual information in narration.':lang==='uk'?'Зберігайте читабельність екранного тексту, додавайте субтитри й озвучуйте важливу візуальну інформацію.':'Сохраняйте читаемость экранного текста, добавляйте субтитры и проговаривайте важную визуальную информацию.'),
                ''
            );
        }
        sections.push(
            l.production,
            (lang==='en'?'Colour and contrast: ':lang==='uk'?'Колір і контраст: ':'Цвет и контраст: ')+(lang==='en'?'Use one primary accent, a quiet background, and sufficient contrast for captions.':lang==='uk'?'Використовуйте один основний акцент, спокійний фон і достатній контраст для підписів.':'Используйте один основной акцент, спокойный фон и достаточный контраст подписей.'),
            (lang==='en'?'Typography: ':lang==='uk'?'Типографіка: ':'Типографика: ')+(lang==='en'?'Use no more than two type families and keep headings visually distinct from supporting text.':lang==='uk'?'Використовуйте не більше двох шрифтових родин і візуально відокремлюйте заголовки від пояснень.':'Используйте не более двух гарнитур и визуально отделяйте заголовки от пояснений.'),
            (lang==='en'?'Pacing: ':lang==='uk'?'Темп: ':'Темп: ')+(lang==='en'?'Vary wide, medium, and close frames; allow each key idea time to register.':lang==='uk'?'Чергуйте загальні, середні й крупні плани; залишайте час для сприйняття кожної важливої думки.':'Чередуйте общие, средние и крупные планы; оставляйте время на восприятие каждой важной мысли.'),
            (lang==='en'?'Sound: ':lang==='uk'?'Звук: ':'Звук: ')+(lang==='en'?'Keep narration clear, music below speech, and transitions consistent.':lang==='uk'?'Зберігайте чіткість озвучення, розміщуйте музику тихіше за голос і витримуйте єдиний характер переходів.':'Сохраняйте разборчивость речи, размещайте музыку тише голоса и выдерживайте единый характер переходов.'),
            (lang==='en'?'Final review: ':lang==='uk'?'Фінальна перевірка: ':'Финальная проверка: ')+(lang==='en'?'Check factual claims, captions, reading speed, contrast, rights to media, and the duration of each scene.':lang==='uk'?'Перевірте фактичні твердження, субтитри, швидкість читання, контраст, права на медіаматеріали й тривалість кожної сцени.':'Проверьте фактические утверждения, субтитры, скорость чтения, контраст, права на медиаматериалы и длительность сцен.'),
            '',
            l.note
        );
        output.value=sections.join('\n');
        generatedOutput=output.value;
        generatedVariation=selectedVariation;
        status.textContent=l.generated;
        if(!preserveVariation)variation++;
        save();
    };
    const copyText=async()=>{
        if(!output.value.trim()){status.textContent=current().empty;return;}
        try{await navigator.clipboard.writeText(output.value);status.textContent=current().copied;}
        catch(error){output.focus();output.select();const ok=document.execCommand('copy');status.textContent=ok?current().copied:current().copyFailed;}
    };
    const download=()=>{
        if(!output.value.trim()){status.textContent=current().empty;return;}
        const blob=new Blob([output.value],{type:'text/plain;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const link=document.createElement('a');
        link.href=url;link.download='AEON_CORE_STORYBOARD.txt';
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    const restore=()=>{
        try{
            const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
            if(saved&&typeof saved==='object'){
                if(typeof saved.topic==='string')topic.value=saved.topic.slice(0,240);
                if(typeof saved.format==='string')format.value=saved.format;
                if(typeof saved.tone==='string')tone.value=saved.tone;
                if(typeof saved.count==='string')count.value=saved.count;
                if(typeof saved.output==='string')output.value=saved.output.slice(0,180000);
                if(Number.isFinite(saved.variation))variation=Math.max(0,Math.min(10000,saved.variation));
                if(saved.generated===true&&typeof saved.output==='string'){generatedOutput=output.value;generatedVariation=Number.isFinite(saved.generatedVariation)?Math.max(0,Math.min(10000,saved.generatedVariation)):Math.max(0,variation-1);}
            }
        }catch(error){}
    };
    topic.addEventListener('input',save);
    format.addEventListener('change',save);
    tone.addEventListener('change',save);
    count.addEventListener('change',save);
    output.addEventListener('input',()=>{if(output.value!==generatedOutput)generatedOutput='';save();});
    get('aeon-storyboard-generate').addEventListener('click',()=>create());
    get('aeon-storyboard-variation').addEventListener('click',()=>create());
    get('aeon-storyboard-copy').addEventListener('click',copyText);
    get('aeon-storyboard-download').addEventListener('click',download);
    get('aeon-storyboard-clear').addEventListener('click',()=>{
        topic.value='';output.value='';variation=0;status.textContent=current().cleared;save();topic.focus();
    });
    render();
    restore();
    window.addEventListener('aeon:languagechange',()=>{
        const regenerate=Boolean(generatedOutput&&output.value===generatedOutput);
        render();
        if(regenerate)create(true,generatedVariation);
        else status.textContent=current().ready;
    });
})();