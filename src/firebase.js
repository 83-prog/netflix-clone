
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from "firebase/auth"
import {addDoc, collection, getFirestore} from "firebase/firestore"
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyDcm5DzzLW8VZG2-joQ36uxDIlLQc69BwM",
  authDomain: "netflix-clone-b9619.firebaseapp.com",
  projectId: "netflix-clone-b9619",
  storageBucket: "netflix-clone-b9619.firebasestorage.app",
  messagingSenderId: "928912305021",
  appId: "1:928912305021:web:ae249ed472aa4f2f5aba14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)


// Sign Up function //
const signup =async (name, email, password)=>{
 try {
   const res = await createUserWithEmailAndPassword(auth, email, password);
   const user = res.user;
   await addDoc(collection(db, "user"), {
    uid: user.uid,
    name,
    authProvider: "local",
    email,
   });
 } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
 }
}

// SignIn function //

const login = async(email, password)=>{
try {
await signInWithEmailAndPassword(auth, email, password);
} catch (error) {
console.log(error);
toast.error(error.code.split('/')[1].split('-').join(" "))
}
}

const logout = ()=>{
 signOut(auth)
}


export {auth, db, login, signup, logout};
