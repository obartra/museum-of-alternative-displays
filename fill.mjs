import fs from 'node:fs';
const labels={"en":["Minute digits","Slow motion","Look from the side","Viewing angle"],"ca":["Dígits dels minuts","Càmera lenta","Mira de costat","Angle de visió"],"de":["Minutenziffern","Zeitlupe","Seitenansicht","Blickwinkel"],"eo":["Minutciferoj","Malrapida movo","Rigardu de flanke","Rigardangulo"],"es":["Dígitos de los minutos","Cámara lenta","Vista lateral","Ángulo de visión"],"fr":["Chiffres des minutes","Au ralenti","Vue de côté","Angle de vue"],"it":["Cifre dei minuti","Rallentatore","Vista laterale","Angolo di visione"],"ja":["分の数字","スローモーション","横から見る","視野角"],"ko":["분 표시","느린 동작","옆에서 보기","시야각"],"nl":["Minuutcijfers","Vertraagd afspelen","Zijaanzicht","Kijkhoek"],"pl":["Cyfry minut","Zwolnione tempo","Widok z boku","Kąt widzenia"],"pt_BR":["Dígitos dos minutos","Câmera lenta","Vista lateral","Ângulo de visão"],"ru":["Цифры минут","Замедленное движение","Вид сбоку","Угол обзора"],"zh_Hans":["分钟数字","慢动作","从侧面看","观看角度"],"zh_Hant":["分鐘數字","慢動作","從側面看","觀看角度"]};
const ids=["ferrofluid-display","grating-light-valve","photochromic-paint","aerial-imaging-plate"];
for(const [lang,words] of Object.entries(labels)){
 if(lang==='en')continue;
 const path='po/'+lang+'.po';
 let s=fs.readFileSync(path,'utf8');
 ids.forEach((id,i)=>{
 const key='msgctxt "piece.'+id+'.view.study.label"\nmsgid "'+labels.en[i]+'"\nmsgstr ';
 if(!s.includes(key)) throw Error(key);
 s=s.replace(key+'""',key+JSON.stringify(words[i]));
 });
 fs.writeFileSync(path,s);
}