import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { getDatabase, ref, push, set, serverTimestamp, query, orderByChild, limitToLast, get, DataSnapshot } from 'firebase/database';

// Your web app's Firebase configuration
// IMPORTANT: Replace with your own Firebase project configuration.
// You can find this in your Firebase project settings.
// It is recommended to use environment variables for this.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "your-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "your-project-id.firebaseapp.com",
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || "https://your-project-id.firebaseio.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "your-project-id",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "your-project-id.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "your-sender-id",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "your-app-id",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getDatabase(app);

let currentUser: User | null = null;
onAuthStateChanged(auth, (user) => {
  currentUser = user;
});

// Sign in anonymously
export const signIn = async (): Promise<User | null> => {
  if (currentUser) {
    return currentUser;
  }
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user;
  } catch (error) {
    console.error("Anonymous sign-in failed:", error);
    return null;
  }
};

// Save score to Realtime Database
export const saveScore = async (userId: string, score: number): Promise<void> => {
  try {
    const scoresRef = ref(db, `scores/${userId}`);
    const newScoreRef = push(scoresRef);
    await set(newScoreRef, {
      score,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Failed to save score:", error);
    throw error;
  }
};

export interface HighScore {
  id: string;
  name: string;
  score: number;
}

// Get top 5 high scores
export const getHighScores = async (): Promise<HighScore[]> => {
  try {
    const scoresRef = ref(db, 'scores');
    const allScores: {userId: string, score: number}[] = [];

    const usersSnapshot = await get(scoresRef);
    if(usersSnapshot.exists()) {
        usersSnapshot.forEach((userSnapshot: DataSnapshot) => {
            const userId = userSnapshot.key;
            if(!userId) return;

            const userScores = userSnapshot.val();
            let highestScore = 0;
            for (const key in userScores) {
                if (userScores[key].score > highestScore) {
                    highestScore = userScores[key].score;
                }
            }
            allScores.push({ userId, score: highestScore });
        });
    }

    const sortedScores = allScores.sort((a, b) => b.score - a.score).slice(0, 5);
    
    return sortedScores.map(s => ({
        id: s.userId,
        name: `Player-${s.userId.substring(0, 6)}`,
        score: s.score
    }));

  } catch (error) {
    console.error("Failed to get high scores:", error);
    return [];
  }
};
