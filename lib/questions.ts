import { QuizQuestion } from "../types";

const BANK: Array<Omit<QuizQuestion, "choices"> & { answers: string[] }> = [
  { question: "ผลบวกของ 2 + 3 เท่ากับข้อใด", correctAnswer: "5", answers: ["4","5","6","7"] },
  { question: "กรุงเทพฯ เป็นเมืองหลวงของประเทศใด", correctAnswer: "ไทย", answers: ["ลาว","เวียดนาม","ไทย","พม่า"] },
  { question: "สีของท้องฟ้าในเวลากลางวันคือสีใด", correctAnswer: "น้ำเงิน", answers: ["เขียว","น้ำเงิน","เหลือง","แดง"] },
  { question: "10 × 5 = ?", correctAnswer: "50", answers: ["40","50","60","70"] },
  { question: "ภาษาอังกฤษของคำว่า สวัสดี คืออะไร", correctAnswer: "Hello", answers: ["Hello","Goodbye","Thank you","See you"] },
  { question: "ข้าวเจ้าใช้ทำอะไรเป็นหลัก", correctAnswer: "ข้าวสวย", answers: ["ขนมเค้ก","ซุป","ข้าวสวย","น้ำผลไม้"] },
  { question: "ดาวเคราะห์ดวงใดใกล้ดวงอาทิตย์ที่สุด", correctAnswer: "พุธ", answers: ["โลก","พุธ","ศุกร์","อังคาร"] },
  { question: "ตัวอักษรภาษาอังกฤษ A อยู่ลำดับที่เท่าไร", correctAnswer: "1", answers: ["1","2","3","4"] },
  { question: "100 หารด้วย 10 ได้เท่าไร", correctAnswer: "10", answers: ["5","10","15","20"] },
  { question: "ประเทศญี่ปุ่นใช้เงินสกุลอะไร", correctAnswer: "เยน", answers: ["บาท","ดอลลาร์","เยน","วอน"] },
  { question: "แมว จัดเป็นสัตว์ชนิดใด", correctAnswer: "สัตว์เลี้ยงลูกด้วยนม", answers: ["สัตว์ปีก","สัตว์เลื้อยคลาน","สัตว์เลี้ยงลูกด้วยนม","สัตว์ครึ่งบกครึ่งน้ำ"] },
  { question: "คำราชาศัพท์ของคำว่า กิน คืออะไร", correctAnswer: "เสวย", answers: ["ดื่ม","เสวย","ทาน","เสพ"] },
  { question: "7 วัน = กี่สัปดาห์", correctAnswer: "1", answers: ["1","2","3","4"] },
  { question: "ผลไม้ใดมีวิตามินซีสูง", correctAnswer: "ส้ม", answers: ["ส้ม","แตงโม","กล้วย","มะม่วง"] },
  { question: "จังหวัดใดอยู่ภาคเหนือ", correctAnswer: "เชียงใหม่", answers: ["เชียงใหม่","ชลบุรี","ระยอง","ภูเก็ต"] },
  { question: "12 ÷ 4 = ?", correctAnswer: "3", answers: ["2","3","4","6"] },
  { question: "คำว่า Thank you ภาษาไทยแปลว่าอะไร", correctAnswer: "ขอบคุณ", answers: ["ขอโทษ","ขอบคุณ","สวัสดี","ลาก่อน"] },
  { question: "วันหยุดประจำชาติของไทยคือวันใด", correctAnswer: "วันเฉลิมฯ รัชกาลที่ 10", answers: ["วันเด็ก","วันสงกรานต์","วันเฉลิมพระชนมพรรษา","วันเฉลิมฯ รัชกาลที่ 10"] },
  { question: "ปลาโลมาเป็นสัตว์ประเภทใด", correctAnswer: "สัตว์เลี้ยงลูกด้วยนม", answers: ["ปลา","สัตว์เลื้อยคลาน","สัตว์เลี้ยงลูกด้วยนม","สัตว์ครึ่งบกครึ่งน้ำ"] },
  { question: "คำตรงข้ามของคำว่า เล็ก คือ", correctAnswer: "ใหญ่", answers: ["ใหญ่","สั้น","เบา","แคบ"] },
  { question: "เครื่องดนตรีไทยที่ใช้ตีคือ", correctAnswer: "ระนาด", answers: ["ระนาด","ขลุ่ย","ซออู้","จะเข้"] },
  { question: "น้ำแข็งทำมาจากอะไร", correctAnswer: "น้ำ", answers: ["ไข่","น้ำ","น้ำตาล","นม"] },
  { question: "โลกหมุนรอบตัวเองใช้เวลากี่ชั่วโมง", correctAnswer: "24", answers: ["12","24","36","48"] },
  { question: "คนไทยใช้ภาษาอะไรเป็นภาษาราชการ", correctAnswer: "ไทย", answers: ["จีน","ไทย","อังกฤษ","เขมร"] },
  { question: "20 + 15 = ?", correctAnswer: "35", answers: ["30","35","40","45"] },
  { question: "เครื่องหมาย + ใช้ในวิชาใด", correctAnswer: "คณิตศาสตร์", answers: ["ภาษาไทย","คณิตศาสตร์","วิทยาศาสตร์","ศิลปะ"] },
  { question: "ร่างกายต้องการออกกำลังกายเพราะอะไร", correctAnswer: "ทำให้ร่างกายแข็งแรง", answers: ["ทำให้ร่างกายแข็งแรง","ทำให้เจ็บป่วย","ทำให้หิว","ทำให้เหนื่อย"] },
  { question: "สัตว์ใดบินได้", correctAnswer: "นก", answers: ["วัว","นก","ม้า","ช้าง"] },
  { question: "1 ปี มีทั้งหมดกี่เดือน", correctAnswer: "12", answers: ["10","11","12","13"] },
  { question: "คำว่า Goodbye ภาษาไทยคืออะไร", correctAnswer: "ลาก่อน", answers: ["ขอโทษ","ขอบคุณ","ลาก่อน","สวัสดี"] },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getQuestionPool(n: number): QuizQuestion[] {
  const picked = shuffle(BANK).slice(0, n);
  return picked.map((q) => {
    const choices = shuffle(q.answers);
    return { question: q.question, correctAnswer: q.correctAnswer, choices };
  });
}
