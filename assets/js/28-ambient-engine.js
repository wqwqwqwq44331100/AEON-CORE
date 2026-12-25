(() => {
    const stage=document.querySelector('.ambient-stage');
    const intro=document.querySelector('.workspace-intro');
    if(!stage||!intro||document.getElementById('aeon-motion-deck'))return;
    const storageKey='aeon_core_motion_engine_v1';
    const defaults={scene:'aurora',intensity:64,speed:100,particles:72,pointer:true,enabled:true,collapsed:false};
    const scenes=['aurora','orbit','tide','pulse','nebula','spiral','constellation','ribbons'];
    const locales={
        ru:{kicker:'AEON / АТМОСФЕРНЫЙ ДВИЖОК',title:'ДВИЖОК ВИЗУАЛЬНОГО ДВИЖЕНИЯ',description:'Настройте живую сцену: частицы, скорость, свечение и реакцию фона на курсор. Профиль сохраняется локально.',scene:'СЦЕНА',intensity:'ИНТЕНСИВНОСТЬ',speed:'СКОРОСТЬ',particles:'ЧАСТИЦЫ',pointer:'РЕАГИРОВАТЬ НА ДВИЖЕНИЕ КУРСОРА',randomize:'СЛУЧАЙНАЯ СЦЕНА',pause:'ПРИОСТАНОВИТЬ',resume:'ВОЗОБНОВИТЬ',reset:'СБРОСИТЬ',collapse:'СВЕРНУТЬ',expand:'РАЗВЕРНУТЬ',active:'ДВИЖОК АКТИВЕН',paused:'ДВИЖЕНИЕ ПРИОСТАНОВЛЕНО',sceneNames:[['aurora','АВРОРА'],['orbit','ОРБИТА'],['tide','ПРИЛИВ'],['pulse','ИМПУЛЬС'],['nebula','ТУМАННОСТЬ'],['spiral','СПИРАЛЬ'],['constellation','СОЗВЕЗДИЕ'],['ribbons','ЛЕНТЫ']]},
        uk:{kicker:'AEON / АТМОСФЕРНИЙ РУШІЙ',title:'РУШІЙ ВІЗУАЛЬНОГО РУХУ',description:'Налаштуйте живу сцену: частинки, швидкість, сяйво та реакцію тла на курсор. Профіль руху зберігається локально.',scene:'СЦЕНА',intensity:'ІНТЕНСИВНІСТЬ',speed:'ШВИДКІСТЬ',particles:'ЧАСТИНКИ',pointer:'РЕАГУВАТИ НА РУХ КУРСОРА',randomize:'ВИПАДКОВА СЦЕНА',pause:'ПРИЗУПИНИТИ РУХ',resume:'ВІДНОВИТИ РУХ',reset:'СКИНУТИ',collapse:'ЗГОРНУТИ',expand:'РОЗГОРНУТИ',active:'РУШІЙ АКТИВНИЙ',paused:'РУХ ПРИЗУПИНЕНО',sceneNames:[['aurora','ПОЛЯРНЕ СЯЙВО'],['orbit','ОРБІТА'],['tide','ПРИПЛИВ'],['pulse','ІМПУЛЬС'],['nebula','ТУМАННІСТЬ'],['spiral','СПІРАЛЬ'],['constellation','СУЗІР’Я'],['ribbons','СТРІЧКИ']]},
        en:{kicker:'AEON / AMBIENT ENGINE',title:'VISUAL MOTION ENGINE',description:'Shape a living scene with particles, speed, glow, and pointer response. Your motion profile is saved locally.',scene:'SCENE',intensity:'INTENSITY',speed:'SPEED',particles:'PARTICLES',pointer:'RESPOND TO POINTER MOVEMENT',randomize:'RANDOMIZE SCENE',pause:'PAUSE MOTION',resume:'RESUME MOTION',reset:'RESET',collapse:'COLLAPSE',expand:'EXPAND',active:'ENGINE ACTIVE',paused:'MOTION PAUSED',sceneNames:[['aurora','AURORA'],['orbit','ORBIT'],['tide','TIDE'],['pulse','PULSE'],['nebula','NEBULA'],['spiral','SPIRAL'],['constellation','CONSTELLATION'],['ribbons','RIBBONS']]}
    };
    const language=()=>window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru';
    const normalize=value=>{
        const result={...defaults};
        if(!value||typeof value!=='object'||Array.isArray(value))return result;
        if(scenes.includes(value.scene))result.scene=value.scene;
        if(Number.isFinite(value.intensity))result.intensity=Math.round(Math.max(0,Math.min(100,value.intensity)));
        if(Number.isFinite(value.speed))result.speed=Math.round(Math.max(50,Math.min(200,value.speed))/5)*5;
        if(Number.isFinite(value.particles))result.particles=Math.round(Math.max(12,Math.min(140,value.particles))/4)*4;
        for(const key of ['pointer','enabled','collapsed'])if(typeof value[key]==='boolean')result[key]=value[key];
        return result;
    };
    const read=()=>{try{return normalize(JSON.parse(localStorage.getItem(storageKey)||'null'));}catch(error){return {...defaults};}};
    let settings=read();
    const canvas=document.createElement('canvas');
    canvas.id='aeon-motion-canvas';
    canvas.className='aeon-motion-canvas';
    canvas.setAttribute('aria-hidden','true');
    stage.prepend(canvas);
    const context=canvas.getContext('2d',{alpha:true});
    const deck=document.createElement('section');
    deck.id='aeon-motion-deck';
    deck.className='aeon-motion-deck';
    deck.setAttribute('aria-labelledby','aeon-motion-title');
    deck.innerHTML='<div class="aeon-motion-head"><div><span id="aeon-motion-kicker" class="aeon-motion-kicker"></span><h3 id="aeon-motion-title"></h3><p id="aeon-motion-description"></p></div><button type="button" id="aeon-motion-collapse" class="aeon-motion-collapse" aria-controls="aeon-motion-controls" aria-expanded="true"></button></div><div id="aeon-motion-controls" class="aeon-motion-controls"><div class="aeon-motion-control"><label for="aeon-motion-scene" id="aeon-motion-scene-label"></label><select id="aeon-motion-scene"></select></div><div class="aeon-motion-control"><label for="aeon-motion-intensity"><span id="aeon-motion-intensity-label"></span><output id="aeon-motion-intensity-value"></output></label><input id="aeon-motion-intensity" type="range" min="0" max="100" step="1"></div><div class="aeon-motion-control"><label for="aeon-motion-speed"><span id="aeon-motion-speed-label"></span><output id="aeon-motion-speed-value"></output></label><input id="aeon-motion-speed" type="range" min="50" max="200" step="5"></div><div class="aeon-motion-control"><label for="aeon-motion-particles"><span id="aeon-motion-particles-label"></span><output id="aeon-motion-particles-value"></output></label><input id="aeon-motion-particles" type="range" min="12" max="140" step="4"></div><label class="aeon-motion-check"><input id="aeon-motion-pointer" type="checkbox"><span id="aeon-motion-pointer-label"></span></label><div class="aeon-motion-actions"><button type="button" id="aeon-motion-randomize"></button><button type="button" id="aeon-motion-pause" aria-pressed="false"></button><button type="button" id="aeon-motion-reset"></button><span id="aeon-motion-status" role="status" aria-live="polite"></span></div></div>';
    intro.insertAdjacentElement('afterend',deck);
    const get=id=>document.getElementById(id);
    const root=document.documentElement;
    const body=document.body;
    const sceneSelect=get('aeon-motion-scene');
    const controls=get('aeon-motion-controls');
    const collapseButton=get('aeon-motion-collapse');
    const reducedQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
    const particles=[];
    let width=1,height=1,ratio=1,frameId=0,lastFrame=0,pointerX=-1000,pointerY=-1000;
    const locale=()=>locales[language()];
    const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
    const accentRgb=()=>{
        const raw=getComputedStyle(root).getPropertyValue('--ac').trim();
        const match=/^#?([0-9a-f]{6})$/i.exec(raw);
        const hex=match?match[1]:'00f0ff';
        return [parseInt(hex.slice(0,2),16),parseInt(hex.slice(2,4),16),parseInt(hex.slice(4,6),16)];
    };
    const canAnimate=()=>{
        const preference=body.dataset.aeonMotion||'system';
        if(!settings.enabled||document.hidden||preference==='off'||preference==='reduced')return false;
        return preference==='full'||!reducedQuery.matches;
    };
    const makeParticle=()=>{
        const angle=Math.random()*Math.PI*2;
        return {x:Math.random()*width,y:Math.random()*height,baseY:Math.random()*height,vx:(Math.random()-.5)*.34,vy:(Math.random()-.5)*.28,phase:Math.random()*Math.PI*2,angle,radius:Math.random()*Math.min(width,height)*.48,size:.55+Math.random()*1.45,alpha:.22+Math.random()*.58};
    };
    const syncParticles=()=>{
        while(particles.length<settings.particles)particles.push(makeParticle());
        while(particles.length>settings.particles)particles.pop();
    };
    const draw=(time,move)=>{
        if(!context)return;
        const rgb=accentRgb(),strength=settings.intensity/100,speed=settings.speed/100,centerX=width/2,centerY=height/2;
        context.clearRect(0,0,width,height);
        if(move)particles.forEach(p=>{
            p.phase+=.006*speed;
            if(settings.scene==='orbit'){
                p.angle+=.0015*speed;
                p.x=centerX+Math.cos(p.angle+p.phase*.14)*p.radius;
                p.y=centerY+Math.sin(p.angle+p.phase*.14)*p.radius*.62;
            }else if(settings.scene==='spiral'){
                p.angle+=.0019*speed;
                const radius=p.radius*(.7+.28*(.5+.5*Math.sin(p.phase*.38)));
                p.x=centerX+Math.cos(p.angle+p.phase*.12)*radius;
                p.y=centerY+Math.sin(p.angle+p.phase*.12)*radius*.66;
            }else{
                const drift=settings.scene==='constellation' ? .42 : 1;
                p.x+=p.vx*speed*drift;
                p.y+=p.vy*speed*drift;
                if(settings.scene==='tide')p.y=p.baseY+Math.sin(p.x*.0022+p.phase)*18;
                if(settings.scene==='ribbons')p.y=p.baseY+Math.sin(p.x*.0018+p.phase)*32+Math.cos(p.x*.0009+p.phase*.7)*13;
                if(settings.scene==='pulse'){
                    const pulse=1+Math.sin(time*.00055*speed+p.phase)*.14;
                    p.x+=((p.x-centerX)*.00015)*(pulse-1);
                    p.y+=((p.y-centerY)*.00015)*(pulse-1);
                }
                if(settings.scene==='nebula'){p.x+=Math.sin(p.phase)*.22;p.y+=Math.cos(p.phase*.8)*.18;}
                if(settings.scene==='aurora')p.y+=Math.sin(p.x*.003+p.phase)*.13;
                if(p.x<-12)p.x=width+12;
                if(p.x>width+12)p.x=-12;
                if(p.y<-12)p.y=height+12;
                if(p.y>height+12)p.y=-12;
            }
            if(settings.pointer&&pointerX>=0){
                const dx=p.x-pointerX,dy=p.y-pointerY,distance=Math.hypot(dx,dy);
                if(distance>0&&distance<150){const force=(150-distance)/150*.12;p.x+=dx/distance*force*speed;p.y+=dy/distance*force*speed;}
            }
        });
        const linkDistance=settings.scene==='orbit'?132:settings.scene==='nebula'?118:settings.scene==='constellation'?158:settings.scene==='spiral'?126:settings.scene==='ribbons'?112:104;
        for(let i=0;i<particles.length;i++){
            const a=particles[i];
            context.beginPath();
            context.arc(a.x,a.y,a.size*(.65+strength*.55),0,Math.PI*2);
            context.fillStyle='rgba('+rgb.join(',')+','+(a.alpha*(.28+strength*.58))+')';
            context.fill();
            for(let j=i+1;j<particles.length;j++){
                const b=particles[j],distance=Math.hypot(a.x-b.x,a.y-b.y);
                if(distance<linkDistance){
                    context.beginPath();
                    context.moveTo(a.x,a.y);
                    context.lineTo(b.x,b.y);
                    context.strokeStyle='rgba('+rgb.join(',')+','+((1-distance/linkDistance)*strength*.2)+')';
                    context.lineWidth=.55;
                    context.stroke();
                }
            }
        }
    };
    const stop=()=>{if(frameId)cancelAnimationFrame(frameId);frameId=0;};
    const animate=time=>{
        frameId=0;
        if(document.hidden)return;
        lastFrame=time;
        draw(time,true);
        if(canAnimate())frameId=requestAnimationFrame(animate);
    };
    const start=()=>{
        stop();
        lastFrame=0;
        draw(performance.now(),false);
        if(canAnimate())frameId=requestAnimationFrame(animate);
    };
    const resize=()=>{
        if(!context)return;
        width=Math.max(1,stage.clientWidth||window.innerWidth);
        height=Math.max(1,stage.clientHeight||window.innerHeight);
        ratio=clamp(window.devicePixelRatio||1,1,1.6);
        canvas.width=Math.round(width*ratio);
        canvas.height=Math.round(height*ratio);
        context.setTransform(ratio,0,0,ratio,0,0);
        particles.forEach(p=>{p.x=clamp(p.x,0,width);p.y=clamp(p.y,0,height);});
        syncParticles();
        start();
    };
    const status=()=>{
        const l=locale();
        get('aeon-motion-status').textContent=settings.enabled?l.active+' · '+settings.particles+' '+l.particles.toLowerCase():l.paused;
    };
    const render=()=>{
        const l=locale();
        get('aeon-motion-kicker').textContent=l.kicker;
        get('aeon-motion-title').textContent=l.title;
        get('aeon-motion-description').textContent=l.description;
        get('aeon-motion-scene-label').textContent=l.scene;
        get('aeon-motion-intensity-label').textContent=l.intensity;
        get('aeon-motion-speed-label').textContent=l.speed;
        get('aeon-motion-particles-label').textContent=l.particles;
        get('aeon-motion-pointer-label').textContent=l.pointer;
        get('aeon-motion-randomize').textContent=l.randomize;
        get('aeon-motion-reset').textContent=l.reset;
        sceneSelect.replaceChildren();
        l.sceneNames.forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;sceneSelect.append(option);});
        sceneSelect.value=settings.scene;
        get('aeon-motion-intensity').value=String(settings.intensity);
        get('aeon-motion-intensity-value').textContent=settings.intensity+'%';
        get('aeon-motion-speed').value=String(settings.speed);
        get('aeon-motion-speed-value').textContent=(settings.speed/100).toFixed(2)+'×';
        get('aeon-motion-particles').value=String(settings.particles);
        get('aeon-motion-particles-value').textContent=String(settings.particles);
        get('aeon-motion-pointer').checked=settings.pointer;
        controls.hidden=settings.collapsed;
        collapseButton.setAttribute('aria-expanded',String(!settings.collapsed));
        collapseButton.textContent=settings.collapsed?l.expand:l.collapse;
        get('aeon-motion-pause').textContent=settings.enabled?l.pause:l.resume;
        get('aeon-motion-pause').setAttribute('aria-pressed',String(!settings.enabled));
        status();
    };
    const revealSelector='.aeon-core-workbench,.studio-layout,.archive-sec,.security-sec,.app-footer,#core-render .text-box,#core-render .visual-column,.studio-output-panel';
    let revealObserver=null;
    const refreshRevealState=()=>{
        if(revealObserver)revealObserver.disconnect();
        const targets=document.querySelectorAll(revealSelector);
        const animateReveal=settings.enabled&&canAnimate();
        targets.forEach(element=>{
            element.classList.add('aeon-motion-reveal');
            if(!animateReveal)element.classList.add('is-visible');
        });
        if(!animateReveal||!('IntersectionObserver'in window))return;
        revealObserver=new IntersectionObserver(entries=>{
            entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}});
        },{threshold:.08,rootMargin:'0px 0px -7% 0px'});
        targets.forEach(element=>{if(!element.classList.contains('is-visible'))revealObserver.observe(element);});
    };
    const apply=()=>{
        const duration=settings.speed/100;
        root.style.setProperty('--aeon-orb-speed-one',(20/duration)+'s');
        root.style.setProperty('--aeon-orb-speed-two',(24/duration)+'s');
        root.style.setProperty('--aeon-orb-speed-three',(17/duration)+'s');
        root.style.setProperty('--aeon-motion-strength',String(settings.intensity/100));
        body.dataset.aeonScene=settings.scene;
        body.dataset.aeonMotionOn=settings.enabled?'on':'off';
        body.dataset.aeonMotionPointer=settings.pointer?'on':'off';
        canvas.style.opacity=String((.06+settings.intensity/100*.54)*(settings.enabled?1:.28));
        syncParticles();
        start();
        refreshRevealState();
    };
    const persist=()=>{
        try{
            localStorage.setItem(storageKey,JSON.stringify({...settings,version:1,updatedAt:new Date().toISOString()}));
            get('aeon-motion-status').dataset.saved='true';
        }catch(error){get('aeon-motion-status').dataset.saved='false';}
        render();
        apply();
    };
    const setValue=(key,value)=>{settings=normalize({...settings,[key]:value});persist();};
    const randomize=()=>{
        const choices=scenes.filter(scene=>scene!==settings.scene);
        settings=normalize({...settings,scene:choices[Math.floor(Math.random()*choices.length)]||'aurora',intensity:35+Math.round(Math.random()*60),speed:70+Math.round(Math.random()*26)*5,particles:36+Math.round(Math.random()*24)*4,pointer:Math.random()>.18,enabled:true});
        persist();
    };
    sceneSelect.addEventListener('change',event=>setValue('scene',event.target.value));
    for(const [id,key] of [['aeon-motion-intensity','intensity'],['aeon-motion-speed','speed'],['aeon-motion-particles','particles']])get(id).addEventListener('input',event=>setValue(key,Number(event.target.value)));
    get('aeon-motion-pointer').addEventListener('change',event=>setValue('pointer',event.target.checked));
    get('aeon-motion-randomize').addEventListener('click',randomize);
    get('aeon-motion-pause').addEventListener('click',()=>setValue('enabled',!settings.enabled));
    get('aeon-motion-reset').addEventListener('click',()=>{settings={...defaults};persist();});
    collapseButton.addEventListener('click',()=>setValue('collapsed',!settings.collapsed));
    window.addEventListener('pointermove',event=>{
        if(!settings.pointer)return;
        pointerX=event.clientX;
        pointerY=event.clientY;
        root.style.setProperty('--aeon-pointer-x',((event.clientX/window.innerWidth-.5)*14).toFixed(1)+'px');
        root.style.setProperty('--aeon-pointer-y',((event.clientY/window.innerHeight-.5)*14).toFixed(1)+'px');
    },{passive:true});
    window.addEventListener('pointerleave',()=>{pointerX=-1000;pointerY=-1000;});
    window.addEventListener('resize',resize,{passive:true});
    document.addEventListener('visibilitychange',start);
    reducedQuery.addEventListener?.('change',start);
    window.addEventListener('aeon:languagechange',render);
    window.addEventListener('aeon:core-rendered',refreshRevealState);
    window.addEventListener('storage',event=>{if(event.key===storageKey){settings=read();render();apply();}});
    window.addEventListener('aeon:preferences-imported',()=>{settings=read();render();apply();});
    if('MutationObserver'in window){
        const observer=new MutationObserver(()=>refreshRevealState());
        const core=document.getElementById('core-render'),studio=document.getElementById('studio');
        if(core)observer.observe(core,{childList:true,subtree:true});
        if(studio)observer.observe(studio,{childList:true,subtree:true});
    }
    body.classList.add('aeon-motion-ready');
    render();
    resize();
    apply();
})();