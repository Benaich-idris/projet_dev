import { initializeApp } from 'firebase/app';
import { Platform } from 'react-native';
import {
    getAuth,
    initializeAuth,
    getReactNativePersistence
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyC4eCRMiyuGUuLwzJ3HM5FhO9IFE3X6t_I",
    authDomain: "cryptonewsapp-be626.firebaseapp.com",
    projectId: "cryptonewsapp-be626",
    storageBucket: "cryptonewsapp-be626.firebasestorage.app",
    messagingSenderId: "274556696622",
    appId: "1:274556696622:web:9131393f03e2999ae2c7bf",
    measurementId: "G-71QY6YDYHT"
};

const app = initializeApp(firebaseConfig);

let auth;

if (Platform.OS === 'web') {
    // ✅ WEB: default browser persistence
    auth = getAuth(app);
} else {
    // ✅ ANDROID / IOS: AsyncStorage persistence
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
}

const db = getFirestore(app);

export { auth, db };
