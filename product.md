# Product Overview

## Goal
A client-side web application ("ဟေး…မမ") that helps users validate menstrual and contraceptive-related concerns with evidence-based information from WHO/UNICEF guidelines. The app **does not** perform clinical diagnosis, procedures, or persist personal data.

## Core Features
1. **User Input Form**
   - Age (whole years, 10-120)
   - Cycle length (optional, days)
   - First day of last menstrual period (date picker, required)
   - Current contraceptive type (select, required) + brand (optional text, conditional on method selected)
   - Sexual activity (select dropdown: — / ရှိသည် / မရှိပါ) with optional last-sex date (YYYY-MM-DD, conditional on "ရှိသည်")
   - Symptom description / question (free-text Burmese)
2. **Validation**
   - Inline error messages for each field in Burmese
   - Age must be a whole number 10-120
   - Dates cannot be in the future; LMP required
   - Conditional display for brand input (when contraceptive selected) and last-sex date (when sex activity = yes)
3. **Myanmar → English Keyword Thinking Layer**
   - Input scanned against ~100 Myanmar health terms mapped to English keywords
   - Used for enhanced topic detection, guideline sub-content matching, and myth scoring
4. **Evidence-Based Recommendations**
   - 11 guideline areas: amenorrhea, bleeding, pain, headache, weight_gain, nausea, mood, libido, pregnancy, menstrual_health, method_selection
   - Sources: WHO Family Planning Handbook (2022), Complete Menstrual Health Guide, UNICEF MHH Guidance (2019), WHO MEC 5th Edition
   - General topic guidance + targeted sub-content matching by English keywords
   - Red flag detection: 8 categories (severe bleeding, severe pain, fever, pregnancy bleeding, large clots, fainting, foul odor, IUD issues) shown as pulsing red alert
5. **Myth vs Fact Pictorial Comparison**
   - 13 myths with SVG graphic icons, scored relevance (keyword 2pt + English keyword 2pt + topic 1pt + contextual 1pt)
   - Contextual selection via topic relations map — ensures diverse myths (e.g., pain topic shows myths about pain, bleeding, AND hygiene)
   - Top 3 myths rendered with red-tinted myth card + green-tinted fact card
6. **Personal Health Record Export**
   - Downloadable .txt file with all inputs, recommendations, and myth/fact pairs
7. **UI**
   - Deep lavender/soft lavender palette (primary #8B6FC6), Noto Sans Myanmar font
   - Women-empowerment-through-technology SVG icon (woman silhouette + phone + circuit paths + sparkle)
   - Burmese (Myanmar) language primary for all input and output
   - Page title "ဟေး…မမ"
   - Intro message: "မမက ညီမလေးတို့ရဲ့ ရာသီစက်ဝန်းနှင့် သားဆက်ခြားဆိုင်ရာ စိုးရိမ်မှုတွေကို ယုံကြည်ရတဲ့ အစ်မတစ်ယောက်လို ကူညီပေးဖို့အသင့်ရှိနေပါတယ်"

## Inclusive Language
- "အမျိုးသမီး" replaced with "ရာသီလာသူ" / "လူများ"
- Exercise recommendations qualified with "သင့်ကျန်းမာရေးအခြေအနေနှင့်ကိုက်ညီသော" (disability-inclusive)
- Sexual activity select includes neutral default option

## Non-Goals (Explicitly Excluded)
- No clinical investigations, diagnostics, or medical procedures
- No persistent data storage or backend services
- No user accounts

## Assumptions
- App runs entirely in the browser; no server component
- Users have modern browsers supporting HTML5 date inputs
- Users read and write Burmese (Myanmar)

## Success Metrics
- All form fields validate correctly on typical and edge-case inputs
- Validation and recommendations appear immediately on submission
- UI meets the deep lavender/soft lavender design criteria, responsive across mobile/desktop
- Myth-vs-fact cards render top 3 contextually relevant myths based on user inputs
- Red flag detection triggers correctly on matching emergency symptoms
- Export generates a valid .txt file with all session data
- UI meets the deep burgundy/sky blue design criteria inspired by Complete-Menstrual-Health-Guide.pdf, responsive across mobile/desktop
