<<<<<<< HEAD
/* Spoken reminders (Web Speech API, free, built into the browser) */
=======
/* Spoken reminders (Web Speech API) */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
function speak(text,lang){
 if(!('speechSynthesis' in window))return 'Speech is not supported in this browser.';
 const s=window.speechSynthesis;s.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang=LANGS[lang].voice;u.rate=.85;
 const v=s.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang));if(v)u.voice=v;
 s.speak(u);return v?'':`No ${LANGS[lang].label} voice on this device; using the default voice.`;
}
