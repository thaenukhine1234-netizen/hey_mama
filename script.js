/* ============================================================
   ဟေး…မမ — Evidence-Based Health Guidance (WHO / UNICEF)
   ============================================================ */

/* ---- Contraceptive label map ---- */
var contLabel = {
  'none': 'မသုံးပါ',
  'oral': 'ပါးစပ်သောက်ဆေး',
  'injectable': 'ထိုးဆေး',
  'implant': 'လက်မောင်းထည့်ပစ္စည်း',
  'iud_copper': 'ကြေးနီထည့်ပစ္စည်း',
  'iud_hormonal': 'ဟော်မုန်းထည့်ပစ္စည်း',
  'condom': 'ကွန်ဒုံး',
  'patch': 'အရေပြားကပ်ဆေး',
  'vaginal_ring': 'မိန်းမကိုယ်ထည့်ကွင်း',
  'emergency': 'အရေးပေါ်သားဆက်ခြားဆေး',
  'other': 'အခြား'
};

/* ---- Contraception symptom message map ---- */
var contraSymptomMsgs = {
  'ခေါင်းကိုက်ခြင်း': 'ခေါင်းကိုက်ခြင်းသည် သားဆက်ခြားနည်းများ၏ အဖြစ်များသော ဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး ၃ လအတွင်း ပြေလည်တတ်ပါသည်။',
  'ပျို့အန်ခြင်း': 'ပျို့အန်ခြင်းသည် သားဆက်ခြားဆေးစသုံးချိန်တွင် အဖြစ်များပြီး ၂-၃ ရက်အတွင်း ပျောက်တတ်ပါသည်။',
  'ရင်သားတင်းခြင်း': 'ရင်သားတင်းနာခြင်းသည် ဟော်မုန်းသားဆက်ခြားနည်းများ၏ အဖြစ်များသော ဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး ၃ လအတွင်း ပြေလည်တတ်ပါသည်။',
  'သွေးအနည်းငယ်ဆင်းခြင်း': 'သွေးအနည်းငယ်ဆင်းခြင်း (breakthrough bleeding) သည် ပထမ ၃-၆ လတွင် အဖြစ်များပြီး ပုံမှန်ဖြစ်ပါသည်။',
  'ရာသီပြောင်းလဲခြင်း': 'ရာသီစက်ဝန်းပြောင်းလဲခြင်းသည် သားဆက်ခြားနည်းများ၏ ပုံမှန်သက်ရောက်မှုဖြစ်ပါသည်။',
  'စိတ်ခံစားချက်ပြောင်းလဲခြင်း': 'စိတ်ခံစားချက်ပြောင်းလဲခြင်းသည် ဟော်မုန်းသားဆက်ခြားနည်းများကြောင့် အနည်းငယ်ဖြစ်နိုင်သော်လည်း စိတ်ကျရောဂါနှင့် ခိုင်မာသောဆက်စပ်မှုမရှိပါ။',
  'ရာသီမမှန်ခြင်း': 'ရာသီမမှန်ခြင်းသည် သားဆက်ခြားနည်းစသုံးချိန်တွင် အဖြစ်များပြီး ၃-၆ လအတွင်း ပုံမှန်ဖြစ်လာတတ်ပါသည်။',
  'ဝက်ခြံထွက်ခြင်း': 'ဝက်ခြံထွက်ခြင်းသည် ဟော်မုန်းသားဆက်ခြားနည်းများ၏ ဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး ၃-၆ လအတွင်း ပြေလည်တတ်ပါသည်။',
  'ရာသီနာကျင်ခြင်း': 'ရာသီနာကျင်ခြင်းသည် Cu-IUD ၏ အဖြစ်များသော ဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး Ibuprofen သောက်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။',
  'ဗိုက်နာခြင်း': 'ဗိုက်နာခြင်းသည် အကြောင်းအမျိုးမျိုးကြောင့်ဖြစ်နိုင်ပြီး ဆက်ရှိနေပါက ဆရာဝန်နှင့်ပြသရန် အကြံပြုပါသည်။',
  'ခါးနာခြင်း': 'ခါးနာခြင်းသည် Cu-IUD ၏ ဘေးထွက်ဆိုးကျိုးဖြစ်နိုင်ပြီး အနားယူခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။',
  'စေးမတည့်ခြင်း': 'ကွန်ဒုံးစေးနှင့် မတည့်ပါက စေးမပါသော (polyurethane/polyisoprene) ကွန်ဒုံးသို့ ပြောင်းသုံးနိုင်ပါသည်။',
  'အာရုံခံစားမှုကျဆင်းခြင်း': 'ကွန်ဒုံးကြောင့် အာရုံခံစားမှုကျဆင်းပါက အလွန်ပါးလွှာသော ကွန်ဒုံးအမျိုးအစားသို့ ပြောင်းသုံးနိုင်ပါသည်။',
  'ချော်ထွက်ခြင်း': 'ကွန်ဒုံးချော်ထွက်ပါက အရေးပေါ်သားဆက်ခြားဆေးကို တတ်နိုင်သမျှမြန်မြန်သောက်ပါ။',
  'အရေပြားယားယံခြင်း': 'အရေပြားယားယံခြင်းသည် patch ကပ်ဆေး၏ အဖြစ်များသော ဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး ကပ်ရန်နေရာပြောင်းခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။',
  'မိန်းမကိုယ်ယားယံခြင်း': 'မိန်းမကိုယ်ယားယံခြင်းသည် ring ကြောင့်ဖြစ်နိုင်ပြီး ဆရာဝန်နှင့်ပြသရန် အကြံပြုပါသည်။',
  'မိန်းမကိုယ်ဆင်းနည်းခြင်း': 'မိန်းမကိုယ်ခြောက်သွေ့ခြင်းသည် ring ကြောင့်ဖြစ်နိုင်ပြီး ချောဆီသုံးခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။',
  'မောပန်းခြင်း': 'မောပန်းနွမ်းနယ်ခြင်းသည် အရေးပေါ်ဆေး၏ ယာယီဘေးထွက်ဆိုးကျိုးဖြစ်ပြီး ရက်အနည်းငယ်အတွင်း ပျောက်တတ်ပါသည်။'
};
/* ---- Myanmar to English keyword map ---- */
var myToEn = [
  { my: 'ရာသီ', en: ['menstruation', 'period', 'menstrual'] },
  { my: 'ရာသီလာ', en: ['menstruation', 'period'] },
  { my: 'ရာသီပျက်', en: ['amenorrhea', 'missed period', 'no period', 'period stop'] },
  { my: 'ရာသီနောက်ကျ', en: ['late period', 'delayed period', 'amenorrhea'] },
  { my: 'ရာသီမလာ', en: ['amenorrhea', 'no period', 'missed period'] },
  { my: 'ရာသီစက်ဝန်း', en: ['menstrual cycle', 'cycle'] },
  { my: 'ရာသီသွေး', en: ['menstrual blood', 'period blood'] },
  { my: 'ရာသီဆင်း', en: ['menstrual flow', 'period flow'] },
  { my: 'ရာသီနာ', en: ['period pain', 'dysmenorrhea', 'cramps'] },
  { my: 'ရာသီနာကျင်', en: ['period pain', 'dysmenorrhea', 'cramps'] },
  { my: 'ရာသီလာချိန်', en: ['during period', 'menstruation time'] },
  { my: 'ဆယ်ကျော်သက်', en: ['adolescent', 'teen', 'teenager'] },
  { my: 'သွေးဆုံး', en: ['menopause', 'perimenopause'] },
  { my: 'နာကျင်', en: ['pain', 'ache', 'cramp'] },
  { my: 'နာ', en: ['pain', 'ache', 'sore'] },
  { my: 'ဗိုက်နာ', en: ['abdominal pain', 'stomach ache', 'cramp'] },
  { my: 'ခါးနာ', en: ['back pain', 'backache'] },
  { my: 'ခေါင်းကိုက်', en: ['headache', 'head pain'] },
  { my: 'ပျို့', en: ['nausea', 'nauseous', 'queasy'] },
  { my: 'အန်', en: ['vomit', 'vomiting', 'throwing up'] },
  { my: 'သွေး', en: ['blood', 'bleeding'] },
  { my: 'သွေးဆင်း', en: ['bleeding', 'spotting', 'blood flow'] },
  { my: 'သွေးထွက်', en: ['bleeding', 'hemorrhage'] },
  { my: 'သွေးဆင်းများ', en: ['heavy bleeding', 'menorrhagia'] },
  { my: 'သွေးဆင်းနည်း', en: ['light bleeding', 'spotting'] },
  { my: 'ကိုယ်ဝန်', en: ['pregnancy', 'pregnant'] },
  { my: 'ကိုယ်ဝန်ရှိ', en: ['pregnant', 'pregnancy'] },
  { my: 'ပင်ပန်း', en: ['fatigue', 'tired', 'exhausted'] },
  { my: 'ချမ်းတုန်', en: ['chills', 'shivering'] },
  { my: 'ယား', en: ['itch', 'itching'] },
  { my: 'ခြောက်', en: ['dryness', 'dry'] },
  { my: 'စိတ်ကျ', en: ['depression', 'depressed', 'sad'] },
  { my: 'စိတ်ပူ', en: ['anxiety', 'worry', 'anxious'] },
  { my: 'စိတ်ဖိစီး', en: ['stress', 'stressed', 'tension'] },
  { my: 'ဒေါသ', en: ['anger', 'irritability', 'irritable'] },
  { my: 'ဝမ်းနည်း', en: ['sad', 'sadness', 'unhappy'] },
  { my: 'ပျော်', en: ['happy', 'joyful'] },
  { my: 'အထီးကျန်', en: ['lonely', 'alone'] },
  { my: 'စိုးရိမ်', en: ['worried', 'anxious', 'concerned'] },
  { my: 'သားဆက်ခြား', en: ['contraception', 'birth control', 'family planning'] },
  { my: 'ပါးစပ်ဆေး', en: ['oral pill', 'COC', 'POP', 'pill'] },
  { my: 'ထိုးဆေး', en: ['injection', 'injectable', 'DMPA', 'depo'] },
  { my: 'လက်မောင်းထည့်', en: ['implant', 'arm implant'] },
  { my: 'သားအိမ်ထည့်', en: ['IUD', 'intrauterine device'] },
  { my: 'ကွန်ဒုံး', en: ['condom', 'barrier'] },
  { my: 'အရေပြားကပ်', en: ['patch', 'skin patch'] },
  { my: 'မိန်းမကိုယ်ထည့်', en: ['vaginal ring', 'ring'] },
  { my: 'အရေးပေါ်', en: ['emergency', 'emergency contraception', 'ECP'] },
  { my: 'ဘေးထွက်', en: ['side effect', 'adverse effect'] },
];

function extractEnglishKeywords(text) {
  var lower = (text || '').toLowerCase();
  var result = [];
  for (var i = 0; i < myToEn.length; i++) {
    if (lower.indexOf(myToEn[i].my) !== -1) {
      for (var j = 0; j < myToEn[i].en.length; j++) {
        if (result.indexOf(myToEn[i].en[j]) === -1) result.push(myToEn[i].en[j]);
      }
    }
  }
  return result;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ---- Guideline-based recommendation knowledge base ---- */
var guidelines = {
  amenorrhea: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    var onHormonal = cont === 'injectable' || cont === 'implant' || cont === 'iud_hormonal' || cont === 'oral';
    if (days >= 35) {
      if (onHormonal) msgs.push({ type: 'msg-warning', text: 'သင်၏ ' + contLabel[cont] + 'သည် ရာသီပျက်စေနိုင်သော်လည်း ' + days + ' ရက်ကြာမြင့်ပြီဖြစ်၍ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။' });
      else msgs.push({ type: 'msg-warning', text: 'ရာသီပျက်ခြင်း ' + days + ' ရက်ရှိပါသည် — ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။' });
    }
    if (onHormonal && !msgs.length) msgs.push({ type: 'msg-info', text: contLabel[cont] + 'သည် ရာသီပျက်ခြင်းကို ဖြစ်စေနိုင်ပါသည်။' });
    msgs.push({ type: 'msg-info', text: 'UNICEF လမ်းညွှန်ချက်အရ ပုံမှန်ရာသီစက်ဝန်းသည် ဆယ်ကျော်သက်များတွင် ၂၁-၄၅ ရက်၊ လူကြီးများတွင် ၂၁-၃၅ ရက်ဖြစ်ပါသည်။ (UNICEF Guidance on Menstrual Health and Hygiene, 2019)' });
    if (age >= 45) msgs.push({ type: 'msg-info', text: 'အသက် ၄၅ နှစ်အထက်ဖြစ်၍ သွေးဆုံးခြင်း၏ ရှေ့ပြေးလက္ခဏာဖြစ်နိုင်ပါသည်။' });
    if (!msgs.length) msgs.push({ type: 'msg-info', text: 'UNICEF ၏အဆိုအရ ရာသီစက်ဝန်းမမှန်ခြင်းသည် ဆယ်ကျော်သက်အရွယ်တွင် ပုံမှန်ဖြစ်ပြီး ၂ နှစ်ခန့်အကြာ ပုံမှန်ဖြစ်လာတတ်ပါသည်။' });
    return msgs;
  },
  bleeding: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    var onHormonal = cont === 'oral' || cont === 'implant' || cont === 'iud_hormonal';
    if (hasSex && days > 28 && !onHormonal) msgs.push({ type: 'msg-warning', text: 'ရာသီပျက်ချိန်တွင် သွေးဆင်းခြင်းသည် implantation bleeding ဖြစ်နိုင်ပါသည် — ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။' });
    if (onHormonal) msgs.push({ type: 'msg-info', text: contLabel[cont] + 'သုံးချိန်တွင် သွေးအနည်းငယ်ဆင်းခြင်း (breakthrough bleeding) သည် အဖြစ်များပြီး ပထမ ၃-၆ လတွင် ပုံမှန်ဖြစ်ပါသည်။' });
    if (cont === 'iud_copper') msgs.push({ type: 'msg-info', text: 'Cu-IUD ကြေးနီထည့်ပစ္စည်းသည် ရာသီသွေးများစေနိုင်ပြီး LNG-IUD ဟော်မုန်းထည့်ပစ္စည်းသည် သွေးနည်းစေပါသည်။' });
    if (!cont || cont === 'none') { if (!msgs.length) msgs.push({ type: 'msg-info', text: 'သွေးအနည်းငယ်ထွက်ခြင်းသည် မျိုးဥထွက်ချိန် ovulation bleeding သို့မဟုတ် ဟော်မုန်းအပြောင်းအလဲကြောင့်ဖြစ်နိုင်ပါသည်။' }); }
    return msgs;
  },
  pain: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    if (cont === 'iud_copper') msgs.push({ type: 'msg-info', text: 'Cu-IUD ကြေးနီထည့်ပစ္စည်းသည် ရာသီနာကျင်မှုကို ပိုဆိုးစေနိုင်ပြီး ပထမ ၃-၆ လတွင် အဖြစ်များပါသည်။' });
    if (hasSex && days > 35 && age >= 30) msgs.push({ type: 'msg-warning', text: 'ပြင်းထန်သော တစ်ဖက်စွန်းနာကျင်ခြင်းနှင့် ရာသီပျက်ခြင်း — ectopic pregnancy လက္ခဏာဖြစ်နိုင်၍ ချက်ချင်းဆေးရုံပြသပါ။' });
    else msgs.push({ type: 'msg-info', text: 'ရာသီနာကျင်ခြင်း (dysmenorrhea) သည် ရာသီလာသူ ၅၀-၉၀% တွင်ဖြစ်ပွားတတ်ပြီး Ibuprofen/Naproxen သောက်ခြင်း၊ အပူအိတ်ကပ်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' });
    return msgs;
  },
  headache: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    var usesEstrogen = cont === 'oral' || cont === 'patch' || cont === 'vaginal_ring';
    if (usesEstrogen) { msgs.push({ type: 'msg-info', text: 'ခေါင်းကိုက်ခြင်းသည် ' + contLabel[cont] + 'ကြောင့်ဖြစ်နိုင်ပြီး ၃ လအတွင်း ပြေလည်တတ်ပါသည်။' }); msgs.push({ type: 'msg-warning', text: 'Migraine with aura ရှိပါက အက်စထရိုဂျင်ပါသော သားဆက်ခြားနည်းများ မသုံးသင့်ပါ (WHO MEC အမျိုးအစား ၄)။'}); }
    else msgs.push({ type: 'msg-info', text: 'ခေါင်းကိုက်ခြင်းသည် အကြောင်းအမျိုးမျိုးကြောင့်ဖြစ်နိုင်ပြီး အနားယူခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' });
    return msgs;
  },
  weight_gain: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    if (cont === 'injectable') msgs.push({ type: 'msg-info', text: 'သင်၏ DMPA ထိုးဆေးသည် ပျမ်းမျှ ၂-၃ ကီလိုဂရမ် ကိုယ်အလေးချိန်တိုးစေနိုင်ပါသည်။' });
    else if (cont !== 'none') msgs.push({ type: 'msg-info', text: 'သင်၏ ' + contLabel[cont] + 'သည် သိသိသာသာ ကိုယ်အလေးချိန်တိုးခြင်းကို မဖြစ်စေပါ။ DMPA ထိုးဆေးသာလျှင် ပျမ်းမျှ ၂-၃ ကီလိုဂရမ် တိုးစေနိုင်ပါသည်။' });
    else msgs.push({ type: 'msg-info', text: 'ကိုယ်အလေးချိန်ပြောင်းလဲခြင်းသည် DMPA ထိုးဆေးတစ်မျိုးတည်းသာ ဆက်စပ်မှုရှိပြီး အခြားသားဆက်ခြားနည်းများမှာ သိသိသာသာ ကိုယ်အလေးချိန်တိုးခြင်းကို မဖြစ်စေပါ။' });
    return msgs;
  },
  nausea: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    if (cont === 'oral') msgs.push({ type: 'msg-info', text: 'ပျို့အန်ခြင်းသည် ပါးစပ်သောက်ဆေးစသောက်ချိန်တွင် အဖြစ်များပြီး ၂-၃ ရက်အတွင်း ပျောက်တတ်ပါသည်။ အစာနှင့်တွဲသောက်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' });
    if (hasSex && days > 14) msgs.push({ type: 'msg-info', text: 'ပျို့အန်ခြင်းသည် ကိုယ်ဝန်ဆောင်ချိန်အစောပိုင်း၏ အဖြစ်များသော လက္ခဏာဖြစ်ပါသည် — ရာသီပျက်ခြင်းနှင့်တွဲပါက ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။' });
    if (!msgs.length) msgs.push({ type: 'msg-info', text: 'ပျို့အန်ခြင်းသည် အကြောင်းအမျိုးမျိုးကြောင့်ဖြစ်နိုင်ပါသည်။' });
    return msgs;
  },
  mood: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    var onHormonal = cont === 'oral' || cont === 'injectable' || cont === 'implant' || cont === 'iud_hormonal' || cont === 'patch' || cont === 'vaginal_ring';
    if (onHormonal) msgs.push({ type: 'msg-info', text: 'သင်၏' + contLabel[cont] + 'သည် စိတ်ခံစားချက်ကို အနည်းငယ်ပြောင်းလဲစေနိုင်သော်လည်း စိတ်ကျရောဂါနှင့် ခိုင်မာသောဆက်စပ်မှုမရှိပါ။' });
    else msgs.push({ type: 'msg-info', text: 'စိတ်ခံစားချက်ပြောင်းလဲမှုသည် စိတ်ဖိစီးမှု၊ အိပ်ရေးမဝခြင်း၊ ဟော်မုန်းအပြောင်းအလဲများကြောင့်ဖြစ်နိုင်ပါသည်။' });
    return msgs;
  },
  pregnancy: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    if (days >= 0 && days <= 7) msgs.push({ type: 'msg-success', text: 'ရာသီလာပြီး ၇ ရက်အတွင်းဖြစ်၍ WHO pregnancy exclusion criteria (၃) အရ ကိုယ်ဝန်မရှိနိုင်ပါ။' });
    else if (days >= 35) msgs.push({ type: 'msg-warning', text: 'ရာသီပျက်ခြင်း ' + days + ' ရက်ရှိပါသည် — ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။' });
    else msgs.push({ type: 'msg-info', text: 'ကိုယ်ဝန်ရှိ/မရှိ အတိအကျပြောရန် ကိုယ်ဝန်စစ်ဆေးမှုခံယူရန် လိုအပ်ပါသည်။' });
    return msgs;
  },
  menstrual_health: function (age, days, cont, hasSex, sexDays) {
    var msgs = [];
    msgs.push({ type: 'msg-success', text: 'UNICEF လမ်းညွှန်ချက်အရ ရာသီလာခြင်းသည် ပုံမှန်ကျန်းမာသော ဇီဝဖြစ်စဉ်တစ်ခုဖြစ်ပြီး ရှက်စရာမဟုတ်ပါ။' });
    msgs.push({ type: 'msg-info', text: 'ပုံမှန်ရာသီစက်ဝန်း — ဆယ်ကျော်သက်များ: ၂၁-၄၅ ရက်၊ လူကြီးများ: ၂၁-၃၅ ရက်။ သွေးဆင်းချိန်: ၃-၇ ရက်။ (UNICEF 2019)' });
    msgs.push({ type: 'msg-info', text: 'ရာသီလာချိန်အတွင်း တစ်ကိုယ်ရေသန့်ရှင်းမှု — ရေသန့်နှင့်ဆပ်ပြာဖြင့် သန့်စင်ပါ၊ တစ်ကိုယ်ရေသုံးပစ္စည်းကို ၄-၈ နာရီတစ်ကြိမ်လဲလှယ်ပါ။' });
    msgs.push({ type: 'msg-info', text: 'ရာသီနာကျင်မှုသက်သာရန် — Ibuprofen/Naproxen သောက်ခြင်း၊ အပူအိတ်ကပ်ခြင်း၊ လေ့ကျင့်ခန်းပြုလုပ်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' });
    return msgs;
  }
};

/* ---- Myth vs Fact ---- */
var myths = [
  { methods: [], keyword: 'ရာသီပျက်', topics: ['amenorrhea', 'pregnancy', 'menstrual_health'], myth: 'ကိုယ်ဝန်မရှိဘဲ ရာသီပျက်ရင် သားအိမ်ထဲမှာ သွေးတွေစုနေတယ်', fact: 'ရာသီပျက်ခြင်းသည် သားအိမ်အတွင်းသားလွှာထူမလာခြင်းကြောင့်ဖြစ်ပြီး သွေးများ သားအိမ်ထဲတွင် စုပုံမနေပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'သွေး', topics: ['bleeding'], myth: 'သားဆက်ခြားဆေးသုံးရင် သွေးဆင်းရင် အန္တရာယ်ရှိတယ်', fact: 'သားဆက်ခြားနည်းသုံးစွဲချိန်တွင် သွေးအနည်းငယ်ဆင်းခြင်းသည် အဖြစ်များပြီး အန္တရာယ်မရှိပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'မြုံ', topics: ['infertility'], myth: 'သားဆက်ခြားနည်းတွေက နောင်မှာ မြုံစေတယ်', fact: 'သားဆက်ခြားနည်းအားလုံးသည် ယာယီသာဖြစ်ပြီး ရေရှည်မြုံခြင်းကို မဖြစ်စေပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'သွေးဆုံး', topics: ['menopause', 'amenorrhea'], myth: 'သွေးဆုံးချိန်မှာ လိင်ဆက်ဆံရင် ကိုယ်ဝန်မရနိုင်ဘူး', fact: 'သွေးဆုံးချိန်တွင် မျိုးဥထွက်ခြင်းသည် ရံဖန်ရံခါဖြစ်နိုင်သေးပြီး ကိုယ်ဝန်ရနိုင်ပါသည်။', source: 'Complete Menstrual Health Guide' },
  { methods: ['injectable'], keyword: 'အဝလွန်', topics: ['weight_gain'], myth: 'သားဆက်ခြားဆေးအားလုံးက ကိုယ်အလေးချိန်တိုးစေတယ်', fact: 'DMPA ထိုးဆေးတစ်မျိုးတည်းသာ ပျမ်းမျှ ၂-၃ ကီလိုဂရမ် ကိုယ်အလေးချိန်တိုးစေနိုင်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['oral', 'patch', 'vaginal_ring'], keyword: 'သွေးခဲ', topics: ['bleeding', 'circulation'], myth: 'သားဆက်ခြားဆေးက သွေးခဲစေတယ်', fact: 'COC သုံးစွဲသူများတွင် VTE ဖြစ်နိုင်ခြေ အနည်းငယ်မြင့်မားသော်လည်း ကိုယ်ဝန်ဆောင်ချိန်ထက် နည်းပါသည်။', source: 'WHO Medical Eligibility Criteria' },
  { methods: ['oral'], keyword: 'ကင်ဆာ', topics: ['cancer'], myth: 'သားဆက်ခြားဆေးက ကင်ဆာဖြစ်စေတယ်', fact: 'COC ပါးစပ်သောက်ဆေးသည် သားအိမ်ကင်ဆာနှင့် မျိုးဥအိမ်ကင်ဆာဖြစ်နိုင်ခြေကို လျော့ချပေးပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['iud_copper'], keyword: 'သွေးဆင်းများ', topics: ['bleeding', 'pain'], myth: 'ကြေးနီ IUD ထည့်ရင် သွေးဆင်းမှု အရမ်းများပြီး အန္တရာယ်ရှိတယ်', fact: 'ကြေးနီ IUD သည် ရာသီသွေးပမာဏကို အနည်းငယ်တိုးစေနိုင်သော်လည်း အများစုမှာ ၃-၆ လအတွင်း ပြန်လည်ထိန်းညှိသွားတတ်ပြီး အန္တရာယ်ရှိသော သွေးဆင်းခြင်းမဟုတ်ပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'နို့', topics: ['breastfeeding'], myth: 'နို့တိုက်နေချိန် ကိုယ်ဝန်မရနိုင်ဘူး', fact: 'LAM သည် သတ်မှတ်ချက်သုံးရပ်ပြည့်စုံမှသာ ၉၈% ထိရောက်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'ကိုယ်ဝန်', topics: ['pregnancy', 'amenorrhea', 'menstrual_health'], myth: 'ရာသီမလာရင် ကိုယ်ဝန်ရှိတာပဲ', fact: 'ရာသီပျက်ခြင်းသည် အကြောင်းအမျိုးမျိုးကြောင့်ဖြစ်နိုင်ပါသည် — စိတ်ဖိစီးမှု၊ ကိုယ်လက်လှုပ်ရှားမှုများခြင်း၊ ဟော်မုန်းသားဆက်ခြားနည်းများ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'ရာသီဆင်း', topics: ['menstrual_health', 'bleeding'], myth: 'ရာသီလာချိန်မှာ ရေမချိုးရဘူး၊ လေ့ကျင့်ခန်းမလုပ်ရဘူး', fact: 'ရာသီလာချိန်တွင် ရေချိုးခြင်း၊ လေ့ကျင့်ခန်းပြုလုပ်ခြင်းသည် သန့်ရှင်းမှုနှင့် နာကျင်မှုသက်သာစေရန် အထောက်အကူပြုပါသည်။', source: 'UNICEF Guidance 2019' },
  { methods: [], keyword: 'ရာသီနာ', topics: ['pain', 'menstrual_health'], myth: 'ရာသီလာချိန်နာကျင်တာက ပုံမှန်ပဲ ဘာမှမလုပ်သင့်ဘူး', fact: 'ရာသီလာချိန်နာကျင်ခြင်း (dysmenorrhea) သည် အဖြစ်များသော်လည်း ပြင်းထန်ပါက အနားယူခြင်း၊ ရေနွေးအိတ်ကပ်ခြင်းနှင့် လိုအပ်ပါက ဆေးကုသမှုခံယူသင့်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: [], keyword: 'ဘေးထွက်', topics: ['side_effect'], myth: 'သားဆက်ခြားဆေးရဲ့ ဘေးထွက်ဆိုးကျိုးတွေက အန္တရာယ်ကြီးတယ်', fact: 'သားဆက်ခြားနည်းအများစု၏ ဘေးထွက်ဆိုးကျိုးများသည် ပထမ ၃-၆ လတွင် သက်သာသွားတတ်ပြီး အများစုမှာ အန္တရာယ်မရှိပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['oral'], keyword: 'သောက်ဆေး', topics: ['method_use'], myth: 'ပါးစပ်သောက်ဆေးကို တစ်နေ့တစ်ခါသောက်ရုံနဲ့ လုံလောက်တယ်', fact: 'ပါးစပ်သောက်ဆေးကို နေ့စဉ်တစ်ချိန်တည်းသောက်ရန် လိုအပ်ပြီး ဆေးမေ့ပါက ၁၂ နာရီအတွင်း သောက်နိုင်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['injectable'], keyword: 'ထိုးဆေး', topics: ['infertility'], myth: 'ထိုးဆေးသုံးရင် နောက်ပိုင်း ကိုယ်ဝန်ပြန်မရနိုင်ဘူး', fact: 'DMPA ထိုးဆေးဖြတ်ပြီးနောက် ပျမ်းမျှ ၁၀ လအကြာတွင် ကိုယ်ဝန်ပြန်ရနိုင်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['implant'], keyword: 'လက်မောင်း', topics: ['bleeding'], myth: 'လက်မောင်းထည့်ပစ္စည်းက သွေးဆင်းမှုကို ပြင်းထန်စေတယ်', fact: 'လက်မောင်းထည့်ပစ္စည်း (Implant) သုံးစွဲသူ ၃ ဦးတွင် ၁ ဦးမှာ ရာသီလုံးဝမလာတော့ဘဲ အခြားသူများတွင် သွေးအနည်းငယ်ဆင်းခြင်း (spotting) သာဖြစ်တတ်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['implant'], keyword: 'ရာသီပျက်', topics: ['bleeding', 'amenorrhea'], myth: 'Implant ကြောင့် ရာသီပျက်ရင် ခန္ဓာကိုယ်ထဲမှာ အဆိပ်တွေစုနေတယ်', fact: 'Implant သုံးစွဲသူ ၃ ဦးတွင် ၁ ဦးမှာ ရာသီလုံးဝမလာတော့ခြင်းသည် ပုံမှန်ဖြစ်ပြီး အန္တရာယ်မရှိပါ။ သားအိမ်အတွင်းသားလွှာပါးသွားခြင်းကြောင့်သာဖြစ်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['implant'], keyword: 'ဖြုတ်', topics: ['infertility'], myth: 'Implant ကို ဖြုတ်ပြီးရင်လည်း ကိုယ်ဝန်မရနိုင်သေးဘူး', fact: 'Implant ကိုဖြုတ်ပြီးပါက သားဆက်ခြားအာနိသင် ချက်ချင်းပျောက်သွားပြီး သာမန်လူများကဲ့သို့ ကိုယ်ဝန်ပြန်ရနိုင်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['condom'], keyword: 'ကွန်ဒုံး', topics: ['condom_use'], myth: 'ကွန်ဒုံးက ကိုယ်ဝန်တားတာ ၁၀၀% သေချာတယ်', fact: 'ကွန်ဒုံး၏ ပုံမှန်အသုံးပြုနှုန်းမှာ ၈၇% သာရှိပြီး စနစ်တကျအသုံးပြုမှသာ ၉၈% အထိ ထိရောက်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['condom'], keyword: 'ကာကွယ်', topics: ['condom_use', 'sti'], myth: 'ကွန်ဒုံးက ကိုယ်ဝန်တားရုံပဲ လိင်မှတစ်ဆင့်ကူးစက်တတ်သောရောဂါ (STI) တွေကို မကာကွယ်နိုင်ဘူး', fact: 'ကွန်ဒုံးသည် ကိုယ်ဝန်တားခြင်းအပြင် HIV အပါအဝင် လိင်မှတစ်ဆင့်ကူးစက်တတ်သောရောဂါ (STI) အများစုကိုလည်း ကာကွယ်ပေးပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['condom'], keyword: 'နှစ်ထပ်', topics: ['condom_use'], myth: 'ကွန်ဒုံးနှစ်လုံးထပ်ဝတ်ရင် ပိုလုံခြုံတယ်', fact: 'ကွန်ဒုံးနှစ်လုံးထပ်ဝတ်ခြင်းသည် ပွတ်တိုက်မှုကြောင့် စုတ်ပြဲနိုင်ခြေကို ပိုများစေပြီး တစ်လုံးတည်းထက် ပိုမလုံခြုံပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['emergency'], keyword: 'အရေးပေါ်', topics: ['emergency_use'], myth: 'အရေးပေါ်သားဆက်ခြားဆေးကို ကိုယ်ဝန်တားဆေးအနေနဲ့ နေ့စဉ်သုံးလို့ရတယ်', fact: 'အရေးပေါ်သားဆက်ခြားဆေးသည် ပုံမှန်သားဆက်ခြားနည်းအတွက် မဟုတ်ဘဲ အရေးပေါ်အခြေအနေအတွက်သာဖြစ်ပြီး တစ်လလျှင် တစ်ကြိမ်ထက်မသုံးသင့်ပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['emergency'], keyword: 'ကိုယ်ဝန်ဖျက်', topics: ['emergency_use', 'pregnancy'], myth: 'အရေးပေါ်သားဆက်ခြားဆေးက ကိုယ်ဝန်ကိုဖျက်ချပေးတယ်', fact: 'အရေးပေါ်သားဆက်ခြားဆေးသည် ကိုယ်ဝန်ကိုဖျက်ချခြင်းမဟုတ်ဘဲ မျိုးဥမကြွေခင် (သို့) မျိုးအောင်ခြင်းမတိုင်မီ အလုပ်လုပ်ပြီး ကိုယ်ဝန်ကိုကြိုတင်ကာကွယ်ပေးပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['emergency'], keyword: 'ကိုယ်ဝန်ဆောင်', topics: ['emergency_use'], myth: 'အရေးပေါ်သားဆက်ခြားဆေးမအောင်မြင်ဘဲ ကိုယ်ဝန်ရှိလာရင် ကလေးမှာ ချို့ယွင်းချက်ဖြစ်စေတယ်', fact: 'လေ့လာမှုများအရ အရေးပေါ်သားဆက်ခြားဆေးသုံးစွဲပြီးနောက် ကိုယ်ဝန်ရှိလာပါက မွေးရာပါချို့ယွင်းချက်ဖြစ်နိုင်ခြေ မြင့်မားခြင်းမရှိပါ။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['iud_copper'], keyword: 'သားအိမ်ပိုး', topics: ['iud', 'infection'], myth: 'ကြေးနီ IUD ကြောင့် သားအိမ်ပိုးဝင်ပြီး မြုံသွားမယ်', fact: 'ကြေးနီ IUD ထည့်သွင်းခြင်းသည် ရေရှည်တွင် PID (တင်ပါးဆုံတွင်းရောင်ရမ်းခြင်း) ဖြစ်နိုင်ခြေကို မမြင့်မားစေပါ။ ထည့်သွင်းပြီး ပထမ ၂၀ ရက်အတွင်းသာ အနည်းငယ်မြင့်မားနိုင်ပြီး ယင်းနောက်တွင် သာမန်လူများနှင့် အတူတူဖြစ်ပါသည်။', source: 'WHO Family Planning Handbook, 2022' },
  { methods: ['iud_copper'], keyword: 'ပျောက်', topics: ['iud_perforation'], myth: 'ကြေးနီ IUD က သားအိမ်ထဲမှာ ပျောက်သွားနိုင်တယ်', fact: 'ကြေးနီ IUD သည် သားအိမ်အတွင်းတွင်သာရှိပြီး ပျောက်ဆုံးသွားခြင်းမရှိပါ။ IUD ကြိုးကို မိန်းမကိုယ်အတွင်း လစဉ်စစ်ဆေးနိုင်ပြီး ကြိုးမခံစားရပါက ဆရာဝန်နှင့်ပြသရန် လိုအပ်ပါသည်။ သားအိမ်ဖောက်ခြင်း (perforation) သည် ၁၀၀၀ တွင် ၁ ဦးအောက်သာ ဖြစ်ပွားပါသည်။', source: 'WHO Family Planning Handbook, 2022' }
];

var topicRelations = {
  amenorrhea: ['amenorrhea', 'pregnancy'],
  bleeding: ['bleeding', 'pain'],
  pain: ['pain', 'bleeding'],
  headache: ['headache', 'nausea', 'mood'],
  nausea: ['nausea', 'pregnancy', 'headache'],
  mood: ['mood', 'pain'],
  weight_gain: ['weight_gain', 'mood'],
  pregnancy: ['pregnancy', 'amenorrhea', 'nausea'],
  menstrual_health: ['menstrual_health', 'bleeding', 'pain']
};

var topicMap = [
  { keywords: ['ရာသီမလာ', 'ရာသီပျက်', 'ရာသီနောက်ကျ', 'amenorrhea', 'period late', 'no period', 'missed period', 'period stop'], topic: 'amenorrhea' },
  { keywords: ['သွေး', 'ဆင်း', 'သွေးဆင်း', 'သွေးထွက်', 'spotting', 'bleeding', 'blood'], topic: 'bleeding' },
  { keywords: ['နာ', 'နာကျင်', 'ဗိုက်နာ', 'cramp', 'pain', 'ache', 'cramping'], topic: 'pain' },
  { keywords: ['ခေါင်းကိုက်', 'ခေါင်းရှောင်', 'headache', 'migraine'], topic: 'headache' },
  { keywords: ['အလေးချိန်', 'ဝ', 'ဆူ', 'weight', 'obese'], topic: 'weight_gain' },
  { keywords: ['ပျို့', 'အန်', 'nausea', 'vomit', 'nauseous'], topic: 'nausea' },
  { keywords: ['စိတ်', 'ဒေါသ', 'ဝမ်းနည်း', 'စိတ်ကျ', 'mood', 'depress', 'anxiety', 'emotion'], topic: 'mood' },
  { keywords: ['လိင်စိတ်', 'အာရုံ', 'libido', 'sex drive', 'desire'], topic: 'libido' },
  { keywords: ['ရာသီစက်ဝန်း', 'ရာသီအကြောင်း', 'ရာသီသွေး', 'ရာသီဆင်း'], topic: 'menstrual_health' },
  { keywords: ['ကိုယ်ဝန်', 'pregnancy', 'pregnant', 'ကိုယ်ဝန်ရှိ'], topic: 'pregnancy' },
  { keywords: ['သုံးချင်', 'ပြောင်းချင်', 'ရွေး', 'အကြံပြု', 'start', 'method', 'choose'], topic: 'method_selection' }
];

function detectTopics(text) {
  var lower = (text || '').toLowerCase();
  var topics = {};
  for (var i = 0; i < topicMap.length; i++) {
    var kws = topicMap[i].keywords;
    for (var j = 0; j < kws.length; j++) {
      if (lower.indexOf(kws[j]) !== -1) { topics[topicMap[i].topic] = true; break; }
    }
  }
  var enKeywords = extractEnglishKeywords(text);
  for (var k = 0; k < enKeywords.length; k++) {
    var ek = enKeywords[k];
    for (var m = 0; m < topicMap.length; m++) {
      var kwList = topicMap[m].keywords;
      for (var n = 0; n < kwList.length; n++) {
        if (ek.indexOf(kwList[n]) !== -1 || kwList[n].indexOf(ek) !== -1) { topics[topicMap[m].topic] = true; break; }
      }
    }
  }
  return Object.keys(topics);
}

function getRelevantMyths(symptom, topics, flow, method) {
  var lower = (symptom || '').toLowerCase();
  var enKeywords = extractEnglishKeywords(symptom);
  var scored = [];
  var seen = {};
  var contextThemes = {};
  for (var t = 0; t < topics.length; t++) {
    var related = topicRelations[topics[t]] || [topics[t]];
    for (var r = 0; r < related.length; r++) contextThemes[related[r]] = true;
  }
  var contextTopicList = Object.keys(contextThemes);
  var hasMethod = method && method !== 'none';
  for (var i = 0; i < myths.length; i++) {
    var m = myths[i];
    if (seen[m.keyword]) continue;
    seen[m.keyword] = true;
    var score = 0;
    if (lower.indexOf(m.keyword) !== -1) score += 2;
    for (var e = 0; e < enKeywords.length; e++) {
      if (m.keyword.indexOf(enKeywords[e]) !== -1 || enKeywords[e].indexOf(m.keyword) !== -1) { score += 2; break; }
    }
    for (var j = 0; j < topics.length; j++) {
      if (m.topics.indexOf(topics[j]) !== -1) { score += 1; break; }
    }
    for (var j2 = 0; j2 < contextTopicList.length; j2++) {
      if (m.topics.indexOf(contextTopicList[j2]) !== -1) { score += 1; break; }
    }
    if (flow === 'menstrual' && m.topics.indexOf('menstrual_health') !== -1) score += 3;
    if (hasMethod && m.methods && m.methods.indexOf(method) !== -1) score += 3;
    if (score > 0) scored.push({ myth: m, score: score });
  }
  scored.sort(function(a,b){ return b.score - a.score; });
  var result = [];
  var usedTopics = {};
  for (var s = 0; s < scored.length && result.length < 3; s++) {
    var candidate = scored[s];
    var hasNewTopic = false;
    for (var tp = 0; tp < candidate.myth.topics.length; tp++) {
      if (!usedTopics[candidate.myth.topics[tp]]) { hasNewTopic = true; break; }
    }
    if (candidate.score >= 2 || hasNewTopic || result.length < 2) {
      result.push(candidate.myth);
      for (var tp2 = 0; tp2 < candidate.myth.topics.length; tp2++) usedTopics[candidate.myth.topics[tp2]] = true;
    }
  }
  if (result.length < 3) {
    for (var s2 = 0; s2 < scored.length && result.length < 3; s2++) {
      if (result.indexOf(scored[s2].myth) === -1) result.push(scored[s2].myth);
    }
  }
  return result;
}

function renderMythFactCards(mythsToRender) {
  var container = document.getElementById('final-myths');
  if (!container || mythsToRender.length === 0) { container.innerHTML = ''; return; }
  var html = '';
  for (var i = 0; i < mythsToRender.length; i++) {
    var m = mythsToRender[i];
    html += '<div class="myth-fact-card"><div class="myth-part"><div class="myth-icon">✕</div><div class="myth-text"><strong>အယူမှား:</strong> ' + m.myth + '</div></div><div class="fact-part"><div class="fact-icon">✓</div><div class="fact-text"><strong>အမှန်တရား:</strong> ' + m.fact + '<br><small style="color:var(--text-light);font-style:italic;">— ' + m.source + '</small></div></div></div>';
  }
  container.innerHTML = html;
}

/* ---- Current state ---- */
var currentFlow = null; // 'menstrual' or 'contra'
var currentExportData = null;

/* ---- Navigation ---- */
function showScreen(screenId) {
  var all = document.querySelectorAll('#app > section');
  for (var i = 0; i < all.length; i++) all[i].classList.add('hidden');
  document.getElementById('layer-' + screenId).classList.remove('hidden');
  if (screenId === 'contra-methods') buildFPMethodsGrid();
  if (screenId === 'contra-symptoms') buildContraSymptomsList();
}

function showFinal(flow) {
  var sxText = currentExportData ? currentExportData.symptomText || '' : '';
  var topics = currentExportData && currentExportData.topics ? currentExportData.topics : [];
  var method = currentExportData ? currentExportData.contraceptive : '';
  var mythsToRender = getRelevantMyths(sxText, topics, flow, method);
  renderMythFactCards(mythsToRender);
  showScreen('final');
}

function backToResults() {
  if (currentFlow === 'menstrual') showScreen('menstrual-results');
  else showScreen('contra-results');
}

/* ---- UI Helpers ---- */
function toggleOpt(btn) {
  var target = document.getElementById(btn.getAttribute('data-target'));
  var group = btn.parentElement;
  var siblings = group.querySelectorAll('.btn-opt');
  for (var i = 0; i < siblings.length; i++) siblings[i].classList.remove('active');
  btn.classList.add('active');
  if (target) target.classList.toggle('hidden');
  /* Hide other sub-groups in same form-group */
  var allSubs = group.parentElement.querySelectorAll('.sub-group');
  for (var j = 0; j < allSubs.length; j++) {
    if (allSubs[j].id !== target.id) allSubs[j].classList.add('hidden');
  }
}

function pickOpt(btn, hiddenId) {
  var group = btn.parentElement;
  var siblings = group.querySelectorAll('.btn-opt');
  for (var i = 0; i < siblings.length; i++) siblings[i].classList.remove('active');
  btn.classList.add('active');
  document.getElementById(hiddenId).value = btn.getAttribute('data-value');
}

function updatePain(slider, labelId) {
  var val = parseInt(slider.value, 10);
  var lbl = document.getElementById(labelId || 'men-pain-value');
  var color = val <= 3 ? '#22A06B' : (val <= 6 ? '#F4B740' : '#D64550');
  var text = val <= 3 ? 'သက်သာ' : (val <= 6 ? 'အလယ်အလတ်' : 'ပြင်းထန်');
  lbl.textContent = text + ' (' + val + ')';
  lbl.style.color = color;
}

/* Set up mood toggles */
document.addEventListener('DOMContentLoaded', function() {
  function setupMoodGrid(id) {
    var grid = document.getElementById(id);
    if (grid) {
      grid.addEventListener('click', function(e) {
        var btn = e.target.closest('.mood-btn');
        if (btn) btn.classList.toggle('active');
      });
    }
  }
  setupMoodGrid('men-mood-grid');
  setupMoodGrid('con-mood-grid');
  setupMoodGrid('dash-mood-grid');
  setMaxDates();
});

function setMaxDates() {
  var today = new Date().toISOString().split('T')[0];
  var dates = ['men-lmp', 'con-lmp', 'dash-log-date'];
  for (var i = 0; i < dates.length; i++) {
    var el = document.getElementById(dates[i]);
    if (el) el.setAttribute('max', today);
  }
}

/* ---- Pregnancy Checklist ---- */
var pregAnswers = {};

function pregAnswer(q, val) {
  pregAnswers[q] = val;
  var btns = document.querySelectorAll('.preg-q[data-q="' + q + '"] .btn-opt');
  btns[0].className = 'btn-opt' + (val === true ? ' active-yes' : '');
  btns[1].className = 'btn-opt' + (val === false ? ' active-no' : '');
  var qEl = document.querySelector('.preg-q[data-q="' + q + '"]');
  if (qEl && val !== undefined) qEl.classList.add('active');
  document.getElementById('preg-check-btn').disabled = Object.keys(pregAnswers).length < 6;
}

function runPregCheck() {
  var anyYes = false;
  for (var k in pregAnswers) { if (pregAnswers[k] === true) { anyYes = true; break; } }
  var resultDiv = document.getElementById('preg-result');
  resultDiv.classList.remove('hidden');
  if (anyYes) {
    resultDiv.innerHTML = '<p class="msg-success"><span class="badge-green">ကိုယ်ဝန်မရှိနိုင်</span> သင်သည် WHO ကိုယ်ဝန်ကင်းလွတ်ခွင့်ဆိုင်ရာ စံသတ်မှတ်ချက်များနှင့် ကိုက်ညီပါသည်။ ရှေ့ဆက်ပြီး သားဆက်ခြားနည်းကို ရွေးချယ်နိုင်ပါသည်။ (WHO Family Planning Handbook)</p>';
  } else {
    resultDiv.innerHTML = '<p class="msg-error"><span class="badge-red">ကိုယ်ဝန်ရှိနိုင်သည်</span> သင်သည် WHO ကိုယ်ဝန်ကင်းလွတ်ခွင့်ဆိုင်ရာ စံသတ်မှတ်ချက်များနှင့် မကိုက်ညီပါ — သားဆက်ခြားနည်းမစတင်မီ ကိုယ်ဝန်စစ်ဆေးမှုခံယူရန် အကြံပြုပါသည်။ (WHO Family Planning Handbook)</p>';
  }
}

/* ---- Warning sign detection ---- */
function getPainManagementMsg(pain) {
  if (pain === 0) return [];
  var msgs = [];
  if (pain <= 3) {
    msgs.push({ type: 'msg-success', text: '<span class="badge-green">အကြံပြုချက်</span> သင့်နာကျင်မှုအဆင့် ' + pain + ' သည် သက်သာသောအဆင့်ဖြစ်ပါသည်။ ရေနွေးအိတ်ကပ်ခြင်း၊ အနားယူခြင်းနှင့် ညင်သာစွာလေ့ကျင့်ခန်းပြုလုပ်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။ လိုအပ်ပါက Ibuprofen (သို့) Paracetamol သောက်နိုင်ပါသည်။' });
  } else if (pain <= 6) {
    msgs.push({ type: 'msg-warning', text: '<span class="badge-yellow">အကြံပြုချက်</span> သင့်နာကျင်မှုအဆင့် ' + pain + ' သည် အလယ်အလတ်အဆင့်ဖြစ်ပါသည်။ Ibuprofen 400mg (သို့) Naproxen 250mg ကို အစာနှင့်တွဲသောက်ခြင်း၊ ရေနွေးအိတ်ကပ်ခြင်း၊ အနားယူခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။ ၃ ရက်အတွင်း မသက်သာပါက ဆရာဝန်နှင့်ပြသရန် အကြံပြုပါသည်။' });
  } else if (pain <= 8) {
    msgs.push({ type: 'msg-error', text: '<span class="badge-red">အကြံပြုချက်</span> သင့်နာကျင်မှုအဆင့် ' + pain + ' သည် ပြင်းထန်သောအဆင့်ဖြစ်ပါသည်။ ဆရာဝန်နှင့်ပြသရန် လိုအပ်ပြီး ပိုမိုအားကောင်းသော အကိုက်အခဲပျောက်ဆေး (သို့) သားအိမ်လှုပ်ရှားမှုလျော့ကျစေသောဆေးများ လိုအပ်နိုင်ပါသည်။ ဤအဆင့်နာကျင်မှုကို ပုံမှန်ဟုမမှတ်ယူသင့်ပါ။' });
  } else {
    msgs.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> သင့်နာကျင်မှုအဆင့် ' + pain + ' သည် အလွန်ပြင်းထန်ပါသည်။ ချက်ချင်းဆေးကုသမှုခံယူရန် လိုအပ်ပါသည်။ ဤအဆင့်နာကျင်မှုသည် သာမန်ရာသီနာကျင်ခြင်းမဟုတ်ဘဲ အခြားသောရောဂါလက္ခဏာတစ်ခုခုကို ညွှန်ပြနေနိုင်ပါသည်။' });
  }
  return msgs;
}

function detectMenstrualWarnings(symptoms, pain, flow, timing, cont) {
  var warns = [];
  var sx = symptoms || [];
  if (sx.indexOf('chills') !== -1) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ချမ်းတုန်ခြင်းသည် ရောဂါပိုးဝင်ခြင်း၏ လက္ခဏာဖြစ်နိုင်၍ ချက်ချင်းဆရာဝန်နှင့်ပြသပါ။' });
  if (sx.indexOf('pain_urine') !== -1) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ဆီးသွားနာခြင်းသည် ဆီးလမ်းကြောင်းပိုးဝင်ခြင်း၏ လက္ခဏာဖြစ်နိုင်၍ ဆရာဝန်နှင့်ပြသပါ။' });
  if (sx.indexOf('pain_bowels') !== -1 && sx.indexOf('abdominal_pain') !== -1) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ဗိုက်နာခြင်းနှင့် ဝမ်းသွားနာခြင်းသည် တင်ပါးဆုံတွင်းရောင်ရောဂါ (PID) လက္ခဏာဖြစ်နိုင်၍ ချက်ချင်းဆေးရုံပြသပါ။' });
  if (pain >= 7) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ပြင်းထန်သောနာကျင်မှုအဆင့် ' + pain + ' ဖြစ်၍ ချက်ချင်းဆေးကုသမှုခံယူရန် လိုအပ်ပါသည်။' });
  if (flow === 'heavy' && sx.indexOf('chills') !== -1) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> သွေးအလွန်များခြင်းနှင့် ချမ်းတုန်ခြင်းသည် ပြင်းထန်သောရောဂါပိုးဝင်ခြင်း၏ လက္ခဏာဖြစ်နိုင်၍ ချက်ချင်းဆေးရုံပြသပါ။' });
  if (timing === 'late' && sx.indexOf('nausea') !== -1) warns.push({ type: 'msg-warning', text: '<span class="badge-yellow">သတိထားရန်</span> ရာသီနောက်ကျခြင်းနှင့် ပျို့အန်ခြင်းသည် ကိုယ်ဝန်လက္ခဏာဖြစ်နိုင်၍ ကိုယ်ဝန်စစ်ဆေးပါ။' });
  return warns;
}

function detectContraWarnings(symptoms, pain, cont) {
  var warns = [];
  var sx = symptoms || [];
  if (pain >= 7) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ပြင်းထန်သောနာကျင်မှုအဆင့် ' + pain + ' ဖြစ်၍ ချက်ချင်းဆေးကုသမှုခံယူရန် လိုအပ်ပါသည်။' });
  if ((cont === 'iud_copper' || cont === 'iud_hormonal') && sx.indexOf('ဗိုက်နာခြင်း') !== -1 && pain >= 5) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> IUD ထည့်ထားစဉ် ပြင်းထန်စွာဗိုက်နာခြင်းသည် သားအိမ်ဖောက်ခြင်း (သို့) တင်ပါးဆုံတွင်းရောင်ရောဂါ (PID) လက္ခဏာဖြစ်နိုင်၍ ချက်ချင်းဆေးရုံပြသပါ။' });
  if ((cont === 'oral' || cont === 'patch' || cont === 'vaginal_ring') && sx.indexOf('ခေါင်းကိုက်ခြင်း') !== -1 && pain >= 6) warns.push({ type: 'msg-error', text: '<span class="badge-red">အရေးပေါ်</span> ပြင်းထန်စွာခေါင်းကိုက်ခြင်းသည် Migraine with aura ၏ လက္ခဏာဖြစ်နိုင်၍ အက်စထရိုဂျင်ပါသောနည်းများ (COC/Patch/Ring) ကို ချက်ချင်းရပ်ပြီး ဆရာဝန်နှင့်ပြသပါ။' });
  if (sx.indexOf('ရာသီသွေးများခြင်း') !== -1 && pain >= 5) warns.push({ type: 'msg-warning', text: '<span class="badge-yellow">သတိထားရန်</span> သွေးအလွန်များခြင်းနှင့် နာကျင်ခြင်းသည် သွေးအားနည်းရောဂါဖြစ်စေနိုင်၍ ဆရာဝန်နှင့်ပြသပါ။' });
  if (sx.indexOf('သွေးဆင်းချိန်ကြာခြင်း') !== -1) warns.push({ type: 'msg-warning', text: '<span class="badge-yellow">သတိထားရန်</span> သွေးဆင်းချိန်ကြာမြင့်ခြင်းသည် ပုံမှန်မဟုတ်ပါ — ဆရာဝန်နှင့်ပြသပါ။' });
  if (cont === 'condom' && sx.indexOf('စုတ်ပြဲခြင်း') !== -1) warns.push({ type: 'msg-warning', text: '<span class="badge-yellow">သတိထားရန်</span> ကွန်ဒုံးစုတ်ပြဲပါက အရေးပေါ်သားဆက်ခြားဆေးကို တတ်နိုင်သမျှမြန်မြန်သောက်ပါ။' });
  return warns;
}

/* ============================================================
   MENSTRUAL HEALTH FLOW
   ============================================================ */

function getMenstrualInput() {
  var lmp = document.getElementById('men-lmp').value;
  var contBtn = document.querySelector('#men-cont-yes + .sub-group') || document.getElementById('men-cont-yes');
  var takingCont = document.querySelector('#menstrual-input .btn-opt.active');
  var contraceptive = '';
  if (takingCont && takingCont.getAttribute('data-target') === 'men-cont-yes') {
    contraceptive = document.getElementById('men-contraceptive').value;
  }
  return { lmp: lmp, contraceptive: contraceptive };
}

function getMenstrualDetails() {
  var timing = document.getElementById('men-timing').value;
  var flow = document.getElementById('men-flow').value;
  var symptoms = [];
  var checks = document.querySelectorAll('.men-symptom:checked');
  for (var i = 0; i < checks.length; i++) symptoms.push(checks[i].value);
  var pain = parseInt(document.getElementById('men-pain').value, 10);
  var moods = [];
  var moodBtns = document.querySelectorAll('#men-mood-grid .mood-btn.active');
  for (var j = 0; j < moodBtns.length; j++) moods.push(moodBtns[j].getAttribute('data-mood'));
  return { timing: timing, flow: flow, symptoms: symptoms, pain: pain, moods: moods };
}

function runMenstrualValidation() {
  var input = getMenstrualInput();
  var details = getMenstrualDetails();

  if (!input.lmp) { alert('နောက်ဆုံး ရာသီလာသည့်ရက် ထည့်ပါ။'); return; }
  if (!details.timing) { alert('ရာသီလာချိန် ရွေးပါ။'); return; }
  if (!details.flow) { alert('သွေးဆင်းပမာဏ ရွေးပါ။'); return; }

  currentFlow = 'menstrual';
  var days = Math.floor((new Date() - new Date(input.lmp)) / 86400000);
  var hasCont = input.contraceptive && input.contraceptive !== '';
  var cont = hasCont ? input.contraceptive : 'none';

  var msgs = [];
  var symptomText = details.symptoms.join(' ') + ' ' + details.moods.join(' ');
  var topics = detectTopics(symptomText);

  /* 1 — Menstrual validation with color grading */
  var timingGrade = 'green';
  var timingMsg = 'ရာသီလာချိန် မှန်ကန်ပါသည်။';
  if (details.timing === 'late') { timingGrade = 'red'; timingMsg = 'ရာသီနောက်ကျနေပါသည် — ကိုယ်ဝန်စစ်ဆေးရန် သို့မဟုတ် ဆရာဝန်နှင့်ပြသရန် အကြံပြုပါသည်။'; }
  else if (details.timing === 'early') { timingGrade = 'yellow'; timingMsg = 'ရာသီစောနေပါသည် — စိတ်ဖိစီးမှု သို့မဟုတ် ဟော်မုန်းပြောင်းလဲမှုကြောင့်ဖြစ်နိုင်ပါသည်။'; }
  msgs.push({ type: 'msg-' + (timingGrade === 'red' ? 'error' : timingGrade === 'yellow' ? 'warning' : 'success'), text: '<span class="badge-' + timingGrade + '">' + (timingGrade === 'red' ? 'သတိထားရန်' : timingGrade === 'yellow' ? 'စောင့်ကြည့်ရန်' : 'ပုံမှန်') + '</span> ' + timingMsg });

  /* 2 — Flow validation */
  var flowGrade = 'green';
  var flowMsg = 'သွေးဆင်းပမာဏ ပုံမှန်ဖြစ်ပါသည်။';
  if (details.flow === 'heavy') { flowGrade = 'red'; flowMsg = 'သွေးအလွန်များခြင်းသည် သွေးအားနည်းခြင်းဖြစ်စေနိုင်ပါသည် — ဆရာဝန်နှင့်ပြသပါ။'; }
  else if (details.flow === 'light') { flowGrade = 'yellow'; flowMsg = 'သွေးဆင်းနည်းခြင်းသည် ဟော်မုန်းသားဆက်ခြားနည်းသုံးစွဲခြင်းကြောင့်ဖြစ်နိုင်ပါသည်။'; }
  msgs.push({ type: 'msg-' + (flowGrade === 'red' ? 'error' : flowGrade === 'yellow' ? 'warning' : 'success'), text: '<span class="badge-' + flowGrade + '">' + (flowGrade === 'red' ? 'သတိထားရန်' : flowGrade === 'yellow' ? 'စောင့်ကြည့်ရန်' : 'ပုံမှန်') + '</span> ' + flowMsg });

  /* 3 — Pain validation */
  var painGrade = details.pain <= 3 ? 'green' : (details.pain <= 6 ? 'yellow' : 'red');
  var painMsg = details.pain <= 3 ? 'နာကျင်မှုအဆင့် ' + details.pain + ' — ပုံမှန်ဖြစ်ပြီး အနားယူခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' : (details.pain <= 6 ? 'နာကျင်မှုအဆင့် ' + details.pain + ' — Ibuprofen/Naproxen သောက်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' : 'နာကျင်မှုအဆင့် ' + details.pain + ' — ပြင်းထန်သောနာကျင်မှုဖြစ်၍ ဆရာဝန်နှင့်ပြသရန် အကြံပြုပါသည်။');
  msgs.push({ type: 'msg-' + (painGrade === 'red' ? 'error' : painGrade === 'yellow' ? 'warning' : 'success'), text: '<span class="badge-' + painGrade + '">' + (painGrade === 'red' ? 'သတိထားရန်' : painGrade === 'yellow' ? 'စောင့်ကြည့်ရန်' : 'ပုံမှန်') + '</span> ' + painMsg });
  var painMgmt = getPainManagementMsg(details.pain);
  for (var pm = 0; pm < painMgmt.length; pm++) msgs.push(painMgmt[pm]);

  /* 4 — Warning sign detection */
  var warningMsgs = detectMenstrualWarnings(details.symptoms, details.pain, details.flow, details.timing, cont);
  for (var wi = 0; wi < warningMsgs.length; wi++) msgs.push(warningMsgs[wi]);

  /* 5 — Individual symptom & mood coverage */
  var coveredSx = {};
  for (var si = 0; si < msgs.length; si++) coveredSx[msgs[si].text] = true;
  var sxList = [
    { key: 'back_pain', msg: 'ခါးနာခြင်းသည် ရာသီလာချိန်တွင် အဖြစ်များသော လက္ခဏာဖြစ်ပြီး အနားယူခြင်း၊ အပူအိတ်ကပ်ခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' },
    { key: 'breast_pain', msg: 'ရင်သားတင်းနာခြင်းသည် ဟော်မုန်းပြောင်းလဲမှုကြောင့်ဖြစ်ပြီး ရာသီမလာမီ ရက်များတွင် အဖြစ်များပါသည်။' },
    { key: 'fatigue', msg: 'ပင်ပန်းနွမ်းနယ်ခြင်းသည် ရာသီလာချိန်တွင် အဖြစ်များပြီး သံဓါတ်အားနည်းခြင်းကြောင့်လည်းဖြစ်နိုင်ပါသည်။' },
    { key: 'vaginal_dryness', msg: 'မိန်းမကိုယ်ခြောက်သွေ့ခြင်းသည် ဟော်မုန်းပြောင်းလဲမှု (သို့) သားဆက်ခြားနည်းများကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'vagina_itch', msg: 'မိန်းမကိုယ်ယားယံခြင်းသည် မှိုပိုးဝင်ခြင်း (သို့) ဓါတ်မတည့်ခြင်းကြောင့်ဖြစ်နိုင်ပါသည်။' }
  ];
  for (var si = 0; si < sxList.length; si++) {
    if (details.symptoms.indexOf(sxList[si].key) !== -1 && !coveredSx[sxList[si].msg]) {
      msgs.push({ type: 'msg-info', text: '<span class="badge-green">အချက်အလက်</span> ' + sxList[si].msg });
      coveredSx[sxList[si].msg] = true;
    }
  }
  var moodList = [
    { key: 'depressed', msg: 'စိတ်ကျခြင်းသည် ရာသီမလာမီ စိတ်ခံစားချက်ပြောင်းလဲမှု၏ အဖြစ်များသော လက္ခဏာဖြစ်ပါသည်။' },
    { key: 'emotional', msg: 'စိတ်ခံစားလွယ်ခြင်းသည် ဟော်မုန်းအတက်အကျကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'tired', msg: 'ပင်ပန်းခြင်းသည် ရာသီလာချိန်နှင့် သွေးအားနည်းခြင်းတို့ကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'happy', msg: 'ပျော်ရွှင်ခြင်းသည် ပုံမှန်စိတ်ခံစားချက်ဖြစ်ပြီး ရာသီသက်ရောက်မှုမရှိပါ။' },
    { key: 'sad', msg: 'ဝမ်းနည်းခြင်းသည် စိတ်ဖိစီးမှုနှင့် ဟော်မုန်းပြောင်းလဲမှုကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'stressed', msg: 'စိတ်ဖိစီးခြင်းသည် ရာသီစက်ဝန်းကိုလည်း ထိခိုက်စေနိုင်ပါသည်။' },
    { key: 'angry', msg: 'ဒေါသထွက်ခြင်းသည် ရာသီမလာမီ စိတ်ခံစားချက်ပြောင်းလဲမှု၏ တစ်စိတ်တစ်ပိုင်းဖြစ်နိုင်ပါသည်။' },
    { key: 'overwhelmed', msg: 'လွှမ်းမိုးခံရခြင်းသည် ဟော်မုန်းပြောင်းလဲမှုနှင့် စိတ်ဖိစီးမှုတို့ကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'excited', msg: 'စိတ်လှုပ်ရှားခြင်းသည် ပုံမှန်စိတ်ခံစားချက်ဖြစ်ပါသည်။' },
    { key: 'grumpy', msg: 'စိတ်ဆိုးလွယ်ခြင်းသည် ရာသီမလာမီ ရက်များတွင် အဖြစ်များသော လက္ခဏာဖြစ်ပါသည်။' },
    { key: 'lonely', msg: 'အထီးကျန်ခြင်းသည် စိတ်ခံစားချက်ပြောင်းလဲမှု၏ တစ်စိတ်တစ်ပိုင်းဖြစ်နိုင်ပါသည်။' },
    { key: 'worried', msg: 'စိုးရိမ်ခြင်းသည် ရာသီမလာမီ စိုးရိမ်စိတ်လွန်ကဲမှု၏ လက္ခဏာဖြစ်နိုင်ပါသည်။' }
  ];
  for (var mi = 0; mi < moodList.length; mi++) {
    if (details.moods.indexOf(moodList[mi].key) !== -1 && !coveredSx[moodList[mi].msg]) {
      msgs.push({ type: 'msg-info', text: '<span class="badge-green">အချက်အလက်</span> ' + moodList[mi].msg });
      coveredSx[moodList[mi].msg] = true;
    }
  }

  /* Add guideline-based recommendations */
  var recs = [];
  for (var ti = 0; ti < topics.length; ti++) {
    var t = topics[ti];
    if (guidelines[t]) {
      var gRecs = guidelines[t](30, days, cont, false, -1);
      for (var r = 0; r < gRecs.length; r++) recs.push(gRecs[r]);
    }
  }

  var outputDiv = document.getElementById('men-result-output');
  outputDiv.innerHTML = msgs.map(function(m) { return '<p class="' + m.type + '">' + m.text + '</p>'; }).join('');

  var recDiv = document.getElementById('men-rec-output');
  var refHtml = '<p class="msg-info" style="font-size:0.82rem;">ဤအချက်အလက်များသည် WHO/UNICEF လမ်းညွှန်ချက်များကို အခြေခံထားသော ပညာပေးအချက်အလက်များသာဖြစ်ပါသည်။ (WHO Family Planning Handbook)</p>';
  recDiv.innerHTML = recs.length ? '<h3 style="font-size:1rem;margin-bottom:0.5rem;color:var(--primary-dark);">အကြံပြုချက်များ</h3>' + recs.map(function(m) { return '<p class="' + m.type + '">' + m.text + '</p>'; }).join('') + refHtml : refHtml;

  currentExportData = { flow: 'menstrual', lmp: input.lmp, contraceptive: cont, timing: details.timing, flowAmount: details.flow, symptoms: details.symptoms, pain: details.pain, moods: details.moods, msgs: msgs, recs: recs, topics: topics, symptomText: symptomText };
  showScreen('menstrual-results');
}

/* ============================================================
   CONTRACEPTION FLOW
   ============================================================ */

var fpMethods = [
  { id: 'oral', label: 'ပါးစပ်သောက်ဆေး (COC/POP)', faq: [
    { q: 'ဘယ်လိုသောက်ရမလဲ?', a: 'COC: ၂၁ ရက်ဆက်တိုက်သောက်ပြီး ၇ ရက်နားပါ (သို့) ၂၈ ရက်ဆက်တိုက်သောက်ပါ။ POP: နေ့စဉ်တစ်ချိန်တည်း နားမနားဘဲ သောက်ရပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'ခေါင်းကိုက်ခြင်း၊ ပျို့အန်ခြင်း၊ ရင်သားတင်းခြင်း၊ သွေးအနည်းငယ်ဆင်းခြင်းတို့ ဖြစ်နိုင်ပြီး ၃ လအတွင်း ပြေလည်တတ်ပါသည်။' },
    { q: 'ကိုယ်ဝန်ရနိုင်ခြေ ဘယ်လောက်လဲ?', a: 'စနစ်တကျသောက်ပါက ၉၉% ထိရောက်ပါသည်။' },
    { q: 'ဆေးကို ခဏနားသင့်သလား?', a: 'မနားသင့်ပါ။ ခဏနားခြင်းက ကိုယ်ဝန်မလိုချင်ဘဲ ရနိုင်စေပါသည်။ COC ကို နှစ်ရှည်လများ ဆက်သောက်နိုင်ပါသည်။' },
    { q: 'ဆေးရပ်ပြီးရင် ကိုယ်ဝန်ဘယ်လောက်ကြာရင်ရနိုင်လဲ?', a: 'ဆေးရပ်ပြီး ပုံမှန်အတိုင်း ကိုယ်ဝန်ရနိုင်ပါသည်။ COC က မျိုးပွားနိုင်စွမ်းကို မနှောင့်နှေးစေပါ။' },
    { q: 'COC က ကိုယ်ဝန်ပျက်စေသလား?', a: 'မပျက်စေပါ။ COC က ရှိပြီးသားကိုယ်ဝန်ကို မထိခိုက်စေပါ။ ကိုယ်ဝန်ဖျက်ချဆေးမဟုတ်ပါ။' },
    { q: 'COC က မွေးရာပါချို့ယွင်းချက်ဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ COC သောက်နေစဉ် ကိုယ်ဝန်ရှိသွားလျှင်လည်း ကလေးကို အန္တရာယ်မရှိပါ။' },
    { q: 'COC က ကိုယ်အလေးချိန်ပြောင်းလဲစေသလား?', a: 'များသောအားဖြင့် မပြောင်းလဲစေပါ။ လေ့လာမှုများအရ COC က ပျမ်းမျှကိုယ်အလေးချိန်ကို မထိခိုက်စေပါ။' },
    { q: 'COC က စိတ်ခံစားချက် (သို့) လိင်စိတ်ကို ကျဆင်းစေသလား?', a: 'များသောအားဖြင့် မကျဆင်းစေပါ။ အမျိုးသမီးအများစုမှာ ပြောင်းလဲမှုမရှိဘဲ အချို့မှာ ပိုကောင်းလာတတ်ပါသည်။' },
    { q: 'ဆေးသောက်ဖို့ တင်ပါးဆုံစစ်ဆေးမှုခံယူဖို့လိုသလား?', a: 'မလိုပါ။ ကိုယ်ဝန်ရှိမရှိ မေးခွန်းများဖြင့် သေချာစစ်ဆေးနိုင်ပါသည်။' },
    { q: 'သွေးပြန်ကြောကျယ်ရှိရင် COC သုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ သွေးပြန်ကြောကျယ်ရောဂါသည် အန္တရာယ်မရှိဘဲ သွေးခဲခြင်းမဟုတ်ပါ။' },
    { q: 'ဆေးလိပ်သောက်ရင် COC သုံးနိုင်သလား?', a: 'အသက် ၃၅ နှစ်အောက်ဆိုလျှင် သုံးနိုင်ပါသည်။ ၃၅ နှစ်အထက်နှင့် ဆေးလိပ်သောက်ပါက Estrogen မပါသောနည်းကို ရွေးချယ်သင့်ပါသည်။' },
    { q: 'တစ်နေ့တည်းအချိန်တစ်ခုတည်းသောက်ဖို့လိုသလား?', a: 'COC အတွက် မလိုအပ်သော်လည်း မှတ်မိလွယ်စေရန် တစ်ချိန်တည်းသောက်ခြင်းက ပိုကောင်းပါသည်။ POP အတွက်မူ အချိန်မှန်သောက်ရန် အရေးကြီးပါသည်။' },
    { q: 'သွေးပေါင်ချိန်တိုင်းဖို့လိုသလား?', a: 'ဟော်မုန်းနည်းများမသုံးမီ သွေးပေါင်ချိန်တိုင်းခြင်းက ကောင်းသော်လည်း မတိုင်းနိုင်လျှင် ဆေးကို မငြင်းပယ်သင့်ပါ။' }
  ]},
  { id: 'injectable', label: 'ထိုးဆေး (DMPA/NET-EN)', faq: [
    { q: 'ဘယ်နှစ်ကြိမ်ထိုးရမလဲ?', a: 'DMPA ကို ၃ လတစ်ကြိမ် (၁၃ ပတ်)၊ NET-EN ကို ၂ လတစ်ကြိမ် (၈ ပတ်) ထိုးရပါသည်။' },
    { q: 'ထိုးဆေးရပ်ပြီးရင် ကိုယ်ဝန်ဘယ်လောက်ကြာရင်ရနိုင်လဲ?', a: 'DMPA: ပျမ်းမျှ ၁၀ လ။ NET-EN: ပျမ်းမျှ ၆ လ။ ၁၂ လအထိ မရသေးလျှင် စိုးရိမ်စရာမလိုပါ။' },
    { q: 'ကိုယ်အလေးချိန်တက်စေသလား?', a: 'DMPA သုံးစွဲသူများတွင် တစ်နှစ်ကို ပျမ်းမျှ ၁-၂ ကီလိုဂရမ် တက်နိုင်ပါသည်။ အာရှအမျိုးသမီးများတွင် သိသိသာသာမတက်တတ်ပါ။' },
    { q: 'ထိုးဆေးက ကိုယ်ဝန်ပျက်စေသလား?', a: 'မပျက်စေပါ။ ရှိပြီးသားကိုယ်ဝန်ကို မထိခိုက်စေပါ။ ကိုယ်ဝန်ဖျက်ချရန် မသုံးသင့်ပါ။' },
    { q: 'ထိုးဆေးက မျိုးမပွားနိုင်ခြင်းဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ ဆေးရပ်ပြီးနောက် သားဆက်ခြားနိုင်စွမ်းပြန်ရရန် နှောင့်နှေးတတ်သော်လည်း အချိန်တန်လျှင် ပုံမှန်အတိုင်း ကိုယ်ဝန်ရနိုင်ပါသည်။' },
    { q: 'ရာသီမလာတော့ပါက အန္တရာယ်ရှိသလား?', a: 'အန္တရာယ်မရှိပါ။ ကိုယ်ဝန်ဆောင်စဉ်လိုပင် သွေးများစုမနေပါ။ သွေးအားနည်းရောဂါကိုပါ ကာကွယ်ပေးပါသည်။' },
    { q: 'လစဉ်ထိုးဆေး (CIC) နဲ့ ဘာကွာသလဲ?', a: 'CIC မှာ Estrogen ပါသောကြောင့် ရာသီစက်ဝန်းပိုမှန်တတ်ပြီး သွေးဆင်းနည်းပါသည်။ CIC ကို ၁ လတစ်ကြိမ်ထိုးရပါသည်။' },
    { q: 'ရာသီပြန်လာချိန်မှာ သားဥကြွေပြီးသားဖြစ်နိုင်သလား?', a: 'ဟုတ်ပါသည်။ ရာသီမပြန်မီ သားဥကြွေနိုင်ပါသည်။ ကိုယ်ဝန်မလိုချင်ပါက အခြားနည်းတစ်ခုကို ကြိုတင်ပြောင်းသင့်ပါသည်။' },
    { q: 'ထိုးရက်နောက်ကျရင် ဘာလုပ်ရမလဲ?', a: 'DMPA: ၄ ပတ်အထိ နောက်ကျလျှင် ပြန်ထိုးနိုင်ပါသည်။ NET-EN: ၂ ပတ်အထိ နောက်ကျလျှင် ပြန်ထိုးနိုင်ပါသည်။ ပိုနောက်ကျပါက ကိုယ်ဝန်ရှိမရှိ စစ်ဆေးပြီးမှထိုးပါ။' },
    { q: 'ထိုးဆေးက လိင်မှတဆင့်ကူးစက်ရောဂါများကိုကာကွယ်ပေးသလား?', a: 'မကာကွယ်ပေးပါ။ ကွန်ဒုံးကိုပါ တွဲသုံးရန် လိုအပ်ပါသည်။' },
    { q: 'နို့တိုက်မိခင်များ ထိုးဆေးသုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ ကလေးမွေးပြီးချင်း ချက်ချင်းစတင်နိုင်ပါသည်။ နို့ထွက်နှုန်းကို မထိခိုက်စေပါ။' }
  ]},
  { id: 'implant', label: 'လက်မောင်းထည့်ပစ္စည်း (Implant)', faq: [
    { q: 'ဘယ်လိုထည့်ရမလဲ?', a: 'လက်မောင်းအပေါ်ပိုင်း အရေပြားအောက်တွင် ထည့်သွင်းပြီး ၃-၅ နှစ်အထိ ကာကွယ်နိုင်ပါသည်။ သားဖွားဆရာဝန်မှ ထည့်သွင်းပေးရပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'ရာသီမမှန်ခြင်း၊ သွေးအနည်းငယ်ဆင်းခြင်းတို့ ဖြစ်နိုင်ပြီး ပထမနှစ်တွင် အဖြစ်များပါသည်။ ခေါင်းကိုက်ခြင်း၊ ဝက်ခြံထွက်ခြင်းလည်း ဖြစ်နိုင်ပါသည်။' },
    { q: 'ကိုယ်ဝန်ရနိုင်ခြေ ဘယ်လောက်လဲ?', a: 'အလွန်ထိရောက်ပါသည် — တစ်နှစ်လျှင် အမျိုးသမီး ၁၀၀၀ တွင် ၁ ဦးအောက်သာ ကိုယ်ဝန်ရပါသည်။' },
    { q: 'ထည့်ပစ္စည်းက လက်မောင်းထဲမှာ ပျောက်သွားနိုင်သလား?', a: 'ရှားပါသည်။ ထည့်ပြီး ၄ ပတ်အတွင်း ပြန်ထွက်လာတတ်ပြီး မကြာခဏဆိုသလို ထည့်သွင်းမှုမကောင်းခြင်းကြောင့်ဖြစ်ပါသည်။ ပြန်ထွက်လာပါက ဆေးခန်းပြပါ။' },
    { q: 'ထည့်ပစ္စည်းက သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ ဆန့်ကျင်ဘက်အနေနှင့် သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်နိုင်ခြေကို အလွန်လျှော့ချပေးပါသည်။' },
    { q: 'နို့တိုက်မိခင်များ ဘယ်အချိန်မှာစတင်ထည့်နိုင်သလဲ?', a: 'ကလေးမွေးပြီးချင်း ချက်ချင်း ထည့်နိုင်ပါသည်။ ၆ ပတ်စောင့်ရန် မလိုပါ (WHO ၂၀၁၅ လမ်းညွှန်)။' },
    { q: 'ကိုယ်အလေးချိန်များရင် ထိရောက်မှုလျော့သလား?', a: 'အချို့လေ့လာမှုများအရ ၈၀ ကီလိုဂရမ်အထက်တွင် ၄ နှစ်ကျော်လျှင် အနည်းငယ်လျော့နိုင်ပါသည်။ Implanon အတွက်မူ မတွေ့ရှိရပါ။' },
    { q: 'ထည့်ပစ္စည်းထည့်ဖို့ တင်ပါးဆုံစစ်ဆေးမှုလိုသလား?', a: 'မလိုပါ။ ကိုယ်ဝန်ရှိမရှိ မေးခွန်းများဖြင့် သေချာစစ်ဆေးနိုင်ပါသည်။' },
    { q: 'ဆယ်ကျော်သက်များ ထည့်ပစ္စည်းသုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ WHO MEC အရ အသက်အရွယ်သည် အတားအဆီးမဟုတ်ပါ။ အနာဂတ်မျိုးပွားနိုင်စွမ်းကို မထိခိုက်စေပါ။' },
    { q: 'ထည့်ပြီးချင်း အလုပ်လုပ်နိုင်သလား?', a: 'ထည့်ပြီးချင်း ပုံမှန်အတိုင်း အလုပ်လုပ်နိုင်ပါသည်။ ထည့်သည့်နေရာကို မတိုက်မိရန်နှင့် ရေမစိုရန်သာ သတိထားပါ။' }
  ]},
  { id: 'iud_copper', label: 'ကြေးနီထည့်ပစ္စည်း (Cu-IUD)', faq: [
    { q: 'ဘယ်လိုထည့်ရမလဲ?', a: 'သားအိမ်အတွင်း ထည့်သွင်းပြီး ၁၀-၁၂ နှစ်အထိ ကာကွယ်နိုင်ပါသည်။ သားဖွားဆရာဝန်မှသာ ထည့်သွင်းပေးရပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'ရာသီသွေးများခြင်း၊ ရာသီနာကျင်ခြင်းတို့ ဖြစ်နိုင်ပြီး ပထမ ၃-၆ လတွင် အဖြစ်များပါသည်။' },
    { q: 'တင်ပါးဆုံတွင်းရောင်ရောဂါ (PID) ဖြစ်စေသလား?', a: 'IUD ကိုယ်တိုင်က PID ကိုမဖြစ်စေပါ။ ဆီးပူညောင်းကျ/လိင်ကလာမီဒီယာရှိချိန်ထည့်လျှင် ဖြစ်နိုင်ခြေရှိပါသည်။ ထည့်သွင်းမှု ၆၆၆ ခုလျှင် ၁ ခုသာ ဖြစ်နိုင်ပါသည်။' },
    { q: 'ကလေးမဖွားရသေးသူများ IUD သုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ သို့သော် သားအိမ်သေးနိုင်သောကြောင့် ပြုတ်ကျနိုင်ခြေ အနည်းငယ်ပိုများပါသည်။' },
    { q: 'IUD က မျိုးမပွားနိုင်ခြင်းဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ IUD ဖြုတ်ပြီးပါက ပုံမှန်အတိုင်း ကိုယ်ဝန်ရနိုင်ပါသည်။' },
    { q: 'IUD က ခန္ဓာကိုယ်ထဲပျံ့သွားနိုင်သလား?', a: 'မပျံ့နိုင်ပါ။ IUD သည် သားအိမ်အတွင်း၌သာ ရှိပါသည်။ ရှားပါးစွာ သားအိမ်နံရံကိုဖောက်ထွက်နိုင်သော်လည်း အခြားကိုယ်အင်္ဂါများဆီ မရောက်ပါ။' },
    { q: 'IUD ကို ခဏနားဖို့လိုသလား?', a: 'မလိုပါ။ ဟောင်းသော IUD ကိုဖြုတ်ပြီး အသစ်ချက်ချင်းထည့်နိုင်ပါသည်။ ခဏနားပါက ကိုယ်ဝန်ရနိုင်ပါသည်။' },
    { q: 'IUD ထည့်ခါနီး ပဋိဇီဝဆေးတိုက်ဖို့လိုသလား?', a: 'များသောအားဖြင့် မလိုပါ။ လိင်မှတဆင့်ကူးစက်ရောဂါများသော ဒေသများတွင်သာ စဉ်းစားနိုင်ပါသည်။' },
    { q: 'IUD ကို ရာသီလာချိန်မှသာ ထည့်ရသလား?', a: 'မလိုပါ။ ကိုယ်ဝန်မရှိကြောင်း သေချာပါက ဘယ်အချိန်မဆို ထည့်နိုင်ပါသည်။ ရာသီလာချိန်က ကိုယ်ဝန်မရှိတာသေချာသောကြောင့် အဆင်ပြေပါသည်။' },
    { q: 'IUD က သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ ဆန့်ကျင်ဘက်အနေနှင့် သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်နိုင်ခြေကို အလွန်လျှော့ချပေးပါသည်။' },
    { q: 'လိင်မှတဆင့်ကူးစက်ရောဂါရှိလျှင် IUD ဖြုတ်ဖို့လိုသလား?', a: 'မလိုပါ။ IUD ရှိလျက်နှင့် ရောဂါပိုးအသစ်ကူးစက်ပါက ဖြုတ်ရန်မလိုဘဲ ဆေးကုသမှုခံယူနိုင်ပါသည်။' }
  ]},
  { id: 'iud_hormonal', label: 'ဟော်မုန်းထည့်ပစ္စည်း (LNG-IUD)', faq: [
    { q: 'ဘယ်လိုထည့်ရမလဲ?', a: 'သားအိမ်အတွင်း ထည့်သွင်းပြီး အမှတ်တံဆိပ်ပေါ်မူတည်၍ ၃-၇ နှစ်အထိ ကာကွယ်နိုင်ပါသည်။' },
    { q: 'ကြေးနီ IUD နဲ့ ဘာကွာသလဲ?', a: 'LNG-IUD က ပိုထိရောက်ပြီး သွေးဆင်းနည်းစေပါသည် (သို့) လုံးဝရပ်စေနိုင်ပါသည်။ ၃-၅ နှစ်သာခံပြီး စျေးပိုကြီးပါသည်။ ခေါင်းကိုက်ခြင်းကဲ့သို့ ဟော်မုန်းဘေးထွက်ဆိုးကျိုးများရှိနိုင်ပါသည်။' },
    { q: 'အခြားဟော်မုန်းနည်းများနဲ့ ဘာကွာသလဲ?', a: 'LNG-IUD က သားအိမ်အတွင်းသို့ တိုက်ရိုက်ဟော်မုန်းထုတ်လွှတ်သောကြောင့် သွေးထဲပါဝင်မှုနည်းပြီး ဘေးထွက်ဆိုးကျိုးနည်းပါသည်။' },
    { q: 'သားဆက်ခြားခြင်းအပြင် အခြားကောင်းကျိုးများရှိသလား?', a: 'ရာသီသွေးလွန်ခြင်းအတွက် ထိရောက်သော ကုသမှုဖြစ်ပါသည်။ သားအိမ်အလုံးနှင့် သွေးအားနည်းရောဂါအတွက်လည်း အထောက်အကူပြုပါသည်။' },
    { q: 'ကြေးနီ IUD ရဲ့ FAQ ကိုလည်းဖတ်ပါ', a: 'LNG-IUD နှင့် ကြေးနီ IUD နှစ်မျိုးစလုံးသည် အလွန်ထိရောက်ပြီး ဘေးကင်းပါသည်။ ကြေးနီ IUD ၏ မေးခွန်းများကိုလည်း ဖတ်ရှုနိုင်ပါသည်။' }
  ]},
  { id: 'condom', label: 'ကွန်ဒုံး', faq: [
    { q: 'ဘယ်လိုသုံးရမလဲ?', a: 'လိင်ဆက်ဆံခါနီးတွင် စိုက်ထည့်ခြင်းမပြုမီ ဝတ်ဆင်ရပါသည်။ စနစ်တကျသုံးပါက ၉၈% ထိရောက်ပါသည်။' },
    { q: 'HIV ကာကွယ်မှုဘယ်လောက်ထိရောက်သလဲ?', a: 'စနစ်တကျသုံးပါက HIV ကူးစက်မှုကို ၈၀-၉၅% ကာကွယ်နိုင်ပါသည်။ လိင်ဆက်ဆံတိုင်း သုံးရန်လိုအပ်ပါသည်။' },
    { q: 'ရံဖန်ရံခါသုံးရင် ကာကွယ်မှုရနိုင်သလား?', a: 'အကောင်းဆုံးကာကွယ်မှုအတွက် လိင်ဆက်ဆံတိုင်း သုံးရပါမည်။ ရံဖန်ရံခါသုံးလျှင် ကာကွယ်မှုအကန့်အသတ်ရှိပါသည်။' },
    { q: 'ကွန်ဒုံး မကြာခဏစုတ်ပြဲတတ်သလား?', a: 'မစုတ်ပြဲတတ်ပါ။ ပျမ်းမျှ ၂% သာ စုတ်ပြဲတတ်ပြီး အများစုမှာ မှားယွင်းစွာအသုံးပြုခြင်းကြောင့်ဖြစ်ပါသည်။' },
    { q: 'ကွန်ဒုံးစုတ်ပြဲ/ချော်ထွက်ရင် ဘာလုပ်ရမလဲ?', a: 'အရေးပေါ်သားဆက်ခြားဆေးကို တတ်နိုင်သမျှမြန်မြန်သောက်ပါ။ HIV ထိတွေ့မှုရှိပါက Post-Exposure Prophylaxis ရယူပါ။' },
    { q: 'ကွန်ဒုံး ၂ လုံးတပ်သင့်သလား?', a: 'မတပ်သင့်ပါ။ ၂ လုံးတပ်ခြင်းက ပွတ်တိုက်မှုကြောင့် စုတ်ပြဲနိုင်ခြေပိုများစေပါသည်။' },
    { q: 'ကွန်ဒုံးက လိင်အင်္ဂါမထောင်မတ်နိုင်ခြင်းဖြစ်စေသလား?', a: 'များသောအားဖြင့် မဖြစ်စေပါ။ အချို့အမျိုးသားများတွင် အာရုံခံစားမှုပျက်သွားသောကြောင့် ဖြစ်နိုင်သော်လည်း ချောဆီသုံးခြင်းဖြင့် သက်သာစေနိုင်ပါသည်။' },
    { q: 'ကွန်ဒုံးကို အလွယ်တကူမတွေ့နိုင်သောနေရာများမှာရလား?', a: 'ကွန်ဒုံးကို ဆေးဆိုင်၊ ဈေးဆိုင်၊ ကျန်းမာရေးဌာနများတွင် ဝယ်ယူရရှိနိုင်ပါသည်။ ကုန်ကျစရိတ်သက်သာပါသည်။' },
    { q: 'အိမ်ထောင်သည်များ ကွန်ဒုံးသုံးသင့်သလား?', a: 'သုံးသင့်ပါသည်။ ကမ္ဘာတစ်ဝှမ်းရှိ အိမ်ထောင်စုံတွဲများ ကိုယ်ဝန်ကာကွယ်ရန် ကွန်ဒုံးကိုအသုံးပြုကြပါသည်။' }
  ]},
  { id: 'patch', label: 'အရေပြားကပ်ဆေး (Patch)', faq: [
    { q: 'ဘယ်လိုသုံးရမလဲ?', a: 'တစ်ပတ်တစ်ကြိမ် အရေပြားပေါ်ကပ်ပြီး ၃ ပတ်ကပ်၊ ၁ ပတ်နားပါ။ COC ကဲ့သို့ တူညီသောဟော်မုန်းများပါဝင်ပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'အရေပြားယားယံခြင်း၊ ခေါင်းကိုက်ခြင်း၊ ပျို့အန်ခြင်းတို့ ဖြစ်နိုင်ပါသည်။ ထိရောက်မှုမှာ COC နှင့် အတူတူပင် မြင့်မားပါသည်။' },
    { q: 'COC ရဲ့ FAQ ကိုလည်းဖတ်ပါ', a: 'Patch သည် COC နှင့် တူညီသော ဟော်မုန်းများပါဝင်ပြီး အလားတူအကျိုးသက်ရောက်မှုရှိပါသည်။ COC ၏ FAQ များကိုလည်း ဖတ်ရှုနိုင်ပါသည်။' }
  ]},
  { id: 'vaginal_ring', label: 'မိန်းမကိုယ်ထည့်ကွင်း', faq: [
    { q: 'ဘယ်လိုသုံးရမလဲ?', a: 'ကွင်းကို မိန်းမကိုယ်အတွင်း ၃ ပတ်ထည့်ထားပြီး ၁ ပတ်ဖြုတ်ပါ။ COC ကဲ့သို့ တူညီသောဟော်မုန်းများပါဝင်ပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'မိန်းမကိုယ်ယားယံခြင်း၊ သွေးအနည်းငယ်ဆင်းခြင်း၊ ခေါင်းကိုက်ခြင်းတို့ ဖြစ်နိုင်ပါသည်။ ထိရောက်မှုမှာ အလွန်မြင့်မားပါသည်။' },
    { q: 'COC ရဲ့ FAQ ကိုလည်းဖတ်ပါ', a: 'Vaginal Ring သည် COC နှင့် တူညီသော ဟော်မုန်းများပါဝင်ပြီး အလားတူအကျိုးသက်ရောက်မှုရှိပါသည်။ COC ၏ FAQ များကိုလည်း ဖတ်ရှုနိုင်ပါသည်။' }
  ]},
  { id: 'emergency', label: 'အရေးပေါ်သားဆက်ခြားဆေး', faq: [
    { q: 'ဘယ်လိုသောက်ရမလဲ?', a: 'လိင်ဆက်ဆံပြီး ၇၂ နာရီ (UPA: ၁၂၀ နာရီ) အတွင်း သောက်ရပါသည်။ မြန်လေထိရောက်လေဖြစ်ပါသည်။' },
    { q: 'ဘယ်လိုအလုပ်လုပ်သလဲ?', a: 'မျိုးဥကြွေခြင်းကို တားဆီး (သို့) ၅-၇ ရက်နှောင့်နှေးစေပါသည်။ ထိုအချိန်တွင် သုက်ကောင်များသေဆုံးသွားပါသည်။' },
    { q: 'ဘေးထွက်ဆိုးကျိုးတွေက ဘာတွေလဲ?', a: 'ပျို့အန်ခြင်း၊ ခေါင်းကိုက်ခြင်း၊ ရာသီပြောင်းလဲခြင်းတို့ ဖြစ်နိုင်ပါသည်။ ပျို့ခြင်းများသောအားဖြင့် ၂၄ နာရီအတွင်းပြေလည်ပါသည်။' },
    { q: 'ရှိပြီးသားကိုယ်ဝန်ကို ထိခိုက်စေသလား?', a: 'မထိခိုက်စေပါ။ ကိုယ်ဝန်ရှိနေလျှင် ECP က အလုပ်မလုပ်ပါ။ သန္ဓေသားကိုလည်း အန္တရာယ်မရှိပါ။' },
    { q: 'ECP က ဘယ်လောက်ကြာအောင် ကာကွယ်ပေးသလဲ?', a: 'တစ်ကြိမ်သောက်ပြီးနောက် နောက်တစ်ကြိမ်လိင်ဆက်ဆံလျှင် ကိုယ်ဝန်ရနိုင်ပါသည်။ ချက်ချင်း အခြားသားဆက်ခြားနည်းကို စတင်ရပါမည်။' },
    { q: 'ECP ကို တစ်ကြိမ်ထက်ပိုသုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ လိုအပ်ပါက တစ်လတည်းမှာပင် ထပ်သောက်နိုင်ပါသည်။ မကြာခဏလိုအပ်ပါက ရေရှည်နည်းကို စဉ်းစားသင့်ပါသည်။' },
    { q: 'ECP ကို ပုံမှန်သားဆက်ခြားနည်းအဖြစ်သုံးနိုင်သလား?', a: 'သုံးနိုင်သော်လည်း အခြားနည်းများလောက် မထိရောက်ပါ။ ရေရှည်နည်းများက ပိုထိရောက်ပါသည်။' },
    { q: 'ECP က သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်စေသလား?', a: 'မဖြစ်စေပါ။ ECP က သားအိမ်တွင်းကိုယ်ဝန်ဖြစ်နိုင်ခြေကို မမြှင့်တင်ပါ။' },
    { q: 'ဟော်မုန်းနည်းများမသုံးနိုင်သူများ ECP သုံးနိုင်သလား?', a: 'သုံးနိုင်ပါသည်။ ECP သည် တစ်ကြိမ်တည်းသောက်ရသော ဆေးဖြစ်ပြီး ပမာဏအနည်းငယ်သာဖြစ်သောကြောင့် ဘေးကင်းပါသည်။' },
    { q: 'ECP ကို ကြိုတင်ထားရှိသင့်သလား?', a: 'သင့်ပါသည်။ ကြိုတင်ထားရှိပါက လိုအပ်ချိန်တွင် မြန်မြန်သောက်နိုင်ပြီး ထိရောက်မှုပိုများပါသည်။' }
  ]}
];

function buildFPMethodsGrid() {
  var grid = document.getElementById('fp-methods-grid');
  if (!grid || grid.children.length > 0) return;
  var html = '';
  for (var i = 0; i < fpMethods.length; i++) {
    html += '<button class="fp-btn" onclick="showFPFAQ(\'' + fpMethods[i].id + '\')">' + fpMethods[i].label + '</button>';
  }
  grid.innerHTML = html;
  document.getElementById('fp-faq').classList.add('hidden');
  document.getElementById('fp-faq').innerHTML = '';
}

function showFPFAQ(methodId) {
  var method = null;
  for (var i = 0; i < fpMethods.length; i++) {
    if (fpMethods[i].id === methodId) { method = fpMethods[i]; break; }
  }
  if (!method) return;

  var buttons = document.querySelectorAll('.fp-btn');
  for (var b = 0; b < buttons.length; b++) buttons[b].classList.remove('active');

  var activeBtn = null;
  var allBtns = document.querySelectorAll('#fp-methods-grid button');
  for (var ab = 0; ab < allBtns.length; ab++) {
    if (allBtns[ab].textContent.trim() === method.label) { activeBtn = allBtns[ab]; break; }
  }
  if (activeBtn) activeBtn.classList.add('active');

  var faqDiv = document.getElementById('fp-faq');
  var html = '<h3 style="font-size:1rem;color:var(--primary-dark);margin-bottom:0.5rem;">' + method.label + '</h3>';
  for (var f = 0; f < method.faq.length; f++) {
    html += '<div class="fp-faq-card"><div class="fp-faq-q" onclick="toggleFaq(this)"><span class="fp-faq-arrow">▶</span><h4>' + method.faq[f].q + '</h4></div><div class="fp-faq-a"><p>' + method.faq[f].a + '</p></div></div>';
  }
  faqDiv.innerHTML = html;
  faqDiv.classList.remove('hidden');
}

function toggleFaq(el) {
  var card = el.parentElement;
  var answer = card.querySelector('.fp-faq-a');
  var arrow = el.querySelector('.fp-faq-arrow');
  var isOpen = answer.classList.contains('open');
  answer.classList.toggle('open');
  arrow.textContent = isOpen ? '▶' : '▼';
}

/* Method-specific combined assessment linking method + sexual activity + delay */
function getContraCombinedMessages(cont, days) {
  var msgs = [];
  if (days < 28) return msgs;

  var methodAlerts = {
    'iud_copper': 'ကြေးနီ IUD သည် နေရာရွေ့ခြင်း (သို့) ပြုတ်ကျခြင်းရှိက ကိုယ်ဝန်ရနိုင်ပါသည်။ IUD ကြိုးရှိမရှိ စစ်ဆေးပြီး ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'iud_hormonal': 'LNG-IUD သည် နေရာရွေ့ခြင်း (သို့) ပြုတ်ကျခြင်းရှိက ကိုယ်ဝန်ရနိုင်ပါသည်။ IUD ကြိုးရှိမရှိ စစ်ဆေးပြီး ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'oral': 'ပါးစပ်သောက်ဆေးသည် ဆေးသောက်ရန်ပျက်ကွက်ခြင်း၊ အန်ခြင်း (သို့) အခြားဆေးဝါးဓာတ်ပြုမှုများကြောင့် ထိရောက်မှုလျော့နည်းနိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'injectable': 'ထိုးဆေးသည် ထိုးရက်နောက်ကျပါက ကိုယ်ဝန်ရနိုင်ပါသည်။ DMPA: ၁၃ ပတ်၊ NET-EN: ၈ ပတ်အတွင်း ပြန်ထိုးရန် လိုအပ်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'implant': 'Implant သည် သက်တမ်းကုန်ခြင်း (သို့) anticonvulsant/rifampicin ကဲ့သို့သောဆေးများနှင့် ဓာတ်ပြုမှုကြောင့် ထိရောက်မှုလျော့နည်းနိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'condom': 'ကွန်ဒုံးသည် စုတ်ပြဲခြင်း၊ ချော်ထွက်ခြင်း (သို့) မှားယွင်းစွာအသုံးပြုခြင်းကြောင့် ကိုယ်ဝန်ရနိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'patch': 'Patch သည် ကပ်ဆေးကြွေကျခြင်း (သို့) အချိန်မှန်မကပ်ခြင်းကြောင့် ထိရောက်မှုလျော့နည်းနိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'vaginal_ring': 'Ring သည် ပြုတ်ကျခြင်း (သို့) အချိန်မှန်မထည့်ခြင်းကြောင့် ထိရောက်မှုလျော့နည်းနိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။',
    'emergency': 'အရေးပေါ်ဆေးသည် သောက်ချိန်နောက်ကျခြင်း (သို့) သောက်ပြီးနောက်အန်ခြင်းကြောင့် ပျက်ကွက်နိုင်ပါသည်။ ကိုယ်ဝန်စစ်ဆေးရန် အကြံပြုပါသည်။'
  };

  if (days >= 35 && methodAlerts[cont]) {
    msgs.push({ type: 'msg-warning', text: '<span class="badge-yellow">ဆက်စပ်သုံးသပ်ချက်</span> သင်၏ ' + contLabel[cont] + 'သုံးစွဲနေသော်လည်း ရာသီပျက်ခြင်း ' + days + ' ရက်ရှိပြီး လိင်ဆက်ဆံမှုရှိပါသည်။ ' + methodAlerts[cont] });
  } else if (days >= 28 && cont === 'none') {
    msgs.push({ type: 'msg-warning', text: '<span class="badge-red">သတိထားရန်</span> သားဆက်ခြားနည်းမသုံးဘဲ လိင်ဆက်ဆံမှုရှိပြီး ရာသီပျက်ခြင်း ' + days + ' ရက်ရှိပါသည် — ကိုယ်ဝန်ရနိုင်ခြေမြင့်မားပါသည်။ ကိုယ်ဝန်စစ်ဆေးပါ။' });
  }

  if (days >= 35 && (cont === 'iud_copper' || cont === 'iud_hormonal')) {
    msgs.push({ type: 'msg-info', text: '<span class="badge-green">အကြံပြုချက်</span> IUD နေရာမှန်မမှန် သိရန် မိန်းမကိုယ်အတွင်း IUD ကြိုးရှိမရှိ စစ်ဆေးနိုင်ပါသည်။ ကြိုးမတွေ့ပါက IUD ပြုတ်ကျခြင်း ဖြစ်နိုင်ပါသည်။' });
  }
  return msgs;
}

function runContraEligibility(silent) {
  var lmp = document.getElementById('con-lmp').value;
  var cont = document.getElementById('con-current-method').value;

  if (!lmp) { alert('နောက်ဆုံး ရာသီလာသည့်ရက် ထည့်ပါ။'); return; }
  if (!cont) { alert('သားဆက်ခြားနည်း ရွေးပါ။'); return; }

  currentFlow = 'contra';
  var days = Math.floor((new Date() - new Date(lmp)) / 86400000);
  var msgs = [];

  var onHormonal = cont === 'injectable' || cont === 'implant' || cont === 'iud_hormonal' || cont === 'oral';
  var usesEstrogen = cont === 'oral' || cont === 'patch' || cont === 'vaginal_ring';

  /* Eligibility grading */
  var grade = 'green';
  var gradeLabel = 'သုံးနိုင်';
  var gradeMsg = '';

  if (usesEstrogen) { grade = 'yellow'; gradeLabel = 'သတိထားသုံး'; gradeMsg = 'အက်စထရိုဂျင်ပါသောနည်းဖြစ်၍ migraine with aura ရှိပါက မသုံးသင့်ပါ (WHO MEC ၄)။'; }
  if (cont === 'injectable') { grade = 'yellow'; gradeLabel = 'သတိထားသုံး'; gradeMsg = 'DMPA ထိုးဆေးသည် အရိုးသိပ်သည်းဆကျဆင်းစေနိုင်ပါသည်။'; }
  if (cont === 'none' || cont === 'condom') { grade = 'green'; gradeLabel = 'သုံးနိုင်'; gradeMsg = 'ဤနည်းများတွင် WHO MEC အကန့်အသတ်မရှိပါ။'; }

  if (onHormonal) msgs.push({ type: 'msg-' + (grade === 'red' ? 'error' : grade === 'yellow' ? 'warning' : 'success'), text: '<span class="badge-' + grade + '">' + gradeLabel + '</span> ' + (gradeMsg || 'သင်၏ ' + contLabel[cont] + 'သည် WHO pregnancy exclusion criteria (၂) နှင့် ကိုက်ညီပါသည်။') });

  /* Method-specific combined assessment linking method + delay */
  var combinedMsgs = getContraCombinedMessages(cont, days);
  for (var cm = 0; cm < combinedMsgs.length; cm++) msgs.push(combinedMsgs[cm]);

  var outputDiv = document.getElementById('con-result-output');
  outputDiv.innerHTML = msgs.map(function(m) { return '<p class="' + m.type + '">' + m.text + '</p>'; }).join('');

  document.getElementById('con-rec-output').innerHTML = '<p class="msg-info">ဤအချက်အလက်များသည် WHO/UNICEF လမ်းညွှန်ချက်များကို အခြေခံထားသော ပညာပေးအချက်အလက်များသာဖြစ်ပါသည်။ (WHO Family Planning Handbook)</p>';

  currentExportData = { flow: 'contra', lmp: lmp, contraceptive: cont, msgs: msgs, recs: [], contraPain: 0, contraSymptoms: [], contraMoods: [] };
  if (!silent) showScreen('contra-results');
}

function updateContraPain(slider) {
  var val = parseInt(slider.value, 10);
  var lbl = document.getElementById('con-pain-value');
  var color = val <= 3 ? '#22A06B' : (val <= 6 ? '#F4B740' : '#D64550');
  var text = val <= 3 ? 'သက်သာ' : (val <= 6 ? 'အလယ်အလတ်' : 'ပြင်းထန်');
  lbl.textContent = text + ' (' + val + ')';
  lbl.style.color = color;
}

function contraSymptomsDone() {
  var pain = parseInt(document.getElementById('con-pain').value, 10);
  var selected = [];
  var btns = document.querySelectorAll('.con-symptom-btn.active');
  for (var i = 0; i < btns.length; i++) selected.push(btns[i].getAttribute('data-symptom'));
  if (!currentExportData || !currentExportData.msgs) {
    runContraEligibility(true);
    if (!currentExportData) { showScreen('contra-results'); return; }
  }
  currentExportData.contraPain = pain;
  currentExportData.contraSymptoms = selected;

  /* Detect warning signs from symptoms + pain + method (avoid duplicates) */
  var existingWarnText = {};
  for (var em = 0; em < currentExportData.msgs.length; em++) existingWarnText[currentExportData.msgs[em].text] = true;
  var warningMsgs = detectContraWarnings(selected, pain, currentExportData.contraceptive);
  for (var w = 0; w < warningMsgs.length; w++) {
    if (!existingWarnText[warningMsgs[w].text]) currentExportData.msgs.push(warningMsgs[w]);
  }

  /* Pain management recommendation */
  var painMgmt = getPainManagementMsg(pain);
  for (var pm = 0; pm < painMgmt.length; pm++) {
    if (!existingWarnText[painMgmt[pm].text]) {
      currentExportData.msgs.push(painMgmt[pm]);
      existingWarnText[painMgmt[pm].text] = true;
    }
  }

  /* Cover every selected symptom with an informational message */
  for (var si = 0; si < selected.length; si++) {
    var sym = selected[si];
    var symMsg = contraSymptomMsgs[sym];
    if (symMsg && !existingWarnText[symMsg]) {
      currentExportData.msgs.push({ type: 'msg-info', text: '<span class="badge-green">အချက်အလက်</span> ' + symMsg });
      existingWarnText[symMsg] = true;
    }
  }

  /* Capture moods and add mood messages */
  var conMoods = [];
  var conMoodBtns = document.querySelectorAll('#con-mood-grid .mood-btn.active');
  for (var mi = 0; mi < conMoodBtns.length; mi++) conMoods.push(conMoodBtns[mi].getAttribute('data-mood'));
  currentExportData.contraMoods = conMoods;
  var moodList = [
    { key: 'depressed', msg: 'စိတ်ကျခြင်းသည် ရာသီမလာမီ စိတ်ခံစားချက်ပြောင်းလဲမှု၏ အဖြစ်များသော လက္ခဏာဖြစ်ပါသည်။' },
    { key: 'emotional', msg: 'စိတ်ခံစားလွယ်ခြင်းသည် ဟော်မုန်းအတက်အကျကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'tired', msg: 'ပင်ပန်းခြင်းသည် ရာသီလာချိန်နှင့် သွေးအားနည်းခြင်းတို့ကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'happy', msg: 'ပျော်ရွှင်ခြင်းသည် ပုံမှန်စိတ်ခံစားချက်ဖြစ်ပြီး ရာသီသက်ရောက်မှုမရှိပါ။' },
    { key: 'sad', msg: 'ဝမ်းနည်းခြင်းသည် စိတ်ဖိစီးမှုနှင့် ဟော်မုန်းပြောင်းလဲမှုကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'stressed', msg: 'စိတ်ဖိစီးခြင်းသည် ရာသီစက်ဝန်းကိုလည်း ထိခိုက်စေနိုင်ပါသည်။' },
    { key: 'angry', msg: 'ဒေါသထွက်ခြင်းသည် ရာသီမလာမီ စိတ်ခံစားချက်ပြောင်းလဲမှု၏ တစ်စိတ်တစ်ပိုင်းဖြစ်နိုင်ပါသည်။' },
    { key: 'overwhelmed', msg: 'လွှမ်းမိုးခံရခြင်းသည် ဟော်မုန်းပြောင်းလဲမှုနှင့် စိတ်ဖိစီးမှုတို့ကြောင့်ဖြစ်နိုင်ပါသည်။' },
    { key: 'excited', msg: 'စိတ်လှုပ်ရှားခြင်းသည် ပုံမှန်စိတ်ခံစားချက်ဖြစ်ပါသည်။' },
    { key: 'grumpy', msg: 'စိတ်ဆိုးလွယ်ခြင်းသည် ရာသီမလာမီ ရက်များတွင် အဖြစ်များသော လက္ခဏာဖြစ်ပါသည်။' },
    { key: 'lonely', msg: 'အထီးကျန်ခြင်းသည် စိတ်ခံစားချက်ပြောင်းလဲမှု၏ တစ်စိတ်တစ်ပိုင်းဖြစ်နိုင်ပါသည်။' },
    { key: 'worried', msg: 'စိုးရိမ်ခြင်းသည် ရာသီမလာမီ စိုးရိမ်စိတ်လွန်ကဲမှု၏ လက္ခဏာဖြစ်နိုင်ပါသည်။' }
  ];
  for (var mi = 0; mi < moodList.length; mi++) {
    if (conMoods.indexOf(moodList[mi].key) !== -1 && !existingWarnText[moodList[mi].msg]) {
      currentExportData.msgs.push({ type: 'msg-info', text: '<span class="badge-green">အချက်အလက်</span> ' + moodList[mi].msg });
      existingWarnText[moodList[mi].msg] = true;
    }
  }

  /* Detect topics for myth-fact relevance */
  var conSymptomText = selected.join(' ') + ' ' + conMoods.join(' ');
  var conTopics = detectTopics(conSymptomText);
  currentExportData.topics = conTopics;
  currentExportData.symptomText = conSymptomText;

  /* Re-render results with warnings */
  var outputDiv = document.getElementById('con-result-output');
  outputDiv.innerHTML = currentExportData.msgs.map(function(m) { return '<p class="' + m.type + '">' + m.text + '</p>'; }).join('');
  showScreen('contra-results');
}

function buildContraSymptomsList() {
  var cont = document.getElementById('con-current-method').value;
  if (!cont || cont === 'none') { alert('သားဆက်ခြားနည်း ဦးစွာရွေးချယ်ပါ။'); showScreen('contra-input'); return; }

  var allSx = {
    'oral': ['ခေါင်းကိုက်ခြင်း', 'ပျို့အန်ခြင်း', 'ရင်သားတင်းခြင်း', 'သွေးအနည်းငယ်ဆင်းခြင်း', 'ရာသီပြောင်းလဲခြင်း', 'စိတ်ခံစားချက်ပြောင်းလဲခြင်း', 'ကိုယ်အလေးချိန်ပြောင်းလဲခြင်း'],
    'injectable': ['ရာသီပျက်ခြင်း', 'ရာသီမမှန်ခြင်း', 'ကိုယ်အလေးချိန်တက်ခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ရင်သားတင်းခြင်း', 'သွေးအနည်းငယ်ဆင်းခြင်း', 'စိတ်ခံစားချက်ပြောင်းလဲခြင်း'],
    'implant': ['ရာသီမမှန်ခြင်း', 'သွေးအနည်းငယ်ဆင်းခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ရာသီပျက်ခြင်း', 'ဝက်ခြံထွက်ခြင်း', 'ကိုယ်အလေးချိန်ပြောင်းလဲခြင်း', 'စိတ်ခံစားချက်ပြောင်းလဲခြင်း'],
    'iud_copper': ['ရာသီသွေးများခြင်း', 'ရာသီနာကျင်ခြင်း', 'ဗိုက်နာခြင်း', 'သွေးဆင်းချိန်ကြာခြင်း', 'ခါးနာခြင်း'],
    'iud_hormonal': ['သွေးအနည်းငယ်ဆင်းခြင်း', 'ရာသီပျက်ခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ဝက်ခြံထွက်ခြင်း', 'ရင်သားတင်းခြင်း', 'ပျို့အန်ခြင်း', 'စိတ်ခံစားချက်ပြောင်းလဲခြင်း'],
    'condom': ['စေးမတည့်ခြင်း', 'အာရုံခံစားမှုကျဆင်းခြင်း', 'စုတ်ပြဲခြင်း', 'ချော်ထွက်ခြင်း'],
    'patch': ['အရေပြားယားယံခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ပျို့အန်ခြင်း', 'ရင်သားတင်းခြင်း', 'ရာသီပြောင်းလဲခြင်း', 'စိတ်ခံစားချက်ပြောင်းလဲခြင်း'],
    'vaginal_ring': ['မိန်းမကိုယ်ယားယံခြင်း', 'မိန်းမကိုယ်ဆင်းနည်းခြင်း', 'သွေးအနည်းငယ်ဆင်းခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ပျို့အန်ခြင်း', 'ရင်သားတင်းခြင်း'],
    'emergency': ['ပျို့အန်ခြင်း', 'ခေါင်းကိုက်ခြင်း', 'ရာသီပြောင်းလဲခြင်း', 'မောပန်းခြင်း', 'ရင်သားတင်းခြင်း', 'ဗိုက်နာခြင်း']
  };

  var symptoms = allSx[cont] || ['ဤနည်းအတွက် လက္ခဏာအချက်အလက်များ ရှာဖွေနေဆဲဖြစ်ပါသည်။'];

  var listDiv = document.getElementById('con-symptom-list');
  var html = '<p style="font-size:0.85rem;color:var(--text-light);margin-bottom:0.5rem;">' + contLabel[cont] + '၏ လက္ခဏာများ (တစ်ခုထက်ပို၍ ရွေးနိုင်):</p>';
  for (var i = 0; i < symptoms.length; i++) {
    html += '<button class="con-symptom-btn" data-symptom="' + escapeHtml(symptoms[i]) + '" onclick="toggleContraSymptom(this)">' + symptoms[i] + '</button>';
  }
  listDiv.innerHTML = html;
  document.getElementById('con-symptom-info').classList.add('hidden');
}

function toggleContraSymptom(btn) {
  btn.classList.toggle('active');
}

/* ============================================================
   EXPORT
   ============================================================ */

function exportRecord() {
  if (!currentExportData) return;

  var lines = [];
  lines.push('========================================');
  lines.push('  ဟေး…မမ — ကျန်းမာရေးမှတ်တမ်း');
  lines.push('  ထုတ်ယူသည့်နေ့: ' + new Date().toLocaleDateString('my-MM'));
  lines.push('========================================');
  lines.push('');

  if (currentExportData.flow === 'menstrual') {
    lines.push('--- ရာသီကျန်းမာရေး ---');
    lines.push('နောက်ဆုံးရာသီ: ' + currentExportData.lmp);
    lines.push('သားဆက်ခြားနည်း: ' + (contLabel[currentExportData.contraceptive] || currentExportData.contraceptive));
    lines.push('ရာသီလာချိန်: ' + (currentExportData.timing === 'early' ? 'စောသည်' : currentExportData.timing === 'late' ? 'နောက်ကျသည်' : 'မှန်သည်'));
    lines.push('သွေးဆင်းပမာဏ: ' + (currentExportData.flowAmount === 'light' ? 'နည်းသည်' : currentExportData.flowAmount === 'heavy' ? 'များသည်' : 'ပုံမှန်'));
    lines.push('နာကျင်မှုအဆင့်: ' + currentExportData.pain + '/10');
    if (currentExportData.symptoms.length) lines.push('လက္ခဏာများ: ' + currentExportData.symptoms.join(', '));
    if (currentExportData.moods.length) lines.push('စိတ်ခံစားချက်: ' + currentExportData.moods.join(', '));
  } else {
    lines.push('--- သားဆက်ခြား ---');
    lines.push('နောက်ဆုံးရာသီ: ' + currentExportData.lmp);
    lines.push('သားဆက်ခြားနည်း: ' + (contLabel[currentExportData.contraceptive] || currentExportData.contraceptive));
    if (currentExportData.contraPain !== undefined) lines.push('နာကျင်မှုအဆင့်: ' + currentExportData.contraPain + '/10');
    if (currentExportData.contraSymptoms && currentExportData.contraSymptoms.length) lines.push('လက္ခဏာများ: ' + currentExportData.contraSymptoms.join(', '));
    if (currentExportData.contraMoods && currentExportData.contraMoods.length) lines.push('စိတ်ခံစားချက်: ' + currentExportData.contraMoods.join(', '));
  }

  if (currentExportData.msgs && currentExportData.msgs.length) {
    lines.push('');
    lines.push('--- စစ်ဆေးမှုရလဒ် ---');
    for (var mi = 0; mi < currentExportData.msgs.length; mi++) {
      var txt = currentExportData.msgs[mi].text.replace(/<[^>]*>/g, '');
      lines.push('- ' + txt);
    }
  }

  if (currentExportData.recs && currentExportData.recs.length) {
    lines.push('');
    lines.push('--- အကြံပြုချက်များ ---');
    for (var ri = 0; ri < currentExportData.recs.length; ri++) {
      var rt = currentExportData.recs[ri].text.replace(/<[^>]*>/g, '');
      lines.push('- ' + rt);
    }
  }

  var mythsToRender = getRelevantMyths(currentExportData.symptomText || (currentExportData.symptoms && currentExportData.symptoms.join(' ')) || '', currentExportData.topics || [], currentExportData.flow, currentExportData.contraceptive);
  if (mythsToRender && mythsToRender.length > 0) {
    lines.push('');
    lines.push('--- အယူမှားများနှင့် အမှန်တရားများ ---');
    for (var j = 0; j < mythsToRender.length; j++) {
      lines.push('');
      lines.push('အယူမှား: ' + mythsToRender[j].myth);
      lines.push('အမှန်တရား: ' + mythsToRender[j].fact);
      lines.push('(' + mythsToRender[j].source + ')');
    }
  }

  lines.push('');
  lines.push('--- ရှင်းလင်းချက် ---');
  lines.push('ဤအချက်အလက်များသည် WHO နှင့် UNICEF မှထုတ်ပြန်သော');
  lines.push('လမ်းညွှန်ချက်များကို အခြေခံထားသော ပညာပေးအချက်အလက်များသာဖြစ်ပြီး');
  lines.push('ဆေးဘက်ဆိုင်ရာ ရောဂါရှာဖွေခြင်း မဟုတ်ပါ။');
  lines.push('');
  lines.push('========================================');

  var text = lines.join('\n');
  var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'maemae-health-record-' + new Date().toISOString().split('T')[0] + '.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ===== Quiz ===== */
var quizData = [
  {
    q: 'မြီးကောင်ပေါက်အရွယ် (ဆယ်ကျော်သက်) များတွင် ပုံမှန်ရာသီစက်ဝန်းသည် ရက်မည်မျှကြားတွင်ရှိသနည်း။',
    opts: ['၁၄-၂၈ ရက်', '၂၁-၄၅ ရက်', '၂၈-၃၅ ရက်', '၃၀-၆၀ ရက်'],
    ans: 1,
    explain: 'UNICEF လမ်းညွှန်ချက်အရ ဆယ်ကျော်သက်များတွင် ပုံမှန်ရာသီစက်ဝန်းသည် ၂၁-၄၅ ရက်ဖြစ်ပြီး လူကြီးများတွင် ၂၁-၃၅ ရက်ဖြစ်ပါသည်။'
  },
  {
    q: 'ရာသီပျက်ခြင်း (Amenorrhea) ၏ အကြောင်းရင်းများတွင် မပါဝင်သောအချက်မှာ မည်သည့်အချက်ဖြစ်သနည်း။',
    opts: ['စိတ်ဖိစီးမှု', 'ကိုယ်လက်လှုပ်ရှားမှုများခြင်း', 'ဟော်မုန်းသားဆက်ခြားနည်းများ', 'သားအိမ်အတွင်းသွေးများစုနေခြင်း'],
    ans: 3,
    explain: 'ရာသီပျက်ခြင်းသည် သားအိမ်အတွင်းသားလွှာထူမလာခြင်းကြောင့်ဖြစ်ပြီး သွေးများစုနေခြင်းမဟုတ်ပါ။ အဖြစ်များသောအကြောင်းရင်းများမှာ စိတ်ဖိစီးမှု၊ ကိုယ်လက်လှုပ်ရှားမှုများခြင်းနှင့် ဟော်မုန်းသားဆက်ခြားနည်းများဖြစ်ပါသည်။'
  },
  {
    q: 'ရာသီလာချိန်တွင် နာကျင်မှုသက်သာစေရန် အကောင်းဆုံးနည်းလမ်းမှာ မည်သည့်နည်းလမ်းဖြစ်သနည်း။',
    opts: ['ရေနွေးအိတ်ကပ်ခြင်း', 'လေ့ကျင့်ခန်းပြုလုပ်ခြင်း', 'Ibuprofen/Naproxen သောက်ခြင်း', 'အထက်ပါအားလုံး'],
    ans: 3,
    explain: 'ရာသီလာချိန်နာကျင်ခြင်းကို ရေနွေးအိတ်ကပ်ခြင်း၊ လေ့ကျင့်ခန်းပြုလုပ်ခြင်းနှင့် Ibuprofen/Naproxen သောက်ခြင်းတို့ဖြင့် သက်သာစေနိုင်ပါသည်။'
  },
  {
    q: 'ရာသီလာချိန်တွင် အောက်ပါအနက်မည်သည့်အရာကို ပြုလုပ်နိုင်သနည်း။',
    opts: ['ရေချိုးခြင်း', 'လေ့ကျင့်ခန်းလုပ်ခြင်း', 'A နှင့် B နှစ်ခုလုံး', 'ဘာမှမလုပ်သင့်ပါ'],
    ans: 2,
    explain: 'ရာသီလာချိန်တွင် ရေချိုးခြင်းနှင့် လေ့ကျင့်ခန်းပြုလုပ်ခြင်းသည် သန့်ရှင်းမှုနှင့် နာကျင်မှုသက်သာစေရန် အထောက်အကူပြုပါသည်။'
  },
  {
    q: 'ပြင်းထန်သောနာကျင်မှုအဆင့် (၇/၁၀) နှင့်အထက်ရှိပါက မည်သို့ပြုလုပ်သင့်သနည်း။',
    opts: ['Ibuprofen သောက်ပြီး အနားယူပါ', 'ချက်ချင်းဆရာဝန်နှင့်ပြသပါ', 'ရေနွေးအိတ်ကပ်ပါ', 'လေ့ကျင့်ခန်းလုပ်ပါ'],
    ans: 1,
    explain: 'နာကျင်မှုအဆင့် ၇/၁၀ နှင့်အထက်သည် ပြင်းထန်သောနာကျင်မှုဖြစ်၍ ချက်ချင်းဆရာဝန်နှင့်ပြသရန် လိုအပ်ပါသည်။'
  },
  {
    q: 'ပုံမှန်ရာသီသွေးဆင်းချိန်သည် ရက်မည်မျှကြာရှည်သနည်း။',
    opts: ['၁-၂ ရက်', '၃-၇ ရက်', '၇-၁၀ ရက်', '၁၀-၁၄ ရက်'],
    ans: 1,
    explain: 'ပုံမှန်ရာသီသွေးဆင်းချိန်သည် ၃-၇ ရက်ဖြစ်ပါသည်။ (UNICEF 2019)'
  },
  {
    q: 'ရာသီလာချိန်တွင် pad/tampon ကို ဘယ်နှစ်နာရီခြားတစ်ကြိမ်လဲလှယ်သင့်သနည်း။',
    opts: ['၂-၄ နာရီ', '၄-၈ နာရီ', '၈-၁၂ နာရီ', '၁၂-၂၄ နာရီ'],
    ans: 1,
    explain: 'သန့်ရှင်းရေးအတွက် pad/tampon ကို ၄-၈ နာရီခြားတစ်ကြိမ်လဲလှယ်သင့်ပါသည်။'
  },
  {
    q: 'သားဆက်ခြားနည်းများသုံးစွဲခြင်းသည် ရေရှည်မြုံခြင်းကို ဖြစ်စေနိုင်ပါသလား။',
    opts: ['ဖြစ်စေနိုင်သည်', 'မဖြစ်စေပါ (ယာယီသာဖြစ်သည်)', 'သုံးစွဲတဲ့နည်းပေါ်မူတည်တယ်', 'အမျိုးသမီးအပေါ်မူတည်တယ်'],
    ans: 1,
    explain: 'သားဆက်ခြားနည်းအားလုံးသည် ယာယီသာဖြစ်ပြီး ရေရှည်မြုံခြင်းကို မဖြစ်စေပါ။ DMPA ထိုးဆေးဖြတ်ပြီးနောက် ပျမ်းမျှ ၁၀ လအကြာတွင် ကိုယ်ဝန်ပြန်ရနိုင်ပါသည်။'
  },
  {
    q: 'သွေးအလွန်များခြင်း (Heavy bleeding) သည် မည်သည့်အန္တရာယ်ကို ဖြစ်စေနိုင်သနည်း။',
    opts: ['သွေးတိုးရောဂါ', 'သွေးအားနည်းခြင်း', 'ဆီးချိုရောဂါ', 'နှလုံးရောဂါ'],
    ans: 1,
    explain: 'သွေးအလွန်များခြင်းသည် သွေးအားနည်းခြင်း (anemia) ကိုဖြစ်စေနိုင်ပြီး ပင်ပန်းနွမ်းနယ်ခြင်း၊ ခေါင်းမူးခြင်းတို့ကို ဖြစ်စေနိုင်ပါသည်။'
  },
  {
    q: 'ရာသ့မလာမီ စိတ်ခံစားချက်ပြောင်းလဲခြင်း (PMS) ၏ အဓိကအကြောင်းရင်းမှာ မည်သည့်အချက်ဖြစ်သနည်း။',
    opts: ['စိတ်ဖိစီးမှု', 'အာဟာရချို့တဲ့မှု', 'ဟော်မုန်းအတက်အကျ', 'အားကစားမလုပ်ခြင်း'],
    ans: 2,
    explain: 'PMS ၏ အဓိကအကြောင်းရင်းမှာ ဟော်မုန်းအတက်အကျ (estrogen နှင့် progesterone) ကြောင့်ဖြစ်ပြီး စိတ်ခံစားချက်ပြောင်းလဲခြင်း၊ စိတ်တိုလွယ်ခြင်း၊ ဝမ်းနည်းလွယ်ခြင်းတို့ ဖြစ်စေနိုင်ပါသည်။'
  }
];
var quizIdx = 0, quizScore = 0, quizAnswered = false;
function startQuiz() {
  quizIdx = 0; quizScore = 0; quizAnswered = false;
  showScreen('quiz');
  renderQuizQuestion();
}
function renderQuizQuestion() {
  var d = quizData[quizIdx];
  document.getElementById('quiz-progress').textContent = 'မေးခွန်း ' + (quizIdx+1) + ' / ' + quizData.length;
  document.getElementById('quiz-question').textContent = d.q;
  var optsHtml = '';
  var labels = ['က', 'ခ', 'ဂ', 'ဃ'];
  for (var i = 0; i < d.opts.length; i++) {
    optsHtml += '<button class="quiz-opt" data-idx="' + i + '" onclick="quizAnswer(this,' + i + ')">' + labels[i] + '. ' + d.opts[i] + '</button>';
  }
  document.getElementById('quiz-options').innerHTML = optsHtml;
  document.getElementById('quiz-feedback').classList.add('hidden');
  document.getElementById('quiz-next-area').classList.add('hidden');
  quizAnswered = false;
}
function quizAnswer(el, idx) {
  if (quizAnswered) return;
  quizAnswered = true;
  var d = quizData[quizIdx];
  var opts = document.querySelectorAll('.quiz-opt');
  for (var i = 0; i < opts.length; i++) opts[i].classList.add('disabled');
  if (idx === d.ans) {
    el.classList.add('correct');
    quizScore++;
  } else {
    el.classList.add('wrong');
    opts[d.ans].classList.add('correct');
  }
  var fb = document.getElementById('quiz-feedback');
  fb.className = 'msg-' + (idx === d.ans ? 'success' : 'error');
  fb.innerHTML = (idx === d.ans ? '✓ မှန်ပါသည်! ' : '✗ မှားပါသည်။ ') + d.explain;
  fb.classList.remove('hidden');
  document.getElementById('quiz-next-area').classList.remove('hidden');
  if (quizIdx === quizData.length - 1) {
    document.getElementById('quiz-next-area').querySelector('button').textContent = 'ရလဒ်ကြည့်ရန်';
  }
}
function quizNext() {
  quizIdx++;
  if (quizIdx >= quizData.length) { showQuizResult(); return; }
  renderQuizQuestion();
}
function showQuizResult() {
  document.getElementById('quiz-area').classList.add('hidden');
  document.getElementById('quiz-progress').classList.add('hidden');
  var scoreEl = document.getElementById('quiz-score');
  var msgEl = document.getElementById('quiz-msg');
  var pct = Math.round(quizScore / quizData.length * 100);
  scoreEl.textContent = quizScore + '/' + quizData.length + ' (' + pct + '%)';
  var msg = '';
  if (pct >= 90) msg = 'အလွန်ကောင်းပါတယ်! 🎉 ခင်ဗျားရဲ့ ရာသီကျန်းမာရေးဗဟုသုတက အတော်လေးမြင့်မားပါတယ်။ ဒီအချက်အလက်တွေကို သူငယ်ချင်းတွေနဲ့လည်း မျှဝေပေးပါနော်။';
  else if (pct >= 70) msg = 'ကောင်းပါတယ်! 👍 ခင်ဗျားမှာ ရာသီကျန်းမာရေးအကြောင်း ဗဟုသုတကောင်းရှိပါတယ်။ နောက်ထပ်လေ့လာချင်ရင် ဟေး…မမရဲ့ အခြားဝန်ဆောင်မှုတွေကိုလည်း သုံးကြည့်ပါနော်။';
  else if (pct >= 50) msg = 'အတော်အသင့်ပါပဲ။ 📖 ရာသ့ကျန်းမာရေးအကြောင်း နောက်ထပ်လေ့လာချင်ရင် ဟေး…မမရဲ့ "ရာသီကျန်းမာရေး" ဝန်ဆောင်မှုကို သုံးကြည့်ပါ။';
  else msg = 'ရာသီကျန်းမာရေးအကြောင်း ပိုမိုလေ့လာဖို့ လိုပါသေးတယ်။ 💪 ဟေး…မမရဲ့ "ရာသီကျန်းမာရေး" ဝန်ဆောင်မှုကို သုံးပြီး ဗဟုသုတတိုးပွားအောင်လုပ်ကြရအောင်။';
  msgEl.textContent = msg;
  document.getElementById('quiz-result').classList.remove('hidden');
}
function restartQuiz() {
  document.getElementById('quiz-area').classList.remove('hidden');
  document.getElementById('quiz-progress').classList.remove('hidden');
  document.getElementById('quiz-result').classList.add('hidden');
  document.getElementById('quiz-next-area').querySelector('button').textContent = 'နောက်မေးခွန်း';
  startQuiz();
}

/* ===== Tracker / Dashboard ===== */
var SYMPTOM_LABELS = {
  back_pain: 'ခါးနာ', abdominal_pain: 'ဗိုက်နာ', breast_pain: 'ရင်သားနာ',
  nausea: 'ပျို့/အန်', headache: 'ခေါင်းကိုက်', chills: 'ချမ်းတုန်',
  fatigue: 'ပင်ပန်း', pain_bowels: 'ဝမ်းသွားနာ', pain_urine: 'ဆီးသွားနာ',
  vaginal_dryness: 'မိန်းမကိုယ်ခြောက်', vagina_itch: 'မိန်းမကိုယ်ယား'
};
var TRACKER_KEY = 'maemae_tracker';
function trackerLoadData() {
  try { return JSON.parse(localStorage.getItem(TRACKER_KEY)) || {}; } catch(e) { return {}; }
}
function trackerSaveData(data) { localStorage.setItem(TRACKER_KEY, JSON.stringify(data)); }
function trackerSaveEntry(date, period, symptoms, pain, moods) {
  var data = trackerLoadData();
  data[date] = { period: !!period, symptoms: symptoms || [], pain: pain || 0, moods: moods || [] };
  trackerSaveData(data);
}
function trackerDeleteEntry(date) {
  var data = trackerLoadData();
  delete data[date];
  trackerSaveData(data);
}
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function formatDateMy(dateStr) {
  var p = dateStr.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}
function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }

function openDashboard() {
  showScreen('dashboard');
  renderDashboard();
}
function renderDashboard() {
  var data = trackerLoadData();
  var dates = Object.keys(data).sort();
  var statusEl = document.getElementById('dash-status');
  var today = todayStr();
  var todaysEntry = data[today];
  if (todaysEntry) {
    var periodText = todaysEntry.period ? 'ဓမ္မတာလာနေပါသည်။' : 'ဓမ္မတာမလာပါ။';
    statusEl.className = todaysEntry.period ? 'msg-' + 'error' : 'msg-' + 'info';
    statusEl.textContent = 'ယနေ့ — ' + periodText;
  } else if (dates.length > 0) {
    var last = dates[dates.length - 1];
    var days = daysBetween(last, today);
    var lastEntry = data[last];
    if (lastEntry.period && days <= 7) {
      statusEl.className = 'msg-error';
      statusEl.textContent = 'လွန်ခဲ့သော ' + days + ' ရက်က ဓမ္မတာလာခဲ့ပါသည်။';
    } else {
      statusEl.className = 'msg-info';
      statusEl.textContent = 'နောက်ဆုံးမှတ်တမ်း — ' + formatDateMy(last) + ' (' + days + ' ရက်အကြာ)';
    }
  } else {
    statusEl.className = 'msg-info';
    statusEl.textContent = 'မှတ်တမ်းမရှိသေးပါ။ ယနေ့ထည့်ရန်ခလုတ်ကိုနှိပ်၍ စတင်ပါ။';
  }

  /* Stats */
  var periodDates = dates.filter(function(d) { return data[d].period; });
  var cycles = [];
  var sortedPeriodDates = periodDates.sort();
  var runStart = null;
  for (var i = 0; i < sortedPeriodDates.length; i++) {
    if (runStart === null) { runStart = sortedPeriodDates[i]; }
    var next = sortedPeriodDates[i+1];
    if (next && daysBetween(sortedPeriodDates[i], next) === 1) continue;
    cycles.push({ start: runStart, end: sortedPeriodDates[i], dur: daysBetween(runStart, sortedPeriodDates[i]) + 1 });
    runStart = null;
  }
  var cycleLengths = [];
  for (var c = 1; c < cycles.length; c++) cycleLengths.push(daysBetween(cycles[c-1].start, cycles[c].start));
  var avgCycle = cycleLengths.length ? Math.round(cycleLengths.reduce(function(a,b){return a+b;}) / cycleLengths.length) : '—';
  var avgDur = cycles.length ? Math.round(cycles.reduce(function(a,b){return a + b.dur;}, 0) / cycles.length) : '—';
  var lastPeriod = cycles.length ? formatDateMy(cycles[cycles.length-1].start) : '—';
  var statsHtml =
    '<div class="dash-card"><div class="dash-card-val">' + avgCycle + '</div><div class="dash-card-label">ပျမ်းမျှစက်ဝန်း (ရက်)</div></div>' +
    '<div class="dash-card"><div class="dash-card-val">' + lastPeriod + '</div><div class="dash-card-label">နောက်ဆုံးဓမ္မတာ</div></div>' +
    '<div class="dash-card"><div class="dash-card-val">' + avgDur + '</div><div class="dash-card-label">ပျမ်းမျှကြာချိန် (ရက်)</div></div>' +
    '<div class="dash-card"><div class="dash-card-val">' + dates.length + '</div><div class="dash-card-label">စုစုပေါင်းမှတ်တမ်း</div></div>';
  document.getElementById('dash-stats').innerHTML = statsHtml;

  /* Mini calendar */
  renderMiniCalendar(data, periodDates);

  /* Recent 5 entries */
  var recent = dates.slice(-5).reverse();
  var recentHtml = '<h3 style="font-size:0.9rem;margin-bottom:0.5rem;color:var(--text-light);">လတ်တလောမှတ်တမ်းများ</h3>';
  if (recent.length === 0) recentHtml += '<p style="font-size:0.85rem;color:var(--text-light);">မှတ်တမ်းမရှိသေးပါ</p>';
  for (var r = 0; r < recent.length; r++) recentHtml += renderEntryRow(data[recent[r]], recent[r]);
  document.getElementById('dash-recent').innerHTML = recentHtml;
}

function renderEntryRow(entry, dateStr) {
  var badges = '';
  if (entry.period) badges += '<span class="dash-entry-badge period">ဓမ္မတာ</span>';
  else badges += '<span class="dash-entry-badge no-period">—</span>';
  var tags = '';
  for (var s = 0; s < (entry.symptoms || []).length; s++) {
    var label = SYMPTOM_LABELS[entry.symptoms[s]] || entry.symptoms[s];
    tags += '<span class="dash-entry-tag">' + label + '</span>';
  }
  for (var m = 0; m < (entry.moods || []).length; m++) {
    tags += '<span class="dash-entry-tag mood">' + entry.moods[m] + '</span>';
  }
  var pain = entry.pain !== undefined ? entry.pain : '—';
  return '<div class="dash-entry">' +
    '<div class="dash-entry-date">' + formatDateMy(dateStr) + '</div>' +
    badges +
    '<div class="dash-entry-pain">နာ ' + pain + '/10</div>' +
    '<div class="dash-entry-tags">' + tags + '</div>' +
    '<div class="dash-entry-actions">' +
    '<button onclick="openLogEntry(\'' + dateStr + '\')">✏️</button>' +
    '<button class="del-btn" onclick="confirmDelete(\'' + dateStr + '\')">🗑️</button>' +
    '</div></div>';
}

function renderMiniCalendar(data, periodDates) {
  var now = new Date();
  var year = now.getFullYear(), month = now.getMonth();
  var first = new Date(year, month, 1);
  var last = new Date(year, month + 1, 0);
  var startDay = first.getDay();
  var daysInMonth = last.getDate();
  var periodSet = {};
  for (var i = 0; i < periodDates.length; i++) periodSet[periodDates[i]] = true;
  var today = todayStr();
  var html = '<div class="dash-cal-month">' + (month + 1) + '/' + year + '</div><div class="dash-cal-grid">';
  var dayNames = ['န', 'စ', 'အ', 'ဗ', 'က', 'သ', 'စ'];
  for (var dn = 0; dn < 7; dn++) html += '<div class="dash-cal-day dim">' + dayNames[dn] + '</div>';
  for (var padDay = 0; padDay < startDay; padDay++) html += '<div class="dash-cal-day other-month"></div>';
  for (var d = 1; d <= daysInMonth; d++) {
    var ds = year + '-' + pad(month + 1) + '-' + pad(d);
    var cls = 'dash-cal-day';
    if (periodSet[ds]) cls += ' period';
    if (ds === today) cls += ' today';
    html += '<div class="' + cls + '">' + d + '</div>';
  }
  html += '</div>';
  document.getElementById('dash-calendar').innerHTML = html;
}

function openLogEntry(editDate) {
  showScreen('dashboard-log');
  document.getElementById('dash-log-date').value = editDate || todayStr();
  document.getElementById('dash-log-period').value = '';
  var periodEl = document.getElementById('dash-log-period');
  var btns = periodEl.parentNode.querySelectorAll('.btn-opt');
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
  var sx = document.querySelectorAll('.dash-symptom');
  for (var si = 0; si < sx.length; si++) sx[si].checked = false;
  var painSlider = document.getElementById('dash-log-pain');
  painSlider.value = 0;
  updatePain(painSlider, 'dash-pain-value');
  var moodBtns = document.querySelectorAll('#dash-mood-grid .mood-btn');
  for (var mi = 0; mi < moodBtns.length; mi++) moodBtns[mi].classList.remove('active');
  if (editDate) {
    var data = trackerLoadData();
    var entry = data[editDate];
    if (entry) {
      if (entry.period) {
        periodEl.parentNode.querySelector('[data-value="true"]').classList.add('active');
        periodEl.value = 'true';
      } else {
        periodEl.parentNode.querySelector('[data-value="false"]').classList.add('active');
        periodEl.value = 'false';
      }
      for (var si2 = 0; si2 < sx.length; si2++) {
        if ((entry.symptoms || []).indexOf(sx[si2].value) !== -1) sx[si2].checked = true;
      }
      painSlider.value = entry.pain || 0;
      updatePain(painSlider, 'dash-pain-value');
      for (var mi2 = 0; mi2 < moodBtns.length; mi2++) {
        if ((entry.moods || []).indexOf(moodBtns[mi2].getAttribute('data-mood')) !== -1) moodBtns[mi2].classList.add('active');
      }
    }
  }
}

function saveLogEntry() {
  var date = document.getElementById('dash-log-date').value;
  if (!date) { alert('နေ့စွဲရွေးချယ်ပါ။'); return; }
  var periodVal = document.getElementById('dash-log-period').value;
  if (periodVal === '') { alert('ဓမ္မတာလာခြင်းရှိမရှိ ရွေးချယ်ပါ။'); return; }
  var period = periodVal === 'true';
  var symptoms = [];
  var sx = document.querySelectorAll('.dash-symptom:checked');
  for (var i = 0; i < sx.length; i++) symptoms.push(sx[i].value);
  var pain = parseInt(document.getElementById('dash-log-pain').value, 10);
  var moods = [];
  var moodBtns = document.querySelectorAll('#dash-mood-grid .mood-btn.active');
  for (var mi = 0; mi < moodBtns.length; mi++) moods.push(moodBtns[mi].getAttribute('data-mood'));
  trackerSaveEntry(date, period, symptoms, pain, moods);
  openDashboard();
}

function confirmDelete(dateStr) {
  if (confirm(formatDateMy(dateStr) + ' မှတ်တမ်းကို ဖျက်မည်မှာသေချာပါသလား?')) {
    trackerDeleteEntry(dateStr);
    var histLayer = document.getElementById('layer-dashboard-history');
    if (histLayer && !histLayer.classList.contains('hidden')) {
      renderHistory();
    } else {
      openDashboard();
    }
  }
}

function exportTrackerData() {
  var data = trackerLoadData();
  var dates = Object.keys(data).sort();
  var lines = [];
  lines.push('========================================');
  lines.push('  ဟေး…မမ — ဓမ္မတာမှတ်တမ်း Export');
  lines.push('  ထုတ်ယူသည့်နေ့: ' + new Date().toLocaleDateString('my-MM'));
  lines.push('========================================');
  lines.push('');
  lines.push('နေ့စွဲ, ဓမ္မတာ, နာကျင်မှု, လက္ခဏာများ, စိတ်ခံစားချက်');
  for (var i = 0; i < dates.length; i++) {
    var e = data[dates[i]];
    var periodTxt = e.period ? 'လာသည်' : 'မလာပါ';
    var sxTxt = (e.symptoms || []).map(function(s) { return SYMPTOM_LABELS[s] || s; }).join('; ');
    var moodTxt = (e.moods || []).join('; ');
    lines.push(dates[i] + ', ' + periodTxt + ', ' + (e.pain || 0) + '/10, ' + sxTxt + ', ' + moodTxt);
  }
  lines.push('');
  lines.push('========================================');
  var text = lines.join('\n');
  var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'maemae-tracker-' + new Date().toISOString().split('T')[0] + '.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function renderHistory() {
  var data = trackerLoadData();
  var dates = Object.keys(data).sort().reverse();
  var html = '';
  if (dates.length === 0) html = '<p style="text-align:center;color:var(--text-light);padding:2rem 0;">မှတ်တမ်းမရှိသေးပါ</p>';
  for (var i = 0; i < dates.length; i++) html += renderEntryRow(data[dates[i]], dates[i]);
  document.getElementById('dash-history-list').innerHTML = html || '<p style="text-align:center;color:var(--text-light);padding:2rem 0;">မှတ်တမ်းမရှိသေးပါ</p>';
}

/* Run on load */
setMaxDates();
