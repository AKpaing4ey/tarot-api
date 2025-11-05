import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const { cards = [], question = '', mode = 'love' } = req.body;

  let systemMsg = "သင်သည် မြန်မာဘာသာဖြင့် တားရော့ဖတ်သူတစ်ဦးဖြစ်သည်။ ဖတ်ချက်ကို ရိုးရှင်းပြီး သာယာစေသော tono ဖြင့်ပေးပါ။";
  if(mode === 'love') systemMsg = "သင်သည် မြန်မာဘာသာဖြင့် စိတ်ချစ်ရေးအထူး တားရော့ဖတ်သူတစ်ဦးဖြစ်သည်။ အကြံဉာဏ်များနှင့် သော်လည်း အမြင်များကို ယနေ့အတွက် သေချာ မြန်မာလိုပေးပါ။";
  if(mode === 'general') systemMsg = "သင်သည် ဘဝအထွေထွေ နေ့စဉ်ဖတ်ချက်များအတွက် တားရော့ဖတ်သူတစ်ဦးဖြစ်သည်။ သက်ဆိုင်ရာ အကြံဥာဏ်များနှင့် ပြည့်စုံစွာ မြန်မာလိုရေးပါ။";
  if(mode === 'daily') systemMsg = "သင်သည် ၎င်းနေ့အတွက် တစ်ကဒ် တို့ကို အဓိပ္ပါယ်ပြချက်ပေးသူ တစ်ဦးဖြစ်သည်။ ရိုးရှင်းပြီး အားပေးမှုရှိစေသော မြန်မာစာဖြင့်ရေးပါ။";

  const userMsg = `ဖွင့်ထားသောကဒ်များ: ${cards.join(', ')}. မေးခွန်း/အတိုချုံး: "${question}". ကျေးဇူးပြု၍ past, present, future အစိတ်အပိုင်းအလိုက် မြန်မာလိုဖတ်ချက်ကိုပြန်ပေးပါ။`;

  try{
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemMsg },
        { role: "user", content: userMsg }
      ],
      max_tokens: 900
    });
    return res.status(200).json({ reading: response.choices[0].message.content });
  }catch(err){
    return res.status(500).json({ error: err.message });
  }
}