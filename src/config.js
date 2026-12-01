import 'dotenv/config';

export const config = {
  port: process.env.PORT || 3000,
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  at: {
    username: process.env.AT_USERNAME,
    apiKey: process.env.AT_API_KEY,
    from: process.env.AT_SMS_FROM,
  },
  wa: {
    verifyToken: process.env.WA_VERIFY_TOKEN,
    token: process.env.WA_ACCESS_TOKEN,
    phoneId: process.env.WA_PHONE_NUMBER_ID,
    appSecret: process.env.WA_APP_SECRET,
  },
  salt: process.env.PHONE_HASH_SALT || 'dev-salt',
};