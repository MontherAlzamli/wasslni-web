import { Twilio } from 'twilio';

import * as dotenv from 'dotenv';

dotenv.config();

const getClient = () => {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    throw new Error('twilio not configured');
  }
  return new Twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
};

const sendSMS = (phoneNumber) => new Promise((resolve, reject) => {
  getClient().verify
    .services(process.env.TWILIO_VERIFY_SERVICES)
    .verifications.create({
      to: phoneNumber,
      channel: 'sms',
    }, (error, verification) => {
      if (error) {
        reject(error);
      } else {
        resolve(verification.status);
      }
    });
});

export default sendSMS;
