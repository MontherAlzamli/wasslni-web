import { Response, Request } from 'express';
import { sendSMS, smsSchema } from '../../utils';
import { checkPhoneNumber } from '../../database/queries';

const SMS = async (req:Request, res:Response) => {
  const { phoneNumber } = req.body;
  await smsSchema.validateAsync(req.body);
  const { rowCount } = await checkPhoneNumber(phoneNumber);
  if (rowCount) {
    return res.status(400).json({ message: 'user already registered ' });
  }
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    return res.status(200).json({ message: 'sms verification disabled', data: phoneNumber });
  }
  await sendSMS(phoneNumber);
  return res.status(200).json({ message: 'message send to user', data: phoneNumber });
};
export default SMS;
