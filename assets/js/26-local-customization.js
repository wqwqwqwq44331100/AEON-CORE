(() => {
    const dialog=document.getElementById('aeon-toolbox-dialog');
    const tabs=dialog?.querySelector('.aeon-toolbox-tabs');
    const panels=dialog?.querySelector('.aeon-toolbox-content');
    if(!dialog||!tabs||!panels||document.getElementById('aeon-customization-tab'))return;

    const storageKey='aeon_core_customization_v1';
    const generationKey='aeon_core_generation_options_v1';
    const defaults={preset:'aurora',accent:'#00f0ff',width:1440,scale:100,glow:24,density:'comfortable',grid:true,motion:'system'};
    const palettes={
        aurora:'#00f0ff',
        violet:'#a78bfa',
        amber:'#fbbf24',
        emerald:'#34d399',
        rose:'#fb7185',
        ice:'#7dd3fc',
        monochrome:'#d1d5db',
    custom:'#00f0ff'
    };
    const languages={
        ru:{
            tab:'ОФОРМЛЕНИЕ',
            kicker:'AEON CORE / ПЕРСОНАЛИЗАЦИЯ',
            title:'Настройка интерфейса',
            description:'Сохраните цвет, ширину, масштаб текста, плотность, фон и движение. Параметры хранятся в этом браузере.',
            palette:'ЦВЕТОВОЙ ПРОФИЛЬ',
            accent:'АКЦЕНТНЫЙ ЦВЕТ',
            width:'ШИРИНА КОНТЕНТА',
            scale:'МАСШТАБ ТЕКСТА',
            glow:'ИНТЕНСИВНОСТЬ ФОНА',
            density:'ПЛОТНОСТЬ ИНТЕРФЕЙСА',
            densityOptions:[['compact','Компактная'],['comfortable','Комфортная'],['spacious','Свободная']],
            grid:'Показывать фоновую сетку',
            motion:'АНИМАЦИИ',
            motionOptions:[['system','Как в системе'],['full','Полные'],['reduced','Уменьшенные'],['off','Выключены']],
            reset:'СБРОСИТЬ ВИД',
            export:'ЭКСПОРТ ПРОФИЛЯ',
            import:'ИМПОРТ ПРОФИЛЯ',
            file:'Выберите файл профиля',
            status:'Сохранено локально в этом браузере.',
            failed:'Не удалось сохранить настройки.',
            restored:'Настройки внешнего профиля импортированы.',
            invalid:'Файл профиля повреждён или не поддерживается.',
            exported:'Профиль загружен. Перенесите JSON на другое устройство и импортируйте его там.',
            transfer:'ПЕРЕНОС МЕЖДУ УСТРОЙСТВАМИ',
            transferText:'Экспортируйте настройки оформления, генератора, студии, чтения, рабочую вкладку и недавние темы на одном устройстве и импортируйте на другом. Архив, заметки, пароли и зашифрованный сейф не включаются. Автоматической облачной синхронизации нет.',
            widthValue:value=>value+' px',
            scaleValue:value=>value+'%',
            glowValue:value=>value+'%'
        },
        en:{
            tab:'APPEARANCE',
            kicker:'AEON CORE / PERSONALIZATION',
            title:'Interface customization',
            description:'Save your accent, content width, text scale, density, background, and motion preferences in this browser.',
            palette:'COLOR PROFILE',
            accent:'ACCENT COLOR',
            width:'CONTENT WIDTH',
            scale:'TEXT SCALE',
            glow:'BACKGROUND INTENSITY',
            density:'INTERFACE DENSITY',
            densityOptions:[['compact','Compact'],['comfortable','Comfortable'],['spacious','Spacious']],
            grid:'Show background grid',
            motion:'ANIMATIONS',
            motionOptions:[['system','Follow system'],['full','Full'],['reduced','Reduced'],['off','Off']],
            reset:'RESET APPEARANCE',
            export:'EXPORT PROFILE',
            import:'IMPORT PROFILE',
            file:'Choose profile file',
            status:'Saved locally in this browser.',
            failed:'Could not save preferences.',
            restored:'External profile settings imported.',
            invalid:'The profile file is invalid or unsupported.',
            exported:'Profile downloaded. Move the JSON file to another device and import it there.',
            transfer:'TRANSFER BETWEEN DEVICES',
            transferText:'Export your appearance, generator, Studio, reading, workspace, and recent-topic preferences on one device and import them on another. Archives, notes, passwords, and encrypted vault data are excluded. Automatic cloud synchronization is not enabled.',
            widthValue:value=>value+' px',
            scaleValue:value=>value+'%',
            glowValue:value=>value+'%'
        },
        uk:{
            tab:'ОФОРМЛЕННЯ',
            kicker:'AEON CORE / ПЕРСОНАЛІЗАЦІЯ',
            title:'Налаштування інтерфейсу',
            description:'Зберігайте акцентний колір, ширину вмісту, масштаб тексту, щільність, тло й параметри руху в цьому браузері.',
            palette:'КОЛЬОРОВИЙ ПРОФІЛЬ',
            accent:'АКЦЕНТНИЙ КОЛІР',
            width:'ШИРИНА ВМІСТУ',
            scale:'МАСШТАБ ТЕКСТУ',
            glow:'ІНТЕНСИВНІСТЬ ТЛА',
            density:'ЩІЛЬНІСТЬ ІНТЕРФЕЙСУ',
            densityOptions:[['compact','Компактна'],['comfortable','Комфортна'],['spacious','Простора']],
            grid:'Показувати фонову сітку',
            motion:'АНІМАЦІЇ',
            motionOptions:[['system','Як у системі'],['full','Повні'],['reduced','Зменшені'],['off','Вимкнені']],
            reset:'СКИНУТИ ОФОРМЛЕННЯ',
            export:'ЕКСПОРТУВАТИ ПРОФІЛЬ',
            import:'ІМПОРТУВАТИ ПРОФІЛЬ',
            file:'Оберіть файл профілю',
            status:'Збережено локально в цьому браузері.',
            failed:'Не вдалося зберегти налаштування.',
            restored:'Налаштування зовнішнього профілю імпортовано.',
            invalid:'Файл профілю пошкоджений або не підтримується.',
            exported:'Профіль завантажено. Перенесіть JSON-файл на інший пристрій та імпортуйте його там.',
            transfer:'ПЕРЕНЕСЕННЯ МІЖ ПРИСТРОЯМИ',
            transferText:'Експортуйте налаштування оформлення, генератора, студії, читання, робочої вкладки й недавніх тем на одному пристрої та імпортуйте на іншому. Архів, нотатки, паролі й зашифрований сейф не включаються. Автоматичної хмарної синхронізації немає.',
            widthValue:value=>value+' px',
            scaleValue:value=>value+'%',
            glowValue:value=>value+'%'
        }
    };
    const language=()=>languages[window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru'];
    const validColor=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
    const normalize=value=>{
        const result={...defaults};
        if(!value||typeof value!=='object'||Array.isArray(value))return result;
        if(Object.prototype.hasOwnProperty.call(palettes,value.preset))result.preset=value.preset;
        if(validColor(value.accent))result.accent=value.accent;
        if(Number.isFinite(value.width))result.width=Math.round(Math.max(1080,Math.min(1760,value.width)));
        if(Number.isFinite(value.scale))result.scale=Math.round(Math.max(90,Math.min(120,value.scale)));
        if(Number.isFinite(value.glow))result.glow=Math.round(Math.max(0,Math.min(60,value.glow)));
        if(['compact','comfortable','spacious'].includes(value.density))result.density=value.density;
        if(typeof value.grid==='boolean')result.grid=value.grid;
        if(['system','full','reduced','off'].includes(value.motion))result.motion=value.motion;
        return result;
    };
    const read=()=>{
        try{return normalize(JSON.parse(localStorage.getItem(storageKey)||'null'));}
        catch(error){return {...defaults};}
    };
    let settings=read();

    const button=document.createElement('button');
    button.type='button';
    button.id='aeon-customization-tab';
    button.className='aeon-toolbox-tab';
    button.dataset.toolTab='customization';
    button.setAttribute('role','tab');
    button.setAttribute('aria-selected','false');
    tabs.append(button);

    const panel=document.createElement('section');
    panel.className='aeon-toolbox-panel aeon-customization-panel';
    panel.dataset.toolPanel='customization';
    panel.hidden=true;
    panel.innerHTML='<div class="aeon-customization-head"><span class="aeon-toolbox-kicker" id="aeon-custom-kicker"></span><h3 id="aeon-custom-title"></h3><p id="aeon-custom-description"></p></div><div class="aeon-custom-grid"><div><label for="aeon-custom-preset" id="aeon-custom-palette-label"></label><select id="aeon-custom-preset" class="aeon-toolbox-search"></select></div><div><label for="aeon-custom-accent" id="aeon-custom-accent-label"></label><input id="aeon-custom-accent" class="aeon-custom-color" type="color"></div><div><label for="aeon-custom-width"><span id="aeon-custom-width-label"></span><strong id="aeon-custom-width-value"></strong></label><input id="aeon-custom-width" type="range" min="1080" max="1760" step="20"></div><div><label for="aeon-custom-scale"><span id="aeon-custom-scale-label"></span><strong id="aeon-custom-scale-value"></strong></label><input id="aeon-custom-scale" type="range" min="90" max="120" step="1"></div><div><label for="aeon-custom-glow"><span id="aeon-custom-glow-label"></span><strong id="aeon-custom-glow-value"></strong></label><input id="aeon-custom-glow" type="range" min="0" max="60" step="1"></div><div><label for="aeon-custom-density" id="aeon-custom-density-label"></label><select id="aeon-custom-density" class="aeon-toolbox-search"></select></div><div><label for="aeon-custom-motion" id="aeon-custom-motion-label"></label><select id="aeon-custom-motion" class="aeon-toolbox-search"></select></div></div><label class="aeon-custom-check"><input id="aeon-custom-grid" type="checkbox"><span id="aeon-custom-grid-label"></span></label><div class="aeon-custom-divider"></div><div class="aeon-custom-actions"><button type="button" id="aeon-custom-reset"></button><button type="button" class="primary" id="aeon-custom-export"></button><button type="button" id="aeon-custom-import"></button><input type="file" id="aeon-custom-file" accept="application/json,.json" hidden></div><div class="aeon-custom-transfer"><strong id="aeon-custom-transfer-title"></strong><p id="aeon-custom-transfer-text"></p></div><p id="aeon-custom-status" class="aeon-backup-status" role="status" aria-live="polite"></p>';
    panels.append(panel);

    const get=id=>document.getElementById(id);
    const status=message=>{get('aeon-custom-status').textContent=message;};
    const apply=()=>{
        const root=document.documentElement;
        root.style.setProperty('--ac',settings.accent);
        root.style.setProperty('--ac-hover',settings.accent);
        root.style.setProperty('--aeon-layout-width',settings.width+'px');
        root.style.setProperty('--aeon-ui-scale',String(settings.scale/100));
        root.style.setProperty('--aeon-glow-opacity',String(settings.glow/100));
        root.style.setProperty('--aeon-density-gap',settings.density==='compact'?'10px':settings.density==='spacious'?'24px':'16px');
        document.body.dataset.aeonGrid=settings.grid?'on':'off';
        document.body.dataset.aeonMotion=settings.motion;
        document.body.dataset.aeonDensity=settings.density;
        document.body.dataset.aeonTheme=settings.preset;
    };
    const persist=()=>{
        try{
            localStorage.setItem(storageKey,JSON.stringify({...settings,updatedAt:new Date().toISOString()}));
            apply();
            status(language().status);
            return true;
        }catch(error){
            status(language().failed);
            return false;
        }
    };
    const options=(select,values,selected)=>{
        select.replaceChildren();
        values.forEach(([value,label])=>{
            const option=document.createElement('option');
            option.value=value;
            option.textContent=label;
            select.append(option);
        });
        select.value=selected;
    };
    const updateValues=()=>{
        const l=language();
        get('aeon-custom-width-value').textContent=l.widthValue(settings.width);
        get('aeon-custom-scale-value').textContent=l.scaleValue(settings.scale);
        get('aeon-custom-glow-value').textContent=l.glowValue(settings.glow);
    };
    const render=()=>{
        const l=language();
        button.textContent=l.tab;
        get('aeon-custom-kicker').textContent=l.kicker;
        get('aeon-custom-title').textContent=l.title;
        get('aeon-custom-description').textContent=l.description;
        get('aeon-custom-palette-label').textContent=l.palette;
        get('aeon-custom-accent-label').textContent=l.accent;
        get('aeon-custom-width-label').textContent=l.width;
        get('aeon-custom-scale-label').textContent=l.scale;
        get('aeon-custom-glow-label').textContent=l.glow;
        get('aeon-custom-density-label').textContent=l.density;
        get('aeon-custom-motion-label').textContent=l.motion;
        get('aeon-custom-grid-label').textContent=l.grid;
        get('aeon-custom-reset').textContent=l.reset;
        get('aeon-custom-export').textContent=l.export;
        get('aeon-custom-import').textContent=l.import;
        get('aeon-custom-transfer-title').textContent=l.transfer;
        get('aeon-custom-transfer-text').textContent=l.transferText;
        const presetNames=window.AEON_LANG==='en'?[['aurora','Aurora'],['violet','Violet'],['amber','Amber'],['emerald','Emerald'],['rose','Rose'],['ice','Ice'],['monochrome','Monochrome'],['custom','Custom']]:window.AEON_LANG==='uk'?[['aurora','Аврора'],['violet','Фіолетовий'],['amber','Бурштиновий'],['emerald','Смарагдовий'],['rose','Рожевий'],['ice','Крижаний'],['monochrome','Монохромний'],['custom','Власний колір']]:[['aurora','Аврора'],['violet','Фиолетовый'],['amber','Янтарный'],['emerald','Изумрудный'],['rose','Розовый'],['ice','Ледяной'],['monochrome','Монохром'],['custom','Свой цвет']];
        options(get('aeon-custom-preset'),presetNames,settings.preset);
        options(get('aeon-custom-density'),l.densityOptions,settings.density);
        options(get('aeon-custom-motion'),l.motionOptions,settings.motion);
        get('aeon-custom-accent').value=settings.accent;
        get('aeon-custom-width').value=String(settings.width);
        get('aeon-custom-scale').value=String(settings.scale);
        get('aeon-custom-glow').value=String(settings.glow);
        get('aeon-custom-grid').checked=settings.grid;
        updateValues();
    };
    const openPanel=()=>{
        tabs.querySelectorAll('[data-tool-tab]').forEach(tab=>tab.setAttribute('aria-selected',String(tab===button)));
        panels.querySelectorAll('[data-tool-panel]').forEach(item=>item.hidden=item!==panel);
        panel.hidden=false;
        apply();
    };
    button.addEventListener('click',openPanel);
    tabs.querySelectorAll('[data-tool-tab]').forEach(tab=>{
        if(tab!==button)tab.addEventListener('click',()=>button.setAttribute('aria-selected','false'));
    });

    get('aeon-custom-preset').addEventListener('change',event=>{
        settings.preset=event.target.value;
        if(settings.preset!=='custom')settings.accent=palettes[settings.preset]||defaults.accent;
        render();
        persist();
    });
    get('aeon-custom-accent').addEventListener('input',event=>{
        settings.accent=event.target.value;
        settings.preset=Object.entries(palettes).find(([key,value])=>key!=='custom'&&value.toLowerCase()===settings.accent.toLowerCase())?.[0]||'custom';
        render();
        persist();
    });
    for(const [id,key] of [['aeon-custom-width','width'],['aeon-custom-scale','scale'],['aeon-custom-glow','glow']]){
        get(id).addEventListener('input',event=>{
            settings[key]=Number(event.target.value);
            updateValues();
            persist();
        });
    }
    get('aeon-custom-density').addEventListener('change',event=>{settings.density=event.target.value;persist();});
    get('aeon-custom-motion').addEventListener('change',event=>{settings.motion=event.target.value;persist();});
    get('aeon-custom-grid').addEventListener('change',event=>{settings.grid=event.target.checked;persist();});
    get('aeon-custom-reset').addEventListener('click',()=>{
        settings={...defaults};
        render();
        persist();
    });

    const toHex=buffer=>Array.from(new Uint8Array(buffer),value=>value.toString(16).padStart(2,'0')).join('');
    const digest=async value=>{
        if(!crypto?.subtle)throw new Error('Web Crypto unavailable');
        return toHex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)));
    };
    const download=(content,name)=>{
        const blob=new Blob([content],{type:'application/json;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const link=document.createElement('a');
        link.href=url;
        link.download=name;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
    };
    const transferKeys=['aeonCorePreferences_v1','aeon_reader_preferences','aeonCoreActiveWorkspaceTab_v1','aeon_core_prompt_history_v1','aeon_core_motion_engine_v1'];
    const normalizeMotionTransfer=value=>{
        if(!value||typeof value!=='object'||Array.isArray(value))return null;
        const clean={version:1};
        if(['aurora','orbit','tide','pulse','nebula'].includes(value.scene))clean.scene=value.scene;
        if(Number.isFinite(value.intensity))clean.intensity=Math.round(Math.max(0,Math.min(100,value.intensity)));
        if(Number.isFinite(value.speed))clean.speed=Math.round(Math.max(50,Math.min(200,value.speed))/5)*5;
        if(Number.isFinite(value.particles))clean.particles=Math.round(Math.max(12,Math.min(140,value.particles))/4)*4;
        for(const key of ['pointer','enabled','collapsed'])if(typeof value[key]==='boolean')clean[key]=value[key];
        return clean;
    };
    const readTransferable=()=>{
        const values={};
        for(const key of transferKeys){
            const value=localStorage.getItem(key);
            if(value===null)continue;
            if(key==='aeonCoreActiveWorkspaceTab_v1'){
                if(['core-render','studio','archive','security-center'].includes(value))values[key]=value==='archive'?'core-render':value;
                continue;
            }
            try{
                const parsed=JSON.parse(value);
                if(key==='aeon_core_motion_engine_v1'){
                    const clean=normalizeMotionTransfer(parsed);
                    if(clean)values[key]=JSON.stringify(clean);
                }
                if(key==='aeonCorePreferences_v1'&&parsed&&typeof parsed==='object'&&!Array.isArray(parsed)){
                    const clean={version:1,studio:{}};
                    for(const name of ['musicEnabled','autoEnabled','zenEnabled'])if(typeof parsed[name]==='boolean')clean[name]=parsed[name];
                    if(Number.isFinite(parsed.musicVolume))clean.musicVolume=Math.max(0,Math.min(100,parsed.musicVolume));
                    const allowedStudio=new Set(['studio-topic','studio-tone','studio-length','studio-art-style','studio-detail','studio-category','studio-audience','studio-purpose','studio-format']);
                    if(parsed.studio&&typeof parsed.studio==='object'&&!Array.isArray(parsed.studio))for(const [name,item] of Object.entries(parsed.studio))if(allowedStudio.has(name)&&typeof item==='string'&&item.length<=4000)clean.studio[name]=item;
                    values[key]=JSON.stringify(clean);
                }
                if(key==='aeon_reader_preferences'&&parsed&&typeof parsed==='object'&&!Array.isArray(parsed)){
                    const clean={};
                    if(Number.isFinite(parsed.fontSize))clean.fontSize=Math.max(15,Math.min(26,parsed.fontSize));
                    if(Number.isFinite(parsed.leading))clean.leading=Math.max(1.5,Math.min(2.2,parsed.leading));
                    values[key]=JSON.stringify(clean);
                }
                if(key==='aeon_core_prompt_history_v1'&&Array.isArray(parsed))values[key]=JSON.stringify(parsed.filter(item=>typeof item==='string'&&item.length<=160).slice(0,12));
            }catch(error){}
        }
        return values;
    };
    const sanitizeTransferable=raw=>{
        if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};
        const values={};
        for(const key of transferKeys){
            const value=raw[key];
            if(typeof value!=='string'||value.length>100000)continue;
            if(key==='aeonCoreActiveWorkspaceTab_v1'&&['core-render','studio','archive','security-center'].includes(value))values[key]=value==='archive'?'core-render':value;
            if(key==='aeon_core_motion_engine_v1'){
                try{
                    const clean=normalizeMotionTransfer(JSON.parse(value));
                    if(clean)values[key]=JSON.stringify(clean);
                }catch(error){}
            }
            if(key==='aeonCorePreferences_v1'||key==='aeon_reader_preferences'||key==='aeon_core_prompt_history_v1'){
                try{
                    const parsed=JSON.parse(value);
                    if(key==='aeon_core_prompt_history_v1'&&Array.isArray(parsed))values[key]=JSON.stringify(parsed.filter(item=>typeof item==='string'&&item.length<=160).slice(0,12));
                    if(key==='aeon_reader_preferences'&&parsed&&typeof parsed==='object'&&!Array.isArray(parsed)){
                        const clean={};
                        if(Number.isFinite(parsed.fontSize))clean.fontSize=Math.max(15,Math.min(26,parsed.fontSize));
                        if(Number.isFinite(parsed.leading))clean.leading=Math.max(1.5,Math.min(2.2,parsed.leading));
                        values[key]=JSON.stringify(clean);
                    }
                    if(key==='aeonCorePreferences_v1'&&parsed&&typeof parsed==='object'&&!Array.isArray(parsed)){
                        const clean={version:1,studio:{}};
                        for(const name of ['musicEnabled','autoEnabled','zenEnabled'])if(typeof parsed[name]==='boolean')clean[name]=parsed[name];
                        if(Number.isFinite(parsed.musicVolume))clean.musicVolume=Math.max(0,Math.min(100,parsed.musicVolume));
                        const allowedStudio=new Set(['studio-topic','studio-tone','studio-length','studio-art-style','studio-detail','studio-category','studio-audience','studio-purpose','studio-format']);
                        if(parsed.studio&&typeof parsed.studio==='object'&&!Array.isArray(parsed.studio))for(const [name,item] of Object.entries(parsed.studio))if(allowedStudio.has(name)&&typeof item==='string'&&item.length<=4000)clean.studio[name]=item;
                        values[key]=JSON.stringify(clean);
                    }
                }catch(error){}
            }
        }
        return values;
    };
    const exportProfile=async()=>{
        const generation=localStorage.getItem(generationKey);
        const core={app:'AEON_CORE_PORTABLE_PROFILE',version:1,createdAt:new Date().toISOString(),settings:{appearance:settings,generation:generation||null,transferable:readTransferable()}};
        const checksum=await digest(JSON.stringify(core));
        download(JSON.stringify({...core,checksum},null,2),'AEON_CORE_PROFILE_'+new Date().toISOString().slice(0,10)+'.json');
        status(language().exported);
    };
    const importProfile=async file=>{
        if(!file)return;
        try{
            if(file.size>1024*1024)throw new Error(language().invalid);
            const data=JSON.parse(await file.text());
            if(!data||data.app!=='AEON_CORE_PORTABLE_PROFILE'||data.version!==1||!data.settings||typeof data.settings!=='object'||typeof data.checksum!=='string')throw new Error(language().invalid);
            const core={app:data.app,version:data.version,createdAt:data.createdAt,settings:data.settings};
            if(await digest(JSON.stringify(core))!==data.checksum)throw new Error(language().invalid);
            settings=normalize(data.settings.appearance);
            localStorage.setItem(storageKey,JSON.stringify(settings));
            if(typeof data.settings.generation==='string'&&data.settings.generation.length<=100000){
                const generation=JSON.parse(data.settings.generation);
                if(generation&&typeof generation==='object'&&!Array.isArray(generation))localStorage.setItem(generationKey,JSON.stringify(generation));
            }
            const transferable=sanitizeTransferable(data.settings.transferable);
            for(const [key,value] of Object.entries(transferable)){
                localStorage.setItem(key,value);
                window.dispatchEvent(new StorageEvent('storage',{key,newValue:value,storageArea:localStorage}));
            }
            apply();
            render();
            window.dispatchEvent(new Event('aeon:preferences-imported'));
            status(language().restored);
        }catch(error){status(error.message||language().invalid);}
    };
    get('aeon-custom-export').addEventListener('click',()=>exportProfile().catch(()=>status(language().failed)));
    get('aeon-custom-import').addEventListener('click',()=>get('aeon-custom-file').click());
    get('aeon-custom-file').addEventListener('change',event=>{
        const file=event.target.files?.[0];
        event.target.value='';
        importProfile(file);
    });
    window.addEventListener('storage',event=>{
        if(event.key!==storageKey)return;
        settings=read();
        render();
        apply();
    });
    window.addEventListener('aeon:languagechange',render);
    window.addEventListener('aeon:core-rendered',apply);
    settings=normalize(settings);
    render();
    apply();
})();