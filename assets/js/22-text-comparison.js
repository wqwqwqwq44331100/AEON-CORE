(() => {
    const first=document.getElementById('aeon-toolbox-compare-a');
    const second=document.getElementById('aeon-toolbox-compare-b');
    const button=document.getElementById('aeon-toolbox-compare-run');
    const download=document.getElementById('aeon-toolbox-compare-download');
    const output=document.getElementById('aeon-toolbox-compare-result');
    if(!first||!second||!button||!download||!output)return;
    const language=()=>document.documentElement.lang==='en'?'en':document.documentElement.lang==='uk'?'uk':'ru';
    const label=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const tokens=value=>value.normalize('NFKC').toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
    const counts=values=>values.reduce((map,value)=>map.set(value,(map.get(value)||0)+1),new Map());
    let report='';
    button.addEventListener('click',()=>{
        if(!first.value.trim()||!second.value.trim()){
            output.textContent=label('ВВЕДИТЕ ОБА ТЕКСТА','ENTER BOTH TEXTS','ВВЕДІТЬ ОБИДВА ТЕКСТИ');
            report='';
            return;
        }
        const a=tokens(first.value);
        const b=tokens(second.value);
        const ac=counts(a);
        const bc=counts(b);
        let common=0;
        let removed=0;
        let added=0;
        for(const [word,count] of ac){
            const other=bc.get(word)||0;
            common+=Math.min(count,other);
            removed+=Math.max(0,count-other);
        }
        for(const [word,count] of bc)added+=Math.max(0,count-(ac.get(word)||0));
        const similarity=a.length+b.length?Math.round(2*common/(a.length+b.length)*100):100;
        report=[
            label('СРАВНЕНИЕ ВЕРСИЙ ТЕКСТА','TEXT VERSION COMPARISON','ПОРІВНЯННЯ ВЕРСІЙ ТЕКСТУ'),
            label('СХОДСТВО','SIMILARITY','СХОЖІСТЬ')+': '+similarity+'%',
            label('ДОБАВЛЕНО СЛОВ','WORDS ADDED','ДОДАНО СЛІВ')+': '+added,
            label('УДАЛЕНО СЛОВ','WORDS REMOVED','ВИДАЛЕНО СЛІВ')+': '+removed,
            label('ОБЩИХ СЛОВ','SHARED WORDS','СПІЛЬНИХ СЛІВ')+': '+common,
            '',
            label('ВЕРСИЯ A','VERSION A','ВЕРСІЯ A'),
            first.value,
            '',
            label('ВЕРСИЯ B','VERSION B','ВЕРСІЯ B'),
            second.value
        ].join('\n');
        output.textContent=report.split('\n').slice(0,5).join('  ·  ');
    });
    download.addEventListener('click',()=>{
        if(!report){
            output.textContent=label('СНАЧАЛА СРАВНИТЕ ТЕКСТЫ','COMPARE THE TEXTS FIRST','СПОЧАТКУ ПОРІВНЯЙТЕ ТЕКСТИ');
            return;
        }
        const blob=new Blob([report],{type:'text/plain;charset=utf-8'});
        const url=URL.createObjectURL(blob);
        const anchor=document.createElement('a');
        anchor.href=url;
        anchor.download='aeon-core-text-comparison.txt';
        anchor.click();
        URL.revokeObjectURL(url);
    });
})();