
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { getDatabase, ref, push, set, serverTimestamp, query, orderByChild, limitToLast, get, DataSnapshot } from 'firebase/database';

// Your web app's Firebase configuration - PLEASE REPLACE WITH YOUR OWN
const firebaseConfig = {
    "projectId": "YOUR_PROJECT_ID",
    "appId": "YOUR_APP_ID",
    "storageBucket": "YOUR_STORAGE_BUCKET",
    "apiKey": "YOUR_API_KEY",
    "authDomain": "YOUR_AUTH_DOMAIN",
    "messagingSenderId": "YOUR_MESSAGING_SENDER_ID",
    "databaseURL": "YOUR_DATABASE_URL"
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

            let highestScore = 0;
            const userScores = userSnapshot.val();
            if (userScores) {
              Object.values(userScores).forEach((scoreEntry: any) => {
                if (scoreEntry.score > highestScore) {
                  highestScore = scoreEntry.score;
                }
              });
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
