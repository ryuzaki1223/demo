
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { getDatabase, ref, push, set, serverTimestamp, query, orderByChild, limitToLast, get, DataSnapshot } from 'firebase/database';

// Your web app's Firebase configuration - SWITCHED TO A DEMO PROJECT
const firebaseConfig = {
    "projectId": "fir-ui-demo-56291",
    "appId": "1:1085334862223:web:11c34a1e9dce3302a356c9",
    "storageBucket": "fir-ui-demo-56291.appspot.com",
    "apiKey": "AIzaSyCXg91gS1u2a1sH5APo_3iQ2J3B5a7nOaU",
    "authDomain": "fir-ui-demo-56291.firebaseapp.com",
    "messagingSenderId": "1085334862223",
    "databaseURL": "https://fir-ui-demo-56291-default-rtdb.firebaseio.com"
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
