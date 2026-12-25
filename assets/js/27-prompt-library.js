(() => {
    const controls=document.querySelector('#studio .studio-controls');
    const topic=document.getElementById('studio-topic');
    if(!controls||!topic||document.querySelector('details#aeon-prompt-library'))return;

    const data=[
        ['technology','technology','technology','How should AI systems explain the decisions they make?','Как системы ИИ должны объяснять принимаемые решения?'],
        ['technology','technology','technology','What makes a digital service accessible to everyone?','Что делает цифровой сервис доступным для разных людей?'],
        ['technology','technology','technology','How can privacy be designed into a product from the start?','Как заложить защиту приватности в продукт с самого начала?'],
        ['technology','technology','technology','What are the limits of automation in high-stakes decisions?','Где проходят границы автоматизации в ответственных решениях?'],
        ['technology','technology','technology','How can open standards improve the long-term life of software?','Как открытые стандарты влияют на долгосрочную поддержку программ?'],
        ['science','academic','science','How do researchers distinguish correlation from causation?','Как исследователи различают корреляцию и причинность?'],
        ['science','academic','science','What makes a scientific model useful and where does it fail?','Что делает научную модель полезной и где проходят её границы?'],
        ['science','academic','science','How should uncertainty be communicated in public research?','Как объяснять неопределённость научных результатов широкой аудитории?'],
        ['science','academic','science','How do peer review and reproducibility complement each other?','Как рецензирование и воспроизводимость дополняют друг друга?'],
        ['education','education','academic','How can learning be designed around curiosity and feedback?','Как строить обучение вокруг любопытства и обратной связи?'],
        ['education','education','academic','Which skills remain valuable as digital tools change?','Какие навыки сохраняют ценность при изменении цифровых инструментов?'],
        ['education','education','education','How can a complex subject be taught through small projects?','Как изучать сложную тему с помощью небольших проектов?'],
        ['business','business','strategic','How should a team choose what not to build?','Как команде определить, от каких функций стоит отказаться?'],
        ['business','business','strategic','What makes a resilient process during rapid change?','Что делает рабочий процесс устойчивым при быстрых изменениях?'],
        ['business','business','strategic','How can a service measure value beyond short-term growth?','Как оценивать ценность сервиса не только по краткосрочному росту?'],
        ['finance','finance','critical','How do incentives shape decisions in an economic system?','Как стимулы влияют на решения внутри экономической системы?'],
        ['finance','finance','critical','How can financial risk be explained without hiding uncertainty?','Как объяснять финансовые риски, не скрывая неопределённость?'],
        ['law','law','critical','How should digital rights balance privacy and accountability?','Как цифровые права сочетают приватность и подотчётность?'],
        ['law','law','critical','Why does the wording of a regulation matter in practice?','Почему точная формулировка нормативного акта важна на практике?'],
        ['society','social','critical','How does infrastructure influence equal access to opportunity?','Как инфраструктура влияет на равный доступ к возможностям?'],
        ['society','social','comparative','How do communities build trust after a public failure?','Как сообщества восстанавливают доверие после общественного кризиса?'],
        ['society','social','comparative','How do cities balance mobility, safety, and public space?','Как города сочетают мобильность, безопасность и общественные пространства?'],
        ['ecology','environment','strategic','What makes a city resilient to heat and extreme weather?','Что помогает городу быть устойчивым к жаре и экстремальной погоде?'],
        ['ecology','environment','strategic','How should the full life cycle of a product be evaluated?','Как оценивать полный жизненный цикл продукта?'],
        ['ecology','environment','comparative','Which trade-offs shape the transition to cleaner energy?','Какие компромиссы определяют переход к более чистой энергетике?'],
        ['art','culture','creative','How does geometry influence the emotional reading of an image?','Как геометрия влияет на эмоциональное восприятие изображения?'],
        ['art','culture','creative','How can a visual identity remain recognizable across formats?','Как сохранить узнаваемость визуального стиля в разных форматах?'],
        ['art','culture','creative','What happens when a familiar symbol is placed in a new context?','Что происходит, когда знакомый символ помещают в новый контекст?'],
        ['culture','culture','comparative','How does language shape what a community remembers?','Как язык влияет на коллективную память сообщества?'],
        ['culture','culture','comparative','How can cultural heritage be preserved without freezing it?','Как сохранять культурное наследие, не превращая его в неизменную форму?'],
        ['history','academic','comparative','How do archives change the interpretation of a historical event?','Как архивы меняют интерпретацию исторического события?'],
        ['history','academic','comparative','How do technology and geography shape the movement of ideas?','Как технологии и география влияют на распространение идей?'],
        ['psychology','personal','educational','How do attention and environment influence everyday decisions?','Как внимание и среда влияют на повседневные решения?'],
        ['psychology','personal','educational','What helps people revise a strongly held belief?','Что помогает человеку пересмотреть устойчивое убеждение?'],
        ['nature','environment','comparative','How do feedback loops support balance in an ecosystem?','Как обратные связи поддерживают равновесие экосистемы?'],
        ['engineering','technology','practical','How should a system be designed to fail safely?','Как проектировать систему так, чтобы её отказ оставался безопасным?'],
        ['engineering','technology','practical','How can maintenance be considered during the design stage?','Как учитывать обслуживание уже на этапе проектирования?'],
        ['lifestyle','personal','practical','How can a weekly plan leave room for uncertainty?','Как составить недельный план с запасом на неопределённость?'],
        ['philosophy','academic','critical','What is the difference between certainty and justified confidence?','Чем уверенность отличается от обоснованной степени доверия?'],
        ['philosophy','academic','comparative','Can a contradiction reveal a hidden assumption?','Может ли противоречие выявить скрытое допущение?']
    ];
    const ukrainianPrompts = ["Як системи ШІ мають пояснювати ухвалені рішення?","Що робить цифровий сервіс доступним для всіх?","Як закласти захист приватності в продукт від самого початку?","Де проходять межі автоматизації у рішеннях із високими ставками?","Як відкриті стандарти можуть подовжити життєвий цикл програмного забезпечення?","Як дослідники відрізняють кореляцію від причинно-наслідкового зв’язку?","Що робить наукову модель корисною та де проходять межі її застосування?","Як пояснювати невизначеність результатів досліджень широкій аудиторії?","Як рецензування та відтворюваність доповнюють одне одного?","Як побудувати навчання навколо допитливості та зворотного зв’язку?","Які навички залишаються цінними зі зміною цифрових інструментів?","Як навчати складної теми за допомогою невеликих проєктів?","Як команді визначити, від яких функцій варто відмовитися?","Що робить робочий процес стійким за швидких змін?","Як сервісу вимірювати цінність поза короткостроковим зростанням?","Як стимули формують рішення в економічній системі?","Як пояснювати фінансові ризики, не приховуючи невизначеності?","Як цифровим правам поєднати приватність і підзвітність?","Чому формулювання нормативного акта має практичне значення?","Як інфраструктура впливає на рівний доступ до можливостей?","Як громади відновлюють довіру після суспільної кризи?","Як міста поєднують мобільність, безпеку та громадський простір?","Що допомагає місту бути стійким до спеки й екстремальних погодних умов?","Як оцінювати повний життєвий цикл продукту?","Які компроміси визначають перехід до чистішої енергетики?","Як геометрія впливає на емоційне сприйняття зображення?","Як зберегти впізнаваність візуальної ідентичності в різних форматах?","Що відбувається, коли знайомий символ опиняється в новому контексті?","Як мова формує те, що запам’ятовує спільнота?","Як зберігати культурну спадщину, не перетворюючи її на незмінну форму?","Як архіви змінюють інтерпретацію історичної події?","Як технології та географія впливають на поширення ідей?","Як увага та середовище впливають на повсякденні рішення?","Що допомагає людям переглядати глибоко вкорінені переконання?","Як зворотні зв’язки підтримують рівновагу в екосистемі?","Як спроєктувати систему так, щоб її відмова була безпечною?","Як урахувати технічне обслуговування вже на етапі проєктування?","Як скласти тижневий план, залишивши місце для невизначеності?","Чим упевненість відрізняється від обґрунтованої довіри?","Чи може суперечність виявити приховане припущення?"];
    data.forEach((item,index)=>{item[5]=ukrainianPrompts[index]||item[4];});
    const copy={
        ru:{title:'БИБЛИОТЕКА ИДЕЙ И ВОПРОСОВ',description:'Выберите направление, найдите тему или используйте готовый исследовательский вопрос. Последние выбранные темы сохраняются локально.',search:'Поиск темы, области или ключевого слова',all:'Все области',recent:'Недавние темы',empty:'По вашему запросу ничего не найдено.',selected:'Тема добавлена в студию.',categories:[['all','Все области'],['technology','Технологии'],['science','Наука'],['education','Образование'],['business','Бизнес'],['finance','Экономика'],['law','Право'],['society','Общество'],['ecology','Экология'],['art','Искусство'],['culture','Культура'],['history','История'],['psychology','Психология'],['nature','Природа'],['engineering','Инженерия'],['lifestyle','Повседневная жизнь'],['philosophy','Философия']]},
        en:{title:'IDEA AND QUESTION LIBRARY',description:'Choose a field, search for a subject, or use a ready-made research question. Recently selected topics are stored locally.',search:'Search topics, fields, or keywords',all:'All fields',recent:'Recent topics',empty:'No topics match your search.',selected:'Topic added to the Studio.',categories:[['all','All fields'],['technology','Technology'],['science','Science'],['education','Education'],['business','Business'],['finance','Economics'],['law','Law'],['society','Society'],['ecology','Ecology'],['art','Art'],['culture','Culture'],['history','History'],['psychology','Psychology'],['nature','Nature'],['engineering','Engineering'],['lifestyle','Everyday life'],['philosophy','Philosophy']]},
        uk:{title:'БІБЛІОТЕКА ІДЕЙ І ЗАПИТАНЬ',description:'Оберіть галузь, знайдіть тему або скористайтеся готовим дослідницьким запитанням. Нещодавно обрані теми зберігаються локально.',search:'Пошук теми, галузі або ключового слова',all:'Усі галузі',recent:'Нещодавні теми',empty:'За вашим запитом нічого не знайдено.',selected:'Тему додано до студії.',categories:[['all','Усі галузі'],['technology','Технології'],['science','Наука'],['education','Освіта'],['business','Бізнес'],['finance','Економіка'],['law','Право'],['society','Суспільство'],['ecology','Екологія'],['art','Мистецтво'],['culture','Культура'],['history','Історія'],['psychology','Психологія'],['nature','Природа'],['engineering','Інженерія'],['lifestyle','Повсякденне життя'],['philosophy','Філософія']]}
    };
    const english=()=>window.AEON_LANG==='en';
    const localize=value=>window.AEON_LANG==='uk'&&typeof window.AEON_TRANSLATE==='function'?window.AEON_TRANSLATE(value,'uk'):value;
    const l=()=>copy[window.AEON_LANG==='uk'?'uk':english()?'en':'ru'];
    const historyKey='aeon_core_prompt_history_v1';
    const history=()=>{
        try{const value=JSON.parse(localStorage.getItem(historyKey)||'[]');return Array.isArray(value)?value.filter(item=>typeof item==='string').slice(0,12):[];}
        catch(error){return [];}
    };
    const panel=document.createElement('details');
    panel.id='aeon-prompt-library';
    panel.className='aeon-prompt-library';
    panel.innerHTML='<summary id="aeon-prompt-library-title"></summary><div class="aeon-prompt-library-body"><p id="aeon-prompt-library-description"></p><div class="aeon-prompt-library-filters"><input id="aeon-prompt-library-search" type="search" class="studio-input"><select id="aeon-prompt-library-category" class="studio-input"></select></div><div id="aeon-prompt-library-recent"></div><div id="aeon-prompt-library-results" class="aeon-prompt-library-results"></div><p id="aeon-prompt-library-status" role="status" aria-live="polite"></p></div>';
    const generation=document.getElementById('aeon-generation-context');
    if(generation)generation.insertAdjacentElement('afterend',panel);
    else controls.append(panel);
    const get=id=>document.getElementById(id);
    const translateField=key=>key;
    const render=()=>{
        const language=l();
        get('aeon-prompt-library-title').textContent=language.title;
        get('aeon-prompt-library-description').textContent=language.description;
        get('aeon-prompt-library-search').placeholder=language.search;
        const category=get('aeon-prompt-library-category');
        const current=category.value||'all';
        category.replaceChildren();
        language.categories.forEach(([value,label])=>{
            const option=document.createElement('option');
            option.value=value;
            option.textContent=label;
            category.append(option);
        });
        category.value=language.categories.some(([value])=>value===current)?current:'all';
        renderHistory();
        renderResults();
    };
    const renderHistory=()=>{
        const box=get('aeon-prompt-library-recent');
        box.replaceChildren();
        const recent=history();
        if(!recent.length)return;
        const label=document.createElement('strong');
        label.textContent=l().recent;
        box.append(label);
        recent.slice(0,6).forEach(value=>{
            const button=document.createElement('button');
            button.type='button';
            button.className='aeon-prompt-recent';
            button.textContent=value;
            button.addEventListener('click',()=>choose(value));
            box.append(button);
        });
    };
    const renderResults=()=>{
        const query=get('aeon-prompt-library-search').value.trim().toLocaleLowerCase();
        const category=get('aeon-prompt-library-category').value;
        const results=get('aeon-prompt-library-results');
        results.replaceChildren();
        const items=data.filter(item=>{
            const text=english()?item[3]:window.AEON_LANG==='uk'?item[5]:item[4];
            const search=(text+' '+item[0]+' '+item[1]+' '+item[2]).toLocaleLowerCase();
            return (category==='all'||item[0]===category)&&(!query||search.includes(query));
        }).slice(0,40);
        if(!items.length){
            const empty=document.createElement('p');
            empty.textContent=l().empty;
            results.append(empty);
            return;
        }
        items.forEach(item=>{
            const button=document.createElement('button');
            button.type='button';
            button.className='aeon-prompt-card';
            button.dataset.promptTopic=english()?item[3]:window.AEON_LANG==='uk'?item[5]:item[4];
            const categoryLabel=l().categories.find(entry=>entry[0]===item[0])?.[1]||item[0];
            const tag=document.createElement('span');
            tag.textContent=categoryLabel;
            const title=document.createElement('strong');
            title.textContent=english()?item[3]:window.AEON_LANG==='uk'?item[5]:item[4];
            button.append(tag,title);
            button.addEventListener('click',()=>choose(button.dataset.promptTopic,item[0],item[1]));
            results.append(button);
        });
    };
    const choose=(value,category='all',context='systems')=>{
        topic.value=value;
        topic.dispatchEvent(new Event('input',{bubbles:true}));
        topic.dispatchEvent(new Event('change',{bubbles:true}));
        const categorySelect=document.getElementById('studio-category');
        if(categorySelect&&category!=='all'&&[...categorySelect.options].some(option=>option.value===category)){
            categorySelect.value=category;
            categorySelect.dispatchEvent(new Event('change',{bubbles:true}));
        }
        const contextSelect=document.getElementById('aeon-generation-context-select');
        if(contextSelect&&context!=='all'){
            const mapped=['technology','engineering'].includes(category)?'technology':['science','education','history','nature'].includes(category)?'academic':['law','finance','business'].includes(category)?'ethics':['society','culture'].includes(category)?'social':['ecology'].includes(category)?'environment':['psychology','lifestyle'].includes(category)?'personal':context;
            if([...contextSelect.options].some(option=>option.value===mapped)){
                contextSelect.value=mapped;
                contextSelect.dispatchEvent(new Event('change',{bubbles:true}));
            }
        }
        try{
            const values=[value,...history().filter(item=>item!==value)].slice(0,12);
            localStorage.setItem(historyKey,JSON.stringify(values));
        }catch(error){}
        renderHistory();
        get('aeon-prompt-library-status').textContent=l().selected;
        topic.focus();
    };
    get('aeon-prompt-library-search').addEventListener('input',renderResults);
    get('aeon-prompt-library-category').addEventListener('change',renderResults);
    window.addEventListener('aeon:languagechange',render);
    window.addEventListener('storage',event=>{if(event.key===historyKey)renderHistory();});
    render();
})();