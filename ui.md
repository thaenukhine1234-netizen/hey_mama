# UI Design Document

## Overview
The UI is a client-side web app ("ဟေး…မမ") that provides menstrual health validation, contraception assessment, pregnancy checklist, myth-fact education, a menstrual health quiz, and a personal period/symptom/pain/mood tracking dashboard. All content is in Burmese (Myanmar) using Noto Sans Myanmar typography. The design is inspired by the *Complete-Menstrual-Health-Guide.pdf* using a deep burgundy / sky blue palette.

## Visual Language
- **Palette** – Primary deep burgundy (#A01628), primary-dark (#700A14), secondary sky blue (#2A8FC4), accent warm peach (#D49A6A), surface light blue-gray (#F0F6FA), bg (#E8F0F5), text-dark (#1A1A2E), text-light (#5A6A7A), white (#FFFFFF), success (#22A06B), warning (#E8A020), error (#C03040), teal (#6BA8B8).
- **Background** – Multi-layer radial gradients in soft blue and burgundy tones over linear gradient (165deg surface→bg→#DCE8F0).
- **Typography** – Noto Sans Myanmar (Google Fonts, 400/500/600/700 weights).
- **Cards** – White container with subtle shadow, rounded corners (16px), bordered with a blue tint (rgba 0.15).
- **Animations** – Fade-in on screen transitions, hover transitions on buttons and cards.
- **Section headers** – Decorative bottom border with 3px gradient line (burgundy→blue) on h1; teal bottom border on h2.
- **Empowerment Graphic** – SVG icon of woman silhouette + phone + circuit-like paths + sparkle stars in burgundy/blue/warm tones.

## Layout & Responsiveness
| Viewport | Layout Details |
|----------|----------------|
| **Desktop (≥480px)** | Centered container (max-width 520px), vertical stacking with generous spacing. |
| **Mobile (<480px)** | Full-width inputs, larger tap targets, padding reduced to 1rem. |

## Component Breakdown
1. **Header** – Technology-empowerment SVG icon (120px), `h1` "ဟေး…မမ" centered in primary deep lavender, intro paragraph in lighter purple: "မမက ညီမလေးတို့ရဲ့ ရာသီစက်ဝန်းနှင့် သားဆက်ခြားဆိုင်ရာ စိုးရိမ်မှုတွေကို ယုံကြည်ရတဲ့ အစ်မတစ်ယောက်လို ကူညီပေးဖို့အသင့်ရှိနေပါတယ်"
2. **Form Fields** – Each in `.form-group` with label on top, input/select/textarea full width.
   - Inline error: `<small class="error hidden">` in error red beneath input.
   - Sexual activity: `.sex-section` with select dropdown (— / ရှိသည် / မရှိပါ) on lavender-tinted background.
   - Conditional fields: brand input (shown when contraceptive selected via classList toggle), last sex date (shown when sex select = "ရှိသည်" via classList toggle).
3. **Submit Button** – `.btn-primary` full width, deep lavender gradient (#8B6FC6 → #5B3E8A), hover lift effect with stronger shadow.
4. **Result Section** – Recommendation messages with colored backgrounds and left accents:
   - msg-success: green tint background, green left border
   - msg-info: lavender tint background, primary left border
   - msg-warning: amber tint background, amber left border
   - msg-error: red tint background, error left border
   - red-alert: pulsing red box with ⚠️ icon, bold emergency header, error border
5. **Source Note** – Small citation text below recommendations referencing WHO/UNICEF sources.
6. **Myth vs Fact Section** – Cards with two parts, top 3 most relevant:
   - Myth (top): red-tinted background (#FDEBEC), ✕ icon in error circle, "အယူမှား:" prefix
   - Fact (bottom): green-tinted background (#E6F7F0), ✓ icon in success circle, "အမှန်တရား:" prefix
   - Each myth/fact includes SVG pictorial graphic (cross for myth, checkmark for fact)
   - Source citation in lighter italic below fact text
   - Section heading: "ဆက်စပ်အယူမှားများနှင့် အမှန်တရားများ (ထိပ်ဆုံး ၃ ခု)"
7. **Export Button** – `.btn-secondary` full width, secondary lavender gradient with primary border, triggers .txt download via Blob API.

## Interaction Details
- **Conditional fields**: `toggleLastSexDate()` and `toggleBrandInput()` on change events — use classList.add/remove('hidden') to avoid !important conflicts.
- **Form submission**: Validates all fields (`validate()`), shows errors inline if invalid. If valid:
  1. Extract English keywords from Myanmar input (`extractEnglishKeywords`)
  2. Detect topics via direct + English keyword matching (`detectTopics`)
  3. Detect red flag symptoms (`detectRedFlags`)
  4. Build recommendations from guideline functions + sub-content search (`getRecommendations`)
  5. Prepend red alert HTML if red flags detected (red pulsing box)
  6. Render recommendations
  7. Select top 3 contextually relevant myths via scoring + topic relations (`getRelevantMyths`)
  8. Render myth-fact cards (`renderMythFactCards`)
  9. Show export section, smooth scroll to result
- **Recommendations** sourced from WHO Family Planning Handbook (2022), Complete Menstrual Health Guide, UNICEF MHH Guidance (2019), WHO MEC 5th Edition.
- **Red flag detection**: 8 categories check input + English keywords against emergency symptom patterns. Rendered as pulsing red alert box above all other output.
- **Export**: Generates a structured .txt file via Blob API with all user data, recommendations, and myth-fact pairs. Filename: `maemae-health-record-YYYY-MM-DD.txt`.

## Accessibility
- All inputs have associated `<label>` elements.
- Color contrast: dark purple text on white/light backgrounds meets WCAG AA.
- Keyboard navigation: tab order follows visual order.
- All form inputs use appropriate `type` attributes (number, date, select).

## Future Enhancements
- Add aria-live regions for error announcements
- Add tooltips for medical terminology
- Expand myth-fact library
- Add light/dark theme toggle
