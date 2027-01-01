(() => {
    const dialog=document.getElementById('aeon-toolbox-dialog');
    const tabs=dialog?.querySelector('.aeon-toolbox-tabs');
    const panels=dialog?.querySelector('.aeon-toolbox-content');
    if(!dialog||!tabs||!panels||dialog.querySelector('[data-tool-tab="knowledge-graph"]'))return;

    const storageKey='aeon_core_knowledge_graph_v1';
    const copy={
        ru:{
            tab:'КАРТА ЗНАНИЙ',
            kicker:'AEON CORE / СВЯЗИ И СТРУКТУРЫ',
            title:'КАРТА ЗНАНИЙ',
            intro:'Собирайте понятия, вопросы, источники и идеи в связанную структуру. Перемещайте узлы, уточняйте отношения и передавайте результат в Studio.',
            name:'НАЗВАНИЕ УЗЛА',
            namePlaceholder:'Название',
            type:'ТИП УЗЛА',
            types:[['concept','Понятие'],['question','Вопрос'],['evidence','Свидетельство'],['source','Источник'],['person','Участник'],['project','Проект']],
            detail:'ОПИСАНИЕ',
            detailPlaceholder:'Краткое описание',
            save:'СОХРАНИТЬ УЗЕЛ',
            fresh:'НОВЫЙ УЗЕЛ',
            remove:'УДАЛИТЬ УЗЕЛ',
            search:'ПОИСК ПО КАРТЕ',
            searchPlaceholder:'Найти понятие или описание',
            from:'ОТКУДА',
            to:'КУДА',
            relation:'ТИП СВЯЗИ',
            relationPlaceholder:'Например: влияет на',
            addRelation:'СОЗДАТЬ СВЯЗЬ',
            graph:'ВИЗУАЛЬНАЯ КАРТА',
            nodes:'УЗЛЫ',
            edges:'СВЯЗИ',
            nodeList:'СПИСОК УЗЛОВ',
            edgeList:'СПИСОК СВЯЗЕЙ',
            export:'ЭКСПОРТ JSON',
            import:'ИМПОРТ JSON',
            studio:'ПЕРЕДАТЬ В STUDIO',
            empty:'Добавьте первый узел, чтобы построить карту.',
            noNodes:'Совпадений не найдено.',
            noEdges:'Связей пока нет.',
            selected:'Узел выбран.',
            saved:'Изменения сохранены.',
            added:'Узел добавлен.',
            updated:'Узел обновлён.',
            deleted:'Узел удалён.',
            edgeAdded:'Связь добавлена.',
            edgeDeleted:'Связь удалена.',
            invalidName:'Введите название узла.',
            duplicate:'Узел с таким названием уже существует.',
            invalidEdge:'Выберите два разных существующих узла.',
            invalidRelation:'Укажите название связи.',
            importDone:'Карта знаний импортирована.',
            importFailed:'Не удалось импортировать файл.',
            exportFailed:'Не удалось сохранить файл.',
            storageFailed:'Не удалось сохранить карту в этом браузере.',
            sent:'Структура передана в Studio.',
            studioMissing:'Поле дополнительного контекста Studio недоступно.',
            fileTooLarge:'Файл превышает допустимый размер.',
            deleteNode:'Удалить узел и связанные с ним связи?',
            deleteEdge:'Удалить эту связь?',
            detailLabel:'Описание',
            relationArrow:'связь'
        },
        en:{
            tab:'KNOWLEDGE MAP',
            kicker:'AEON CORE / RELATIONS AND STRUCTURES',
            title:'KNOWLEDGE MAP',
            intro:'Bring concepts, questions, sources, and ideas into one connected structure. Refine relationships and send the result to Studio.',
            name:'NODE NAME',
            namePlaceholder:'Name',
            type:'NODE TYPE',
            types:[['concept','Concept'],['question','Question'],['evidence','Evidence'],['source','Source'],['person','Person'],['project','Project']],
            detail:'DESCRIPTION',
            detailPlaceholder:'Short description',
            save:'SAVE NODE',
            fresh:'NEW NODE',
            remove:'DELETE NODE',
            search:'SEARCH THE MAP',
            searchPlaceholder:'Find a concept or description',
            from:'FROM',
            to:'TO',
            relation:'RELATION TYPE',
            relationPlaceholder:'For example: influences',
            addRelation:'ADD RELATION',
            graph:'VISUAL MAP',
            nodes:'NODES',
            edges:'RELATIONS',
            nodeList:'NODE LIST',
            edgeList:'RELATION LIST',
            export:'EXPORT JSON',
            import:'IMPORT JSON',
            studio:'SEND TO STUDIO',
            empty:'Add the first node to build the map.',
            noNodes:'No matching nodes.',
            noEdges:'No relations yet.',
            selected:'Node selected.',
            saved:'Changes saved.',
            added:'Node added.',
            updated:'Node updated.',
            deleted:'Node deleted.',
            edgeAdded:'Relation added.',
            edgeDeleted:'Relation deleted.',
            invalidName:'Enter a node name.',
            duplicate:'A node with this name already exists.',
            invalidEdge:'Choose two different existing nodes.',
            invalidRelation:'Enter a relation name.',
            importDone:'Knowledge map imported.',
            importFailed:'Could not import the file.',
            exportFailed:'Could not save the file.',
            storageFailed:'Could not save the map in this browser.',
            sent:'Structure sent to Studio.',
            studioMissing:'The Studio context field is unavailable.',
            fileTooLarge:'The file exceeds the allowed size.',
            deleteNode:'Delete this node and its connected relations?',
            deleteEdge:'Delete this relation?',
            detailLabel:'Description',
            relationArrow:'relation'
        },
        uk:{
            tab:'МАПА ЗНАНЬ',
            kicker:'AEON CORE / ЗВ’ЯЗКИ ТА СТРУКТУРИ',
            title:'МАПА ЗНАНЬ',
            intro:'Об’єднуйте поняття, запитання, джерела й ідеї в єдину структуру. Уточнюйте зв’язки та передавайте результат до Studio.',
            name:'НАЗВА ВУЗЛА',
            namePlaceholder:'Назва',
            type:'ТИП ВУЗЛА',
            types:[['concept','Поняття'],['question','Запитання'],['evidence','Свідчення'],['source','Джерело'],['person','Учасник'],['project','Проєкт']],
            detail:'ОПИС',
            detailPlaceholder:'Короткий опис',
            save:'ЗБЕРЕГТИ ВУЗОЛ',
            fresh:'НОВИЙ ВУЗОЛ',
            remove:'ВИДАЛИТИ ВУЗОЛ',
            search:'ПОШУК НА МАПІ',
            searchPlaceholder:'Знайти поняття або опис',
            from:'ЗВІДКИ',
            to:'КУДИ',
            relation:'ТИП ЗВ’ЯЗКУ',
            relationPlaceholder:'Наприклад: впливає на',
            addRelation:'СТВОРИТИ ЗВ’ЯЗОК',
            graph:'ВІЗУАЛЬНА МАПА',
            nodes:'ВУЗЛИ',
            edges:'ЗВ’ЯЗКИ',
            nodeList:'СПИСОК ВУЗЛІВ',
            edgeList:'СПИСОК ЗВ’ЯЗКІВ',
            export:'ЕКСПОРТ JSON',
            import:'ІМПОРТ JSON',
            studio:'ПЕРЕДАТИ ДО STUDIO',
            empty:'Додайте перший вузол, щоб побудувати мапу.',
            noNodes:'Збігів не знайдено.',
            noEdges:'Зв’язків поки немає.',
            selected:'Вузол вибрано.',
            saved:'Зміни збережено.',
            added:'Вузол додано.',
            updated:'Вузол оновлено.',
            deleted:'Вузол видалено.',
            edgeAdded:'Зв’язок додано.',
            edgeDeleted:'Зв’язок видалено.',
            invalidName:'Введіть назву вузла.',
            duplicate:'Вузол із такою назвою вже існує.',
            invalidEdge:'Оберіть два різні наявні вузли.',
            invalidRelation:'Укажіть назву зв’язку.',
            importDone:'Мапу знань імпортовано.',
            importFailed:'Не вдалося імпортувати файл.',
            exportFailed:'Не вдалося зберегти файл.',
            storageFailed:'Не вдалося зберегти мапу в цьому браузері.',
            sent:'Структуру передано до Studio.',
            studioMissing:'Поле додаткового контексту Studio недоступне.',
            fileTooLarge:'Файл перевищує допустимий розмір.',
            deleteNode:'Видалити вузол і пов’язані з ним зв’язки?',
            deleteEdge:'Видалити цей зв’язок?',
            detailLabel:'Опис',
            relationArrow:'зв’язок'
        }
    };

    const button=document.createElement('button');
    button.type='button';
    button.className='aeon-toolbox-tab aeon-feature-tab';
    button.id='aeon-knowledge-graph-tab';
    button.dataset.toolTab='knowledge-graph';
    button.setAttribute('role','tab');
    button.setAttribute('aria-selected','false');
    tabs.append(button);

    const panel=document.createElement('section');
    panel.className='aeon-toolbox-panel aeon-feature-panel aeon-knowledge-graph-panel';
    panel.id='aeon-knowledge-graph-panel';
    panel.dataset.toolPanel='knowledge-graph';
    panel.hidden=true;
    panel.innerHTML='<div class="aeon-feature-heading"><span class="aeon-toolbox-kicker" id="aeon-kg-kicker"></span><h3 id="aeon-kg-title"></h3><p id="aeon-kg-intro"></p></div><div class="aeon-kg-layout"><section class="aeon-kg-builder"><div class="aeon-kg-fields"><label for="aeon-kg-name" id="aeon-kg-name-label"></label><input id="aeon-kg-name" maxlength="100"><label for="aeon-kg-type" id="aeon-kg-type-label"></label><select id="aeon-kg-type"></select><label for="aeon-kg-detail" id="aeon-kg-detail-label"></label><textarea id="aeon-kg-detail" rows="3" maxlength="2000"></textarea><div class="aeon-feature-actions"><button type="button" class="primary" id="aeon-kg-save"></button><button type="button" id="aeon-kg-new"></button><button type="button" class="danger" id="aeon-kg-delete-node" disabled></button></div></div><div class="aeon-kg-relation"><label for="aeon-kg-from" id="aeon-kg-from-label"></label><select id="aeon-kg-from"></select><label for="aeon-kg-to" id="aeon-kg-to-label"></label><select id="aeon-kg-to"></select><label for="aeon-kg-relation-name" id="aeon-kg-relation-label"></label><input id="aeon-kg-relation-name" maxlength="80"><button type="button" class="primary" id="aeon-kg-add-relation"></button></div></section><section class="aeon-kg-visual"><div class="aeon-kg-toolbar"><label for="aeon-kg-search" id="aeon-kg-search-label"></label><input type="search" id="aeon-kg-search" maxlength="120"><div class="aeon-kg-counts"><span><strong id="aeon-kg-node-count">0</strong><span id="aeon-kg-nodes-label"></span></span><span><strong id="aeon-kg-edge-count">0</strong><span id="aeon-kg-edges-label"></span></span></div></div><div class="aeon-kg-canvas-wrap"><svg id="aeon-kg-canvas" viewBox="0 0 920 520" role="img" aria-label="Knowledge map"></svg></div><div class="aeon-kg-lists"><section><h4 id="aeon-kg-node-list-title"></h4><div id="aeon-kg-node-list" class="aeon-kg-list"></div></section><section><h4 id="aeon-kg-edge-list-title"></h4><div id="aeon-kg-edge-list" class="aeon-kg-list"></div></section></div><div class="aeon-feature-actions aeon-kg-actions"><button type="button" id="aeon-kg-export"></button><button type="button" id="aeon-kg-import"></button><input type="file" id="aeon-kg-file" accept="application/json,.json" hidden><button type="button" id="aeon-kg-to-studio" class="primary"></button></div><div class="aeon-feature-status" id="aeon-kg-status" role="status" aria-live="polite"></div></section></div>';
    panels.append(panel);

    const get=id=>document.getElementById(id);
    const name=get('aeon-kg-name');
    const type=get('aeon-kg-type');
    const detail=get('aeon-kg-detail');
    const from=get('aeon-kg-from');
    const to=get('aeon-kg-to');
    const relationName=get('aeon-kg-relation-name');
    const search=get('aeon-kg-search');
    const canvas=get('aeon-kg-canvas');
    const nodeList=get('aeon-kg-node-list');
    const edgeList=get('aeon-kg-edge-list');
    const status=get('aeon-kg-status');
    let nodes=[];
    let edges=[];
    let selectedNode='';
    let statusKey='';

    const language=()=>copy[window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru'];
    const makeId=()=>window.crypto?.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
    const clean=value=>String(value||'').trim().replace(/\s+/g,' ');
    const option=(value,label)=>{const element=document.createElement('option');element.value=value;element.textContent=label;return element;};
    const setStatus=key=>{statusKey=key;status.textContent=language()[key]||'';};
    const persist=message=>{
        try{
            localStorage.setItem(storageKey,JSON.stringify({schema:'AEON_CORE_KNOWLEDGE_GRAPH',version:1,updatedAt:new Date().toISOString(),nodes,edges}));
            setStatus(message||'saved');
            return true;
        }catch(error){
            setStatus('storageFailed');
            return false;
        }
    };
    const normalize=source=>{
        if(!source||source.schema!=='AEON_CORE_KNOWLEDGE_GRAPH'||source.version!==1||!Array.isArray(source.nodes)||!Array.isArray(source.edges)||source.nodes.length>100||source.edges.length>300)throw new Error('schema');
        const ids=new Set();
        const validNodes=source.nodes.map(item=>{
            if(!item||typeof item.id!=='string'||typeof item.name!=='string'||typeof item.type!=='string'||typeof item.detail!=='string'||item.name.length>100||item.detail.length>2000||!['concept','question','evidence','source','person','project'].includes(item.type)||ids.has(item.id))throw new Error('node');
            ids.add(item.id);
            return {id:item.id,name:clean(item.name),type:item.type,detail:item.detail.trim(),createdAt:Number.isFinite(item.createdAt)?item.createdAt:Date.now()};
        });
        const edgeIds=new Set();
        const validEdges=source.edges.map(item=>{
            if(!item||typeof item.id!=='string'||typeof item.from!=='string'||typeof item.to!=='string'||typeof item.label!=='string'||item.label.length>80||item.from===item.to||!ids.has(item.from)||!ids.has(item.to)||edgeIds.has(item.id))throw new Error('edge');
            edgeIds.add(item.id);
            return {id:item.id,from:item.from,to:item.to,label:clean(item.label),createdAt:Number.isFinite(item.createdAt)?item.createdAt:Date.now()};
        });
        return {nodes:validNodes,edges:validEdges};
    };
    const setSelect=(select,items,placeholder,selected)=>{
        const previous=selected||select.value;
        select.replaceChildren();
        if(!items.length)select.append(option('',placeholder));
        else items.forEach(item=>select.append(option(item.value,item.label)));
        select.value=items.some(item=>item.value===previous)?previous:(items[0]?.value||'');
    };
    const renderOptions=()=>{
        const l=language();
        setSelect(type,l.types.map(item=>({value:item[0],label:item[1]})),l.type,'concept');
        const items=nodes.map(item=>({value:item.id,label:item.name}));
        setSelect(from,items,l.from);
        setSelect(to,items,l.to);
    };
    const clearForm=()=>{
        selectedNode='';
        name.value='';
        type.value='concept';
        detail.value='';
        get('aeon-kg-delete-node').disabled=true;
        get('aeon-kg-save').textContent=language().save;
    };
    const selectNode=id=>{
        const item=nodes.find(node=>node.id===id);
        if(!item)return;
        selectedNode=id;
        name.value=item.name;
        type.value=item.type;
        detail.value=item.detail;
        get('aeon-kg-delete-node').disabled=false;
        get('aeon-kg-save').textContent=language().updated;
        setStatus('selected');
        renderGraph();
    };
    const svgElement=(tag,attributes,text)=>{
        const element=document.createElementNS('http://www.w3.org/2000/svg',tag);
        Object.entries(attributes||{}).forEach(([key,value])=>element.setAttribute(key,String(value)));
        if(text!==undefined)element.textContent=text;
        return element;
    };
    const positions=items=>{
        const count=items.length;
        return items.map((item,index)=>{
            const angle=(Math.PI*2*index/Math.max(count,1))-Math.PI/2;
            const radiusX=count===1?0:Math.min(330,190+count*12);
            const radiusY=count===1?0:Math.min(170,100+count*7);
            return {item,x:460+Math.cos(angle)*radiusX,y:260+Math.sin(angle)*radiusY};
        });
    };
    const renderGraph=()=>{
        const l=language();
        const query=clean(search.value).toLocaleLowerCase();
        const visible=nodes.filter(item=>(item.name+' '+item.detail+' '+item.type).toLocaleLowerCase().includes(query));
        const visibleIds=new Set(visible.map(item=>item.id));
        const locations=positions(visible);
        const byId=new Map(locations.map(item=>[item.item.id,item]));
        canvas.replaceChildren();
        const defs=svgElement('defs');
        const marker=svgElement('marker',{id:'aeon-kg-arrow',viewBox:'0 0 10 10',refX:'9',refY:'5',markerWidth:'7',markerHeight:'7',orient:'auto-start-reverse'});
        marker.append(svgElement('path',{d:'M 0 0 L 10 5 L 0 10 z',fill:'var(--ac,#35dff0)'}));
        defs.append(marker);
        canvas.append(defs);
        if(!visible.length){
            canvas.append(svgElement('text',{x:'460',y:'260','text-anchor':'middle',class:'aeon-kg-empty'},nodes.length?l.noNodes:l.empty));
        }
        edges.filter(edge=>visibleIds.has(edge.from)&&visibleIds.has(edge.to)).forEach(edge=>{
            const a=byId.get(edge.from),b=byId.get(edge.to);
            if(!a||!b)return;
            canvas.append(svgElement('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'aeon-kg-link','marker-end':'url(#aeon-kg-arrow)'}));
            canvas.append(svgElement('text',{x:(a.x+b.x)/2,y:(a.y+b.y)/2-8,'text-anchor':'middle',class:'aeon-kg-link-label'},edge.label));
        });
        locations.forEach(location=>{
            const item=location.item;
            const group=svgElement('g',{class:'aeon-kg-node'+(item.id===selectedNode?' is-selected':''),transform:'translate('+location.x+' '+location.y+')',tabindex:'0',role:'button','aria-label':item.name});
            group.append(svgElement('circle',{r:'51'}));
            group.append(svgElement('text',{y:'-4','text-anchor':'middle',class:'aeon-kg-node-name'},item.name.length>22?item.name.slice(0,21)+'…':item.name));
            group.append(svgElement('text',{y:'17','text-anchor':'middle',class:'aeon-kg-node-type'},l.types.find(entry=>entry[0]===item.type)?.[1]||item.type));
            group.addEventListener('click',()=>selectNode(item.id));
            group.addEventListener('keydown',event=>{
                if(event.key==='Enter'||event.key===' '){event.preventDefault();selectNode(item.id);}
            });
            canvas.append(group);
        });
        get('aeon-kg-node-count').textContent=String(nodes.length);
        get('aeon-kg-edge-count').textContent=String(edges.length);
    };
    const makeButton=(label,action,className)=>{
        const control=document.createElement('button');
        control.type='button';
        control.textContent=label;
        if(className)control.className=className;
        control.addEventListener('click',action);
        return control;
    };
    const renderLists=()=>{
        const l=language();
        const query=clean(search.value).toLocaleLowerCase();
        nodeList.replaceChildren();
        const visibleNodes=nodes.filter(item=>(item.name+' '+item.detail+' '+item.type).toLocaleLowerCase().includes(query));
        if(!visibleNodes.length){
            const empty=document.createElement('p');empty.className='aeon-kg-empty-list';empty.textContent=nodes.length?l.noNodes:l.empty;nodeList.append(empty);
        }
        visibleNodes.forEach(item=>{
            const row=document.createElement('div');row.className='aeon-kg-list-row';
            const select=makeButton(item.name,()=>selectNode(item.id),'aeon-kg-list-select'+(item.id===selectedNode?' is-active':''));
            const meta=document.createElement('small');meta.textContent=(l.types.find(entry=>entry[0]===item.type)?.[1]||item.type)+(item.detail?' · '+item.detail.slice(0,100):'');
            const remove=makeButton('×',()=>{
                if(!window.confirm(l.deleteNode))return;
                nodes=nodes.filter(node=>node.id!==item.id);
                edges=edges.filter(edge=>edge.from!==item.id&&edge.to!==item.id);
                if(selectedNode===item.id)clearForm();
                persist('deleted');render();
            },'aeon-kg-remove');
            remove.setAttribute('aria-label',l.remove+': '+item.name);
            const content=document.createElement('div');content.className='aeon-kg-list-content';content.append(select,meta);
            row.append(content,remove);nodeList.append(row);
        });
        edgeList.replaceChildren();
        const visibleEdges=edges.filter(edge=>{
            const a=nodes.find(item=>item.id===edge.from),b=nodes.find(item=>item.id===edge.to);
            return a&&b&&((a.name+' '+b.name+' '+edge.label).toLocaleLowerCase().includes(query));
        });
        if(!visibleEdges.length){
            const empty=document.createElement('p');empty.className='aeon-kg-empty-list';empty.textContent=l.noEdges;edgeList.append(empty);
        }
        visibleEdges.forEach(edge=>{
            const a=nodes.find(item=>item.id===edge.from),b=nodes.find(item=>item.id===edge.to);
            const row=document.createElement('div');row.className='aeon-kg-list-row';
            const label=document.createElement('span');label.className='aeon-kg-edge-text';label.textContent=a.name+' — '+edge.label+' → '+b.name;
            const remove=makeButton('×',()=>{
                if(!window.confirm(l.deleteEdge))return;
                edges=edges.filter(item=>item.id!==edge.id);
                persist('edgeDeleted');render();
            },'aeon-kg-remove');
            remove.setAttribute('aria-label',l.deleteEdge);
            row.append(label,remove);edgeList.append(row);
        });
    };
    const render=()=>{
        const l=language();
        button.textContent=l.tab;
        get('aeon-kg-kicker').textContent=l.kicker;
        get('aeon-kg-title').textContent=l.title;
        get('aeon-kg-intro').textContent=l.intro;
        get('aeon-kg-name-label').textContent=l.name;
        name.placeholder=l.namePlaceholder;
        get('aeon-kg-type-label').textContent=l.type;
        get('aeon-kg-detail-label').textContent=l.detail;
        detail.placeholder=l.detailPlaceholder;
        get('aeon-kg-search-label').textContent=l.search;
        search.placeholder=l.searchPlaceholder;
        get('aeon-kg-from-label').textContent=l.from;
        get('aeon-kg-to-label').textContent=l.to;
        get('aeon-kg-relation-label').textContent=l.relation;
        relationName.placeholder=l.relationPlaceholder;
        get('aeon-kg-save').textContent=selectedNode?l.updated:l.save;
        get('aeon-kg-new').textContent=l.fresh;
        get('aeon-kg-delete-node').textContent=l.remove;
        get('aeon-kg-add-relation').textContent=l.addRelation;
        get('aeon-kg-nodes-label').textContent=' '+l.nodes;
        get('aeon-kg-edges-label').textContent=' '+l.edges;
        get('aeon-kg-node-list-title').textContent=l.nodeList;
        get('aeon-kg-edge-list-title').textContent=l.edgeList;
        get('aeon-kg-export').textContent=l.export;
        get('aeon-kg-import').textContent=l.import;
        get('aeon-kg-to-studio').textContent=l.studio;
        canvas.setAttribute('aria-label',l.graph);
        renderOptions();
        renderGraph();
        renderLists();
        if(statusKey)status.textContent=l[statusKey]||'';
    };
    const addOrUpdateNode=()=>{
        const label=clean(name.value).slice(0,100);
        if(!label){setStatus('invalidName');name.focus();return;}
        const duplicate=nodes.some(item=>item.id!==selectedNode&&item.name.toLocaleLowerCase()===label.toLocaleLowerCase());
        if(duplicate){setStatus('duplicate');return;}
        const fields={name:label,type:type.value,detail:detail.value.trim().slice(0,2000)};
        if(selectedNode){
            const item=nodes.find(node=>node.id===selectedNode);
            if(!item)return;
            Object.assign(item,fields);
            persist('updated');
        }else{
            nodes.push({id:makeId(),...fields,createdAt:Date.now()});
            persist('added');
        }
        renderOptions();
        renderGraph();
        renderLists();
    };
    const addRelation=()=>{
        const a=from.value,b=to.value,label=clean(relationName.value).slice(0,80);
        if(!a||!b||a===b||!nodes.some(item=>item.id===a)||!nodes.some(item=>item.id===b)){setStatus('invalidEdge');return;}
        if(!label){setStatus('invalidRelation');relationName.focus();return;}
        if(edges.some(edge=>edge.from===a&&edge.to===b&&edge.label.toLocaleLowerCase()===label.toLocaleLowerCase())){setStatus('duplicate');return;}
        edges.push({id:makeId(),from:a,to:b,label,createdAt:Date.now()});
        persist('edgeAdded');
        relationName.value='';
        render();
    };
    const exportGraph=()=>{
        try{
            const payload={schema:'AEON_CORE_KNOWLEDGE_GRAPH',version:1,exportedAt:new Date().toISOString(),nodes,edges};
            const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
            const url=URL.createObjectURL(blob);
            const link=document.createElement('a');
            link.href=url;
            link.download='AEON_CORE_KNOWLEDGE_MAP_'+new Date().toISOString().slice(0,10)+'.json';
            document.body.append(link);link.click();link.remove();
            setTimeout(()=>URL.revokeObjectURL(url),1000);
        }catch(error){setStatus('exportFailed');}
    };
    const importGraph=async file=>{
        if(!file)return;
        try{
            if(file.size>1024*1024)throw new Error('size');
            const data=JSON.parse(await file.text());
            const parsed=normalize(data);
            nodes=parsed.nodes;
            edges=parsed.edges;
            selectedNode='';
            persist('importDone');
            clearForm();
            render();
        }catch(error){setStatus(error.message==='size'?'fileTooLarge':'importFailed');}
        finally{get('aeon-kg-file').value='';}
    };
    const sendToStudio=()=>{
        const target=document.getElementById('studio-source-notes');
        if(!target){setStatus('studioMissing');return;}
        const byId=new Map(nodes.map(item=>[item.id,item]));
        const sections=nodes.map(item=>{
            const outgoing=edges.filter(edge=>edge.from===item.id).map(edge=>edge.label+' → '+(byId.get(edge.to)?.name||''));
            const incoming=edges.filter(edge=>edge.to===item.id).map(edge=>(byId.get(edge.from)?.name||'')+' → '+edge.label);
            return [item.name,item.detail,...(outgoing.length?outgoing:[]),...(incoming.length?incoming:[])].filter(Boolean).join('\n');
        });
        const text=sections.join('\n\n');
        target.value=[target.value.trim(),text].filter(Boolean).join('\n\n').slice(0,4000);
        target.dispatchEvent(new Event('input',{bubbles:true}));
        const studioLink=document.querySelector('[data-section-link="studio"]');
        if(studioLink)studioLink.click();
        dialog.close();
        setStatus('sent');
    };

    get('aeon-kg-save').addEventListener('click',addOrUpdateNode);
    get('aeon-kg-new').addEventListener('click',clearForm);
    get('aeon-kg-delete-node').addEventListener('click',()=>{
        if(!selectedNode||!window.confirm(language().deleteNode))return;
        const id=selectedNode;
        nodes=nodes.filter(item=>item.id!==id);
        edges=edges.filter(item=>item.from!==id&&item.to!==id);
        clearForm();persist('deleted');render();
    });
    get('aeon-kg-add-relation').addEventListener('click',addRelation);
    get('aeon-kg-export').addEventListener('click',exportGraph);
    get('aeon-kg-import').addEventListener('click',()=>get('aeon-kg-file').click());
    get('aeon-kg-file').addEventListener('change',event=>importGraph(event.target.files?.[0]));
    get('aeon-kg-to-studio').addEventListener('click',sendToStudio);
    search.addEventListener('input',()=>{renderGraph();renderLists();});
    name.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();addOrUpdateNode();}});
    try{
        const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
        if(saved){
            const restored=normalize(saved);
            nodes=restored.nodes;
            edges=restored.edges;
        }
    }catch(error){
        nodes=[];
        edges=[];
    }
    render();
    window.addEventListener('aeon:languagechange',render);
    window.addEventListener('aeon:preferences-imported',()=>{
        try{
            const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
            if(saved){const restored=normalize(saved);nodes=restored.nodes;edges=restored.edges;clearForm();render();}
        }catch(error){}
    });
})();