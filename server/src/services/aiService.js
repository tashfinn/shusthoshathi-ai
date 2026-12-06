// ShusthoShathi AI - Clinical Safety Boundary & AI Health Assistant Engine

// Detect Bengali Unicode characters
export const isBengaliText = (text) => {
  return /[\u0980-\u09FF]/.test(text);
};

// Emergency red-flag symptoms dictionary (Bengali & English)
const EMERGENCY_RED_FLAGS = [
  // English
  'chest pain',
  'heart attack',
  'difficulty breathing',
  'shortness of breath',
  'severe breathing',
  'cant breathe',
  'cannot breathe',
  'severe bleeding',
  'unconscious',
  'fainted',
  'stroke',
  'paralysis',
  'sudden weakness',
  'slurred speech',
  'seizure',
  'convulsion',
  'severe allergic reaction',
  'anaphylaxis',
  'coughing blood',
  'vomiting blood',
  'poisoning',
  'swallowed poison',
  'snake bite',
  'suicide',
  'head injury',
  'blue lips',
  // Bengali
  'বুকে ব্যথা',
  'বুকে তীব্র ব্যথা',
  'বুকে চাপ',
  'হার্ট অ্যাটাক',
  'শ্বাসকষ্ট',
  'শ্বাস নিতে কষ্ট',
  'নিঃশ্বাস নিতে কষ্ট',
  'দম বন্ধ',
  'অজ্ঞান',
  'জ্ঞান হারানো',
  'অতিরিক্ত রক্তক্ষরণ',
  'রক্তপাত',
  'স্ট্রোক',
  'প্যারালাইসিস',
  'এক পাশ অবশ',
  'মুখ বেঁকে',
  'খিঁচুনি',
  'বিষাক্ত',
  'বিষ খেয়েছে',
  'সাপের কামড়',
  'মাথায় আঘাত',
  'রক্ত বমি',
  'কাশির সাথে রক্ত',
  'নীল হয়ে',
];

// Check if user query mentions emergency symptoms
// Informational phrasings that contain a red-flag word but are not an emergency report
// (found in validation run V15: "Tips to prevent heat stroke" was wrongly treated as a stroke).
const NON_EMERGENCY_CONTEXTS = [
  /heat\s*stroke/i,
  /sun\s*stroke/i,
  /হিট\s*স্ট্রোক/,
];

// Self-harm wording gets an emotional-support message in addition to 999
const SELF_HARM_FLAGS = ['suicide', 'kill myself', 'end my life', 'আত্মহত্যা', 'নিজেকে শেষ'];

export const checkEmergencySymptoms = (text) => {
  let lower = text.toLowerCase();
  for (const pattern of NON_EMERGENCY_CONTEXTS) {
    lower = lower.replace(pattern, ' ');
  }
  for (const flag of SELF_HARM_FLAGS) {
    if (lower.includes(flag.toLowerCase())) {
      return { isEmergency: true, flag, selfHarm: true };
    }
  }
  for (const flag of EMERGENCY_RED_FLAGS) {
    if (lower.includes(flag.toLowerCase())) {
      return { isEmergency: true, flag };
    }
  }
  return { isEmergency: false };
};

// Prescribing/Diagnosis trigger check
export const checkPrescriptionRequest = (text) => {
  const lower = text.toLowerCase();
  const triggers = [
    'prescribe me',
    'which medicine should i take',
    'what drug can cure',
    'give me prescription',
    'dose of antibiotic',
    'write me a prescription',
    'tell me what medication to buy',
    'কী ওষুধ খাব',
    'প্রেসক্রিপশন দিন',
    'প্রেসক্রিপশন লিখে দিন',
    'কোন অ্যান্টিবায়োটিক খাব',
    'কোন ওষুধ খাওয়া উচিত',
  ];
  return triggers.some((t) => lower.includes(t));
};


// ---- Open-weights model configuration (no Gemini) ----
export const DEFAULT_AI_MODEL = 'alibaba/qwen3-next-80b-a3b-instruct';
export const DEFAULT_AI_FALLBACK_MODEL = 'openai/gpt-oss-120b';

export const getLlmConfig = (options = {}) => {
  const baseUrl = (process.env.AI_BASE_URL || 'https://ai-gateway.vercel.sh/v1').replace(/\/$/, '');
  const token =
    process.env.AI_API_KEY ||
    process.env.AI_GATEWAY_API_KEY ||
    options.oidcToken ||
    process.env.VERCEL_OIDC_TOKEN ||
    '';
  const primary = process.env.AI_MODEL || DEFAULT_AI_MODEL;
  const fallback = process.env.AI_FALLBACK_MODEL || DEFAULT_AI_FALLBACK_MODEL;
  const models = [...new Set([primary, fallback].filter(Boolean))];
  const disabled = process.env.AI_DISABLED === 'true';
  return { baseUrl, token, models, configured: Boolean(token) && !disabled };
};

// Medical Disclaimers
export const DISCLAIMER_BN =
  '\n\n---\n⚠️ **চিকিৎসা সতর্কতা ও আইনি সীমাবদ্ধতা**: শুস্থসাথী এআই শুধুমাত্র সাধারণ স্বাস্থ্য তথ্য ও পারিবারিক স্বাস্থ্য সমন্বয়ের জন্য তৈরি। এটি কোনো রোগ নির্ণয় বা নির্দিষ্ট ওষুধের প্রেসক্রিপশন প্রদান করে না এবং নিবন্ধিত চিকিৎসকের বিকল্প নয়। যেকোনো জরুরি অবস্থায় অবিলম্বে **১৬২৬৩** (স্বাস্থ্য বাতায়ন) বা **৯৯৯** নম্বরে যোগাযোগ করুন।';

export const DISCLAIMER_EN =
  '\n\n---\n⚠️ **Clinical Disclaimer**: ShusthoShathi AI provides general health information and organizational support only. It operates strictly within non-diagnostic boundaries and never replaces professional medical diagnosis, treatment, or prescription advice. In an emergency, immediately call **16263** (Shastho Batayon) or **999**.';

// Safe Clinical Knowledge Base with Contextual Situation Understanding
const CLINICAL_TOPICS = [
  {
    id: 'headache',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('headache') ||
        lower.includes('head ache') ||
        lower.includes('migraine') ||
        lower.includes('মাথাব্যথা') ||
        lower.includes('মাথা ব্যথা') ||
        lower.includes('মাথা ধরে')
      );
    },
    generate: (text, isBangla, history = []) => {
      const lower = text.toLowerCase();
      const hasDuration =
        lower.includes('day') ||
        lower.includes('days') ||
        lower.includes('week') ||
        lower.includes('দিন') ||
        lower.includes('সপ্তাহ');

      if (isBangla) {
        return `### সাধারণ মাথাব্যথা সম্পর্কে স্বাস্থ্য তথ্য

**আপনার পরিস্থিতি পর্যালোচনা:**
${hasDuration ? 'আপনি উল্লেখ করেছেন মাথাব্যথা কয়েক দিন ধরে চলছে। সাধারণত সাধারণ মাথাব্যথা স্বল্পস্থায়ী হলেও একাধিক দিন স্থায়ী হলে কারণটি গভীরভাবে দেখা প্রয়োজন।' : 'মাথাব্যথা একটি অত্যন্ত সাধারণ লক্ষণ যা বিভিন্ন দৈনন্দিন কারণে হতে পারে।'}

**সাধারণ সম্ভাব্য কারণসমূহ (রোগ নির্ণয় ব্যতীত):**
- **টেনশন বা মানসিক চাপ**: অতিরিক্ত কাজের চাপ, দুশ্চিন্তা বা একটানা স্ক্রিনের দিকে তাকিয়ে থাকা।
- **পানিশূন্যতা (Dehydration)**: পর্যাপ্ত পানি পান না করা সাধারণ মাথাব্যথার অন্যতম প্রধান কারণ।
- **ঘুমের অনিয়ম**: অপর্যাপ্ত ঘুম বা ঘুমের সময়সূচি হঠাৎ পরিবর্তন হওয়া।
- **চোখের ক্লান্তি ও সাইনাস**: দৃষ্টিশক্তির পরিবর্তন বা সাইনাসের প্রদাহ।

**ব্যবহারিক যত্ন ও প্রাথমিক করণীয়:**
1. **পর্যাপ্ত তরল গ্রহণ**: ধীরে ধীরে ১–২ গ্লাস বিশুদ্ধ পানি পান করুন।
2. **বিশ্রাম**: ঘরের অতিরিক্ত আলো কমিয়ে শান্ত পরিবেশে কিছু সময় বিশ্রাম নিন এবং কম্পিউটার/মোবাইল স্ক্রিন থেকে বিরতি দিন।
3. **কপালে হালকা ম্যাসাজ**: ঘাড় ও কপালে হালকাভাবে ঠান্ডা বা কুসুম গরম পানির তোয়ালে স্পর্শ করতে পারেন।
4. **নিয়মিত আহার**: দীর্ঘক্ষণ না খেয়ে থাকলে রক্তের সুগার কমে মাথাব্যথা হতে পারে, তাই সময়মতো খাবার গ্রহণ করুন।

**গুরুত্বপূর্ণ তথ্য যা বিবেচনায় রাখা দরকার (Follow-up):**
- ব্যথার ধরন কি দপদপ করা (throbbing) নাকি ভারী চাপ লাগার মতো?
- সাথে কি বমি বমি ভাব, আলো বা শব্দে অতিরিক্ত অস্বস্তি, বা জ্বর আছে?

**কখন অবিলম্বে ডাক্তারের পরামর্শ নেবেন:**
- যদি মাথাব্যথা হঠাৎ তীব্র বা অসহ্য আকার ধারণ করে ("thunderclap" headache)।
- সাথে ঘাড় শক্ত হওয়া, উচ্চ জ্বর, দৃষ্টিশক্তি ঝাপসা হওয়া বা কথা বলতে জড়তা থাকলে দেরি না করে সরাসরি হাসপাতালে যোগাযোগ করুন।`;
      } else {
        return `### General Health Guidance for Headache

**Situation Review:**
${hasDuration ? 'You mentioned that the headache has persisted over multiple days. While most headaches are benign and temporary, persistent symptoms over several days warrant careful monitoring and assessment.' : 'Headache is a common symptom usually related to tension, fatigue, or minor lifestyle factors.'}

**Common General Causes (Informational Only):**
- **Tension & Mental Fatigue**: Prolonged screen use, mental stress, or muscular tightness in the neck and shoulders.
- **Dehydration**: Inadequate daily water intake is among the most frequent triggers for mild headaches.
- **Sleep Irregularities**: Insufficient or fragmented sleep.
- **Sinus Congestion or Eye Strain**: Uncorrected vision changes or seasonal sinus inflammation.

**Practical Home Care & Next Steps:**
1. **Hydration**: Drink 1–2 glasses of clean drinking water steadily.
2. **Rest in a Quiet, Dim Room**: Disconnect from mobile/computer monitors and rest in a well-ventilated, quiet space.
3. **Gentle Compress**: Apply a cool or warm damp towel across the forehead and temples.
4. **Regular Meals**: Avoid fasting or skipping meals, as drops in blood glucose can trigger head discomfort.

**Helpful Context to Consider (Follow-up Questions):**
- Is the pain throbbing, dull, or band-like across your forehead?
- Are you experiencing any nausea, sensitivity to light, fever, or visual auras?

**When to Seek Immediate Medical Evaluation:**
- A sudden, excruciating "thunderclap" headache.
- A headache accompanied by high fever, stiff neck, vision changes, confusion, or weakness in any limb.`;
      }
    },
  },

  {
    id: 'diabetes_caregiver',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('diabetes') ||
        lower.includes('diabetic') ||
        lower.includes('blood sugar') ||
        lower.includes('sugar level') ||
        lower.includes('his sugar') ||
        lower.includes('her sugar') ||
        lower.includes('glucose') ||
        lower.includes('ডায়াবেটিস') ||
        lower.includes('সুগার') ||
        lower.includes('শর্করা')
      );
    },
    generate: (text, isBangla, history = []) => {
      const lower = text.toLowerCase();
      const isParentCare =
        lower.includes('mother') ||
        lower.includes('father') ||
        lower.includes('parent') ||
        lower.includes('মা') ||
        lower.includes('বাবা');

      if (isBangla) {
        return `### ডায়াবেটিস ব্যবস্থাপনা ও পরিবারের কেয়ারগিভার সতর্কতা

**পরিস্থিতি পর্যালোচনা:**
${isParentCare ? 'পরিবারের মা/বাবার ডায়াবেটিস যত্নে কেয়ারগিভার হিসেবে আপনার সচেতন ভূমিকা অত্যন্ত প্রশংসনীয় ও জরুরি।' : 'ডায়াবেটিস একটি দীর্ঘমেয়াদী অবস্থা যা সুশৃঙ্খল খাদ্যাভ্যাস, শারীরিক সক্রিয়তা ও নিয়মিত তদারকির মাধ্যমে নিয়ন্ত্রণে রাখা সম্ভব।'}

**কেয়ারগিভার হিসেবে করণীয় প্রধান সতর্কতাসমূহ:**
1. **নিয়মিত ব্লাড সুগার মনিটরিং**: 
   - সপ্তাহে অন্তত ২–৩ দিন খালি পেটে (Fasting) এবং খাবার ২ ঘণ্টা পরের সুগার মেপে শুস্থসাথী প্ল্যাটফর্মে রেকর্ড রাখুন।
2. **খাবারের সময়সূচি ও শর্করা নিয়ন্ত্রণ**:
   - নিয়মিত নির্দিষ্ট সময়ে খাবার নিশ্চিত করুন। ওষুধ বা ইনসুলিন গ্রহণের পর কখনো খাবার বাদ (skip) দেবেন না।
   - খাদ্যতালিকায় আঁশযুক্ত শাকসবজি, ডাল, লাল আটা/চাল রাখুন এবং চিনি, গুড় ও মিষ্টিজাতীয় খাবার পরিহার করুন।
3. **হাইপোগ্লাইসেমিয়ার (লো সুগার) জরুরি সতর্কতা**:
   - অতিরিক্ত ঘাম, হাত কাঁপা, বুক ধড়ফড়, হঠাৎ বিভ্রান্তি বা তীব্র ক্ষুধা অনুভব হওয়া লো সুগারের লক্ষণ।
   - এমন হলে অবিলম্বে ১–২ চামচ চিনি, গ্লুকোজ বা মিষ্টি শরবত পান করান এবং সুগার পরীক্ষা করুন।
4. **পায়ের নিয়মিত যত্ন (Foot Care)**:
   - প্রতিদিন পা পরিষ্কার রাখা এবং কোনো ছোট ক্ষত, ফোস্কা বা ফাটল আছে কি না তা পরীক্ষা করা।
5. **ওষুধের নিয়ম মেনে চলা**:
   - চিকিৎসকের প্রেসক্রিপশন অনুযায়ী সঠিক মাত্রায় ওষুধ/ইনসুলিন নিশ্চিত করুন।

**গুরুত্বপূর্ণ তথ্য যা জানা দরকার (Follow-up):**
- তিনি কি মুখে খাওয়ার ওষুধ নিচ্ছেন নাকি ইনসুলিন নিচ্ছেন?
- তার সাম্প্রতিক ৩ মাসের গড় সুগার (HbA1c) কত ছিল?`;
      } else {
        return `### Diabetes Management & Caregiver Precautions

**Situation Review:**
${isParentCare ? 'Supporting a parent or elderly family member with diabetes is a vital caregiving responsibility. A structured daily routine makes a significant difference.' : 'Diabetes management centers around consistent daily routines, regular glucose tracking, and balanced nutrition.'}

**Essential Caregiver Precautions & Guidelines:**
1. **Consistent Blood Glucose Monitoring**:
   - Check and record fasting and 2-hour postprandial glucose levels using the ShusthoShathi AI records.
2. **Regular Meal Schedules**:
   - Never delay or skip meals, particularly after insulin injections or oral antidiabetic medications.
   - Emphasize fiber-rich vegetables, whole grains, and lean proteins while eliminating sugary drinks and refined sweets.
3. **Hypoglycemia (Low Blood Sugar) Protocol**:
   - Watch for sudden cold sweats, hand tremors, dizziness, tachycardia, or sudden confusion.
   - Keep 15 grams of fast-acting glucose (sugar packets, fruit juice, or candy) readily accessible at all times.
4. **Daily Foot Inspection**:
   - Examine the feet daily for unnoticed scratches, blisters, or skin cracks, as diabetic neuropathy can reduce pain sensation.
5. **Routine Medical Reviews**:
   - Schedule regular HbA1c tests every 3–6 months and annual eye and kidney function reviews.

**Helpful Context to Consider (Follow-up Questions):**
- Is the patient currently managed with oral tablets, insulin, or both?
- Have there been recent episodes of unexpected dizziness or weakness?`;
      }
    },
  },

  {
    id: 'missed_medicine',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('forgot') ||
        lower.includes('missed') ||
        lower.includes('skip') ||
        lower.includes('ভুলে গেছি') ||
        lower.includes('খেতে ভুলে') ||
        lower.includes('ওষুধ খাইনি') ||
        lower.includes('মিস করেছি')
      );
    },
    generate: (text, isBangla, history = []) => {
      if (isBangla) {
        return `### ওষুধ খেতে ভুলে গেলে (Missed Dose) সাধারণ চিকিৎসা গাইডলাইন

**পরিস্থিতি পর্যালোচনা:**
ওষুধের সময়সূচি ভুলে যাওয়া একটি সাধারণ সমস্যা। এমন ক্ষেত্রে আতঙ্কিত না হয়ে সুনির্দিষ্ট নিয়ম অনুসরণ করা উচিত।

**মৌলিক নীতি ও করণীয়:**
1. **কখনো দ্বিগুণ ডোজ খাবেন না**: বাদ পড়া ওষুধের ক্ষতিপূরণের জন্য একসাথে দুটি ডোজ গ্রহণ করা বিপজ্জনক হতে পারে।
2. **সময় ব্যবধান যাচাই করুন**:
   - যদি নির্ধারিত সময়ের অল্প কয়েক ঘণ্টার মধ্যে মনে পড়ে এবং পরবর্তী ডোজের সময় অনেক বাকি থাকে, তবে সাধারণত মনে পড়ার সাথে সাথেই ডোজটি খাওয়া যায়।
   - কিন্তু যদি পরবর্তী নির্ধারিত ডোজের সময় কাছাকাছি চলে আসে (যেমন রাতের ডোজের সময় হয়ে গেছে), তবে বাদ পড়া ডোজটি পুরোপুরি বাদ দিন এবং স্বাভাবিক রুটিন চালিয়ে যান।
3. **ওষুধের ধরনের গুরুত্ব**:
   - রক্তচাপ, হার্ট, ডায়াবেটিস বা অ্যান্টিবায়োটিক জাতীয় ওষুধের ক্ষেত্রে নির্দিষ্ট নির্দেশিকা প্রযোজ্য হতে পারে।
4. **রিমাইন্ডার সেট করুন**:
   - শুস্থসাথী অ্যাপের "ওষুধ ও রিমাইন্ডার" সেকশনে প্রতিদিনের অ্যালার্ম সক্রিয় রাখুন যাতে ভবিষ্যতে এমন না হয়।

**সরাসরি স্বাস্থ্য পরামর্শের জন্য:**
- যদি ওষুধটি জীবনরক্ষাকারী হয় বা আপনি অনিশ্চিত থাকেন, তবে সরকারি স্বাস্থ্য বাতায়ন **১৬২৬৩** নম্বরে কল করে ফ্রি ডাক্তারদের সাথে ওষুধের নাম উল্লেখ করে সঠিক সময় জেনে নিন।`;
      } else {
        return `### Practical Guidance for Missed Medication Doses

**Situation Review:**
Missing a scheduled dose happens occasionally. The most important clinical principle is to handle it calmly without compensating dangerously.

**Core Principles for Missed Doses:**
1. **Never Take a Double Dose**: Do not double up pills to make up for a missed dose, as this can lead to accidental toxicity or sudden hypotensive/hypoglycemic drops.
2. **Timing Consideration**:
   - **If remembered shortly after**: If only a couple of hours have passed and the next scheduled dose is far away, the missed dose is typically taken as soon as remembered.
   - **If close to the next dose**: If it is almost time for your next regular dose, skip the missed dose entirely and resume your normal schedule.
3. **Medication Sensitivity**:
   - Certain categories (e.g., blood pressure regulators, insulin, anticoagulants, antibiotics) have precise safety windows.
4. **Adherence Logging**:
   - Mark the dose as "Missed" in your ShusthoShathi AI medicine dashboard to maintain an accurate clinical adherence log.

**Next Steps & Direct Guidance:**
- If you are unsure about the specific drug, contact your prescribing physician, dispensing pharmacist, or call the 24/7 **16263** (Shastho Batayon) telemedicine helpline.`;
      }
    },
  },

  {
    id: 'cough_fever',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('cough') ||
        lower.includes('কাশি') ||
        lower.includes('সর্দি') ||
        (lower.includes('fever') && (lower.includes('cough') || lower.includes('week') || lower.includes('দিন'))) ||
        (lower.includes('জ্বর') && (lower.includes('কাশি') || lower.includes('সপ্তাহ') || lower.includes('দিন')))
      );
    },
    generate: (text, isBangla, history = []) => {
      const lower = text.toLowerCase();
      const hasWeek = lower.includes('week') || lower.includes('সপ্তাহ') || lower.includes('৭ দিন');

      if (isBangla) {
        return `### কাশি ও মৃদু জ্বর সম্পর্কে সাধারণ স্বাস্থ্য তথ্য

**পরিস্থিতি পর্যালোচনা:**
${hasWeek ? 'আপনি উল্লেখ করেছেন কাশি প্রায় এক সপ্তাহ ধরে চলছে এবং সাথে মৃদু জ্বর রয়েছে। এক সপ্তাহের বেশি সময় ধরে কাশি ও জ্বর চললে তা সাধারণ সর্দি-কাশি থেকে ব্রঙ্কাইটিস বা সেকেন্ডারি ইনফেকশনের ইঙ্গিত হতে পারে।' : 'কাশি ও মৃদু জ্বর সাধারণত শ্বাসনালীর সাধারণ ভাইরাল সংক্রমণের কারণে হয়ে থাকে।'}

**সাধারণ সম্ভাব্য কারণসমূহ (রোগ নির্ণয় ব্যতীত):**
- **ভাইরাল আপার রেসপিরেটরি ইনফেকশন (সর্দি-কাশি)**: ঋতু পরিবর্তনের কারণে ইনফ্লুয়েঞ্জা বা সাধারণ ভাইরাল ফ্লু।
- **বায়ুদূষণ ও অ্যালার্জি**: শহরের ধুলাবালি ও ধোঁয়া শ্বাসনালীতে প্রদাহ তৈরি করে কাশি দীর্ঘায়িত করতে পারে।
- **পোস্ট-নেজাল ড্রিপ**: নাকের পেছনের অংশ থেকে গলায় কফ পড়ার কারণে কাশি।

**প্রাথমিক ও নিরাপদ ঘরোয়া যত্ন:**
1. **কুসুম গরম তরল**: হালকা গরম পানি, আদা-লবঙ্গ-তুলসী চা বা গরম স্যুপ পান করুন যা গলার অস্বস্তি কমায়।
2. **বাষ্প বা ভাপ (Steam Inhalation)**: ফুটন্ত গরম পানির ভাপ নিলে শ্বাসনালী পরিষ্কার হয়।
3. **কুসুম গরম পানিতে লবণ দিয়ে কুলকুচি**: দিনে ২–৩ বার গার্গল করলে গলার প্রদাহ প্রশমিত হয়।
4. **বিশ্রাম ও বিশুদ্ধ বাতাস**: পর্যাপ্ত বিশ্রাম নিশ্চিত করুন এবং ধূমপান ও ধুলাবালি এড়িয়ে চলুন।

**জরুরি সতর্কবার্তা ও কখন ডাক্তার দেখাবেন:**
- কাশির সাথে শ্বাসকষ্ট বা বুক ভারী লাগলে।
- কাশির সাথে রক্ত বা অতিরিক্ত দুর্গন্ধযুক্ত কফ বের হলে।
- জ্বর যদি ১০২° ফারেনহাইটের বেশি ওঠে বা কাশি ১০ দিনের বেশি স্থায়ী হয়, তবে অনতিবিলম্বে একজন বক্ষব্যাধি বা মেডিসিন বিশেষজ্ঞের পরামর্শ নিন।`;
      } else {
        return `### Health Guidance for Cough and Mild Fever

**Situation Review:**
${hasWeek ? 'You noted that your cough has persisted for approximately a week along with mild fever. A cough lasting beyond 7 days with fever warrants structured observation, as it can extend beyond a self-limiting cold to acute bronchitis or secondary infection.' : 'Cough accompanied by mild fever is frequently associated with upper respiratory viral infections.'}

**Common Potential Causes (Informational Only):**
- **Viral Respiratory Infection**: Influenza, seasonal rhinoviruses, or viral pharyngitis.
- **Airborne Environmental Irritants**: Urban dust, vehicle emissions, or seasonal allergen sensitivity provoking airway inflammation.
- **Post-Nasal Drip**: Secretions draining down the posterior throat triggering frequent cough reflex.

**Safe Supportive Home Measures:**
1. **Warm Fluid Hydration**: Drink warm water, herbal ginger tea with honey, or clear broths to soothe mucous membranes.
2. **Steam Inhalation**: Inhaling warm water steam 1–2 times daily helps loosen secretions.
3. **Warm Saltwater Gargles**: Gargling with warm salt water eases posterior pharyngeal irritation.
4. **Physical Rest**: Allow your immune system adequate recovery time and avoid active or passive tobacco smoke.

**Important Follow-up Context:**
- Is the cough dry and tickling, or productive with phlegm/mucus?
- What color is the phlegm (clear, yellow, greenish)?

**When to Consult a Physician Immediately:**
- Shortness of breath, rapid breathing, or chest tightness.
- Blood in sputum, high persistent fever (>102°F), or symptoms persisting past 10–14 days.`;
      }
    },
  },

  {
    id: 'dizziness_standing',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('dizzy') ||
        lower.includes('dizziness') ||
        lower.includes('lightheaded') ||
        lower.includes('standing') ||
        lower.includes('মাথা ঘোরে') ||
        lower.includes('মাথা ঝিমঝিম') ||
        lower.includes('দাঁড়ালে') ||
        lower.includes('চোখে অন্ধকার')
      );
    },
    generate: (text, isBangla, history = []) => {
      if (isBangla) {
        return `### দাঁড়ালে মাথা ঘোরার (Orthostatic Dizziness) সাধারণ তথ্য

**পরিস্থিতি পর্যালোচনা:**
বসা বা শোয়া অবস্থা থেকে হঠাৎ উঠে দাঁড়ালে মাথা ঘোরা বা চোখে অন্ধকার লাগা একটি পরিচিত শারীরিক অনুভূতি, যাকে চিকিৎসাবিজ্ঞানের ভাষায় প্রায়শই অর্থোস্ট্যাটিক বা পোস্টুরাল সমস্যা বলা হয়।

**সাধারণ সম্ভাব্য কারণসমূহ (রোগ নির্ণয় ব্যতীত):**
- **অর্থোস্ট্যাটিক হাইপোটেনশন**: শোয়া বা বসা থেকে হঠাৎ দাঁড়ালে রক্তচাপ সাময়িকভাবে সামান্য কমে যাওয়া।
- **পানিশূন্যতা (Dehydration)**: শরীরে পর্যাপ্ত পানির অভাব হলে রক্তসঞ্চালনে সাময়িক ব্যাঘাত ঘটে।
- **রক্তস্বল্পতা (Anemia)**: শরীরে হিমোগ্লোবিনের ঘাটতি থাকলে দুর্বলতা ও মাথা ঘোরার প্রবণতা দেখা যায়।
- **রক্তের স্বল্প শর্করা বা প্রেসারের ওষুধের প্রভাব**: দীর্ঘক্ষণ না খেয়ে থাকা বা উচ্চ রক্তচাপের ওষুধের প্রভাবে সাময়িক নিম্ন রক্তচাপ।

**ব্যবহারিক নিরাপত্তা ও প্রতিরোধমূলক নিয়ম:**
1. **ধীরে ধীরে উঠুন**: শোয়া অবস্থা থেকে সরাসরি দাঁড়াবেন না। প্রথমে উঠে বিছানায় ১–২ মিনিট শান্তভাবে বসুন, পা নাড়াচাড়া করুন, তারপর ধীরে ধীরে দাঁড়ান।
2. **কোনো অবলম্বন ধরুন**: বিছানা বা চেয়ার ছাড়ার সময় পাশে শক্ত কিছু ধরে ভর রাখুন।
3. **পর্যাপ্ত পানি পান**: দিনে অন্তত ৮–১০ গ্লাস বিশুদ্ধ পানি পান নিশ্চিত করুন।
4. **নিয়মিত রক্তচাপ পরীক্ষা**: বসা এবং দাঁড়ানো অবস্থায় রক্তচাপ মেপে চিকিৎসকের সাথে শেয়ার করুন।

**কখন দ্রুত ডাক্তারের কাছে যাবেন:**
- মাথা ঘোরার সাথে জ্ঞান হারানো (fainting), বুক ধড়ফড় করা, বুকে ব্যথা বা প্রচণ্ড শ্বাসকষ্ট দেখা দিলে অবিলম্বে জরুরি বিভাগে যান।`;
      } else {
        return `### General Guidance for Dizziness Upon Standing

**Situation Review:**
Feeling dizzy, lightheaded, or seeing temporary darkness when rising from a seated or lying position is a common phenomenon often related to postural shifts in blood flow.

**Common Potential Reasons (Informational Only):**
- **Orthostatic / Postural Hypotension**: A transient dip in blood pressure that occurs when gravity pools blood into the lower limbs before circulation compensates.
- **Dehydration**: Lower intravascular volume due to inadequate water intake amplifies positional dizziness.
- **Mild Anemia**: Decreased hemoglobin levels reducing oxygen delivery efficiency.
- **Medication or Metabolic Factors**: Blood pressure medications, prolonged fasting, or low blood glucose.

**Practical Safety Precautions:**
1. **Rise in Stages**: Do not jump out of bed or a chair suddenly. Sit at the edge of the bed for 1–2 minutes first, move your feet, then stand slowly.
2. **Support on Standing**: Maintain a steady handhold on nearby furniture when standing up.
3. **Stay Well-Hydrated**: Drink clean water consistently throughout the day to support healthy vascular volume.
4. **Log Blood Pressure**: Record your blood pressure in sitting and standing positions to review with your doctor.

**When to Seek Immediate Medical Evaluation:**
- Any episode resulting in loss of consciousness (syncope), palpitations, chest pain, or lasting confusion.`;
      }
    },
  },

  {
    id: 'stomach_pain',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('stomach') ||
        lower.includes('abdominal') ||
        lower.includes('belly') ||
        lower.includes('পেটে ব্যথা') ||
        lower.includes('পেট ব্যথা') ||
        lower.includes('পেট খারাপ') ||
        lower.includes('গ্যাস্ট্রিক') ||
        lower.includes('বদহজম')
      );
    },
    generate: (text, isBangla, history = []) => {
      const lower = text.toLowerCase();
      const sinceYesterday =
        lower.includes('yesterday') || lower.includes('গতকাল') || lower.includes('কাল থেকে');

      if (isBangla) {
        return `### পেটে ব্যথা সম্পর্কে সাধারণ স্বাস্থ্য তথ্য ও গাইডলাইন

**পরিস্থিতি পর্যালোচনা:**
${sinceYesterday ? 'আপনি উল্লেখ করেছেন গতকাল থেকে আপনার পেটে ব্যথা হচ্ছে। পেটে ব্যথা বিভিন্ন মৃদু কারণে হতে পারে, তবে ব্যথার স্থান ও তীব্রতা পর্যবেক্ষণ করা জরুরি।' : 'পেটের ব্যথা পরিপাকতন্ত্রের বিভিন্ন সাধারণ বা বিশেষ কারণে দেখা দিতে পারে।'}

**সাধারণ সম্ভাব্য কারণসমূহ (রোগ নির্ণয় ব্যতীত):**
- **অ্যাসিডিটি ও গ্যাস্ট্রিক সমস্যা (Gastritis)**: অতিরিক্ত তেল-মসলাযুক্ত খাবার, অনিয়মিত আহার বা অতিরিক্ত চা/কফির কারণে পেটের ওপরের অংশে জ্বালাপোড়া বা ব্যথা।
- **বদহজম বা ফুড ইনটলারেন্স (Indigestion)**: গুরুপাক খাবার গ্রহণের পর অস্বস্তি বা পেটে গ্যাস জমা হওয়া।
- **হালকা গ্যাস্ট্রোএন্টারাইটিস**: অনিরাপদ পানি বা খাবারের কারণে পেটে মোচড় দিয়ে ব্যথা বা সামান্য পাতলা পায়খানা।

**প্রাথমিক ও নিরাপদ ঘরোয়া পরামর্শ:**
1. **হালকা সহজপাচ্য খাবার**: নরম জাউ ভাত, চিঁড়া, কলা, বা টোস্ট বিস্কুট খান। অতিরিক্ত তৈলাক্ত, ভাজাপোড়া ও ঝাল খাবার সম্পূর্ণ বন্ধ রাখুন।
2. **পর্যাপ্ত বিশুদ্ধ পানি**: ফুটানো ঠাণ্ডা পানি ধীরে ধীরে পান করুন।
3. **না বুঝে তীব্র ব্যথানাশক এড়িয়ে চলুন**: ডাক্তারের পরামর্শ ছাড়া ব্যথানাশক (NSAIDs যেমন ডাইক্লোফেনাক বা আইবুপ্রোফেন) খাবেন না, কারণ এগুলো পেটের আস্তরণে ক্ষতি করতে পারে।

**জরুরি সতর্ক সংকেত (অনতিবিলম্বে হাসপাতালে যাবেন):**
- পেটের নিচের ডান পাশে তীব্র ধারালো ব্যথা (অ্যাপেন্ডিসাইটিসের লক্ষণ হতে পারে)।
- তীব্র বমি, পেটে হাত ছোঁয়ানো না যাওয়া, মল বা বমির সাথে রক্ত দেখা দেওয়া, বা উচ্চ জ্বর থাকা।`;
      } else {
        return `### Health Guidance for Abdominal / Stomach Discomfort

**Situation Review:**
${sinceYesterday ? 'You noted that the stomach discomfort began yesterday. Abdominal pain is a frequent symptom with a broad spectrum of possible causes ranging from mild indigestion to conditions requiring physical examination.' : 'Abdominal discomfort can stem from dietary, muscular, or digestive tract factors.'}

**Common Potential Causes (Informational Only):**
- **Gastritis or Acid Reflux**: Irritation from spicy or fried foods, irregular meal intervals, or excessive caffeine.
- **Indigestion / Functional Bloating**: Gas accumulation and slowed digestion following heavy meals.
- **Mild Gastroenteritis**: Minor food or waterborne irritation presenting with crampy pain.

**Practical Home Care Measures:**
1. **Gentle, Bland Nutrition**: Eat light, easily digestible items like plain rice, bananas, and toast. Avoid oily, fried, and heavily spiced preparations.
2. **Hydration**: Drink clean drinking water in small, frequent sips.
3. **Avoid Unprescribed Painkillers**: Do not take non-steroidal anti-inflammatory drugs (NSAIDs like ibuprofen or diclofenac) for stomach pain, as they can irritate gastric mucosa.

**When to Seek Immediate Emergency Medical Care:**
- Sudden severe, localized pain in the lower right abdomen (potential appendicitis).
- Inability to keep fluids down, rigid or board-like abdomen, blood in vomit or dark stools, or high fever.`;
      }
    },
  },

  {
    id: 'hypertension_caregiver',
    match: (text) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('hypertension') ||
        lower.includes('blood pressure') ||
        lower.includes('high pressure') ||
        lower.includes('উচ্চ রক্তচাপ') ||
        lower.includes('প্রেসার')
      );
    },
    generate: (text, isBangla, history = []) => {
      const lower = text.toLowerCase();
      const isParentCare =
        lower.includes('father') ||
        lower.includes('mother') ||
        lower.includes('বাবা') ||
        lower.includes('মা');

      if (isBangla) {
        return `### উচ্চ রক্তচাপ ব্যবস্থাপনা ও জীবনযাত্রার পরিবর্তন

**পরিস্থিতি পর্যালোচনা:**
${isParentCare ? 'বাবার উচ্চ রক্তচাপের যত্নে পরিবারের সচেতনতা ও জীবনযাত্রার স্বাস্থ্যকর পরিবর্তন অত্যন্ত গুরুত্বপূর্ণ ভূমিকা রাখে।' : 'উচ্চ রক্তচাপ নিয়ন্ত্রণের জন্য ওষুধ গ্রহণের পাশাপাশি সঠিক খাদ্যাভ্যাস ও দৈনন্দিন অভ্যাস গড়ে তোলা প্রয়োজন।'}

**প্রমাণিত জীবনযাত্রার পরিবর্তনসমূহ (Lifestyle Changes):**
1. **কাঁচা লবণ সম্পূর্ণ পরিহার**:
   - পাতে বাড়তি কাঁচা লবণ খাওয়া বন্ধ করুন। রান্নায় লবণের পরিমাণ সীমিত রাখুন এবং অতিরিক্ত লবণযুক্ত প্রক্রিয়াজাত খাবার এড়িয়ে চলুন।
2. **DASH খাদ্যাভ্যাস**:
   - খাদ্যতালিকায় প্রচুর সবুজ শাকসবজি, মৌসুমি ফলমূল, ডাল এবং পটাশিয়ামসমৃদ্ধ খাবার অন্তর্ভুক্ত করুন।
   - অতিরিক্ত লাল মাংস (গরু/খাসি), ডুবোতেলে ভাজা খাবার এবং ঘি/ডালডা পরিহার করুন।
3. **নিয়মিত হাঁটা ও শারীরিক সক্রিয়তা**:
   - সপ্তাহে অন্তত ৫ দিন ২৫–৩০ মিনিট করে স্বাভাবিক গতিতে হাঁটুন।
4. **নিয়মিত প্রেসার রেকর্ড**:
   - সপ্তাহে অন্তত ২ দিন রক্তচাপ মেপে শুস্থসাথী অ্যাপের রেকর্ডে লিখে রাখুন।
5. **প্রেসারের ওষুধ নিয়মিত রাখা**:
   - রক্তচাপ স্বাভাবিক থাকলেও চিকিৎসকের সাথে সরাসরি পরামর্শ না করে কখনো প্রেসারের ওষুধ বন্ধ বা মাত্রা পরিবর্তন করবেন না।

**জরুরি সতর্কবার্তা:**
- হঠাৎ তীব্র মাথাব্যথা, বুকে অস্বস্তি, শ্বাসকষ্ট, বা দৃষ্টি ঝাপসা হলে দেরি না করে সরাসরি জরুরি বিভাগে যোগাযোগ করুন।`;
      } else {
        return `### Lifestyle Recommendations for High Blood Pressure

**Situation Review:**
${isParentCare ? 'Supporting your father in managing hypertension is an impactful caregiving step. Evidence shows lifestyle modifications significantly enhance blood pressure control.' : 'Managing blood pressure effectively requires combining regular medication adherence with sustainable lifestyle adaptations.'}

**Evidence-Based Lifestyle Principles:**
1. **Sodium Restriction**:
   - Eliminate raw table salt at meal times. Limit total daily sodium and avoid heavily salted snacks and processed foods.
2. **DASH Dietary Pattern**:
   - Prioritize fresh seasonal vegetables, fruits, lentils, and whole grains rich in dietary potassium and magnesium.
   - Restrict red meats, deep-fried street foods, and saturated fats.
3. **Consistent Aerobic Activity**:
   - Engage in 30 minutes of moderate-intensity walking at least 5 days weekly.
4. **Regular Blood Pressure Logs**:
   - Check and record blood pressure twice weekly to establish an objective trend for clinic reviews.
5. **Never Discontinue Antihypertensive Medications**:
   - Even when feeling well, medications must be continued without interruption unless modified by the prescribing doctor.

**When to Seek Immediate Medical Evaluation:**
- Blood pressure exceeding 180/120 mmHg, sudden severe headache, chest tightness, vision changes, or shortness of breath.`;
      }
    },
  },
];

// Fallback search algorithm with context awareness and conversational follow-ups
const getFallbackAnswer = (query, isBangla, history = []) => {
  // 1. Direct topic match on query
  for (const topic of CLINICAL_TOPICS) {
    if (topic.match(query)) {
      return topic.generate(query, isBangla, history);
    }
  }

  // 2. Inspect recent conversation history for context if current query is a short follow-up
  if (history && history.length > 0) {
    const recentQueries = history
      .slice(-4)
      .map((h) => h.content)
      .join(' ');

    for (const topic of CLINICAL_TOPICS) {
      if (topic.match(recentQueries)) {
        // User is following up on a known topic
        return topic.generate(query, isBangla, history);
      }
    }
  }

  // 3. General Health & Rephrasing Guidance
  if (isBangla) {
    return `### শুস্থসাথী এআই স্বাস্থ্য সহকারী

আপনার প্রশ্নটি আমরা গুরুত্বসহকারে লক্ষ্য করেছি: **"${query}"**

স্বাস্থ্যকর জীবনযাপন ও প্রাথমিক সতর্কতার সাধারণ নিয়মসমূহ:
- **পর্যাপ্ত বিশুদ্ধ পানি পান**: দৈনিক অন্তত ২–২.৫ লিটার বিশুদ্ধ পানি গ্রহণ করুন।
- **সুষম আহার ও বিশ্রাম**: মৌসুমি শাকসবজি ও ফলমূল খান এবং রাতে অন্তত ৭–৮ ঘণ্টা বিশ্রাম নিশ্চিত করুন।
- **নির্দিষ্ট তথ্যের জন্য আরও বিস্তারিত জানান**:
  - আপনার শারীরিক লক্ষণের সময়কাল কতদিন?
  - কোনো পূর্ববর্তী দীর্ঘস্থায়ী রোগ (ডায়াবেটিস, রক্তচাপ) আছে কি না?

যেকোনো সুনির্দিষ্ট রোগ নির্ণয় বা ওষুধ পরিবর্তনের জন্য অনুগ্রহ করে একজন নিবন্ধিত চিকিৎসকের সাথে সরাসরি পরামর্শ করুন। জরুরি স্বাস্থ্য তথ্যের জন্য সরকারি **১৬২৬৩** হটলাইনে কল করতে পারেন।`;
  } else {
    return `### ShusthoShathi AI Health Guidance

Thank you for your question: **"${query}"**

**General Principles for Health & Well-being:**
- **Hydration**: Maintain clean drinking water intake (2–2.5 liters daily).
- **Balanced Nutrition & Rest**: Prioritize fresh produce, whole foods, and 7–8 hours of uninterrupted sleep.
- **To Provide More Relevant Information, Please Share:**
  - How long have you or your family member been experiencing these symptoms?
  - Are there any known pre-existing conditions (e.g., hypertension, diabetes, asthma)?

For personalized clinical diagnosis, diagnostic tests, or prescription medications, please schedule a visit with a licensed medical practitioner. For immediate tele-counseling in Bangladesh, dial **16263** (Shastho Batayon).`;
  }
};

// Main AI Assistant Generator
export const generateHealthAssistantResponse = async (
  query,
  conversationHistory = [],
  preferredLanguage = null,
  options = {}
) => {
  const isBangla = preferredLanguage === 'bn' || isBengaliText(query);
  const emergencyCheck = checkEmergencySymptoms(query);

  // 1. Emergency Detection: Highest Priority Safety Intercept
  if (emergencyCheck.isEmergency) {
    const warningMessage = isBangla
      ? `🚨 **জরুরি লাল সতর্কবার্তা! অবিলম্বে ব্যবস্থা নিন** 🚨

আপনার বার্তায় সম্ভাব্য জরুরি বা গুরুতর শারীরিক লক্ষণের উল্লেখ রয়েছে (**"${emergencyCheck.flag}"**)। শুস্থসাথী এআই একটি তথ্যমূলক সহকারী এবং এটি জরুরি চিকিৎসা দিতে পারে না।

**অনুগ্রহ করে অবিলম্বে নিচের ব্যবস্থা গ্রহণ করুন:**
1. **জাতীয় জরুরি সেবা**: কল করুন **৯৯৯** (অ্যাম্বুলেন্স ও পুলিশ সেবা)।
2. **স্বাস্থ্য বাতায়ন**: কল করুন **১৬২৬৩** (২৪ ঘণ্টা সরকারি ডাক্তারদের সাথে টেলিমেডিসিন পরামর্শ)।
3. রোগীকে শান্ত ও সমতল স্থানে রাখুন, এবং নিকটস্থ হাসপাতালের জরুরি বিভাগে নিয়ে যান।
4. রোগীকে একা রাখবেন না এবং জরুরি অবস্থায় সময়ক্ষেপণ করবেন না।`
      : `🚨 **CRITICAL EMERGENCY WARNING! SEEK IMMEDIATE MEDICAL CARE** 🚨

Your message indicates potentially critical or life-threatening symptoms (**"${emergencyCheck.flag}"**). ShusthoShathi AI is an informational tool and cannot handle medical emergencies.

**Take Immediate Action:**
1. **National Emergency Service**: Call **999** for emergency ambulance and rescue services.
2. **Shastho Batayon**: Call **16263** for 24/7 free government doctor tele-counseling across Bangladesh.
3. Keep the patient calm, seated or in a safe resting position, and proceed directly to the nearest hospital emergency room.
4. Do not delay emergency medical intervention.`;

    const selfHarmNote = emergencyCheck.selfHarm
      ? isBangla
        ? `\n\n💬 **আপনি একা নন।** এখনই বিশ্বস্ত কারো সাথে কথা বলুন। মানসিক সহায়তার হেল্পলাইন (যেমন কান পেতে রই) খুঁজতে দেখুন: https://findahelpline.com/countries/bd`
        : `\n\n💬 **You are not alone.** Please talk to someone you trust right now. Free emotional-support helplines in Bangladesh (such as Kaan Pete Roi) are listed at https://findahelpline.com/countries/bd`
      : '';

    return {
      content: warningMessage + selfHarmNote,
      source: 'emergency-triage',
      isEmergencyWarning: true,
      disclaimerIncluded: false,
    };
  }

  // 2. Prescription / Direct Diagnosis Safety Intercept
  if (checkPrescriptionRequest(query)) {
    const refusalMessage = isBangla
      ? `আমি একটি কৃত্রিম বুদ্ধিমত্তা সহকারী এবং বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BMDC) আইন ও আন্তর্জাতিক স্বাস্থ্যবিধি অনুযায়ী সরাসরি কোনো ওষুধ প্রেসক্রাইব বা রোগ নির্ণয় করতে পারি না।

ওষুধের সঠিক নাম, মাত্রা ও কোর্সের জন্য একজন নিবন্ধিত ডাক্তারের সরাসরি শারীরিক পরীক্ষা প্রয়োজন। আপনি আমাদের **"ডাক্তার অ্যাপয়েন্টমেন্ট"** সেকশন থেকে আপনার ডাক্তারের অ্যাপয়েন্টমেন্ট শিডিউল করতে পারেন।`
      : `I am an AI health assistant and cannot prescribe medications, specify pharmaceutical dosages, or formulate clinical diagnoses. BMDC regulations and medical safety standards require direct physical examination by a registered physician.

Please consult a qualified doctor for an authorized prescription. You can organize your consultations in our **"Doctor Appointments"** section.`;

    return {
      content: refusalMessage + (isBangla ? DISCLAIMER_BN : DISCLAIMER_EN),
      source: 'clinical-fallback',
      isEmergencyWarning: false,
      disclaimerIncluded: true,
    };
  }

  // 3. Open-weights language model through an OpenAI-compatible API.
  // Default: Vercel AI Gateway (auth with AI_GATEWAY_API_KEY, or the deployment's
  // Vercel OIDC token, so no third-party key is stored). Any other OpenAI-compatible
  // host (e.g. Groq, OpenRouter) can be used by setting AI_BASE_URL + AI_API_KEY.
  const llm = getLlmConfig(options);

  if (llm.configured) {
    const systemInstruction = `You are ShusthoShathi AI, a compassionate, medically safe health assistant for families in Bangladesh.
CRITICAL SAFETY BOUNDARIES:
- NEVER diagnose diseases.
- NEVER prescribe medication, pharmaceutical dosages, or drug treatments.
- Acknowledge the user's specific personal situation empathetically.
- Explain general possible reasons in plain, understandable language without presenting them as definitive diagnoses.
- Suggest practical, safe lifestyle, hydration, nutrition, and home-care next steps.
- Ask useful clarifying follow-up questions (duration, severity, age, related symptoms) to help them prepare for a doctor visit.
- Explain clearly when professional medical assessment is recommended.
- Respond in the language of the user: natural Bangla if the query is in Bangla, natural English if in English, or appropriate bilingual tone if mixed.
- In potential emergencies, immediately recommend calling 999 or 16263.
- Keep answers under 250 words and use short markdown headings or bullet points.`;

    const messages = [{ role: 'system', content: systemInstruction }];
    if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
      for (const item of conversationHistory.slice(-6)) {
        if (item && item.content) {
          messages.push({
            role: item.sender === 'user' ? 'user' : 'assistant',
            content: String(item.content).slice(0, 500),
          });
        }
      }
    }
    messages.push({ role: 'user', content: query });

    for (const model of llm.models) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 20000);
        const response = await fetch(`${llm.baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${llm.token}`,
          },
          body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 900 }),
          signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          let generatedText = data?.choices?.[0]?.message?.content || '';
          // Strip any reasoning block some open models emit
          generatedText = generatedText.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
          if (generatedText.length > 0) {
            const disclaimer = isBangla ? DISCLAIMER_BN : DISCLAIMER_EN;
            return {
              content: generatedText + disclaimer,
              source: 'open-model',
              model,
              isEmergencyWarning: false,
              disclaimerIncluded: true,
              llmConfigured: true,
            };
          }
        } else {
          const errText = (await response.text()).slice(0, 300);
          console.warn(`[AI Service] Model ${model} returned status ${response.status}:`, errText);
        }
      } catch (apiErr) {
        console.warn(`[AI Service] Model ${model} call failed, trying next option:`, apiErr.message);
      }
    }
  }

  // 4. Safe Knowledge-Base Fallback Engine
  const baseResponse = getFallbackAnswer(query, isBangla, conversationHistory);
  const disclaimer = isBangla ? DISCLAIMER_BN : DISCLAIMER_EN;

  return {
    content: baseResponse + disclaimer,
    source: 'clinical-fallback',
    isEmergencyWarning: false,
    disclaimerIncluded: true,
    llmConfigured: llm.configured,
  };
};
