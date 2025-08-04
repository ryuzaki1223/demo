import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { getDatabase, ref, push, set, serverTimestamp, query, orderByChild, limitToLast, get, DataSnapshot } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
    "projectId": "astro-defender-50adb",
    "appId": "1:848187916174:web:7060662bcd29d9debe6edf",
    "storageBucket": "astro-defender-50adb.appspot.com",
    "apiKey": "AIzaSyBgCEuo_JZhNN8Y3puTXUYrrB_3CPpaBu8",
    "authDomain": "astro-defender-50adb.firebaseapp.com",
    "messagingSenderId": "848187916174",
    "databaseURL": "https://astro-defender-50adb-default-rtdb.firebaseio.com",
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
export const saveScore = async (userId: string, score: number, difficulty: 'easy' | 'medium' | 'hard'): Promise<void> => {
  try {
    const scoresRef = ref(db, `scores/${difficulty}/${userId}`);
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

// Get top 5 high scores for a specific difficulty
export const getHighScores = async (difficulty: 'easy' | 'medium' | 'hard'): Promise<HighScore[]> => {
  try {
    const scoresRef = ref(db, `scores/${difficulty}`);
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
