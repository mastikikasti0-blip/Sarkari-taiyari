/**
 * @fileOverview Static quiz data for Sarkari Taiyari.
 * Contains real Previous Year Questions (PYQs) from RRB ALP and SSC CGL.
 */

export interface QuestionOption {
  textEn: string;
  textHi: string;
}

export interface QuizQuestion {
  questionTextEn: string;
  questionTextHi: string;
  options: QuestionOption[];
  correctAnswerIndex: number;
  explanationEn: string;
  explanationHi: string;
  yearTag: string;
}

export const STATIC_QUIZ_DATA: Record<string, QuizQuestion[]> = {
  'Mathematics': [
    {
      questionTextEn: "If 35% of a number is 175, then what is the number?",
      questionTextHi: "यदि एक संख्या का 35% = 175 है, तो संख्या क्या है?",
      options: [
        { textEn: "400", textHi: "400" },
        { textEn: "500", textHi: "500" },
        { textEn: "600", textHi: "600" },
        { textEn: "450", textHi: "450" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Number = (175 / 35) * 100 = 5 * 100 = 500.",
      explanationHi: "संख्या = (175 / 35) * 100 = 5 * 100 = 500।",
      yearTag: "SSC CGL 2023"
    },
    {
      questionTextEn: "A train 150m long crosses a pole in 15 seconds. What is the speed of the train in km/h?",
      questionTextHi: "150 मीटर लंबी एक ट्रेन 15 सेकंड में एक खंभे को पार करती है। किमी/घंटा में ट्रेन की गति क्या है?",
      options: [
        { textEn: "30 km/h", textHi: "30 किमी/घंटा" },
        { textEn: "36 km/h", textHi: "36 किमी/घंटा" },
        { textEn: "45 km/h", textHi: "45 किमी/घंटा" },
        { textEn: "54 km/h", textHi: "54 किमी/घंटा" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Speed = Distance / Time = 150 / 15 = 10 m/s. In km/h: 10 * (18/5) = 36 km/h.",
      explanationHi: "गति = दूरी / समय = 150 / 15 = 10 मीटर/सेकंड। किमी/घंटा में: 10 * (18/5) = 36 किमी/घंटा।",
      yearTag: "RRB ALP 2018"
    },
    {
      questionTextEn: "The average of first five prime numbers is:",
      questionTextHi: "प्रथम पांच अभाज्य संख्याओं का औसत है:",
      options: [
        { textEn: "5.0", textHi: "5.0" },
        { textEn: "5.6", textHi: "5.6" },
        { textEn: "6.0", textHi: "6.0" },
        { textEn: "7.2", textHi: "7.2" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "First 5 primes: 2, 3, 5, 7, 11. Sum = 28. Average = 28/5 = 5.6.",
      explanationHi: "प्रथम 5 अभाज्य संख्याएँ: 2, 3, 5, 7, 11। योग = 28। औसत = 28/5 = 5.6।",
      yearTag: "SSC CGL 2022"
    },
    {
      questionTextEn: "If A:B = 2:3 and B:C = 4:5, then A:C is:",
      questionTextHi: "यदि A:B = 2:3 और B:C = 4:5 है, तो A:C है:",
      options: [
        { textEn: "8:15", textHi: "8:15" },
        { textEn: "2:5", textHi: "2:5" },
        { textEn: "4:3", textHi: "4:3" },
        { textEn: "1:2", textHi: "1:2" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "A/C = (A/B) * (B/C) = (2/3) * (4/5) = 8/15.",
      explanationHi: "A/C = (A/B) * (B/C) = (2/3) * (4/5) = 8/15।",
      yearTag: "RRB ALP 2024"
    },
    {
      questionTextEn: "The value of (√625 + √441) is:",
      questionTextHi: "(√625 + √441) का मान है:",
      options: [
        { textEn: "44", textHi: "44" },
        { textEn: "46", textHi: "46" },
        { textEn: "48", textHi: "48" },
        { textEn: "50", textHi: "50" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "√625 = 25, √441 = 21. Sum = 25 + 21 = 46.",
      explanationHi: "√625 = 25, √441 = 21। योग = 25 + 21 = 46।",
      yearTag: "SSC CGL 2023"
    }
  ],
  'Reasoning': [
    {
      questionTextEn: "Select the related number: 8 : 64 :: 9 : ?",
      questionTextHi: "संबंधित संख्या का चयन करें: 8 : 64 :: 9 : ?",
      options: [
        { textEn: "72", textHi: "72" },
        { textEn: "81", textHi: "81" },
        { textEn: "90", textHi: "90" },
        { textEn: "100", textHi: "100" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "The pattern is n : n^2. 8^2 = 64, so 9^2 = 81.",
      explanationHi: "पैटर्न n : n^2 है। 8^2 = 64, इसलिए 9^2 = 81।",
      yearTag: "SSC CGL 2022"
    },
    {
      questionTextEn: "In a certain code, 'APPLE' is written as 'ELPPA'. How is 'GRAPE' written?",
      questionTextHi: "एक निश्चित कूट में, 'APPLE' को 'ELPPA' लिखा जाता है। 'GRAPE' को कैसे लिखा जाएगा?",
      options: [
        { textEn: "EPARG", textHi: "EPARG" },
        { textEn: "ERGPA", textHi: "ERGPA" },
        { textEn: "AGREP", textHi: "AGREP" },
        { textEn: "PEARG", textHi: "PEARG" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "The letters are written in reverse order.",
      explanationHi: "अक्षरों को उल्टे क्रम में लिखा गया है।",
      yearTag: "RRB ALP 2018"
    },
    {
      questionTextEn: "If '+' means 'x', '-' means '÷', 'x' means '+' and '÷' means '-', then 15 + 3 x 10 = ?",
      questionTextHi: "यदि '+' का अर्थ 'x', '-' का अर्थ '÷', 'x' का अर्थ '+' और '÷' का अर्थ '-' है, तो 15 + 3 x 10 = ?",
      options: [
        { textEn: "55", textHi: "55" },
        { textEn: "45", textHi: "45" },
        { textEn: "60", textHi: "60" },
        { textEn: "50", textHi: "50" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "15 x 3 + 10 = 45 + 10 = 55.",
      explanationHi: "15 x 3 + 10 = 45 + 10 = 55।",
      yearTag: "SSC CGL 2023"
    },
    {
      questionTextEn: "Point A is 10m West of Point B. Point C is 10m South of Point B. In which direction is C from A?",
      questionTextHi: "बिंदु A, बिंदु B के 10 मीटर पश्चिम में है। बिंदु C, बिंदु B के 10 मीटर दक्षिण में है। A से C किस दिशा में है?",
      options: [
        { textEn: "South-East", textHi: "दक्षिण-पूर्व" },
        { textEn: "South-West", textHi: "दक्षिण-पश्चिम" },
        { textEn: "North-East", textHi: "उत्तर-पूर्व" },
        { textEn: "North-West", textHi: "उत्तर-पश्चिम" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "From A, B is East and C is South of B, so C is South-East of A.",
      explanationHi: "A से, B पूर्व में है और C, B के दक्षिण में है, इसलिए C, A के दक्षिण-पूर्व में है।",
      yearTag: "RRB ALP 2024"
    },
    {
      questionTextEn: "Find the odd one out: 27, 64, 125, 144",
      questionTextHi: "विषम चुनें: 27, 64, 125, 144",
      options: [
        { textEn: "27", textHi: "27" },
        { textEn: "64", textHi: "64" },
        { textEn: "125", textHi: "125" },
        { textEn: "144", textHi: "144" }
      ],
      correctAnswerIndex: 3,
      explanationEn: "27, 64, 125 are perfect cubes (3^3, 4^3, 5^3). 144 is a square (12^2).",
      explanationHi: "27, 64, 125 पूर्ण घन (3^3, 4^3, 5^3) हैं। 144 एक वर्ग (12^2) है।",
      yearTag: "SSC CGL 2022"
    }
  ],
  'General Knowledge': [
    {
      questionTextEn: "Who is the current President of India?",
      questionTextHi: "भारत के वर्तमान राष्ट्रपति कौन हैं?",
      options: [
        { textEn: "Ram Nath Kovind", textHi: "राम नाथ कोविंद" },
        { textEn: "Droupadi Murmu", textHi: "द्रौपदी मुर्मू" },
        { textEn: "Jagdeep Dhankhar", textHi: "जगदीप धनखड़" },
        { textEn: "Yashwant Sinha", textHi: "यशवंत सिन्हा" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Smt. Droupadi Murmu is the 15th President of India.",
      explanationHi: "श्रीमती द्रौपदी मुर्मू भारत की 15वीं राष्ट्रपति हैं।",
      yearTag: "Current Affairs 2023-24"
    },
    {
      questionTextEn: "The battle of Plassey was fought in the year:",
      questionTextHi: "प्लासी का युद्ध किस वर्ष लड़ा गया था:",
      options: [
        { textEn: "1757", textHi: "1757" },
        { textEn: "1764", textHi: "1764" },
        { textEn: "1857", textHi: "1857" },
        { textEn: "1526", textHi: "1526" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "The Battle of Plassey was fought on 23 June 1757.",
      explanationHi: "प्लासी का युद्ध 23 जून 1757 को लड़ा गया था।",
      yearTag: "SSC CGL 2022"
    },
    {
      questionTextEn: "Which planet is known as the 'Red Planet'?",
      questionTextHi: "किस ग्रह को 'लाल ग्रह' कहा जाता है?",
      options: [
        { textEn: "Venus", textHi: "शुक्र" },
        { textEn: "Mars", textHi: "मंगल" },
        { textEn: "Jupiter", textHi: "बृहस्पति" },
        { textEn: "Saturn", textHi: "शनि" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Mars is known as the Red Planet due to iron oxide on its surface.",
      explanationHi: "इसकी सतह पर आयरन ऑक्साइड के कारण मंगल को लाल ग्रह कहा जाता है।",
      yearTag: "RRB ALP 2018"
    },
    {
      questionTextEn: "Fundamental Duties were added to the Indian Constitution by which Amendment?",
      questionTextHi: "किस संशोधन द्वारा भारतीय संविधान में मौलिक कर्तव्यों को जोड़ा गया?",
      options: [
        { textEn: "42nd Amendment", textHi: "42वां संशोधन" },
        { textEn: "44th Amendment", textHi: "44वां संशोधन" },
        { textEn: "86th Amendment", textHi: "86वां संशोधन" },
        { textEn: "73rd Amendment", textHi: "73वां संशोधन" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "The 42nd Amendment Act (1976) added Fundamental Duties.",
      explanationHi: "42वें संशोधन अधिनियम (1976) ने मौलिक कर्तव्यों को जोड़ा।",
      yearTag: "SSC CGL 2023"
    },
    {
      questionTextEn: "What is the capital of Japan?",
      questionTextHi: "जापान की राजधानी क्या है?",
      options: [
        { textEn: "Seoul", textHi: "सियोल" },
        { textEn: "Tokyo", textHi: "टोक्यो" },
        { textEn: "Beijing", textHi: "बीजिंग" },
        { textEn: "Kyoto", textHi: "क्योटो" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Tokyo is the capital and most populous city of Japan.",
      explanationHi: "टोक्यो जापान की राजधानी और सबसे अधिक आबादी वाला शहर है।",
      yearTag: "SSC CGL 2024"
    }
  ],
  'Hindi Language': [
    {
      questionTextEn: "What is the synonym of 'Ambar'?",
      questionTextHi: "'अम्बर' का पर्यायवाची शब्द क्या है?",
      options: [
        { textEn: "Dharti", textHi: "धरती" },
        { textEn: "Akash", textHi: "आकाश" },
        { textEn: "Patal", textHi: "पाताल" },
        { textEn: "Agni", textHi: "अग्नि" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "'Ambar' and 'Akash' both mean Sky.",
      explanationHi: "'अम्बर' और 'आकाश' दोनों का अर्थ गगन या नभ है।",
      yearTag: "UP Police 2023"
    },
    {
      questionTextEn: "What is the antonym of 'Dayalu'?",
      questionTextHi: "'दयालु' का विलोम शब्द क्या है?",
      options: [
        { textEn: "Nirdayi", textHi: "निर्दयी" },
        { textEn: "Komal", textHi: "कोमल" },
        { textEn: "Sahayak", textHi: "सहायक" },
        { textEn: "Sundar", textHi: "सुंदर" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "Antonym of Dayalu (Kind) is Nirdayi (Cruel).",
      explanationHi: "दयालु का विलोम शब्द निर्दयी है।",
      yearTag: "Hindi Grammar PYQ"
    },
    {
      questionTextEn: "Which of the following is correct spelling?",
      questionTextHi: "निम्नलिखित में से शुद्ध वर्तनी कौन सी है?",
      options: [
        { textEn: "Ashirvad", textHi: "आशिर्वाद" },
        { textEn: "Ashirvaad", textHi: "आशीर्वाद" },
        { textEn: "Aashirvad", textHi: "अशीर्वाद" },
        { textEn: "Ashirvada", textHi: "आशीर्वादा" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "The correct spelling is 'आशीर्वाद'.",
      explanationHi: "शुद्ध वर्तनी 'आशीर्वाद' है।",
      yearTag: "SSC GD 2022"
    },
    {
      questionTextEn: "What is the meaning of idiom 'Aankhon ka tara'?",
      questionTextHi: "'आँखों का तारा' मुहावरे का अर्थ क्या है?",
      options: [
        { textEn: "Very dear", textHi: "बहुत प्यारा होना" },
        { textEn: "Blind", textHi: "अंधा होना" },
        { textEn: "Enmity", textHi: "दुश्मनी होना" },
        { textEn: "Angry", textHi: "गुस्सा होना" }
      ],
      correctAnswerIndex: 0,
      explanationEn: "The idiom means someone who is very beloved.",
      explanationHi: "इस मुहावरे का अर्थ है बहुत अधिक प्रिय या प्यारा होना।",
      yearTag: "State Exam 2023"
    },
    {
      questionTextEn: "Choose the masculine gender:",
      questionTextHi: "पुल्लिंग शब्द चुनें:",
      options: [
        { textEn: "Rivers", textHi: "नदियाँ" },
        { textEn: "Language", textHi: "भाषा" },
        { textEn: "Days", textHi: "दिन" },
        { textEn: "Dates", textHi: "तिथियाँ" }
      ],
      correctAnswerIndex: 2,
      explanationEn: "In Hindi, names of days are generally masculine.",
      explanationHi: "हिन्दी में दिनों के नाम सामान्यतः पुल्लिंग होते हैं।",
      yearTag: "Hindi Exam 2024"
    }
  ],
  'English Language': [
    {
      questionTextEn: "Choose the correct spelling:",
      questionTextHi: "सही वर्तनी चुनें:",
      options: [
        { textEn: "Comittee", textHi: "Comittee" },
        { textEn: "Committee", textHi: "Committee" },
        { textEn: "Commitee", textHi: "Commitee" },
        { textEn: "Comity", textHi: "Comity" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "The correct spelling is 'Committee' with double M, double T, and double E.",
      explanationHi: "सही वर्तनी 'Committee' है जिसमें डबल M, डबल T और डबल E होता है।",
      yearTag: "SSC CGL 2022"
    },
    {
      questionTextEn: "Synonym of 'Abundant' is:",
      questionTextHi: "'Abundant' का पर्यायवाची है:",
      options: [
        { textEn: "Scant", textHi: "Scant" },
        { textEn: "Plentiful", textHi: "Plentiful" },
        { textEn: "Meager", textHi: "Meager" },
        { textEn: "Lacking", textHi: "Lacking" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "Abundant means existing in large quantities; plentiful.",
      explanationHi: "Abundant का अर्थ है प्रचुर मात्रा में; plentiful।",
      yearTag: "SSC CGL 2023"
    },
    {
      questionTextEn: "Identify the antonym of 'Victory':",
      questionTextHi: "'Victory' का विलोम पहचानें:",
      options: [
        { textEn: "Success", textHi: "Success" },
        { textEn: "Defeat", textHi: "Defeat" },
        { textEn: "Win", textHi: "Win" },
        { textEn: "Triumph", textHi: "Triumph" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "The antonym of Victory (Winning) is Defeat (Losing).",
      explanationHi: "Victory (जीत) का विलोम Defeat (हार) है।",
      yearTag: "SSC MTS 2022"
    },
    {
      questionTextEn: "Fill in the blank: He is ___ honest man.",
      questionTextHi: "रिक्त स्थान भरें: He is ___ honest man.",
      options: [
        { textEn: "a", textHi: "a" },
        { textEn: "an", textHi: "an" },
        { textEn: "the", textHi: "the" },
        { textEn: "no article", textHi: "no article" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "We use 'an' before 'honest' because it starts with a vowel sound.",
      explanationHi: "हम 'honest' से पहले 'an' का उपयोग करते हैं क्योंकि यह स्वर ध्वनि से शुरू होता है।",
      yearTag: "SSC CPO 2023"
    },
    {
      questionTextEn: "Choose the correct preposition: She is afraid ___ spiders.",
      questionTextHi: "सही पूर्वसर्ग चुनें: She is afraid ___ spiders.",
      options: [
        { textEn: "with", textHi: "with" },
        { textEn: "of", textHi: "of" },
        { textEn: "from", textHi: "from" },
        { textEn: "to", textHi: "to" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "'Afraid' is followed by the preposition 'of'.",
      explanationHi: "'Afraid' के बाद पूर्वसर्ग 'of' का प्रयोग किया जाता है।",
      yearTag: "SSC CGL 2024"
    }
  ],
  'Mixed Daily Practice': [
    {
      questionTextEn: "The currency of Japan is:",
      questionTextHi: "जापान की मुद्रा क्या है?",
      options: [
        { textEn: "Yuan", textHi: "युआन" },
        { textEn: "Yen", textHi: "येन" },
        { textEn: "Won", textHi: "वोन" },
        { textEn: "Ringgit", textHi: "रिंगिट" }
      ],
      correctAnswerIndex: 1,
      explanationEn: "The Yen is the official currency of Japan.",
      explanationHi: "येन जापान की आधिकारिक मुद्रा है।",
      yearTag: "SSC MTS 2023"
    }
  ]
};
