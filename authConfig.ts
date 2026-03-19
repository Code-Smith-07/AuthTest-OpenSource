import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const firebaseConfig = {
  apiKey: "AIzaSyA3vUX0D-t_HJRtG2KzVdYS0iJ5dSy0R-g",
  authDomain: "officialvishwatejaweb.firebaseapp.com",
  projectId: "officialvishwatejaweb",
  appId: "1:80396166731:web:0b20b94f9261db1faa4fce"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

GoogleSignin.configure({
  iosClientId: "80396166731-52098b4toe8ulk1spgfr9soa0e87n4k1.apps.googleusercontent.com"
});
