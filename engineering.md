# Engineering Design Document

## 1. Introduction
This document details the technical implementation of **ဟေး…မမ** — a Burmese-language SRH validation web application. It translates the product goals and UI specifications into concrete architecture, data flow, and testing strategy.

## 2. System Architecture
- **Client-side only**: Pure HTML + CSS + JavaScript. No backend services.
- **File Structure**:
  ```
  /index.html       ← Main page markup (Burmese language)
  /style.css        ← Deep burgundy/sky blue theme (inspired by Complete-Menstrual-Health-Guide.pdf), dashboard/mini-calendar styles
  /script.js        ← Validation, Myanmar→English keyword engine, guideline engine, myth-fact engine, red flag detection, export
  /product.md       ← Product overview
  /ui.md            ← UI design specifications
  /engineering.md   ← This document
  ```
- **Key Modules**:
  - **Form UI** (`index.html`): Semantic inputs with Burmese labels, conditional fields, women-empowerment-through-technology SVG icon
  - **Styling Layer** (`style.css`): Noto Sans Myanmar font, lavender/purple palette, myth-fact card design, red alert styling
  - **Interaction Layer** (`script.js`): Form validation (`validate()`), `extractEnglishKeywords()` Myanmar→English thinking, `detectTopics()` + `searchGuidelineEnglish()` recommendation engine, `getRelevantMyths()` contextual myth engine, `detectRedFlags()` emergency detection, `buildExportText()` download
  - **Guideline Data**: Extracted from project PDFs — WHO Family Planning Handbook (2022), Complete Menstrual Health Guide, UNICEF MHH Guidance (2019), WHO MEC 5th Edition

## 3. Data Flow
1. **User Input** → HTML form fields (all Burmese).
2. **Conditional toggles** → `toggleLastSexDate()`, `toggleBrandInput()` on change events — use `classList.add/remove('hidden')`.
3. **Submission** (`submit` event) → `validate()` checks all fields, shows inline errors if invalid.
4. **If valid** → `extractEnglishKeywords(input)` converts Myanmar health terms (~100 mappings) to English keywords.
5. **Topic detection** → `detectTopics(input)` matches both direct Burmese keywords and derived English keywords against 11 topic areas.
6. **Red flag check** → `detectRedFlags(input, enKeywords)` checks 8 emergency symptom patterns; renders pulsing red alert box if matched.
7. **Recommendations** → `getRecommendations(age, lmp, cont, hasSex, lastSex, symptom, topics, enKeywords)`:
   - Calls general guideline functions (11 topics) for broad guidance
   - Calls `searchGuidelineEnglish(topic, enKeywords)` for targeted sub-content matching (amenorrhea: no sex / hormonal / stress / weight / menopause / adolescent; bleeding: heavy / light / breakthrough / implantation / copper IUD / hygiene; pain: severe / cramps / back / copper IUD / stigma; etc.)
8. **Myth selection** → `getRelevantMyths(symptom, topics)` scores 13 myths by keyword match (2pt), English keyword match (2pt), topic overlap (1pt), contextual relation (1pt). Ensures topic diversity via `topicRelations` map. Returns top 3.
9. **Rendering** → Recommendations rendered as colored message blocks, red alert as pulsing `.red-alert` div, myth-fact as dual-tone cards with SVG graphics.
10. **Export** → `buildExportText()` generates a downloadable .txt file via Blob API.
11. All data remains in-memory; no persistence.

## 4. Validation & Recommendation Logic
- **Age** – Whole number 10-120.
- **LMP / Last Sex** – Must be a valid date not later than today. LMP required.
- **Cycle Length** – Optional, validated as number if provided.
- **Contraceptive** – Must select a value. Brand field shown conditionally.
- **Sexual Activity** – Select dropdown (— / ရှိသည် / မရှိပါ). Last sex date shown when "ရှိသည်".
- **Symptom** – Non-empty trimmed string.
- **Recommendation Engine** – 11 guideline areas:
  1. amenorrhea — WHO exclusion criteria, hormonal effects, stress, weight, menopause, adolescent norms, UNICEF cycle norms
  2. bleeding — implantation, breakthrough, copper IUD effects, hygiene guidance
  3. pain — dysmenorrhea management, copper IUD, ectopic warning, stigma reduction
  4. headache — estrogen/migraine contraindication (WHO MEC 4), pill adjustment
  5. weight_gain — DMPA-specific (2-3kg), other methods harmless
  6. nausea — pill side effect management, pregnancy sign
  7. mood — hormonal method effects, depression, stress
  8. libido — stress/relationship causes, minimal method effect
  9. pregnancy — WHO exclusion criteria (1-3), symptom recognition, MEC for continuing methods during pregnancy
  10. menstrual_health — UNICEF normalcy message, cycle table, hygiene, pain management, stigma reduction
  11. method_selection — age-based WHO MEC categories (1-4) for COC, POP, DMPA, implant, Cu-IUD, LNG-IUD
- **Sub-content search**: `guidelineSubContent` has 7 topics with keyword-triggered targeted answers (e.g., amenorrhea: 6 sub-entries for no-sex / hormonal / stress / weight / menopause / adolescent).
- **Red flag detection**: 8 categories (severe bleeding, severe pain, fever, pregnancy bleeding, large clots, fainting, foul odor, IUD issues) — matched against input text + English keywords. Output renders as pulsing `.red-alert` with ⚠️ icon and emergency header.
- **WHO Pregnancy Exclusion Criteria**: 3 criteria (no sex, reliable method correctly used, within 7 days of menses). Referenced in amenorrhea and pregnancy functions.
- **WHO MEC**: Age-based Medical Eligibility Categories (1-4) for 6 contraceptive methods.
- **UNICEF Menstrual Health**: Cycle norms (21-45d adolescents, 21-35d adults), hygiene guidance, pain management, stigma reduction.
- **Myth vs Fact Engine** – 13 myths tagged by topics. Scored relevance (2pt direct Myanmar keyword, 2pt English keyword, 1pt topic, 1pt contextual relation). Top 3 selected with topic diversity enforced via `topicRelations` map. Myth card: red error tint + ✕ icon. Fact card: green success tint + ✓ icon. SVG pictorial graphics on each.

## 5. Non-Functional Requirements
- **Performance** – All processing completes <200ms on typical devices.
- **Security & Privacy** – No network calls, no data storage; all processing client-side.
- **Accessibility** – Semantic HTML, label associations, focus styles, high-contrast palette, appropriate input types.
- **Scalability** – Modular recommendation functions, keyword mappings, and myth data array allow easy extension.

## 6. Testing Strategy
### 6.1 Unit Tests (Jest + jsdom)
| Function / Module | Test Cases |
|---|---|
| `validate` | • Rejects empty age, invalid age, future LMP, empty contraceptive, empty symptom • Accepts valid complete form |
| `extractEnglishKeywords` | • Returns correct English keywords for Myanmar input • Handles empty input |
| `detectTopics` | • Detects correct topics from Myanmar input • Detects correct topics from English keywords derived from Myanmar input |
| `getRecommendations` | • Pregnancy risk at >42 days • Method-specific side effect matches • Age-specific triggers (menopause, adolescent) • Sub-content search returns targeted answers |
| `getRelevantMyths` | • Returns contextually diverse myths (e.g., pain → pain + bleeding + hygiene) • Caps at 3 myths • Handles empty input |
| `detectRedFlags` | • Returns emergency messages for matching keywords • Returns empty array for normal input |
| `buildExportText` | • Generates Blob with correct filename • Contains all data fields |
| Toggle functions | • Sex select shows/hides lastSexDiv • Contraceptive select shows/hides brandDiv |

### 6.2 Integration Test
- **Scenario 1**: Fill complete valid form with menstrual pain query, submit → verify result section visible, recommendations rendered with pain + bleeding + hygiene guidance, myth-fact cards show 3 contextually related myths, export button functional.
- **Scenario 2**: Submit with red flag keywords (e.g., "သွေးအလွန်များ") → verify pulsing red alert box rendered at top of output.

### 6.3 Deliberately NOT Tested
- Backend/API interactions (none exist)
- Clinical accuracy (engine uses published guidelines as reference)
- Cross-browser visual fidelity (manual inspection)
- Performance under extreme load (negligible computation)

## 7. Build & Run
Open `index.html` in any modern browser. No build step required.

```bash
# Optional: install test dependencies
npm init -y
npm install --save-dev jest @testing-library/dom
# Run tests
npm test
```

## 8. Future Enhancements
- Expand recommendation rule set with configurable JSON
- Add more myth-fact pairs
- Add offline support via service worker
- Add voice input for Burmese text
- Add more WHO MEC conditions (smoking, BMI, migraine type, breastfeeding)
