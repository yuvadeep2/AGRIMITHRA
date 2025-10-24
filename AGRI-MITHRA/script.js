// 🌍 Language Translations
const translations = {
  en: { title: "Welcome to AgriMithra 🌾", subtitle: "Your AI-powered farming assistant — in 13 Indian languages!" },
  hi: { title: "एग्रीमित्र में आपका स्वागत है 🌾", subtitle: "आपका एआई-सक्षम कृषि सहायक — 13 भारतीय भाषाओं में!" },
  ta: { title: "அக்ரிமித்ராவிற்கு வரவேற்கிறோம் 🌾", subtitle: "உங்கள் செயற்கை நுண்ணறிவு விவசாய உதவியாளர் — 13 இந்திய மொழிகளில்!" },
  te: { title: "అగ్రిమిత్రకు స్వాగతం 🌾", subtitle: "మీ AI ఆధారిత వ్యవసాయ సహాయకుడు — 13 భారతీయ భాషల్లో!" },
  kn: { title: "ಅಗ್ರಿಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ 🌾", subtitle: "ನಿಮ್ಮ AI ಚಾಲಿತ ಕೃಷಿ ಸಹಾಯಕ — 13 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ!" },
  ml: { title: "അഗ്രിമിത്രയിലേക്ക് സ്വാഗതം 🌾", subtitle: "നിങ്ങളുടെ AI കൃഷി സഹായി — 13 ഇന്ത്യൻ ഭാഷകളിൽ!" },
  bn: { title: "অ্যাগ্রিমিত্রাতে স্বাগতম 🌾", subtitle: "আপনার এআই কৃষি সহকারী — ১৩টি ভারতীয় ভাষায়!" },
  gu: { title: "એગ્રિમિત્રમાં આપનું સ્વાગત છે 🌾", subtitle: "તમારો એઆઇ આધારિત કૃષિ સહાયક — 13 ભારતીય ભાષાઓમાં!" },
  mr: { title: "अ‍ॅग्रीमित्र मध्ये आपले स्वागत आहे 🌾", subtitle: "आपला एआय-संचालित शेती सहाय्यक — 13 भारतीय भाषांमध्ये!" },
  pa: { title: "ਐਗਰੀਮਿੱਤਰ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ 🌾", subtitle: "ਤੁਹਾਡਾ ਏਆਈ ਖੇਤੀ ਸਹਾਇਕ — 13 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ!" },
  ur: { title: "ایگریمتر میں خوش آمدید 🌾", subtitle: "آپ کا AI زراعتی معاون — 13 بھارتی زبانوں میں!" },
  or: { title: "ଏଗ୍ରିମିତ୍ରକୁ ସ୍ୱାଗତ 🌾", subtitle: "ଆପଣଙ୍କର AI କୃଷି ସହାୟକ — 13 ଭାରତୀୟ ଭାଷାରେ!" },
  as: { title: "এগ্ৰিমিত্ৰলৈ স্বাগতম 🌾", subtitle: "আপোনাৰ AI কৃষি সহায়ক — 13 ভাৰতীয় ভাষাত!" }
};

// 🌐 Change Language
document.getElementById("languageSwitcher").addEventListener("change", function () {
  const lang = this.value;
  document.getElementById("heroTitle").innerText = translations[lang].title;
  document.getElementById("heroSubtitle").innerText = translations[lang].subtitle;
});

// 🎤 Voice Assistant
document.getElementById("voiceBtn").addEventListener("click", function () {
  const text = document.getElementById("heroSubtitle").innerText;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-IN";
  speechSynthesis.speak(utterance);
});
