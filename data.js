/* ==========================================================
   श्री अग्रवाल समाज — Central Data Store (Customize Easily!)
   Note: Committee, directory, matrimonial & bank details are
   sample placeholder records for demonstration purposes.
   ========================================================== */

window.SAMAJ_DATA = {
  // Authorized Demo Accounts for Data Entry (Frontend Demo Only)
  // For real production security, connect a backend auth service (e.g. Firebase/Supabase).
  authUsers: [
    {
      username: "admin",
      password: "agarwal2026",
      nameHi: "मुख्य व्यवस्थापक (Admin)",
      nameEn: "Chief Admin",
      role: "admin"
    },
    {
      username: "operator",
      password: "samaj123",
      nameHi: "जनगणना ऑपरेटर",
      nameEn: "Census Operator",
      role: "operator"
    }
  ],

  // 18 Traditional Gotras of Agarwal Samaj (Agroha Tradition)
  gotras: [
    {
      id: 1,
      hi: "गर्ग",
      en: "Garg",
      rishiHi: "गार्ग्य ऋषि",
      rishiEn: "Rishi Gargya",
      noteHi: "अग्रोहा के 18 महायज्ञों में से प्रथम यज्ञ आचार्य गार्ग्य ऋषि द्वारा सम्पन्न कराया गया था।",
      noteEn: "First of the 18 Maha Yajnas of Agroha was presided over by Sage Gargya."
    },
    {
      id: 2,
      hi: "गोयल",
      en: "Goyal / Goel",
      rishiHi: "गोभिल ऋषि",
      rishiEn: "Rishi Gobhil",
      noteHi: "गोभिल ऋषि के सान्निध्य में स्थापित प्रमुख अग्रवाल गोत्र, जिसे गोएल रूप में भी लिखा जाता है।",
      noteEn: "Prominent Agarwal gotra established under Sage Gobhil; also spelled Goel."
    },
    {
      id: 3,
      hi: "गोयन",
      en: "Goyan",
      rishiHi: "गौतम ऋषि",
      rishiEn: "Rishi Gautam",
      noteHi: "न्यायशास्त्र के प्रणेता महर्षि गौतम की परंपरा से जुड़ा प्राचीन गोत्र।",
      noteEn: "Ancient gotra linked to the sacred lineage of Maharshi Gautam."
    },
    {
      id: 4,
      hi: "बंसल",
      en: "Bansal",
      rishiHi: "वत्स ऋषि",
      rishiEn: "Rishi Vatsa",
      noteHi: "महर्षि वत्स द्वारा सम्पन्न यज्ञ से उत्पन्न, सेवा एवं व्यापार में अग्रणी वंश।",
      noteEn: "Originated from the yajna performed by Maharshi Vatsa; known for enterprise and seva."
    },
    {
      id: 5,
      hi: "कंसल",
      en: "Kansal",
      rishiHi: "कौशिक ऋषि",
      rishiEn: "Rishi Kaushik",
      noteHi: "कौशिक ऋषि के आशीर्वाद से स्थापित तेजस्वी और धर्मनिष्ठ गोत्र।",
      noteEn: "Established under the blessings of Sage Kaushik, steeped in dharma and learning."
    },
    {
      id: 6,
      hi: "सिंघल",
      en: "Singhal",
      rishiHi: "शांडिल्य ऋषि",
      rishiEn: "Rishi Shandilya",
      noteHi: "भक्ति सूत्र के रचयिता महर्षि शांडिल्य की परंपरा से जुड़ा प्रतिष्ठित गोत्र।",
      noteEn: "Prestigious gotra associated with Sage Shandilya, author of the Bhakti Sutras."
    },
    {
      id: 7,
      hi: "मंगल",
      en: "Mangal",
      rishiHi: "माण्डव्य ऋषि",
      rishiEn: "Rishi Mandavya",
      noteHi: "मांगल्य और सत्यनिष्ठा के प्रतीक महर्षि माण्डव्य से संबंधित गोत्र।",
      noteEn: "Connected with Maharshi Mandavya, symbolizing auspiciousness and integrity."
    },
    {
      id: 8,
      hi: "जिंदल",
      en: "Jindal",
      rishiHi: "जैमिनि ऋषि",
      rishiEn: "Rishi Jaimini",
      noteHi: "मीमांसा दर्शन के प्रणेता महर्षि जैमिनि के नाम से जुड़ा उद्योग-प्रसिद्ध गोत्र।",
      noteEn: "Linked with Sage Jaimini of Mimamsa philosophy; renowned for industry and philanthropy."
    },
    {
      id: 9,
      hi: "तिंगल",
      en: "Tingal",
      rishiHi: "ताण्ड्य ऋषि",
      rishiEn: "Rishi Tandya",
      noteHi: "सामवेद परंपरा के महर्षि ताण्ड्य से उद्भूत गौरवशाली गोत्र।",
      noteEn: "Noble gotra derived from the Samavedic sage Maharshi Tandya."
    },
    {
      id: 10,
      hi: "ऐरन",
      en: "Airan / Aeron",
      rishiHi: "और्व ऋषि",
      rishiEn: "Rishi Aurva",
      noteHi: "महर्षि और्व द्वारा सम्पन्न महायज्ञ से स्थापित, कुछ क्षेत्रों में एरण रूप में प्रचलित।",
      noteEn: "Founded through the yajna of Maharshi Aurva; also written as Aeron."
    },
    {
      id: 11,
      hi: "धारण",
      en: "Dharan",
      rishiHi: "धौम्य ऋषि",
      rishiEn: "Rishi Dhaumya",
      noteHi: "पांडवों के पुरोहित महर्षि धौम्य के आशीर्वाद से जुड़ा धर्मपरायण गोत्र।",
      noteEn: "Associated with Maharshi Dhaumya, celebrated for righteousness and guidance."
    },
    {
      id: 12,
      hi: "मधुकुल",
      en: "Madhukul",
      rishiHi: "मुद्गल ऋषि",
      rishiEn: "Rishi Mudgal",
      noteHi: "महर्षि मुद्गल की परंपरा से जुड़ा गोत्र (कहीं-कहीं मन्दल/मुद्गल भी कहा जाता है)।",
      noteEn: "Lineage of Maharshi Mudgal (regionally also referred to as Mandal/Mudgal)."
    },
    {
      id: 13,
      hi: "बिंदल",
      en: "Bindal",
      rishiHi: "वशिष्ठ ऋषि",
      rishiEn: "Rishi Vashishtha",
      noteHi: "सप्तर्षियों में प्रमुख ब्रह्मर्षि वशिष्ठ द्वारा स्थापित पावन गोत्र।",
      noteEn: "Sacred gotra established by Brahmarshi Vashishtha, one of the Saptarishis."
    },
    {
      id: 14,
      hi: "मित्तल",
      en: "Mittal",
      rishiHi: "मैत्रेय ऋषि",
      rishiEn: "Rishi Maitreya",
      noteHi: "मैत्री और ज्ञान के प्रतीक महर्षि मैत्रेय से जुड़ा लोकविख्यात गोत्र।",
      noteEn: "Celebrated gotra connected to Maharshi Maitreya, emblem of wisdom and harmony."
    },
    {
      id: 15,
      hi: "कुच्छल",
      en: "Kuchhal",
      rishiHi: "कौत्स ऋषि",
      rishiEn: "Rishi Kautsa",
      noteHi: "महर्षि कौत्स द्वारा सम्पन्न यज्ञ से उत्पन्न, दानशीलता के लिए विख्यात गोत्र।",
      noteEn: "Born of Sage Kautsa's yajna; remembered for generosity and devotion."
    },
    {
      id: 16,
      hi: "तायल",
      en: "Tayal",
      rishiHi: "तैत्तिरीय ऋषि",
      rishiEn: "Rishi Taitireya",
      noteHi: "यजुर्वेद की तैत्तिरीय परंपरा से संबंधित प्रतिष्ठित गोत्र।",
      noteEn: "Respected gotra rooted in the Taittiriya tradition of the Yajurveda."
    },
    {
      id: 17,
      hi: "नांगल",
      en: "Nangal / Nagal",
      rishiHi: "नागेश ऋषि",
      rishiEn: "Rishi Nagesha",
      noteHi: "महर्षि नागेश की परंपरा से जुड़ा पारंपरिक अग्रवाल गोत्र।",
      noteEn: "Traditional Agarwal gotra affiliated with the lineage of Sage Nagesha."
    },
    {
      id: 18,
      hi: "भंदल",
      en: "Bhandal",
      rishiHi: "भूरिश्रवा ऋषि",
      rishiEn: "Rishi Bhurishrava",
      noteHi: "अग्रोहा परंपरा का 18वाँ गोत्र (कुछ स्थानीय मान्यताओं में गोत्र क्रम में भिन्नता मिलती है)।",
      noteEn: "18th gotra in the Agroha lineage (minor regional variations are observed)."
    }
  ],

  // Committee / Karyakarini (Sample placeholders — Editable by Admin)
  committee: [
    {
      id: "cm1",
      photo: "",
      wing: "core",
      initials: "राअ",
      nameHi: "श्री राजेंद्र कुमार अग्रवाल",
      nameEn: "Shri Rajendra Kumar Agarwal",
      roleHi: "अध्यक्ष (President)",
      roleEn: "President",
      gotraHi: "गर्ग",
      gotraEn: "Garg",
      areaHi: "मुख्य शाखा",
      areaEn: "Central Wing",
      phone: "+91 98XXX XX101"
    },
    {
      id: "cm2",
      photo: "",
      wing: "core",
      initials: "विबं",
      nameHi: "श्री विनोद बंसल",
      nameEn: "Shri Vinod Bansal",
      roleHi: "वरिष्ठ उपाध्यक्ष",
      roleEn: "Senior Vice President",
      gotraHi: "बंसल",
      gotraEn: "Bansal",
      areaHi: "सेवा प्रकल्प प्रमुख",
      areaEn: "Seva Wing Head",
      phone: "+91 98XXX XX102"
    },
    {
      id: "cm3",
      photo: "",
      wing: "core",
      initials: "संमि",
      nameHi: "श्री संजीव मित्तल",
      nameEn: "Shri Sanjeev Mittal",
      roleHi: "महामंत्री (Secretary)",
      roleEn: "General Secretary",
      gotraHi: "मित्तल",
      gotraEn: "Mittal",
      areaHi: "प्रशासन एवं संगठन",
      areaEn: "Administration",
      phone: "+91 98XXX XX103"
    },
    {
      id: "cm4",
      photo: "",
      wing: "core",
      initials: "अगो",
      nameHi: "सीए अरुण गोयल",
      nameEn: "CA Arun Goyal",
      roleHi: "कोषाध्यक्ष (Treasurer)",
      roleEn: "Treasurer",
      gotraHi: "गोयल",
      gotraEn: "Goyal",
      areaHi: "वित्त एवं लेखा",
      areaEn: "Finance & Audit",
      phone: "+91 98XXX XX104"
    },
    {
      id: "cm5",
      photo: "",
      wing: "patron",
      initials: "ओसिं",
      nameHi: "श्री ओमप्रकाश सिंघल",
      nameEn: "Shri Omprakash Singhal",
      roleHi: "मुख्य संरक्षक",
      roleEn: "Chief Patron",
      gotraHi: "सिंघल",
      gotraEn: "Singhal",
      areaHi: "संस्थापक सदस्य",
      areaEn: "Founding Member",
      phone: "+91 98XXX XX105"
    },
    {
      id: "cm6",
      photo: "",
      wing: "mahila",
      initials: "सुग",
      nameHi: "श्रीमती सुनीता गर्ग",
      nameEn: "Smt. Sunita Garg",
      roleHi: "अध्यक्षा — महिला मंडल",
      roleEn: "President — Mahila Mandal",
      gotraHi: "गर्ग",
      gotraEn: "Garg",
      areaHi: "सांस्कृतिक एवं संस्कार प्रकोष्ठ",
      areaEn: "Cultural Wing",
      phone: "+91 98XXX XX106"
    },
    {
      id: "cm7",
      photo: "",
      wing: "mahila",
      initials: "कजिं",
      nameHi: "श्रीमती कविता जिंदल",
      nameEn: "Smt. Kavita Jindal",
      roleHi: "मंत्री — महिला मंडल",
      roleEn: "Secretary — Mahila Mandal",
      gotraHi: "जिंदल",
      gotraEn: "Jindal",
      areaHi: "महिला सशक्तिकरण",
      areaEn: "Women Empowerment",
      phone: "+91 98XXX XX107"
    },
    {
      id: "cm8",
      photo: "",
      wing: "youth",
      initials: "रोता",
      nameHi: "श्री रोहित तायल",
      nameEn: "Shri Rohit Tayal",
      roleHi: "अध्यक्ष — युवा संघ",
      roleEn: "President — Youth Wing",
      gotraHi: "तायल",
      gotraEn: "Tayal",
      areaHi: "डिजिटल एवं रोजगार प्रकोष्ठ",
      areaEn: "Digital & Career Cell",
      phone: "+91 98XXX XX108"
    }
  ],

  // News & Announcements (Editable by logged-in Admin / Operator)
  news: [
    {
      id: "nw1",
      date: "2026-10-01",
      catHi: "मुख्य सूचना",
      catEn: "Important",
      titleHi: "महाराजा अग्रसेन जयंती शोभायात्रा तैयारी बैठक इस रविवार",
      titleEn: "Agrasen Jayanti Procession Planning Meeting This Sunday",
      descHi: "सभी कार्यकारिणी सदस्यों एवं युवा संघ पदाधिकारियों से प्रातः 11 बजे श्री अग्रसेन भवन में उपस्थिति का अनुरोध है।",
      descEn: "All committee and youth wing members are requested to attend at 11:00 AM at Shri Agrasen Bhawan."
    },
    {
      id: "nw2",
      date: "2026-09-25",
      catHi: "शिक्षा व छात्रवृत्ति",
      catEn: "Scholarship",
      titleHi: "मेधावी छात्र-छात्रा सम्मान एवं छात्रवृत्ति आवेदन आमंत्रित",
      titleEn: "Applications Open for Merit Student Awards & Scholarships",
      descHi: "कक्षा 10वीं व 12वीं में 85% से अधिक अंक प्राप्त समाज के विद्यार्थी 10 अक्टूबर तक कार्यालय में फॉर्म जमा करें।",
      descEn: "Students scoring 85%+ in Class 10 & 12 board exams may submit forms at the office by 10 October."
    },
    {
      id: "nw3",
      date: "2026-09-18",
      catHi: "सेवा समाचार",
      catEn: "Community News",
      titleHi: "निःशुल्क स्वास्थ्य एवं नेत्र जाँच शिविर में 240 नागरिकों की जाँच",
      titleEn: "240 Residents Benefited From Free Health & Eye Camp",
      descHi: "अग्रसेन चिकित्सालय परिसर में आयोजित शिविर में वरिष्ठ नागरिकों को निःशुल्क चश्मे एवं औषधि वितरित की गई।",
      descEn: "Senior citizens received free spectacles and medicines at the camp held at Agrasen Hospital campus."
    }
  ],

  // Events
  events: [
    {
      id: "ev1",
      status: "upcoming",
      day: "12",
      monthHi: "अक्टूबर",
      monthEn: "OCT",
      year: "2026",
      titleHi: "महाराजा अग्रसेन जयंती महोत्सव 2026",
      titleEn: "Maharaja Agrasen Jayanti Mahotsav 2026",
      descHi: "भव्य शोभायात्रा, दीप प्रज्वलन, सांस्कृतिक प्रस्तुतियाँ, मेधावी छात्र सम्मान एवं महाप्रसाद।",
      descEn: "Grand procession, lamp lighting, cultural performances, student felicitation and Mahaprasad.",
      timeHi: "प्रातः 9:00 बजे से",
      timeEn: "9:00 AM onwards",
      venueHi: "श्री अग्रसेन भवन, मुख्य सभागार",
      venueEn: "Shri Agrasen Bhawan, Main Auditorium",
      seats: 184
    },
    {
      id: "ev2",
      status: "upcoming",
      day: "08",
      monthHi: "नवंबर",
      monthEn: "NOV",
      year: "2026",
      titleHi: "अन्नकूट महोत्सव एवं दीपावली स्नेह मिलन",
      titleEn: "Annakoot Mahotsav & Diwali Sneh Milan",
      descHi: "सपरिवार छप्पन भोग दर्शन, भजन संध्या और समाज बंधुओं के साथ पारस्परिक स्नेह मिलन।",
      descEn: "Family gathering for Chhappan Bhog darshan, devotional bhajan sandhya and festive fellowship.",
      timeHi: "सायं 5:30 बजे से",
      timeEn: "5:30 PM onwards",
      venueHi: "अग्रवाल धर्मशाला प्रांगण",
      venueEn: "Agarwal Dharamshala Courtyard",
      seats: 112
    },
    {
      id: "ev3",
      status: "upcoming",
      day: "20",
      monthHi: "दिसंबर",
      monthEn: "DEC",
      year: "2026",
      titleHi: "अखिल भारतीय युवक-युवती परिचय सम्मेलन",
      titleEn: "Youth Matrimonial Parichay Sammelan",
      descHi: "सुशिक्षित युवक-युवतियों के लिए पारिवारिक वातावरण में गरिमामय विवाह परिचय मंच।",
      descEn: "Dignified family-oriented matrimonial introduction forum for eligible brides and grooms.",
      timeHi: "प्रातः 10:00 बजे से",
      timeEn: "10:00 AM onwards",
      venueHi: "महाराजा अग्रसेन सेवा सदन",
      venueEn: "Maharaja Agrasen Seva Sadan",
      seats: 96
    },
    {
      id: "ev4",
      status: "past",
      day: "15",
      monthHi: "अगस्त",
      monthEn: "AUG",
      year: "2026",
      titleHi: "निःशुल्क रक्तदान एवं स्वास्थ्य जाँच शिविर",
      titleEn: "Free Blood Donation & Health Checkup Camp",
      descHi: "समाज के युवाओं द्वारा 165 यूनिट रक्तदान एवं वरिष्ठ नागरिकों की निःशुल्क नेत्र व शुगर जाँच।",
      descEn: "165 blood units donated by youth wing members alongside free eye & diabetes screenings.",
      timeHi: "सम्पन्न कार्यक्रम",
      timeEn: "Completed Event",
      venueHi: "अग्रसेन चिकित्सालय परिसर",
      venueEn: "Agrasen Hospital Campus",
      seats: 0
    }
  ],

  // Photo Gallery
  gallery: [
    {
      src: "assets/gallery-utsav.jpg",
      cat: "utsav",
      catHi: "उत्सव एवं जयंती",
      catEn: "Festival & Jayanti",
      captionHi: "अग्रसेन जयंती पर पावन दीप प्रज्वलन समारोह",
      captionEn: "Sacred lamp-lighting ceremony at Agrasen Jayanti"
    },
    {
      src: "assets/samaj-seva.jpg",
      cat: "seva",
      catHi: "धर्मशाला एवं सेवा",
      catEn: "Dharamshala & Seva",
      captionHi: "श्री अग्रसेन धर्मशाला एवं सामुदायिक प्रांगण",
      captionEn: "Shri Agrasen Dharamshala & community courtyard"
    },
    {
      src: "assets/gallery-annakoot.jpg",
      cat: "utsav",
      catHi: "उत्सव एवं जयंती",
      catEn: "Festival & Jayanti",
      captionHi: "वार्षिक अन्नकूट महोत्सव एवं छप्पन भोग प्रसाद",
      captionEn: "Annual Annakoot Mahotsav & Chhappan Bhog"
    },
    {
      src: "assets/gallery-shiksha.jpg",
      cat: "shiksha",
      catHi: "शिक्षा प्रकल्प",
      catEn: "Education Wing",
      captionHi: "मेधावी छात्रों हेतु पुस्तकालय एवं अध्ययन केंद्र",
      captionEn: "Community library & study center for scholars"
    },
    {
      src: "assets/hero-banner.jpg",
      cat: "seva",
      catHi: "धरोहर",
      catEn: "Heritage",
      captionHi: "पारंपरिक अग्रोहा स्थापत्य एवं उत्सव सज्जा",
      captionEn: "Traditional heritage courtyard adorned for festivities"
    },
    {
      src: "assets/maharaja-agrasen.jpg",
      cat: "shiksha",
      catHi: "प्रेरणा स्रोत",
      catEn: "Inspiration",
      captionHi: "प्रातः स्मरणीय महाराजा अग्रसेन जी (एक ईंट एक रुपया)",
      captionEn: "Maharaja Agrasen Ji — Pioneer of Ek Eent Ek Rupaya"
    }
  ],

  // Initial Janganana (Samaj Census) Records (Sample Data)
  census: [
    {
      id: "JG-1001",
      head: "श्री महेश चंद्र गर्ग",
      gotra: "Garg",
      area: "सिविल लाइन्स (वार्ड 4)",
      address: "12, अग्रसेन मार्ग, सिविल लाइन्स",
      profession: "व्यापार (Textile)",
      phone: "98XXX-XX211",
      male: 2,
      female: 2,
      children: 2,
      seniors: 1
    },
    {
      id: "JG-1002",
      head: "डॉ. प्रिया गोयल",
      gotra: "Goyal / Goel",
      area: "मॉडल टाउन (वार्ड 7)",
      address: "B-45, मॉडल टाउन फेज़ 1",
      profession: "चिकित्सक (Pediatrician)",
      phone: "98XXX-XX214",
      male: 2,
      female: 2,
      children: 1,
      seniors: 0
    },
    {
      id: "JG-1003",
      head: "श्री अमित बंसल",
      gotra: "Bansal",
      area: "शक्ति नगर (वार्ड 2)",
      address: "104, शक्ति नगर मुख्य मार्ग",
      profession: "चार्टर्ड अकाउंटेंट (CA)",
      phone: "98XXX-XX219",
      male: 3,
      female: 2,
      children: 1,
      seniors: 2
    },
    {
      id: "JG-1004",
      head: "श्रीमती रेखा मित्तल",
      gotra: "Mittal",
      area: "गांधी नगर (वार्ड 9)",
      address: "28, गांधी नगर एक्सटेंशन",
      profession: "शिक्षिका (Professor)",
      phone: "98XXX-XX225",
      male: 2,
      female: 3,
      children: 0,
      seniors: 1
    },
    {
      id: "JG-1005",
      head: "श्री दीपक जिंदल",
      gotra: "Jindal",
      area: "औद्योगिक क्षेत्र (वार्ड 11)",
      address: "प्लॉट 18, ग्रीन पार्क रोड",
      profession: "उद्योगपति (Manufacturing)",
      phone: "98XXX-XX232",
      male: 3,
      female: 3,
      children: 2,
      seniors: 2
    },
    {
      id: "JG-1006",
      head: "श्री नितिन सिंघल",
      gotra: "Singhal",
      area: "कमला नगर (वार्ड 5)",
      address: "C-14, कमला नगर कॉलोनी",
      profession: "सॉफ्टवेयर इंजीनियर (IT)",
      phone: "98XXX-XX240",
      male: 1,
      female: 1,
      children: 1,
      seniors: 0
    }
  ],

  // Matrimonial Profiles (Vivah Parichay — Sample Records)
  matrimonial: [
    {
      id: "VP-201",
      gender: "bride",
      nameHi: "अदिति गर्ग",
      nameEn: "Aditi Garg",
      age: 26,
      height: "5'4\"",
      gotra: "Garg",
      mamaGotra: "Bansal",
      education: "MBA (Finance)",
      occupationHi: "वरिष्ठ विश्लेषक, जयपुर",
      occupationEn: "Senior Analyst, Jaipur",
      cityHi: "जयपुर",
      cityEn: "Jaipur",
      familyHi: "प्रतिष्ठित संयुक्त व्यापारिक परिवार, पिता जी वस्त्र व्यवसायी हैं।",
      familyEn: "Respectable joint business family; father is a textile merchant."
    },
    {
      id: "VP-202",
      gender: "groom",
      nameHi: "सिद्धार्थ मित्तल",
      nameEn: "Siddharth Mittal",
      age: 28,
      height: "5'10\"",
      gotra: "Mittal",
      mamaGotra: "Singhal",
      education: "B.Tech (IIT) + MS",
      occupationHi: "सॉफ्टवेयर आर्किटेक्ट, गुरुग्राम",
      occupationEn: "Software Architect, Gurugram",
      cityHi: "नई दिल्ली / गुरुग्राम",
      cityEn: "New Delhi / Gurugram",
      familyHi: "संस्कारी परिवार, पिता जी चार्टर्ड अकाउंटेंट एवं माता जी गृहणी हैं।",
      familyEn: "Cultured family; father is a CA and mother is a homemaker."
    },
    {
      id: "VP-203",
      gender: "bride",
      nameHi: "डॉ. नेहा बंसल",
      nameEn: "Dr. Neha Bansal",
      age: 27,
      height: "5'5\"",
      gotra: "Bansal",
      mamaGotra: "Goyal / Goel",
      education: "MBBS, MD (Medicine)",
      occupationHi: "कंसल्टेंट फिजिशियन, इंदौर",
      occupationEn: "Consultant Physician, Indore",
      cityHi: "इंदौर",
      cityEn: "Indore",
      familyHi: "चिकित्सकीय एवं सामाजिक सेवा में संलग्न प्रतिष्ठित अग्रवाल परिवार।",
      familyEn: "Well-known Agarwal family engaged in healthcare and social seva."
    },
    {
      id: "VP-204",
      gender: "groom",
      nameHi: "आयुष गोयल",
      nameEn: "Ayush Goyal",
      age: 27,
      height: "5'9\"",
      gotra: "Goyal / Goel",
      mamaGotra: "Jindal",
      education: "Chartered Accountant (CA)",
      occupationHi: "पार्टनर — पारिवारिक व्यापार एवं फर्म",
      occupationEn: "Partner — CA Firm & Business",
      cityHi: "आगरा",
      cityEn: "Agra",
      familyHi: "आगरा में स्वयं का आवास एवं पारंपरिक सांस्कृतिक मूल्यों वाला परिवार।",
      familyEn: "Own residence in Agra with strong traditional cultural values."
    },
    {
      id: "VP-205",
      gender: "bride",
      nameHi: "साक्षी जिंदल",
      nameEn: "Sakshi Jindal",
      age: 25,
      height: "5'3\"",
      gotra: "Jindal",
      mamaGotra: "Kansal",
      education: "B.Arch (Architecture)",
      occupationHi: "आर्किटेक्ट, पुणे",
      occupationEn: "Architect, Pune",
      cityHi: "पुणे",
      cityEn: "Pune",
      familyHi: "स्नेहमयी एवं आधुनिक सोच वाला पारंपरिक अग्रवाल परिवार।",
      familyEn: "Warm, modern yet traditionally rooted Agarwal family."
    },
    {
      id: "VP-206",
      gender: "groom",
      nameHi: "राघव सिंघल",
      nameEn: "Raghav Singhal",
      age: 29,
      height: "5'11\"",
      gotra: "Singhal",
      mamaGotra: "Tayal",
      education: "MBA (IIM)",
      occupationHi: "उत्पाद प्रबंधक, बेंगलुरु",
      occupationEn: "Product Manager, Bengaluru",
      cityHi: "बेंगलुरु",
      cityEn: "Bengaluru",
      familyHi: "मूल रूप से हिसार (हरियाणा) निवासी, सरल और धार्मिक परिवार।",
      familyEn: "Originally from Hisar (Haryana); humble and dharmic family."
    }
  ]
};
