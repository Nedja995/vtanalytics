import app from 'firebase/app';
import 'firebase/database';


const config = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
};

class Firebase {
  constructor() {
    app.initializeApp(config);

    /* Helper */
    // console.log('firebase');
    this.serverValue = app.database.ServerValue;
    // console.log(this.serverValue);
    /* Firebase APIs */
    this.db = app.database();
    // const projectsRef = this.db.ref('Projects/');
    // projectsRef.on('value', (snapshot) => {
    //   const projs = snapshot.val();
    //   console.log(projs);
    // });
    /* Social Sign In Method Provider */
  }

  // *** Auth API ***

  // *** User API ***


  // *** Message API ***
}

export default Firebase;
