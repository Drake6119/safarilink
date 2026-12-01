import express from 'express';
import { config } from './config.js';
import { getData } from './db/queries.js';
import { sms } from './routes/sms.js';
import { ussd } from './routes/ussd.js';


const app = express();
app.use(express.urlencoded({ extended: false })); // Africa's Talking sends form data
app.use(express.json());                          // Meta (WhatsApp) sends JSON later

app.get('/', (_req, res) => res.send('SafariLink is running'));
app.use('/sms', sms);
app.use('/ussd', ussd);
// Last resort: never crash on bad input
app.use((err, _req, res, _next) => {
  console.error(err);
  
  res.status(200).end();
});

// Load the data once at startup so the first user is not slow
getData()
  .then(() => console.log('Data cached'))
  .catch((e) => console.error('Warm-up failed:', e.message));

app.listen(config.port, () => {
  console.log(`SafariLink listening on http://localhost:${config.port}`);
});