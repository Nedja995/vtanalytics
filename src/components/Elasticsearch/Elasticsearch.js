import { Client } from 'elasticsearch';

const config = {
  elasticsearch_url: process.env.ELASTICSEARCH_URL,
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
