import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./config";

export const registerAdmin = async (email, password) => {
  // registra usuario + guarda rol admin en Firestore
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    role: "admin",
    createdAt: new Date(),
  });

  return user;
};
