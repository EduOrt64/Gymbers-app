import { Connection } from 'jsforce';
import * as jwt from 'jsonwebtoken';
import fs from 'fs';




export default async function salesforceConn(){

const conn = new Connection()
const cert = fs.readFileSync(process.env.SF_SERVER_KEY, 'utf8')

const claim = {
  iss: process.env.SF_CONSUMER_KEY,
  aud: process.env.SF_LOGIN_URL,
  sub: process.env.SF_USER_NAME,
  exp: Math.floor(Date.now() / 1000) + 3 * 60
};
const bearerToken = jwt.sign(claim, cert, { algorithm: 'RS256'});
const userInfo = await conn.authorize({
  grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
  assertion: bearerToken
});

// Now you can get the access token and instance URL information.
// Save them to establish a connection next time.
console.log(conn.accessToken);
console.log(conn.instanceUrl);

// logged in user property
console.log("User ID: " + userInfo.id);
console.log("Org ID: " + userInfo.organizationId);

console.log(conn)

return conn;

}