(() => {
    const first=document.getElementById('aeon-toolbox-compare-a');
    const second=document.getElementById('aeon-toolbox-compare-b');
    const button=document.getElementById('aeon-toolbox-compare-run');
    const download=document.getElementById('aeon-toolbox-compare-download');
    const output=document.getElementById('aeon-toolbox-compare-result');
    if(!first||!second||!button||!download||!output)return;
    const english=()=>document.documentElement.lang==='en';
    const label=(ru,en)=>english()?en:ru;
    const tokens=value=>value.normalize('NFKC').toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
    const counts=values=>values.reduce((map,value)=>map.set(value,(map.get(value)||0)+1),new Map());
    let report='';
    button.addEventListener('click',()=>{
        if(!first.value.trim()||!second.value.trim()){
            output.textContent=label('ВВЕДИТЕ ОБА ТЕКСТА','ENTER BOTH TEXTS');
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
            label('СРАВНЕНИЕ ВЕРСИЙ ТЕКСТА','TEXT VERSION COMPARISON'),
            label('СХОДСТВО','SIMILARITY')+': '+similarity+'%',
            label('ДОБАВЛЕНО СЛОВ','WORDS ADDED')+': '+added,
            label('УДАЛЕНО СЛОВ','WORDS REMOVED')+': '+removed,
            label('ОБЩИХ СЛОВ','SHARED WORDS')+': '+common,
            '',
            label('ВЕРСИЯ A','VERSION A'),
            first.value,
            '',
            label('ВЕРСИЯ B','VERSION B'),
            second.value
        ].join('\n');
        output.textContent=report.split('\n').slice(0,5).join('  ·  ');
    });
    download.addEventListener('click',()=>{
        if(!report){
            output.textContent=label('СНАЧАЛА СРАВНИТЕ ТЕКСТЫ','COMPARE THE TEXTS FIRST');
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