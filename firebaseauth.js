<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  import { getFirestore, setDoc, doc} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBjm0T6I_xLUEvqrb7kgmNZGuiWuPlv0Zo",
    authDomain: "reap-site.firebaseapp.com",
    projectId: "reap-site",
    storageBucket: "reap-site.firebasestorage.app",
    messagingSenderId: "267533071084",
    appId: "1:267533071084:web:4e61e11926a39334f02bc9",
    measurementId: "G-JYGX3LLFWJ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const signUp=document.getElementById('submitSignUp');
  const signIn=document.getElementById('submitSignIn');

</script>