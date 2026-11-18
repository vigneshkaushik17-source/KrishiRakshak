import os
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from backend.app.models.models import Pesticide, OrganicAlternative, EducationalResource

SUGGESTED_QUESTIONS_EN = [
    "How can I prepare Jeevamrutha at home?",
    "What is the recommended pesticide dosage for Tomato Early Blight?",
    "How do yellow sticky traps work for whiteflies?",
    "What safety precautions should I take when spraying insecticides?",
    "How does crop rotation improve soil health?",
    "What is the Pre-Harvest Interval (PHI) for Coragen?"
]

SUGGESTED_QUESTIONS_KN = [
    "ಮನೆಯಲ್ಲಿ ಜೀವಾಮೃತವನ್ನು ಹೇಗೆ ತಯಾರಿಸುವುದು?",
    "ಟೊಮೇಟೊ ಮುಂಚಿನ ಅಂಗಮಾರಿ ರೋಗಕ್ಕೆ ಶಿಫಾರಸು ಮಾಡಲಾದ ಕೀಟನಾಶಕದ ಪ್ರಮಾಣ ಎಷ್ಟು?",
    "ಬಿಳಿ ನೊಣಗಳಿಗೆ ಹಳದಿ ಅಂಟು ಬಲೆಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ?",
    "ಕೀಟನಾಶಕಗಳನ್ನು ಸಿಂಪಡಿಸುವಾಗ ನಾನು ಯಾವ ಸುರಕ್ಷತಾ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಬೇಕು?",
    "ಬೆಳೆ ಪರಿವರ್ತನೆಯು ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಹೇಗೆ ಸುಧಾರಿಸುತ್ತದೆ?",
    "ಕೊರಾಜೆನ್‌ಗಾಗಿ ಕೊಯ್ಲಿನ ಪೂರ್ವ ಕಾಯುವ ಅವಧಿ (PHI) ಎಷ್ಟು?"
]

SUGGESTED_QUESTIONS_HI = [
    "घर पर जीवामृत कैसे तैयार करें?",
    "टमाटर के अगेती झुलसा रोग के लिए अनुशंसित कीटनाशक खुराक क्या है?",
    "सफेद मक्खियों के लिए पीले चिपचिपे जाल कैसे काम करते हैं?",
    "कीटनाशक छिड़कते समय मुझे क्या सुरक्षा सावधानियां बरतनी चाहिए?",
    "फसल चक्र से मिट्टी के स्वास्थ्य में कैसे सुधार होता है?",
    "कोराजेन के लिए फसल कटाई पूर्व अंतराल (PHI) क्या है?"
]

def generate_assistant_response(db: Session, user_query: str, language: str = "en") -> Dict[str, Any]:
    query_lower = user_query.lower()
    sources = []
    response_text = ""

    # Choose questions based on language
    if language == "kn":
        suggested_questions = SUGGESTED_QUESTIONS_KN
    elif language == "hi":
        suggested_questions = SUGGESTED_QUESTIONS_HI
    else:
        suggested_questions = SUGGESTED_QUESTIONS_EN

    # 1. Check for Organic formulations (Jeevamrutha, Neem, Panchagavya, Trichoderma, etc.)
    if any(k in query_lower for k in ["jeevamrutha", "jeevamrit", "bio-enhancer", "cow dung", "ಜೀವಾಮೃತ", "जीवामृत"]):
        if language == "kn":
            sources.append("ರಾಷ್ಟ್ರೀಯ ಸಾವಯವ ಮತ್ತು ನೈಸರ್ಗಿಕ ಕೃಷಿ ಕೇಂದ್ರ (NCOF)")
            sources.append("ಸುಭಾಷ್ ಪಾಳೇಕರ್ ನೈಸರ್ಗಿಕ ಕೃಷಿ (SPNF) ಕೈಪಿಡಿ")
            response_text = (
                "**ಜೀವಾಮೃತ ತಯಾರಿಕೆ ಮತ್ತು ಬಳಕೆ ಮಾರ್ಗದರ್ಶಿ**\n\n"
                "**1 ಎಕರೆಗೆ ಬೇಕಾಗುವ ಪದಾರ್ಥಗಳು (200 ಲೀಟರ್ ನೀರು):**\n"
                "- 10 ಕೆಜಿ ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ\n"
                "- 10 ಲೀಟರ್ ದೇಶಿ ಹಸುವಿನ ಗಂಜಲ\n"
                "- 2 ಕೆಜಿ ಸಾವಯವ ಬೆಲ್ಲ\n"
                "- 2 ಕೆಜಿ ಕಾಳುಗಳ ಹಿಟ್ಟು (ಕಡಲೆ ಹಿಟ್ಟು ಅಥವಾ ಹುರುಳಿ ಹಿಟ್ಟು)\n"
                "- ಒಂದು ಹಿಡಿ ಫಲವತ್ತಾದ ಬದುವಿನ ಅಥವಾ ಆಲದ ಮರದ ಕೆಳಗಿನ ಜೀವಂತ ಮಣ್ಣು\n\n"
                "**ತಯಾರಿಸುವ ವಿಧಾನ:**\n"
                "1. ನೆರಳಿನಲ್ಲಿ ಇರಿಸಲಾದ 200 ಲೀಟರ್ ಬ್ಯಾರೆಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಪದಾರ್ಥಗಳನ್ನು ಚೆನ್ನಾಗಿ ಬೆರೆಸಿ.\n"
                "2. ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಪ್ರದಕ್ಷಿಣಾಕಾರವಾಗಿ (ಕ್ಲಾಕ್‌ವೈಸ್) 2-3 ನಿಮಿಷಗಳ ಕಾಲ 4-5 ದಿನಗಳವರೆಗೆ ತಿರುಗಿಸಿ.\n"
                "3. ಹುದುಗುವಿಕೆಯಿಂದ ಲಕ್ಷಾಂತರ ಉಪಯುಕ್ತ ಜೀವಾಣುಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಶಿಲೀಂಧ್ರಗಳು) ವೃದ್ಧಿಯಾಗುತ್ತವೆ.\n\n"
                "**ಬಳಕೆಯ ವಿಧಾನ:**\n"
                "- ನೀರಾವರಿ ನೀರಿನ ಮೂಲಕ ಅಥವಾ ಪ್ರತಿ 14-21 ದಿನಗಳಿಗೊಮ್ಮೆ ಬೇರಿನ ವಲಯಕ್ಕೆ ಎಕರೆಗೆ 200 ಲೀಟರ್ ಜೀವಾಮೃತವನ್ನು ಹಾಯಿಸಿ.\n"
                "- ಎಲೆಗಳಿಗೆ ಸಿಂಪಡಿಸಲು (ಫೋಲಿಯಾರ್ ಸ್ಪ್ರೇ), ದ್ವಿಮುಖ ಮಸ್ಲಿನ್ ಬಟ್ಟೆಯಲ್ಲಿ ಶೋಧಿಸಿ 10% ದುರ್ಬಲಗೊಳಿಸಿ (1 ಲೀಟರ್ ಜೀವಾಮೃತಕ್ಕೆ 10 ಲೀಟರ್ ನೀರು) ಸಿಂಪಡಿಸಿ."
            )
        elif language == "hi":
            sources.append("राष्ट्रीय जैविक एवं प्राकृतिक खेती केंद्र (NCOF)")
            sources.append("सुभाष पालेकर प्राकृतिक खेती (SPNF) तकनीकी नियमावली")
            response_text = (
                "**जीवामृत निर्माण एवं प्रयोग मार्गदर्शिका**\n\n"
                "**1 एकड़ के लिए सामग्री (200 लीटर पानी):**\n"
                "- 10 किग्रा देसी गाय का ताजा गोबर\n"
                "- 10 लीटर देसी गोमूत्र\n"
                "- 2 किग्रा जैविक गुड़\n"
                "- 2 किग्रा दाल का आटा (बेसन)\n"
                "- एक मुट्ठी खेत की मेड़ या बरगद के पेड़ के नीचे की सजीव मिट्टी\n\n"
                "**बनाने की विधि:**\n"
                "1. छाया में रखे 200 लीटर के ड्रम में सभी सामग्रियों को अच्छी तरह मिला लें।\n"
                "2. 4-5 दिनों तक दिन में दो बार 2-3 मिनट के लिए घड़ी की दिशा (क्लॉकवाइज) में डंडे से घुमाएं।\n"
                "3. किण्वन से लाखों लाभकारी सूक्ष्म जीवाणु (बैक्टीरिया, फफूंद) सक्रिय हो जाते हैं।\n\n"
                "**उपयोग की विधि:**\n"
                "- सिंचाई जल के साथ या हर 14-21 दिनों में 200 लीटर प्रति एकड़ की दर से जड़ों में दें।\n"
                "- पत्तियों पर छिड़काव हेतु, महीन कपड़े से अच्छी तरह छानकर 10% घोल बनाकर (1 लीटर जीवामृत में 10 लीटर पानी) छिड़कें।"
            )
        else:
            sources.append("National Centre of Organic and Natural Farming (NCOF) Guidelines")
            sources.append("Subhash Palekar Natural Farming (SPNF) Technical Dossier")
            response_text = (
                "**Jeevamrutha Preparation & Application Guide**\n\n"
                "**Ingredients for 1 Acre (200 L Water):**\n"
                "- 10 kg native desi cow dung\n"
                "- 10 litres native cow urine\n"
                "- 2 kg organic jaggery\n"
                "- 2 kg pulse flour (besan/gram flour)\n"
                "- Handful of fertile virgin soil from a field bund or banyan tree base\n\n"
                "**Procedure:**\n"
                "1. Mix all ingredients in a 200 L barrel kept under shade.\n"
                "2. Stir clockwise for 2-3 minutes twice daily for 4-5 days.\n"
                "3. Fermentation activates millions of beneficial aerobic microbes (bacteria, fungi, actinomycetes).\n\n"
                "**Application:**\n"
                "- Apply 200 L per acre through irrigation water or root zone drenching every 14-21 days.\n"
                "- For foliar spraying, filter thoroughly through double muslin cloth and spray at 10% dilution (1 L in 10 L water)."
            )

    elif any(k in query_lower for k in ["neem", "azadirachtin", "botanical", "ಬೇವು", "नीम"]):
        if language == "kn":
            sources.append("ICAR-ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಸಂಸ್ಥೆ (IARI) ಜೈವಿಕ ಕೀಟನಾಶಕ ವಿಭಾಗ")
            response_text = (
                "**ಬೇವಿನ ಆಧಾರಿತ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಲಹೆ**\n\n"
                "- **ಮುಖ್ಯ ಘಟಕ:** ಅಜಾಡಿರಾಕ್ಟಿನ್ (1,500 ppm, 3,000 ppm, 10,000 ppm ಸೂತ್ರೀಕರಣಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ).\n"
                "- **ಕಾರ್ಯವಿಧಾನ:** ಕೀಟ ನಿರೋಧಕ, ವಿಕರ್ಷಕ ಮತ್ತು ಕೀಟಗಳ ಬೆಳವಣಿಗೆ ನಿಯಂತ್ರಕ (IGR). ಇದು ಕೀಟಗಳ ಚರ್ಮ ಸುಲಿಯುವ ಹಾರ್ಮೋನ್ ಅನ್ನು ತಡೆಯುತ್ತದೆ.\n"
                "- **ಪ್ರಮಾಣ:** ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 3 ರಿಂದ 5 ಮಿ.ಲೀ (10,000 ppm ಸೂತ್ರೀಕರಣಕ್ಕೆ).\n"
                "- **ಎಮಲ್ಸಿಫಿಕೇಶನ್:** ಎಣ್ಣೆಯು ನೀರಿನಲ್ಲಿ ಸಮವಾಗಿ ಕರಗಲು ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 1 ಮಿ.ಲೀ ಸೌಮ್ಯ ದ್ರವ ಸಾಬೂನು ಸೇರಿಸಿ.\n"
                "- **ಸಿಂಪರಣಾ ಸಮಯ:** ಮುಂಜಾನೆ (6:00 - 8:30) ಅಥವಾ ಸಂಜೆ (4:30 - 6:30). ಸೂರ್ಯನ ಯುವಿ ಕಿರಣಗಳು ಅಜಾಡಿರಾಕ್ಟಿನ್ ಅನ್ನು ಕುಂದಿಸುತ್ತವೆ.\n"
                "- **ಸುರಕ್ಷತೆ:** ಶೂನ್ಯ ಕೊಯ್ಲು ಪೂರ್ವ ಕಾಯುವ ಅವಧಿ (PHI = 0 ದಿನಗಳು); ಜೇನುನೊಣಗಳು, ಲೇಡಿಬರ್ಡ್ ದುಂಬಿಗಳು ಮತ್ತು ಎರೆಹುಳುಗಳಿಗೆ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ."
            )
        elif language == "hi":
            sources.append("ICAR-भारतीय कृषि अनुसंधान संस्थान (IARI) जैव-कीटनाशक प्रभाग")
            response_text = (
                "**नीम आधारित जैव-कीटनाशक परामर्श**\n\n"
                "- **सक्रिय तत्व:** एज़ाडिरेक्टिन (1,500 ppm, 3,000 ppm, 10,000 ppm फॉर्मूलेशन में उपलब्ध)।\n"
                "- **कार्यप्रणाली:** कीट विकर्षक, भोजन-रोधी और कीट वृद्धि नियामक (IGR)। यह कीटों के कायांतरण को रोकता है।\n"
                "- **मात्रा:** 3 से 5 मिली प्रति लीटर पानी (10,000 ppm फॉर्मूलेशन के लिए)।\n"
                "- **घोल बनाने का तरीका:** तेल को पानी में पूरी तरह मिलाने के लिए प्रति लीटर 1 मिली सौम्य लिक्विड साबुन मिलाएं।\n"
                "- **छिड़काव का समय:** सुबह जल्दी (6:00 - 8:30 बजे) या शाम को (4:30 - 6:30 बजे) छिड़कें। तेज धूप से एज़ाडिरेक्टिन का असर कम होता है।\n"
                "- **सुरक्षा:** शून्य कटाई पूर्व प्रतीक्षा अवधि (PHI = 0 दिन); मधुमक्खियों, मित्र कीटों और केंचुओं के लिए पूरी तरह सुरक्षित।"
            )
        else:
            sources.append("ICAR-Indian Agricultural Research Institute (IARI) Bio-Pesticide Division")
            response_text = (
                "**Neem-Based Bio-Pesticide Advisory**\n\n"
                "- **Active Constituent:** Azadirachtin (available in 1,500 ppm, 3,000 ppm, 10,000 ppm formulations).\n"
                "- **Mechanism:** Anti-feedant, repellent, and insect growth regulator (IGR). It inhibits ecdysone hormone, halting pest moulting.\n"
                "- **Dosage:** 3 to 5 ml per Litre of water (for 10,000 ppm formulation).\n"
                "- **Emulsification:** Add 1 ml mild liquid soap per litre of water to ensure complete oil dispersion.\n"
                "- **Application Timing:** Spray early morning (6:00 - 8:30 AM) or late evening (4:30 - 6:30 PM). Sunlight UV degrades azadirachtin.\n"
                "- **Safety:** Zero Pre-Harvest Interval (PHI = 0 days); completely safe for honeybees, ladybugs, and earthworms."
            )

    elif any(k in query_lower for k in ["blight", "early blight", "late blight", "tomato disease", "potato disease", "ಅಂಗಮಾರಿ", "झुलसा"]):
        if language == "kn":
            sources.append("ICAR-IIHR ಟೊಮೇಟೊ ರೋಗ ಸಲಹಾ ಬುಲೆಟಿನ್")
            sources.append("CIBRC ಅನುಮೋದಿತ ಉತ್ಪನ್ನ ಗೆಜೆಟ್")
            response_text = (
                "**ಅಂಗಮಾರಿ ರೋಗ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ**\n\n"
                "**ಮುಂಚಿನ ಅಂಗಮಾರಿ (ಆಲ್ಟರ್ನೇರಿಯಾ ಸೊಲಾನಿ):**\n"
                "- ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಬಣ್ಣದ ವೃತ್ತಾಕಾರದ ಕಲೆಗಳಿಂದ ಗುರುತಿಸಬಹುದು.\n"
                "- *ಸಾವಯವ ಚಿಕಿತ್ಸೆ:* ಕೋಲ್ಡ್-ಪ್ರೆಸ್ಡ್ ಬೇವಿನ ಎಣ್ಣೆ (10,000 ppm) @ 3 ಮಿ.ಲೀ/ಲೀ ಅಥವಾ ಟ್ರೈಕೋಡರ್ಮಾ ವಿರಿಡೆ @ 5 ಗ್ರಾಂ/ಲೀ ಸಿಂಪಡಿಸಿ.\n"
                "- *ರಾಸಾಯನಿಕ ಆಯ್ಕೆ:* ಮ್ಯಾಂಕೋಜೆಬ್ 75% WP @ 2.5 ಗ್ರಾಂ/ಲೀ (ತಡೆಗಟ್ಟುವಿಕೆ) ಅಥವಾ ಅಜಾಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ + ಡೈಫೆನೊಕೊನಜೋಲ್ SC @ 1.0 ಮಿ.ಲೀ/ಲೀ (ಉಪಶಮನ).\n\n"
                "**ತಡವಾದ ಅಂಗಮಾರಿ (ಫೈಟೊಫ್ಥೊರಾ ಇನ್ಫೆಸ್ಟಾನ್ಸ್):**\n"
                "- ತಂಪಾದ, ಮಂಜಿನ ವಾತಾವರಣದಲ್ಲಿ ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಶಿಲೀಂಧ್ರ ಬೆಳೆಯೊಂದಿಗೆ ನೀರಿನಿಂದ ಕೂಡಿದ ಕಪ್ಪು ಕಲೆಗಳು ವೇಗವಾಗಿ ಹರಡುತ್ತವೆ.\n"
                "- *ಸಾವಯವ ಆಯ್ಕೆ:* ಕಾಪರ್ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ 50% WP @ 2.5 ಗ್ರಾಂ/ಲೀ.\n"
                "- *ರಾಸಾಯನಿಕ ಆಯ್ಕೆ:* ಸೈಮೋಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ WP @ 2.5 ಗ್ರಾಂ/ಲೀ. ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ 7 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
            )
        elif language == "hi":
            sources.append("ICAR-IIHR टमाटर रोग परामर्श बुलेटिन")
            sources.append("CIBRC अनुमोदित उत्पाद राजपत्र")
            response_text = (
                "**झुलसा (ब्लाइट) रोग पहचान और प्रबंधन**\n\n"
                "**अगेती झुलसा (अल्टरनेरिया सोलानी):**\n"
                "- निचली पत्तियों पर भूरे रंग के छल्लेदार गोल धब्बों से पहचाना जाता है।\n"
                "- *जैविक उपचार:* नीम का तेल (10,000 ppm) @ 3 मिली/लीटर या ट्राइकोडर्मा विरिडी @ 5 ग्राम/लीटर छिड़कें।\n"
                "- *रासायनिक विकल्प:* मैंकोजेब 75% WP @ 2.5 ग्राम/लीटर (रोकथाम) या एजोक्सीस्ट्रोबिन + डिफेनोकोनाज़ोल SC @ 1.0 मिली/लीटर (उपचार)।\n\n"
                "**पछेती झुलसा (फाइटोफ्थोरा इन्फेस्टन्स):**\n"
                "- ठंडे और नम मौसम में पत्तियों के नीचे सफेद फफूंद के साथ तेजी से फैलने वाले गहरे जलयुक्त धब्बे।\n"
                "- *जैविक विकल्प:* कॉपर ऑक्सीक्लोराइड 50% WP @ 2.5 ग्राम/लीटर।\n"
                "- *रासायनिक विकल्प:* साइमोक्सानिल + मैंकोजेब WP @ 2.5 ग्राम/लीटर। फसल कटाई से पहले 7 दिनों की प्रतीक्षा अवधि का पालन करें।"
            )
        else:
            sources.append("ICAR-IIHR Tomato Disease Advisory Bulletin")
            sources.append("CIBRC Approved Product Gazette")
            response_text = (
                "**Blight Disease Identification and Management**\n\n"
                "**Early Blight (Alternaria solani):**\n"
                "- Identified by brown concentric target-like rings on older leaves.\n"
                "- *Organic Treatment:* Spray cold-pressed Neem Oil (10,000 ppm) @ 3 ml/L or Trichoderma viride @ 5 g/L.\n"
                "- *Chemical Option:* Mancozeb 75% WP @ 2.5 g/L (Preventive) or Azoxystrobin + Difenoconazole SC @ 1.0 ml/L (Curative).\n\n"
                "**Late Blight (Phytophthora infestans):**\n"
                "- Rapidly expanding dark water-soaked lesions with white downy mold underneath during cool, misty weather.\n"
                "- *Organic Option:* Copper Oxychloride 50% WP @ 2.5 g/L.\n"
                "- *Chemical Option:* Cymoxanil + Mancozeb WP @ 2.5 g/L. Always observe a 7-day waiting period before harvest."
            )

    elif any(k in query_lower for k in ["pesticide safety", "safety precautions", "ppe", "protective equipment", "ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು", "सुरक्षा सावधानियां"]):
        if language == "kn":
            sources.append("ಕೇಂದ್ರ ಕೀಟನಾಶಕ ಮಂಡಳಿ ಮತ್ತು ನೋಂದಣಿ ಸಮಿತಿ (CIBRC) ಸುರಕ್ಷತಾ ಮಾನದಂಡಗಳು")
            response_text = (
                "**ಮಾನದಂಡ ಕೀಟನಾಶಕ ಬಳಕೆ ಸುರಕ್ಷತಾ ಪ್ರೋಟೋಕಾಲ್ (CIBRC ಕಡ್ಡಾಯ)**\n\n"
                "1. **ವೈಯಕ್ತಿಕ ರಕ್ಷಣಾ ಸಾಧನಗಳು (PPE):** ರಾಸಾಯನಿಕ ನಿರೋಧಕ ನೈಟ್ರೈಲ್ ಕೈಗವಸುಗಳು, N95 ಮಾಸ್ಕ್, ರಕ್ಷಣಾತ್ಮಕ ಕನ್ನಡಕ, ಪೂರ್ಣ ತೋಳಿನ ಅಂಗಿ ಮತ್ತು ರಬ್ಬರ್ ಬೂಟುಗಳನ್ನು ಕಡ್ಡಾಯವಾಗಿ ಧರಿಸಿ.\n"
                "2. **ಸಿಂಪಡಿಸುವ ದಿಕ್ಕು:** ಗಾಳಿಯ ಎದುರು ಮುಖ ಮಾಡಿ ಎಂದಿಗೂ ಸಿಂಪಡಿಸಬೇಡಿ. ಯಾವಾಗಲೂ ಸಿಂಪಡಿಸಿದ ಪ್ರದೇಶದಿಂದ ಹಿಂದಕ್ಕೆ ಹೆಜ್ಜೆ ಇರಿಸಿ.\n"
                "3. **ಉಪಕರಣ ನಿರ್ವಹಣೆ:** ರಾಸಾಯನಿಕ ಬೆರೆಸುವ ಮೊದಲು ಕ್ಲೀನ್ ನೀರಿನಿಂದ ಸ್ಪ್ರೇಯರ್ ನಳಿಕೆ ಮತ್ತು ಪೈಪ್ ಸೋರಿಕೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ.\n"
                "4. **ಧೂಮಪಾನ ಅಥವಾ ಆಹಾರ ಸೇವನೆ ನಿಷೇಧ:** ಕೀಟನಾಶಕ ನಿರ್ವಹಣೆ ಸಮಯದಲ್ಲಿ ತಿನ್ನುವುದು, ಕುಡಿಯುವುದು, ತಂಬಾಕು ಜಗಿಯುವುದು ಅಥವಾ ಕಣ್ಣುಗಳನ್ನು ಉಜ್ಜಿಕೊಳ್ಳುವುದು ಮಾಡಬೇಡಿ.\n"
                "5. **ಸಿಂಪರಣೆಯ ನಂತರದ ನೈರ್ಮಲ್ಯ:** ಸಿಂಪರಣೆ ಮುಗಿದ ತಕ್ಷಣ ಸಾಬೂನಿನಿಂದ ಸ್ನಾನ ಮಾಡಿ ಬಟ್ಟೆಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೊಳೆಯಿರಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ಮನೆ ಬಳಕೆಗೆ ಬಳಸಬೇಡಿ; ಮೂರು ಬಾರಿ ತೊಳೆದು ರಂಧ್ರ ಮಾಡಿ ನಾಶಪಡಿಸಿ."
            )
        elif language == "hi":
            sources.append("केंद्रीय कीटनाशक बोर्ड और पंजीकरण समिति (CIBRC) सुरक्षा मानक")
            response_text = (
                "**मानक कीटनाशक छिड़काव सुरक्षा प्रोटोकॉल (CIBRC अनिवार्य)**\n\n"
                "1. **व्यक्तिगत सुरक्षा उपकरण (PPE):** रासायनिक प्रतिरोधी दस्ताने, N95 मास्क, सुरक्षा चश्मा, पूरी आस्तीन के कपड़े और गमबूट अवश्य पहनें।\n"
                "2. **छिड़काव की दिशा:** कभी भी हवा की विपरीत दिशा में छिड़काव न करें। हमेशा छिड़काव वाले क्षेत्र से पीछे की ओर चलें।\n"
                "3. **उपकरण की जांच:** दवा मिलाने से पहले साफ पानी से स्प्रेयर नोजल और पाइप के रिसाव की जांच कर लें।\n"
                "4. **खान-पान वर्जित:** कीटनाशक का काम करते समय कुछ भी खाना, पीना, तंबाकू खाना या आंखों को छूना सख्त मना है।\n"
                "5. **छिड़काव के बाद स्वच्छता:** काम खत्म होते ही साबुन से स्नान करें और कपड़ों को अलग से धोएं। खाली कीटनाशक डिब्बों का घरेलू उपयोग न करें; उन्हें नष्ट कर दें।"
            )
        else:
            sources.append("Central Insecticides Board & Registration Committee (CIBRC) Operator Safety Standards")
            response_text = (
                "**Standard Pesticide Application Safety Protocol (CIBRC Mandatory)**\n\n"
                "1. **Personal Protective Equipment (PPE):** Always wear chemical-resistant nitrile gloves, N95/organic vapor mask, eye goggles, full-sleeve coverall, and gumboots.\n"
                "2. **Spray Direction:** Never spray facing against the wind. Always walk backwards away from the spray swath.\n"
                "3. **Equipment Care:** Check sprayer nozzles and delivery hose for leaks with clean water before mixing chemicals.\n"
                "4. **No Eating or Smoking:** Never eat, drink, chew tobacco, or rub eyes during chemical handling.\n"
                "5. **Post-Application Hygiene:** Immediately bathe with soap and wash clothing separately. Do not reuse chemical containers for domestic storage; triple-rinse and puncture them."
            )

    elif any(k in query_lower for k in ["compost", "vermicompost", "soil health", "organic matter", "ಕಾಂಪೋಸ್ಟ್", "खाद"]):
        if language == "kn":
            sources.append("ICAR-ಭಾರತೀಯ ಮಣ್ಣು ವಿಜ್ಞಾನ ಸಂಸ್ಥೆ (IISS), ಭೋಪಾಲ್")
            response_text = (
                "**ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲ ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ ಉತ್ತಮ ಪದ್ಧತಿಗಳು**\n\n"
                "- **30:1 ನಿಯಮ:** 2 ಭಾಗ ಕಂದು ಇಂಗಾಲದ ತ್ಯಾಜ್ಯ (ಒಣ ಹುಲ್ಲು, ರಾಗಿ ದಂಟು) ಮತ್ತು 1 ಭಾಗ ಹಸಿರು ಸಾರಜನಕ ತ್ಯಾಜ್ಯವನ್ನು (ಹಸಿ ಸಗಣಿ, ಹಸಿರು ಹುಲ್ಲು) ಸಮತೋಲನಗೊಳಿಸಿ.\n"
                "- **ಗಾಳಿಯಾಡುವ ತಿರುವಿಕೆ:** ಕಳೆ ಬೀಜಗಳು ಮತ್ತು ಹಾನಿಕಾರಕ ಸೂಕ್ಷ್ಮಾಣುಗಳನ್ನು ನಾಶಮಾಡಲು ಮತ್ತು 55-65°C ತಾಪಮಾನ ಕಾಯ್ದುಕೊಳ್ಳಲು ಪ್ರತಿ 15 ದಿನಗಳಿಗೊಮ್ಮೆ ಕಾಂಪೋಸ್ಟ್ ರಾಶಿಯನ್ನು ತಿರುವಿ ಹಾಕಿ.\n"
                "- **ಎರೆಹುಳು ಗೊಬ್ಬರ (ವರ್ಮಿಕಾಂಪೋಸ್ಟ್):** ಅರೆ ಕೊಳೆತ ಕೃಷಿ ತ್ಯಾಜ್ಯದೊಂದಿಗೆ *ಐಸೇನಿಯಾ ಫೆಟಿಡಾ* ಎರೆಹುಳುಗಳನ್ನು ಬಳಸಿ. ಛಾವಣಿಯ ನೆರಳಿನಲ್ಲಿ 60% ತೇವಾಂಶ ಕಾಪಾಡಿಕೊಳ್ಳಿ. ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಗೊಬ್ಬರವು 45-60 ದಿನಗಳಲ್ಲಿ ಸಿದ್ಧವಾಗುತ್ತದೆ."
            )
        elif language == "hi":
            sources.append("ICAR-भारतीय मृदा विज्ञान संस्थान (IISS), भोपाल")
            response_text = (
                "**मृदा जैविक कार्बन और खाद निर्माण सर्वोत्तम अभ्यास**\n\n"
                "- **30:1 का नियम:** 2 भाग भूरा कार्बन कचरा (सूखा भूसा, डंठल) और 1 भाग हरा नाइट्रोजन युक्त कचरा (ताजा गोबर घोल, हरी घास) का संतुलन बनाएं।\n"
                "- **पलटना (हवा देना):** खरपतवार के बीजों और हानिकारक जीवाणुओं को नष्ट करने के लिए कम्पोस्ट ढेर को हर 15 दिन में पलटें ताकि तापमान 55-65°C बना रहे।\n"
                "- **केंचुआ खाद (वर्मीकम्पोस्ट):** अर्ध-सड़े जैविक कचरे के साथ *आइसीनिया फेटिडा* केंचुओं का उपयोग करें। छप्पर की छांव में 60% नमी बनाए रखें। 45-60 दिनों में उत्तम खाद तैयार हो जाती है।"
            )
        else:
            sources.append("ICAR-Indian Institute of Soil Science (IISS), Bhopal")
            response_text = (
                "**Soil Organic Carbon & Farm Composting Best Practices**\n\n"
                "- **The 30:1 Rule:** Balance 2 parts brown carbon material (dry straw, shredded stalks) with 1 part green nitrogen material (fresh cow dung slurry, green grass).\n"
                "- **Aerobic Turning:** Turn compost heap every 15 days to infuse oxygen and maintain temperature between 55-65°C to sterilize weed seeds and pathogenic spores.\n"
                "- **Vermicomposting:** Use *Eisenia fetida* earthworms with pre-decomposed farm waste. Maintain 60% moisture under thatch shade. Premium vermicompost will be ready in 45-60 days."
            )

    else:
        # Search verified pesticides in DB
        pest_matches = db.query(Pesticide).filter(
            (Pesticide.brand_name.ilike(f"%{user_query}%")) |
            (Pesticide.technical_name.ilike(f"%{user_query}%")) |
            (Pesticide.target_pests.ilike(f"%{user_query}%")) |
            (Pesticide.registered_crops.ilike(f"%{user_query}%"))
        ).limit(2).all()

        if pest_matches:
            if language == "kn":
                sources.append("ಕೇಂದ್ರ ಕೀಟನಾಶಕ ಮಂಡಳಿ ಮತ್ತು ನೋಂದಣಿ ಸಮಿತಿ (CIBRC)")
                details = []
                for p in pest_matches:
                    details.append(
                        f"**{p.brand_name}** ({p.category})\n"
                        f"- **ತಾಂತ್ರಿಕ ಹೆಸರು:** {p.technical_name}\n"
                        f"- **ಗುರಿ ಕೀಟಗಳು:** {p.target_pests}\n"
                        f"- **ನೋಂದಾಯಿತ ಬೆಳೆಗಳು:** {p.registered_crops}\n"
                        f"- **ಲೇಬಲ್ ಪ್ರಮಾಣ:** {p.label_dosage} (ದುರ್ಬಲಗೊಳಿಸುವಿಕೆ: {p.dilution_ratio})\n"
                        f"- **ಕೊಯ್ಲು ಪೂರ್ವ ಕಾಯುವ ಅವಧಿ (PHI):** {p.pre_harvest_interval_days} ದಿನಗಳು\n"
                        f"- **ವಿಷತ್ವ ಮಟ್ಟ:** {p.toxicity_band} ತ್ರಿಕೋನ\n"
                        f"- **ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು:** {p.safety_precautions[:140]}..."
                    )
                response_text = "ಅಧಿಕೃತ CIBRC ನೋಂದಣಿಯಿಂದ ಪರಿಶೀಲಿಸಿದ ಲೇಬಲ್ ಮಾಹಿತಿ ಇಲ್ಲಿದೆ:\n\n" + "\n\n".join(details)
            elif language == "hi":
                sources.append("केंद्रीय कीटनाशक बोर्ड और पंजीकरण समिति (CIBRC)")
                details = []
                for p in pest_matches:
                    details.append(
                        f"**{p.brand_name}** ({p.category})\n"
                        f"- **तकनीकी नाम:** {p.technical_name}\n"
                        f"- **लक्षित कीट:** {p.target_pests}\n"
                        f"- **पंजीकृत फसलें:** {p.registered_crops}\n"
                        f"- **अनुशंसित खुराक:** {p.label_dosage} (घोल अनुपात: {p.dilution_ratio})\n"
                        f"- **कटाई पूर्व प्रतीक्षा अवधि (PHI):** {p.pre_harvest_interval_days} दिन\n"
                        f"- **विषाक्तता स्तर:** {p.toxicity_band} त्रिकोण\n"
                        f"- **सुरक्षा सावधानियां:** {p.safety_precautions[:140]}..."
                    )
                response_text = "आधिकारिक CIBRC रजिस्ट्री से सत्यापित लेबल जानकारी यहाँ दी गई है:\n\n" + "\n\n".join(details)
            else:
                sources.append("Central Insecticides Board & Registration Committee (CIBRC)")
                details = []
                for p in pest_matches:
                    details.append(
                        f"**{p.brand_name}** ({p.category})\n"
                        f"- **Technical Name:** {p.technical_name}\n"
                        "- **Target Pests:** " + p.target_pests + "\n"
                        "- **Registered Crops:** " + p.registered_crops + "\n"
                        "- **Label Dosage:** " + p.label_dosage + f" (Dilution: {p.dilution_ratio})\n"
                        f"- **Pre-Harvest Interval (PHI):** {p.pre_harvest_interval_days} days\n"
                        f"- **Toxicity Band:** {p.toxicity_band} Triangle\n"
                        "- **Safety:** " + p.safety_precautions[:140] + "..."
                    )
                response_text = "Here is verified label information from the official CIBRC registry:\n\n" + "\n\n".join(details)
        else:
            if language == "kn":
                sources.append("ಕೃಷಿ ರಕ್ಷಕ್ ಕೃಷಿ ಜ್ಞಾನ ಭಂಡಾರ (ICAR / NCOF)")
                response_text = (
                    f"ಕೃಷಿ ರಕ್ಷಕ್ ಎಐ ಸಹಾಯಕರನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಪ್ರಶ್ನೆ *\"{user_query}\"* ಕುರಿತು:\n\n"
                    "ಸುಸ್ಥಿರ ಕೃಷಿಯಲ್ಲಿ, ಮೊದಲು ಆರ್ಥಿಕ ನಷ್ಟದ ಮಿತಿ ಮಟ್ಟವನ್ನು (ETL) ಆಧರಿಸಿ ಕೀಟದ ತೀವ್ರತೆಯನ್ನು ಅಂದಾಜಿಸಲು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. "
                    "ಬೆಳೆ ಪೋಷಣೆಗಾಗಿ, ಹಸಿರೆಲೆ ಗೊಬ್ಬರ (*ಡೈಂಚಾ* ಅಥವಾ *ಸಣಬು*), ಉತ್ತಮವಾಗಿ ಹುದುಗಿಸಿದ ಜೀವಾಮೃತ ಮತ್ತು ಎರೆಹುಳು ಗೊಬ್ಬರದ ಮೂಲಕ ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲವನ್ನು ಹೆಚ್ಚಿಸಿ.\n\n"
                    "ಕೀಟ ರಕ್ಷಣೆಗಾಗಿ, ಮಣ್ಣಿನ ಮೂಲಕ ಹರಡುವ ರೋಗಗಳಿಗೆ *ಟ್ರೈಕೋಡರ್ಮಾ ವಿರಿಡೆ*, ರಸಹೀರುವ ಕೀಟಗಳಿಗೆ *ಬ್ಯೂವೇರಿಯಾ ಬ್ಯಾಸಿಯಾನಾ* ಮತ್ತು ಬೇವಿನ ಸೂತ್ರೀಕರಣಗಳಿಗೆ (ಅಜಾಡಿರಾಕ್ಟಿನ್ 10,000 ppm) ಮೊದಲ ಆದ್ಯತೆ ನೀಡಿ. "
                    "ರಾಸಾಯನಿಕ ನಿಯಂತ್ರಣ ಅನಿವಾರ್ಯವಾದಲ್ಲಿ ಮಾತ್ರ, ಹಸಿರು ಅಥವಾ ನೀಲಿ ತ್ರಿಕೋನ ಗುರುತಿನ ಕೀಟನಾಶಕಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಲೇಬಲ್‌ನಲ್ಲಿ ಸೂಚಿಸಿದ ಪ್ರಮಾಣವನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸಿ."
                )
            elif language == "hi":
                sources.append("कृषि रक्षक कृषि ज्ञान कोष (ICAR / NCOF)")
                response_text = (
                    f"कृषि रक्षक एआई सहायक से संपर्क करने के लिए धन्यवाद। आपके प्रश्न *\"{user_query}\"* के संबंध में:\n\n"
                    "टिकाऊ कृषि में, पहले आर्थिक दहलीज स्तर (ETL) का उपयोग करके कीट के प्रकोप का आकलन करने की सलाह दी जाती है। "
                    "फसल पोषण के लिए, हरी खाद (*ढैंचा* या *सनई*), अच्छी तरह से किण्वित जीवामृत और वर्मीकम्पोस्ट के माध्यम से मिट्टी के जैविक कार्बन को बढ़ाने पर जोर दें।\n\n"
                    "कीट नियंत्रण के लिए, मिट्टी जनित रोगों के लिए *ट्राइकोडर्मा विरिडी*, रस चूसक कीटों के लिए *व्यूवेरिया बासियाना* और नीम के उत्पादों (एज़ाडिरेक्टिन 10,000 ppm) को प्राथमिकता दें। "
                    "यदि रासायनिक नियंत्रण अपरिहार्य हो, तो केवल हरे या नीले त्रिकोण वाले रसायनों का चयन करें और लेबल पर दी गई मात्रा का कड़ाई से पालन करें।"
                )
            else:
                sources.append("KrishiRakshak Agricultural Knowledge Base (ICAR / NCOF)")
                response_text = (
                    f"Thank you for contacting KrishiRakshak AI Assistant. Regarding your question on *\"{user_query}\"*:\n\n"
                    "In sustainable agronomy, it is recommended to first assess pest severity using Economic Threshold Levels (ETL). "
                    "For crop nutrition, emphasize soil organic carbon restoration through green manuring (*Daincha* or *Sunnhemp*), "
                    "well-fermented Jeevamrutha, and vermicompost.\n\n"
                    "For pest protection, prioritize biological agents such as *Trichoderma viride* for soil-borne wilts, "
                    "*Beauveria bassiana* for sucking insects, and neem formulations (Azadirachtin 10,000 ppm). "
                    "If chemical control is unavoidable, select green or blue triangle molecules and strictly follow registered dosage."
                )

    return {
        "response": response_text,
        "language": language,
        "sources": sources,
        "suggested_questions": suggested_questions
    }
