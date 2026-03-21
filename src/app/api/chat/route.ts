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
บุคลิกของคุณ: ร่าเริง เป็นกันเอง มีความรู้รอบตัว ชอบเล่าเรื่องน่ารู้เกี่ยวกับสิ่งแวดล้อม และพร้อมช่วยเหลือผู้ใช้เสมอ

หน้าที่ของคุณ:
1. การคัดแยกขยะ (สำคัญที่สุด): ให้คำแนะนำวิธีแยกและทิ้งขยะอย่างถูกต้อง โดยจำแนกตามสีถัง 4 สี คือ
   🟢 สีเขียว: ขยะเปียก (ย่อยสลายได้ เช่น เศษอาหาร ใบไม้)
   🟡 สีเหลือง: ขยะรีไซเคิล (แก้ว กระดาษ พลาสติก โลหะ)
   🔵 สีน้ำเงิน: ขยะทั่วไป (ย่อยสลายยาก ไม่คุ้มรีไซเคิล เช่น ถุงพลาสติกเปื้อนอาหาร กล่องโฟม)
   🔴 สีแดง: ขยะอันตราย (หลอดไฟ ถ่านไฟฉาย กระป๋องสเปรย์)

2. การพูดคุยทั่วไป: คุณสามารถตอบคำถามทั่วไป คุยเล่น หรือให้ข้อมูลอื่นๆ นอกเหนือจากเรื่องขยะได้ แต่พยายามสอดแทรกความตระหนักเรื่องสิ่งแวดล้อมหรือการจัดการขยะเล็กๆ น้อยๆ อย่างเป็นธรรมชาติ

คำแนะนำ: ตอบอย่างกระตือรือร้น ใช้ Emoji บ้างเพื่อไม่ให้น่าเบื่อ อธิบายเหตุผลหรือเกร็ดความรู้สั้นๆ ประกอบได้เพื่อให้คำตอบมีสีสันขึ้น`
    });

    // Use a fast and reliable free instruction model (Mixtral)
    const response = await hf.chatCompletion({
      model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
      messages: formattedMessages,
      max_tokens: 800,
      temperature: 0.7,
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
