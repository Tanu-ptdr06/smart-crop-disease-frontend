import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Crop Disease Detector",
        home: "Home",
        upload: "Upload",
        history: "History",
        about: "About",
        language: "Language",
        footer: "© 2025 SmartCrop Disease Detection. All rights reserved.",
        homeHeading:
          "Upload a leaf image, detect disease instantly, and get cure recommendations in your language.",
          headingUpload: "🌱 Easy Upload",
    headingResults: "⚡ Instant Results",
    headingMultilingual: "🌍 Multilingual",
        getStarted: "Get started",
        uploadTitle: "Upload Crop Image",
        submitBtn: "Submit",
                Para1: "Just upload a clear image of the leaf and our AI will scan for diseases.",
Para2:" Get real-time predictions with disease name, severity, and cure options.",
Para3: "Results and cure recommendations available in your local language",
        selectedFile: "Selected file",
        uploadSuccess: "File uploaded! (backend connection will be added later)",
        historyTitle: "Upload History",
        date: "Date",
        "Powdery Mildew": "Powdery Mildew",
        Healthy: "Healthy",
        "Leaf Rust": "Leaf Rust",
        aboutTitle: "About Crop Disease Detector",
    aboutFullDescription:
      "The Crop Disease Detector is an AI-powered web application that helps farmers and gardeners detect plant diseases early by simply uploading a photo of the crop leaf.",
        keyFeaturesTitle: "Key Features",
        featureUpload: "Upload crop leaf images for instant disease analysis",
        featureRealtime:
          "Get real-time results with disease name & severity",
        featureMultilingual:
          "Multilingual cure recommendations in your local language",
        featureHistory: "View your past uploads in the History page",
        missionTitle: "Our Mission",
        missionDescription:
          "Our goal is to assist farmers with an easy-to-use tool that reduces crop loss, improves productivity, and ensures sustainable farming by detecting plant diseases at the earliest stage."
      }
    },
    hi: {
      translation: {
        title: "फसल रोग पहचानकर्ता",
        home: "होम",
        upload: "अपलोड",
        history: "इतिहास",
        about: "के बारे में",
        language: "भाषा",
        footer:
          "© 2025 स्मार्टक्रॉप रोग पहचान. सर्वाधिकार सुरक्षित।",
        homeHeading:
          "पत्ते की तस्वीर अपलोड करें, तुरंत रोग पहचानें और अपनी भाषा में इलाज की सिफारिशें प्राप्त करें।",
           headingUpload: "🌱 आसान अपलोड",
    headingResults: "⚡ तुरंत परिणाम",
    Para1: "बस पत्ती की एक स्पष्ट तस्वीर अपलोड करें और हमारा AI रोगों का पता लगाएगा।",
Para2:" रोग का नाम, गंभीरता और उपचार विकल्प के साथ वास्तविक समय में भविष्यवाणियाँ प्राप्त करें।",
Para3:" परिणाम और उपचार की सिफारिशें आपकी स्थानीय भाषा में उपलब्ध हैं।",
    headingMultilingual: "🌍 बहुभाषी",
        getStarted: "शुरू करें",
        uploadTitle: "फसल की छवि अपलोड करें",
        submitBtn: "जमा करें",
        selectedFile: "चयनित फ़ाइल",
        uploadSuccess:
          "फ़ाइल अपलोड हो गई! (बैकएंड कनेक्शन बाद में जोड़ा जाएगा)",
        historyTitle: "अपलोड इतिहास",
        date: "तारीख",
        "Powdery Mildew": "पाउडरी मिल्ड्यू",
        Healthy: "स्वस्थ",
        "Leaf Rust": "पत्ती का जंग",
        aboutTitle: "फसल रोग डिटेक्टर के बारे में",
    aboutFullDescription:
      "फसल रोग डिटेक्टर एक एआई-संचालित वेब एप्लिकेशन है जो किसानों और बागवानों को केवल फसल पत्ते की फोटो अपलोड करके पौधों की बीमारियों का जल्दी पता लगाने में मदद करता है।",
        keyFeaturesTitle: "मुख्य विशेषताएँ",
        featureUpload:
          "फसल पत्ते की तस्वीरें अपलोड करें और तुरंत रोग विश्लेषण पाएं",
        featureRealtime:
          "रोग का नाम और गंभीरता के साथ रीयल-टाइम परिणाम प्राप्त करें",
        featureMultilingual:
          "आपकी स्थानीय भाषा में बहुभाषी इलाज की सिफारिशें",
        featureHistory: "इतिहास पृष्ठ में अपने पिछले अपलोड देखें",
        missionTitle: "हमारा मिशन",
        missionDescription:
          "हमारा लक्ष्य किसानों की मदद करना है ताकि वे एक आसान उपकरण से फसल की हानि कम कर सकें, उत्पादकता बढ़ा सकें और शुरुआती चरण में पौधों की बीमारियों का पता लगाकर टिकाऊ खेती सुनिश्चित कर सकें।"
      }
    },
    mr: {
      translation: {
        title: "पीक रोग शोधक",
        home: "मुख्यपृष्ठ",
        upload: "अपलोड",
        history: "इतिहास",
        about: "विषयी",
        language: "भाषा",
        footer:
          "© 2025 स्मार्टक्रॉप रोग शोध. सर्व हक्क राखीव.",
        homeHeading:
          "पानाचे चित्र अपलोड करा, रोग त्वरित शोधा आणि आपल्या भाषेत उपाय मिळवा.",
        getStarted: "सुरू करा",
        uploadTitle: "पिकाचे चित्र अपलोड करा",
        Para1: "फक्त पानाची स्पष्ट प्रतिमा अपलोड करा आणि आमचे AI रोग शोधेल.",
Para2:" रोगाचे नाव, तीव्रता आणि उपचार पर्यायांसह रिअल-टाइम अंदाज मिळवा",
Para3: "परिणाम आणि उपचार शिफारसी तुमच्या स्थानिक भाषेत उपलब्ध आहेत.",
         headingUpload: "🌱 सोपे अपलोड",
    headingResults: "⚡ त्वरित निकाल",
    headingMultilingual: "🌍 बहुभाषिक",
        submitBtn: "सबमिट करा",
        selectedFile: "निवडलेली फाइल",
        uploadSuccess:
          "फाइल अपलोड झाली! (बॅकएंड कनेक्शन नंतर जोडले जाईल)",
        historyTitle: "अपलोड इतिहास",
        date: "तारीख",
        "Powdery Mildew": "पावडरी मिल्ड्यू",
        Healthy: "निरोगी",
        "Leaf Rust": "पानांचा गंज",
        aboutTitle: "पिक रोग शोधकाबद्दल",
    aboutFullDescription:
      "पिक रोग शोधक हे एआय-सक्षम वेब अनुप्रयोग आहे जे शेतकऱ्यांना आणि बागायतदारांना फक्त पानाचा फोटो अपलोड करून पिकांच्या रोगांचे लवकर शोधण्यात मदत करते.",
        keyFeaturesTitle: "मुख्य वैशिष्ट्ये",
        featureUpload:
          "पिकाच्या पानांचे फोटो अपलोड करा आणि त्वरित रोग विश्लेषण मिळवा",
        featureRealtime:
          "रोगाचे नाव आणि तीव्रतेसह वास्तविक वेळेतील निकाल मिळवा",
        featureMultilingual:
          "तुमच्या स्थानिक भाषेत बहुभाषिक उपायांच्या शिफारसी",
        featureHistory: "इतिहास पृष्ठावर तुमचे मागील अपलोड पहा",
        missionTitle: "आमचे ध्येय",
        missionDescription:
          "आमचे ध्येय शेतकऱ्यांना मदत करणे आहे जेणेकरून ते सोप्या साधनाने पिकांचे नुकसान कमी करू शकतील, उत्पादनक्षमता वाढवू शकतील आणि सुरुवातीच्या टप्प्यात रोग शोधून शाश्वत शेती सुनिश्चित करू शकतील."
      }
    },

    Tl:{
      translation :
        {
  "title": "பயிர் நோய் கண்டறிவான்",
  "home": "முகப்பு",
  "upload": "பதிவேற்றுக",
  "history": "வரலாறு",
  "about": "பற்றி",
  "language": "மொழி",
  "footer": "© 2025 ஸ்மார்ட் பயிர் நோய் கண்டறிதல். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  "homeHeading": "இலை படத்தை பதிவேற்றி, உடனடி நோயறிதலைப் பெறுங்கள், மேலும் சிகிச்சை பரிந்துரைகளையும் உங்கள் மொழியில் காணுங்கள்.",
  "headingUpload": "🌱 எளிய பதிவேற்றம்",
  "headingResults": "⚡ உடனடி முடிவுகள்",
  "headingMultilingual": "🌍 பல்மொழி ஆதரவு",
  "getStarted": "தொடங்கவும்",
  "uploadTitle": "பயிர் படத்தை பதிவேற்றுக",
  "submitBtn": "சமர்ப்பிக்கவும்",
  "Para1": "இலையின் தெளிவான படத்தை பதிவேற்றுங்கள், எங்கள் AI உடனடியாக நோய்களை ஸ்கேன் செய்யும்.",
  "Para2": "நோயின் பெயர், தீவிரம் மற்றும் சிகிச்சை விருப்பங்களுடன் நேரடி கணிப்புகளைப் பெறுங்கள்.",
  "Para3": "முடிவுகள் மற்றும் சிகிச்சை பரிந்துரைகள் உங்கள் உள்ளூர் மொழியில் கிடைக்கும்.",
  "selectedFile": "தேர்ந்தெடுக்கப்பட்ட கோப்பு",
  "uploadSuccess": "கோப்பு பதிவேற்றப்பட்டது! (பின்தள இணைப்பு பின்னர் சேர்க்கப்படும்)",
  "historyTitle": "பதிவேற்ற வரலாறு",
  "date": "தேதி",
  "Powdery Mildew": "பவுடரி மில்ட்யூ",
  "Healthy": "ஆரோக்கியம்",
  "Leaf Rust": "இலை துரு",
  "aboutTitle": "பயிர் நோய் கண்டறிவான் பற்றி",
  "aboutFullDescription": "பயிர் நோய் கண்டறிவான் என்பது விவசாயிகள் மற்றும் தோட்டக்காரர்கள் பயிர் இலைகளின் புகைப்படத்தை எளிதாக பதிவேற்றுவதன் மூலம் தாவர நோய்களை ஆரம்பத்திலேயே கண்டறிய உதவும் AI இயங்கும் வலை பயன்பாடாகும்.",
  "keyFeaturesTitle": "முக்கிய அம்சங்கள்",
  "featureUpload": "உடனடி நோய் பகுப்பாய்வுக்காக பயிர் இலை படங்களை பதிவேற்றவும்",
  "featureRealtime": "நோயின் பெயர் & தீவிரத்துடன் நேரடி முடிவுகளைப் பெறுங்கள்",
  "featureMultilingual": "உங்கள் உள்ளூர் மொழியில் பல்மொழி சிகிச்சை பரிந்துரைகள்",
  "featureHistory": "வரலாறு பக்கத்தில் உங்கள் முந்தைய பதிவேற்றங்களைப் பார்வையிடுங்கள்",
  "missionTitle": "எங்கள் நோக்கம்",
  "missionDescription": "விவசாயிகளுக்கு எளிதான கருவியை வழங்குவதே எங்கள் குறிக்கோள். இது பயிர் இழப்பை குறைத்து, உற்பத்தியை மேம்படுத்தி, தாவர நோய்களை ஆரம்பத்திலேயே கண்டறிந்து நிலைத்திருக்கக்கூடிய விவசாயத்தை உறுதி செய்கிறது."
 }
 },
 bengali:{
  translation:
  {
  "title": "ফসল রোগ শনাক্তকারী",
  "home": "হোম",
  "upload": "আপলোড",
  "history": "ইতিহাস",
  "about": "সম্পর্কে",
  "language": "ভাষা",
  "footer": "© 2025 স্মার্ট ফসল রোগ শনাক্তকরণ। সর্বস্বত্ব সংরক্ষিত।",
  "homeHeading": "পাতার ছবি আপলোড করুন, সাথে সাথে রোগ শনাক্ত করুন এবং আপনার ভাষায় চিকিৎসার পরামর্শ পান।",
  "headingUpload": "🌱 সহজ আপলোড",
  "headingResults": "⚡ তাত্ক্ষণিক ফলাফল",
  "headingMultilingual": "🌍 বহুভাষিক সহায়তা",
  "getStarted": "শুরু করুন",
  "uploadTitle": "ফসলের ছবি আপলোড করুন",
  "submitBtn": "জমা দিন",
  "Para1": "পাতার একটি পরিষ্কার ছবি আপলোড করুন এবং আমাদের AI সাথে সাথে রোগ স্ক্যান করবে।",
  "Para2": "রোগের নাম, তীব্রতা এবং চিকিৎসার বিকল্পসহ রিয়েল-টাইম পূর্বাভাস পান।",
  "Para3": "ফলাফল ও চিকিৎসার পরামর্শ আপনার স্থানীয় ভাষায় পাওয়া যাবে।",
  "selectedFile": "নির্বাচিত ফাইল",
  "uploadSuccess": "ফাইল আপলোড হয়েছে! (ব্যাকএন্ড সংযোগ পরে যোগ করা হবে)",
  "historyTitle": "আপলোড ইতিহাস",
  "date": "তারিখ",
  "Powdery Mildew": "পাউডারি মিলডিউ",
  "Healthy": "সুস্থ",
  "Leaf Rust": "পাতার মরিচা",
  "aboutTitle": "ফসল রোগ শনাক্তকারী সম্পর্কে",
  "aboutFullDescription": "ফসল রোগ শনাক্তকারী একটি AI-চালিত ওয়েব অ্যাপ্লিকেশন যা কৃষক ও বাগানপ্রেমীদের ফসলের পাতার ছবি আপলোড করে সহজেই রোগ দ্রুত শনাক্ত করতে সাহায্য করে।",
  "keyFeaturesTitle": "মূল বৈশিষ্ট্য",
  "featureUpload": "তৎক্ষণাৎ রোগ বিশ্লেষণের জন্য ফসলের পাতা ছবি আপলোড করুন",
  "featureRealtime": "রোগের নাম ও তীব্রতাসহ রিয়েল-টাইম ফলাফল পান",
  "featureMultilingual": "আপনার স্থানীয় ভাষায় বহুভাষিক চিকিৎসার পরামর্শ",
  "featureHistory": "ইতিহাস পাতায় আপনার পূর্ববর্তী আপলোডগুলি দেখুন",
  "missionTitle": "আমাদের লক্ষ্য",
  "missionDescription": "আমাদের লক্ষ্য কৃষকদের একটি সহজ সরঞ্জাম প্রদান করা যা ফসল ক্ষতি হ্রাস করে, উৎপাদনশীলতা বাড়ায় এবং দ্রুত রোগ শনাক্তকরণের মাধ্যমে টেকসই কৃষি নিশ্চিত করে।"
}

 },
 urdu:{
  translation:
  {
  "title": "فصل بیماری کا پتہ لگانے والا",
  "home": "ہوم",
  "upload": "اپ لوڈ",
  "history": "تاریخ",
  "about": "کے بارے میں",
  "language": "زبان",
  "footer": "© 2025 اسمارٹ فصل بیماری کی شناخت۔ جملہ حقوق محفوظ ہیں۔",
  "homeHeading": "پتے کی تصویر اپ لوڈ کریں، فوراً بیماری کی تشخیص حاصل کریں اور اپنی زبان میں علاج کی تجاویز پائیں۔",
  "headingUpload": "🌱 آسان اپ لوڈ",
  "headingResults": "⚡ فوری نتائج",
  "headingMultilingual": "🌍 کثیر لسانی سہولت",
  "getStarted": "شروع کریں",
  "uploadTitle": "فصل کی تصویر اپ لوڈ کریں",
  "submitBtn": "جمع کروائیں",
  "Para1": "پتے کی صاف تصویر اپ لوڈ کریں اور ہمارا AI فوراً بیماری کو اسکین کرے گا۔",
  "Para2": "بیماری کا نام، شدت اور علاج کے اختیارات کے ساتھ حقیقی وقت کی پیش گوئی حاصل کریں۔",
  "Para3": "نتائج اور علاج کی تجاویز آپ کی مقامی زبان میں دستیاب ہیں۔",
  "selectedFile": "منتخب شدہ فائل",
  "uploadSuccess": "فائل اپ لوڈ ہو گئی! (بیک اینڈ کنکشن بعد میں شامل کیا جائے گا)",
  "historyTitle": "اپ لوڈ کی تاریخ",
  "date": "تاریخ",
  "Powdery Mildew": "پاؤڈری ملیڈیو",
  "Healthy": "صحت مند",
  "Leaf Rust": "پتے کا زنگ",
  "aboutTitle": "فصل بیماری کا پتہ لگانے والے کے بارے میں",
  "aboutFullDescription": "فصل بیماری کا پتہ لگانے والا ایک AI پر مبنی ویب ایپ ہے جو کسانوں اور مالیوں کو صرف فصل کے پتے کی تصویر اپ لوڈ کر کے بیماریوں کو ابتدائی مرحلے میں شناخت کرنے میں مدد کرتا ہے۔",
  "keyFeaturesTitle": "اہم خصوصیات",
  "featureUpload": "فصل کے پتے کی تصویر اپ لوڈ کریں اور فوری بیماری کا تجزیہ پائیں",
  "featureRealtime": "بیماری کے نام اور شدت کے ساتھ حقیقی وقت کے نتائج حاصل کریں",
  "featureMultilingual": "آپ کی مقامی زبان میں کثیر لسانی علاج کی تجاویز",
  "featureHistory": "تاریخ والے صفحے پر اپنے پچھلے اپ لوڈ دیکھیں",
  "missionTitle": "ہمارا مقصد",
  "missionDescription": "ہمارا مقصد کسانوں کو ایک آسان ٹول فراہم کرنا ہے جو فصل کا نقصان کم کرے، پیداوار میں اضافہ کرے اور ابتدائی مرحلے میں بیماری کی شناخت کے ذریعے پائیدار کھیتی کو یقینی بنائے۔"
}

 },

 rajasthani:{
  translation:{
  "title": "फसल बीमारी खोजणो औजार",
  "home": "घर",
  "upload": "अपलोड करो",
  "history": "इतिहास",
  "about": "बारे में",
  "language": "भाषा",
  "footer": "© 2025 स्मार्ट फसल बीमारी पहचान। सारे हक राख्या ग्या।",
  "homeHeading": "पत्ते री फोटो अपलोड करो, तुरत बीमारी पहचानो अणि थारी भाषा में इलाज री सलहा पाओ।",
  "headingUpload": "🌱 आसान अपलोड",
  "headingResults": "⚡ फौरन नतीजा",
  "headingMultilingual": "🌍 घणी भाषा समर्थन",
  "getStarted": "शुरू करो",
  "uploadTitle": "फसल री फोटो अपलोड करो",
  "submitBtn": "जमा करो",
  "Para1": "पत्ते री साफ फोटो अपलोड करो, म्हारो AI तुरत बीमारी देखसी।",
  "Para2": "बीमारी को नाम, गंभीरता अणि इलाज री चॉइस साथे फौरन जानकारी पाओ।",
  "Para3": "नतीजा अणि इलाज री सलहा थारी स्थानीय भाषा में मिलसी।",
  "selectedFile": "चुनी गई फाइल",
  "uploadSuccess": "फाइल अपलोड हो गी! (बैकएंड बाद में जोड़सी)",
  "historyTitle": "अपलोड इतिहास",
  "date": "तारीख",
  "Powdery Mildew": "पाउडरी मिल्ड्यू",
  "Healthy": "स्वस्थ",
  "Leaf Rust": "पत्ते रो जंग",
  "aboutTitle": "फसल बीमारी खोजणो औजार बारे में",
  "aboutFullDescription": "फसल बीमारी खोजणो औजार AI चालत वेब एप्लिकेशन है, जे किसान अणि माली ने पत्ते री फोटो अपलोड कर के बीमारी जल्दी पहचानण में मदद करसी।",
  "keyFeaturesTitle": "मुख्य विशेषता",
  "featureUpload": "फसल पत्ते री फोटो अपलोड करो अणि तुरत बीमारी विश्लेषण पाओ",
  "featureRealtime": "बीमारी रो नाम अणि गंभीरता साथे फौरन नतीजा",
  "featureMultilingual": "थारी स्थानीय भाषा में बहुभाषी इलाज री सलहा",
  "featureHistory": "इतिहास पेज पर पाछला अपलोड देखो",
  "missionTitle": "म्हारो ध्येय",
  "missionDescription": "किसान ने आसान औजार देणो म्हारो ध्येय है, जे फसल नुकसान घटासे, उत्पादन वधासे अणि जल्दी बीमारी पहचान के स्थायी खेती सुनिश्चित करसी।"
}

 },
 telugu :{
translation:{
  "title": "పంట వ్యాధి గుర్తింపికారి",
  "home": "హోమ్",
  "upload": "అప్‌లోడ్",
  "history": "చరిత్ర",
  "about": "గురించి",
  "language": "భాష",
  "footer": "© 2025 స్మార్ట్ పంట వ్యాధి గుర్తింపు. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.",
  "homeHeading": "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి, వెంటనే వ్యాధిని గుర్తించండి మరియు మీ భాషలో చికిత్స సిఫార్సులు పొందండి.",
  "headingUpload": "🌱 సులభ అప్‌లోడ్",
  "headingResults": "⚡ వెంటనే ఫలితాలు",
  "headingMultilingual": "🌍 బహుభాషా మద్దతు",
  "getStarted": "ప్రారంభించండి",
  "uploadTitle": "పంట చిత్రాన్ని అప్‌లోడ్ చేయండి",
  "submitBtn": "సమర్పించండి",
  "Para1": "ఆకు యొక్క స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి, మా AI వెంటనే వ్యాధులను స్కాన్ చేస్తుంది.",
  "Para2": "వ్యాధి పేరు, తీవ్రత మరియు చికిత్స ఎంపికలతో తక్షణ అంచనాలు పొందండి.",
  "Para3": "ఫలితాలు మరియు చికిత్స సిఫార్సులు మీ స్థానిక భాషలో అందుబాటులో ఉంటాయి.",
  "selectedFile": "ఎంచుకున్న ఫైల్",
  "uploadSuccess": "ఫైల్ అప్‌లోడ్ అయింది! (బ్యాక్‌ఎండ్ కనెక్షన్ తర్వాత జోడించబడుతుంది)",
  "historyTitle": "అప్‌లోడ్ చరిత్ర",
  "date": "తేదీ",
  "Powdery Mildew": "పౌడరీ మిల్డ్యూ",
  "Healthy": "ఆరోగ్యకరమైనది",
  "Leaf Rust": "ఆకుపై తుప్పు",
  "aboutTitle": "పంట వ్యాధి గుర్తింపికారి గురించి",
  "aboutFullDescription": "పంట వ్యాధి గుర్తింపికారి అనేది రైతులు మరియు తోటమాలి సులభంగా ఆకు చిత్రాన్ని అప్‌లోడ్ చేయడం ద్వారా పంట వ్యాధులను ప్రారంభ దశలోనే గుర్తించడానికి సహాయపడే AI ఆధారిత వెబ్ అప్లికేషన్.",
  "keyFeaturesTitle": "ప్రధాన లక్షణాలు",
  "featureUpload": "తక్షణ వ్యాధి విశ్లేషణ కోసం పంట ఆకు చిత్రాలను అప్‌లోడ్ చేయండి",
  "featureRealtime": "వ్యాధి పేరు మరియు తీవ్రతతో తక్షణ ఫలితాలు పొందండి",
  "featureMultilingual": "మీ స్థానిక భాషలో బహుభాషా చికిత్స సిఫార్సులు",
  "featureHistory": "చరిత్ర పేజీలో మీ గత అప్‌లోడ్‌లను చూడండి",
  "missionTitle": "మా లక్ష్యం",
  "missionDescription": "రైతులకు పంట నష్టాన్ని తగ్గించే, ఉత్పాదకతను పెంచే మరియు పంట వ్యాధులను త్వరగా గుర్తించి స్థిరమైన వ్యవసాయాన్ని నిర్ధారించే సులభమైన సాధనాన్ని అందించడం మా లక్ష్యం."
}

 },
 gujrati:{
  translation:{
  "title": "પાક રોગ શોધક",
  "home": "મુખ્ય પાનું",
  "upload": "અપલોડ કરો",
  "history": "ઇતિહાસ",
  "about": "વિશે",
  "language": "ભાષા",
  "footer": "© 2025 સ્માર્ટ પાક રોગ શોધ. બધા હકો રાખવામાં આવ્યા છે.",
  "homeHeading": "પાનની તસવીર અપલોડ કરો, તરત જ રોગ ઓળખો અને તમારી ભાષામાં ઉપચારની ભલામણો મેળવો.",
  "headingUpload": "🌱 સરળ અપલોડ",
  "headingResults": "⚡ તરત પરિણામો",
  "headingMultilingual": "🌍 બહુભાષીય સપોર્ટ",
  "getStarted": "શરૂ કરો",
  "uploadTitle": "પાકની તસવીર અપલોડ કરો",
  "submitBtn": "સબમિટ કરો",
  "Para1": "પાનની સાફ તસવીર અપલોડ કરો, અમારો AI તરત જ રોગ સ્કેન કરશે.",
  "Para2": "રોગનું નામ, ગંભીરતા અને ઉપચાર વિકલ્પો સાથે રિયલ-ટાઇમ આગાહી મેળવો.",
  "Para3": "પરિણામો અને ઉપચારની ભલામણો તમારી સ્થાનિક ભાષામાં ઉપલબ્ધ છે.",
  "selectedFile": "પસંદ કરેલી ફાઇલ",
  "uploadSuccess": "ફાઇલ અપલોડ થઈ! (બેકએન્ડ કનેક્શન પછી ઉમેરાશે)",
  "historyTitle": "અપલોડ ઇતિહાસ",
  "date": "તારીખ",
  "Powdery Mildew": "પાવડરી મિલ્ડ્યુ",
  "Healthy": "સ્વસ્થ",
  "Leaf Rust": "પાનનો ઝાંખો",
  "aboutTitle": "પાક રોગ શોધક વિશે",
  "aboutFullDescription": "પાક રોગ શોધક એ AI આધારિત વેબ એપ્લિકેશન છે જે ખેડૂતો અને બાગાયતકારોને પાનની તસવીર અપલોડ કરીને વહેલી તકે પાકના રોગોની ઓળખ કરવામાં મદદ કરે છે.",
  "keyFeaturesTitle": "મુખ્ય લક્ષણો",
  "featureUpload": "તાત્કાલિક રોગ વિશ્લેષણ માટે પાકના પાનની તસવીરો અપલોડ કરો",
  "featureRealtime": "રોગનું નામ અને ગંભીરતા સાથે રિયલ-ટાઇમ પરિણામ મેળવો",
  "featureMultilingual": "તમારી સ્થાનિક ભાષામાં બહુભાષીય ઉપચાર ભલામણો",
  "featureHistory": "ઇતિહાસ પેજ પર તમારા અગાઉના અપલોડ જુઓ",
  "missionTitle": "અમારું મિશન",
  "missionDescription": "અમારું મિશન ખેડૂતોને એક સરળ સાધન પૂરું પાડવાનું છે જે પાકના નુકસાનને ઘટાડે છે, ઉત્પાદનક્ષમતા વધારી છે અને પાકના રોગોની વહેલી તકે ઓળખ કરીને સ્થિર ખેતી સુનિશ્ચિત કરે છે."
}

 }
  },
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
