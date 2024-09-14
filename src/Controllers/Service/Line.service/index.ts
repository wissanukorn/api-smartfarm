import axios, { AxiosError } from 'axios';
import FormData from 'form-data';
import * as fs from 'fs'; // สำหรับการอ่านไฟล์ภาพ
import * as path from 'path'; // สำหรับจัดการ path ของไฟล์

// ฟังก์ชันในการส่ง LINE Notify
const   sendLineNotify = async (data: {lineNotifyToken: string, message: string, base64Image?: string})=>{
  const url = 'https://notify-api.line.me/api/notify';
  const {lineNotifyToken,message,base64Image} =data;
  // สร้าง headers สำหรับการส่งข้อมูล
  const headers = {
    'Authorization': `Bearer ${lineNotifyToken}`,
    'Content-Type': 'multipart/form-data',
  };

  // สร้าง FormData สำหรับข้อความและรูปภาพ
  const formData = new FormData();
  formData.append('message', message);

  // หากมี base64Image ให้แปลงเป็น buffer และแนบรูปภาพเข้าไป
  if (base64Image) {
    const imageBuffer = Buffer.from(base64Image, 'base64');
    const fileName = 'image.jpg'; // กำหนดชื่อไฟล์ภาพ
    formData.append('imageFile', imageBuffer, fileName);
  }

  try {
    // ส่ง POST request ไปยัง LINE Notify API
    const response = await axios.post(url, formData, { headers });

    // ตรวจสอบผลลัพธ์จากการส่ง
    if (response.status === 200) {
      console.log('Message sent successfully!');
    } else {
      console.log(`Failed to send message: ${response.status}`);
    }
    return true;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      console.error('AxiosError:', axiosError.response?.data);
      console.error('Status code:', axiosError.response?.status);
      console.error('Error message:', axiosError.message);
    } else {
      console.error('Error:', error);
    }
  }
  return false
}
export default {sendLineNotify};

