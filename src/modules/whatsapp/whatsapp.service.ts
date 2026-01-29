import axios from 'axios';
import { Injectable } from '@nestjs/common';

@Injectable()
export class WhatsappService {
  async handleEmbeddedSignup(code: string) {
    // 1. Exchange code → access token
    const tokenRes = await axios.get(
      'https://graph.facebook.com/v19.0/oauth/access_token',
      {
        params: {
          client_id: process.env.META_APP_ID,
          client_secret: process.env.META_APP_SECRET,
          redirect_uri: process.env.META_REDIRECT_URI,
          code,
        },
      },
    );

    const accessToken = tokenRes.data.access_token;

    // 2. Fetch businesses
    const businessRes = await axios.get(
      'https://graph.facebook.com/v19.0/me/businesses',
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const businessId = businessRes.data.data[0].id;

    // 3. Fetch WABA
    const wabaRes = await axios.get(
      `https://graph.facebook.com/v19.0/${businessId}/owned_whatsapp_business_accounts`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const wabaId = wabaRes.data.data[0].id;

    // 4. Fetch phone numbers
    const phoneRes = await axios.get(
      `https://graph.facebook.com/v19.0/${wabaId}/phone_numbers`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const phoneNumberId = phoneRes.data.data[0].id;

    return {
      businessId,
      wabaId,
      phoneNumberId,
    };
  }
}
