(() => {
    const fileInput=document.getElementById('aeon-toolbox-hash-file');
    const expectedInput=document.getElementById('aeon-toolbox-hash-expected');
    const calculate=document.getElementById('aeon-toolbox-hash-run');
    const copy=document.getElementById('aeon-toolbox-hash-copy');
    const output=document.getElementById('aeon-toolbox-hash-result');
    if(!fileInput||!expectedInput||!calculate||!copy||!output)return;
    const maxBytes=100*1024*1024;
    let currentHash='';
    const label=(ru,en)=>document.documentElement.lang==='en'?en:ru;
    const copyText=async value=>{
        if(navigator.clipboard&&window.isSecureContext){
            await navigator.clipboard.writeText(value);
            return;
        }
        const field=document.createElement('textarea');
        field.value=value;
        field.setAttribute('readonly','');
        field.style.position='fixed';
        field.style.opacity='0';
        document.body.appendChild(field);
        field.select();
        const copied=document.execCommand('copy');
        field.remove();
        if(!copied)throw new Error('copy');
    };
    calculate.addEventListener('click',async()=>{
        const file=fileInput.files&&fileInput.files[0];
        currentHash='';
        if(!file){
            output.textContent=label('ВЫБЕРИТЕ ФАЙЛ','SELECT A FILE');
            return;
        }
        if(file.size>maxBytes){
            output.textContent=label('ФАЙЛ СЛИШКОМ БОЛЬШОЙ','FILE IS TOO LARGE')+' · 100 MB';
            return;
        }
        if(!window.crypto||!window.crypto.subtle){
            output.textContent=label('WEB CRYPTO НЕДОСТУПЕН','WEB CRYPTO IS UNAVAILABLE');
            return;
        }
        calculate.disabled=true;
        output.textContent=label('ВЫЧИСЛЕНИЕ...','CALCULATING...');
        try{
            const buffer=await file.arrayBuffer();
            const digest=await crypto.subtle.digest('SHA-256',buffer);
            currentHash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
            const expected=expectedInput.value.trim().toLowerCase().replace(/^sha-?256\s*:?\s*/,'').replace(/\s+/g,'');
            if(expected&&!/^[a-f0-9]{64}$/.test(expected)){
                output.textContent=label('НЕВЕРНЫЙ ФОРМАТ ЭТАЛОННОГО ХЕША','INVALID EXPECTED HASH FORMAT')+'\n'+currentHash;
                return;
            }
            const status=expected?(expected===currentHash?label('СОВПАДАЕТ','MATCHES'):label('НЕ СОВПАДАЕТ','DOES NOT MATCH')):label('ХЕШ ГОТОВ','HASH READY');
            output.textContent=file.name+' · '+status+'\nSHA-256: '+currentHash;
        }catch(error){
            output.textContent=label('НЕ УДАЛОСЬ ПРОЧИТАТЬ ФАЙЛ','COULD NOT READ FILE');
        }finally{
            calculate.disabled=false;
        }
    });
    copy.addEventListener('click',async()=>{
        if(!currentHash){
            output.textContent=label('СНАЧАЛА РАССЧИТАЙТЕ ХЕШ','CALCULATE THE HASH FIRST');
            return;
        }
        try{
            await copyText(currentHash);
            output.textContent=label('ХЕШ СКОПИРОВАН','HASH COPIED')+'\n'+currentHash;
        }catch(error){
            output.textContent=label('НЕ УДАЛОСЬ СКОПИРОВАТЬ ХЕШ','COULD NOT COPY HASH')+'\n'+currentHash;
        }
    });
})();