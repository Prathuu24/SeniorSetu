<<<<<<< HEAD
/* Languages and every senior-facing string (Kannada, Hindi, English) */
=======
/* Languages and all senior-facing text (Kannada, Hindi, English) */
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
const LANGS={kn:{label:'ಕನ್ನಡ',voice:'kn-IN'},en:{label:'English',voice:'en-IN'},hi:{label:'हिन्दी',voice:'hi-IN'}};
const TASKS=['medicine','groceries','bills','doctor','tech'],WHENS=['morning','evening','tomorrow'];
const GUESS={medicine:/medic|pill|tablet|दवा|ಔಷಧ|ಮಾತ್ರೆ/i,groceries:/grocer|vegetable|किराना|सब्जी|ದಿನಸಿ|ತರಕಾರಿ/i,bills:/bill|pay|बिल|ಬಿಲ್/i,doctor:/doctor|hospital|डॉक्टर|ವೈದ್ಯ|ಆಸ್ಪತ್ರೆ/i,tech:/phone|tech|mobile|फोन|ಫೋನ್/i};

const T={
<<<<<<< HEAD
en:{hello:'Namaste',meds:'My medicines',book:'Book a volunteer',mine:'My bookings',em:'Emergency',back:'Back',now:'Take now',listen:'Listen',taken:'Taken',skip:'Skip',help:'Need help',helpSent:'Your family has been alerted.',next:'Next medicine',takeNow:'Take it now',noMeds:'No medicines yet. Your caretaker can add them.',done:'All done for today',of:'of',step:'Step',
 pickTask:'What do you need?',pickWho:'Who can help?',pickTime:'When?',payHow:'How will you pay?',cash:'Cash',cashSub:'Pay after the work is done',upi:'UPI',upiSub:'Pay from your phone app',total:'Cost',confirm:'Confirm booking',
 noVol:'No trusted volunteers offer this yet. Ask your caretaker to approve one.',noBook:'No bookings yet.',call:'Call',rate:'How was the help?',due:'Due now',late:n=>`${n} min late`,
 emQ:'Alert your family?',emYes:'Yes, alert now',emNo:'No',emOk:'Your family has been alerted.',out:'Log out',name:'Your name',pin:'4-digit PIN',code:'Family code',login:'Log in',create:'Create account',
 speak:'Tap to speak',heard:'You said',payNow:'Pay with UPI',iPaid:'I have paid',owe:(a,w)=>`Pay ${a} in cash to ${w} after the work.`,
 tasks:['Medicine pickup','Groceries','Bills','Doctor visit','Tech help'],times:['Today morning','Today evening','Tomorrow'],
 st:['Requested','Accepted','Completed','Declined'],ps:['Payment due','Payment sent','Paid'],
 say:(n,d,t)=>`Time to take your ${n}. ${d?d+'. ':''}It is ${t}.`},
hi:{hello:'नमस्ते',meds:'मेरी दवाइयाँ',book:'स्वयंसेवक बुक करें',mine:'मेरी बुकिंग',em:'आपातकाल',back:'वापस',now:'अभी लें',listen:'सुनें',taken:'ले ली',skip:'छोड़ें',help:'मदद चाहिए',helpSent:'आपके परिवार को सूचना भेज दी गई है।',next:'अगली दवा',takeNow:'अभी लें',noMeds:'अभी कोई दवा नहीं है। आपके देखभालकर्ता जोड़ सकते हैं।',done:'आज की सारी दवाइयाँ हो गईं',of:'में से',step:'चरण',
 pickTask:'आपको क्या चाहिए?',pickWho:'कौन मदद कर सकता है?',pickTime:'कब?',payHow:'भुगतान कैसे करेंगे?',cash:'नकद',cashSub:'काम के बाद दें',upi:'UPI',upiSub:'फोन ऐप से दें',total:'खर्च',confirm:'बुकिंग पक्की करें',
 noVol:'अभी कोई भरोसेमंद स्वयंसेवक यह काम नहीं करता। अपने देखभालकर्ता से कहें।',noBook:'अभी कोई बुकिंग नहीं।',call:'फोन करें',rate:'मदद कैसी रही?',due:'अभी लेनी है',late:n=>`${n} मिनट देर`,
 emQ:'परिवार को सूचित करें?',emYes:'हाँ, अभी बताएँ',emNo:'नहीं',emOk:'आपके परिवार को सूचना भेज दी गई है।',out:'लॉग आउट',name:'आपका नाम',pin:'4 अंकों का पिन',code:'परिवार कोड',login:'लॉग इन',create:'खाता बनाएँ',
 speak:'बोलने के लिए दबाएँ',heard:'आपने कहा',payNow:'UPI से भुगतान करें',iPaid:'मैंने भुगतान कर दिया',owe:(a,w)=>`काम के बाद ${w} को ${a} नकद दें।`,
 tasks:['दवा लाना','किराना','बिल भरना','डॉक्टर के पास','तकनीकी मदद'],times:['आज सुबह','आज शाम','कल'],
 st:['अनुरोध भेजा','स्वीकार हुआ','पूरा हुआ','अस्वीकृत'],ps:['भुगतान बाकी','भुगतान भेजा','चुकाया'],
 say:(n,d,t)=>`${n} लेने का समय हो गया है। ${d?d+'। ':''}समय ${t} है।`},
kn:{hello:'ನಮಸ್ಕಾರ',meds:'ನನ್ನ ಮಾತ್ರೆಗಳು',book:'ಸ್ವಯಂಸೇವಕರನ್ನು ಬುಕ್ ಮಾಡಿ',mine:'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು',em:'ತುರ್ತು',back:'ಹಿಂದೆ',now:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಿ',listen:'ಕೇಳಿ',taken:'ತೆಗೆದುಕೊಂಡೆ',skip:'ಬಿಟ್ಟುಬಿಡಿ',help:'ಸಹಾಯ ಬೇಕು',helpSent:'ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಲಾಗಿದೆ.',next:'ಮುಂದಿನ ಮಾತ್ರೆ',takeNow:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಿ',noMeds:'ಇನ್ನೂ ಮಾತ್ರೆ ಇಲ್ಲ. ನಿಮ್ಮ ಆರೈಕೆದಾರರು ಸೇರಿಸಬಹುದು.',done:'ಇಂದಿನ ಎಲ್ಲಾ ಮಾತ್ರೆಗಳು ಆಯಿತು',of:'ರಲ್ಲಿ',step:'ಹಂತ',
 pickTask:'ನಿಮಗೆ ಏನು ಬೇಕು?',pickWho:'ಯಾರು ಸಹಾಯ ಮಾಡಬಹುದು?',pickTime:'ಯಾವಾಗ?',payHow:'ಹೇಗೆ ಪಾವತಿಸುತ್ತೀರಿ?',cash:'ನಗದು',cashSub:'ಕೆಲಸದ ನಂತರ ಕೊಡಿ',upi:'UPI',upiSub:'ಫೋನ್ ಆ್ಯಪ್ ಮೂಲಕ',total:'ವೆಚ್ಚ',confirm:'ಬುಕಿಂಗ್ ದೃಢಪಡಿಸಿ',
 noVol:'ಇದಕ್ಕೆ ಇನ್ನೂ ನಂಬಿಕಸ್ಥ ಸ್ವಯಂಸೇವಕರಿಲ್ಲ. ನಿಮ್ಮ ಆರೈಕೆದಾರರಿಗೆ ಹೇಳಿ.',noBook:'ಇನ್ನೂ ಬುಕಿಂಗ್ ಇಲ್ಲ.',call:'ಕರೆ ಮಾಡಿ',rate:'ಸಹಾಯ ಹೇಗಿತ್ತು?',due:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಬೇಕು',late:n=>`${n} ನಿಮಿಷ ತಡ`,
 emQ:'ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಬೇಕೇ?',emYes:'ಹೌದು, ಈಗ ತಿಳಿಸಿ',emNo:'ಇಲ್ಲ',emOk:'ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಲಾಗಿದೆ.',out:'ಲಾಗ್ ಔಟ್',name:'ನಿಮ್ಮ ಹೆಸರು',pin:'4 ಅಂಕೆಯ ಪಿನ್',code:'ಕುಟುಂಬ ಕೋಡ್',login:'ಲಾಗ್ ಇನ್',create:'ಖಾತೆ ತೆರೆಯಿರಿ',
 speak:'ಮಾತನಾಡಲು ಒತ್ತಿ',heard:'ನೀವು ಹೇಳಿದ್ದು',payNow:'UPI ಮೂಲಕ ಪಾವತಿಸಿ',iPaid:'ನಾನು ಪಾವತಿಸಿದ್ದೇನೆ',owe:(a,w)=>`ಕೆಲಸದ ನಂತರ ${w} ಅವರಿಗೆ ${a} ನಗದು ಕೊಡಿ.`,
 tasks:['ಔಷಧ ತರುವುದು','ದಿನಸಿ','ಬಿಲ್ ಪಾವತಿ','ವೈದ್ಯರ ಭೇಟಿ','ತಂತ್ರಜ್ಞಾನ ಸಹಾಯ'],times:['ಇಂದು ಬೆಳಿಗ್ಗೆ','ಇಂದು ಸಂಜೆ','ನಾಳೆ'],
 st:['ವಿನಂತಿಸಲಾಗಿದೆ','ಒಪ್ಪಲಾಗಿದೆ','ಪೂರ್ಣವಾಯಿತು','ನಿರಾಕರಿಸಲಾಗಿದೆ'],ps:['ಪಾವತಿ ಬಾಕಿ','ಪಾವತಿ ಕಳುಹಿಸಲಾಗಿದೆ','ಪಾವತಿಸಲಾಗಿದೆ'],
=======
en:{hello:'Namaste',meds:'My medicines',ask:'Ask for help',mine:'My requests',em:'Emergency',back:'Back',now:'Take now',listen:'Listen',taken:'Taken',skip:'Skip',help:'Need help',helpSent:'Your family has been alerted.',next:'Next medicine',takeNow:'Take it now',noMeds:'No medicines yet. Your caretaker can add them.',done:'All done for today',of:'of',step:'Step',pickTask:'What do you need?',pickTime:'When do you need it?',send:'Send request',speak:'Tap to speak',heard:'You said',sentOk:'Request sent',noReq:'No requests yet.',call:'Call',rate:'How was the help?',due:'Due now',emQ:'Alert your family?',emYes:'Yes, alert now',emNo:'No',emOk:'Your family has been alerted.',out:'Log out',name:'Your name',pin:'4-digit PIN',code:'Family code',login:'Log in',create:'Create account',bridge:'A bridge between you and the people who help',helper:'Helper',
 tasks:['Medicine pickup','Groceries','Bills','Doctor visit','Tech help'],times:['Today morning','Today evening','Tomorrow'],st:['Requested','Accepted','Completed'],
 say:(n,d,t)=>`Time to take your ${n}. ${d?d+'. ':''}It is ${t}.`},
hi:{hello:'नमस्ते',meds:'मेरी दवाइयाँ',ask:'मदद माँगें',mine:'मेरे अनुरोध',em:'आपातकाल',back:'वापस',now:'अभी लें',listen:'सुनें',taken:'ले ली',skip:'छोड़ें',help:'मदद चाहिए',helpSent:'आपके परिवार को सूचना भेज दी गई है।',next:'अगली दवा',takeNow:'अभी लें',noMeds:'अभी कोई दवा नहीं है। आपके देखभालकर्ता जोड़ सकते हैं।',done:'आज की सारी दवाइयाँ हो गईं',of:'में से',step:'चरण',pickTask:'आपको क्या चाहिए?',pickTime:'कब चाहिए?',send:'अनुरोध भेजें',speak:'बोलने के लिए दबाएँ',heard:'आपने कहा',sentOk:'अनुरोध भेज दिया गया',noReq:'अभी कोई अनुरोध नहीं।',call:'फोन करें',rate:'मदद कैसी रही?',due:'अभी लेनी है',emQ:'परिवार को सूचित करें?',emYes:'हाँ, अभी बताएँ',emNo:'नहीं',emOk:'आपके परिवार को सूचना भेज दी गई है।',out:'लॉग आउट',name:'आपका नाम',pin:'4 अंकों का पिन',code:'परिवार कोड',login:'लॉग इन',create:'खाता बनाएँ',bridge:'आपके और मददगारों के बीच एक पुल',helper:'सहायक',
 tasks:['दवा लाना','किराना','बिल भरना','डॉक्टर के पास','तकनीकी मदद'],times:['आज सुबह','आज शाम','कल'],st:['अनुरोध भेजा','स्वीकार हुआ','पूरा हुआ'],
 say:(n,d,t)=>`${n} लेने का समय हो गया है। ${d?d+'। ':''}समय ${t} है।`},
kn:{hello:'ನಮಸ್ಕಾರ',meds:'ನನ್ನ ಮಾತ್ರೆಗಳು',ask:'ಸಹಾಯ ಕೇಳಿ',mine:'ನನ್ನ ವಿನಂತಿಗಳು',em:'ತುರ್ತು',back:'ಹಿಂದೆ',now:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಿ',listen:'ಕೇಳಿ',taken:'ತೆಗೆದುಕೊಂಡೆ',skip:'ಬಿಟ್ಟುಬಿಡಿ',help:'ಸಹಾಯ ಬೇಕು',helpSent:'ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಲಾಗಿದೆ.',next:'ಮುಂದಿನ ಮಾತ್ರೆ',takeNow:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಿ',noMeds:'ಇನ್ನೂ ಮಾತ್ರೆ ಇಲ್ಲ. ನಿಮ್ಮ ಆರೈಕೆದಾರರು ಸೇರಿಸಬಹುದು.',done:'ಇಂದಿನ ಎಲ್ಲಾ ಮಾತ್ರೆಗಳು ಆಯಿತು',of:'ರಲ್ಲಿ',step:'ಹಂತ',pickTask:'ನಿಮಗೆ ಏನು ಬೇಕು?',pickTime:'ಯಾವಾಗ ಬೇಕು?',send:'ವಿನಂತಿ ಕಳುಹಿಸಿ',speak:'ಮಾತನಾಡಲು ಒತ್ತಿ',heard:'ನೀವು ಹೇಳಿದ್ದು',sentOk:'ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿದೆ',noReq:'ಇನ್ನೂ ವಿನಂತಿ ಇಲ್ಲ.',call:'ಕರೆ ಮಾಡಿ',rate:'ಸಹಾಯ ಹೇಗಿತ್ತು?',due:'ಈಗ ತೆಗೆದುಕೊಳ್ಳಬೇಕು',emQ:'ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಬೇಕೇ?',emYes:'ಹೌದು, ಈಗ ತಿಳಿಸಿ',emNo:'ಇಲ್ಲ',emOk:'ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಲಾಗಿದೆ.',out:'ಲಾಗ್ ಔಟ್',name:'ನಿಮ್ಮ ಹೆಸರು',pin:'4 ಅಂಕೆಯ ಪಿನ್',code:'ಕುಟುಂಬ ಕೋಡ್',login:'ಲಾಗ್ ಇನ್',create:'ಖಾತೆ ತೆರೆಯಿರಿ',bridge:'ನಿಮ್ಮ ಮತ್ತು ಸಹಾಯಕರ ನಡುವಿನ ಸೇತುವೆ',helper:'ಸಹಾಯಕ',
 tasks:['ಔಷಧ ತರುವುದು','ದಿನಸಿ','ಬಿಲ್ ಪಾವತಿ','ವೈದ್ಯರ ಭೇಟಿ','ತಂತ್ರಜ್ಞಾನ ಸಹಾಯ'],times:['ಇಂದು ಬೆಳಿಗ್ಗೆ','ಇಂದು ಸಂಜೆ','ನಾಳೆ'],st:['ವಿನಂತಿಸಲಾಗಿದೆ','ಒಪ್ಪಲಾಗಿದೆ','ಪೂರ್ಣವಾಯಿತು'],
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
 say:(n,d,t)=>`${n} ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯ ಆಗಿದೆ. ${d?d+'. ':''}ಸಮಯ ${t}.`}
};
