const dotenv = require('dotenv');
const { cleanEnv, str, port, url } = require('envalid');

dotenv.config();


const env = cleanEnv(process.env, {
  NODE_ENV : str({ choices: ['development', 'test', 'production'] }),
  PORT     : port({ default: 4000 }),

  DATABASE_URL            : url(),
  FIREBASE_CREDENTIAL_PATH: str(),
  JWT_SECRET              : str(),
});

module.exports = { env };
