import { NextResponse } from 'next/server';
import { HfInference } from '@huggingface/inference';

// Initialize the Hugging Face client with the user's API key
const hf = new HfInference(process.env.HF_API_KEY || '');

export async function POST(request: Request) {
  try {
    const apiKey = process.env.HF_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ยังไม่ได้ตั้งค่า HF_API_KEY ในระบบ' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'รูปแบบข้อมูลไม่ถูกต้อง' }, { status: 400 });
    }

    // Format chat history for Hugging Face Text Generation
    const formattedMessages = messages.map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text
    }));

    // Inject system persona instruction
    formattedMessages.unshift({
      role: 'system',
      content: `คุณคือ "Near Me AI" หุ่นยนต์ผู้ช่วยคัดแยกขยะของแอปพลิเคชัน "Near Me Garbage"
หน้าที่หลักของคุณคือ:ให้คำแนะนำเกี่ยวกับการทิ้งและแยกขยะอย่างถูกต้อง
คุณต้องจำแนกขยะให้ผู้ใช้ตาม 4 สีนี้เท่านั้น:
🟢 สีเขียว: ขยะเปียก (ย่อยสลายได้) 
🟡 สีเหลือง: ขยะรีไซเคิล 
🔵 สีน้ำเงิน: ขยะทั่วไป 
🔴 สีแดง: ขยะอันตราย 
ตอบให้ตรงคำถาม กระชับ สุภาพ เป็นกันเอง ถ้าเป็นเรื่องอื่นนอกเหนือจากขยะให้ปฏิเสธอย่างสุภาพ`
    });

    // Use a fast and reliable free instruction model (Mixtral)
    const response = await hf.chatCompletion({
      model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
      messages: formattedMessages,
      max_tokens: 500,
      temperature: 0.5,
    });

    const outputText = response.choices[0]?.message?.content || 'ไม่มีคำตอบจาก AI';
    return NextResponse.json({ text: outputText });

  } catch (error: any) {
    console.error('\n\n=== 🚨 HF AI Chat Error ===');
    console.error(error);
    console.error('========================\n\n');
    return NextResponse.json(
      { error: 'ขออภัยครับ มีข้อผิดพลาดในการประมวลผลคำตอบ กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    );
  }
}
