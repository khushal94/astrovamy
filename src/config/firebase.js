const firebase = require("firebase-admin");
const serviceAccount = require("./astrova-19b52-firebase-adminsdk-fbsvc-dada463a50.json");

if (!firebase.apps.length) {
  firebase.initializeApp({
    credential: firebase.credential.cert(serviceAccount),
  });
}

module.exports = firebase;