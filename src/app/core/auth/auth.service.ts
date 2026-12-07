
import { inject, Injectable } from '@angular/core';

import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type UserCredential,
} from 'firebase/auth';

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import {
  FIREBASE_AUTH,
  FIREBASE_DB,
} from '../firebase/firebase.providers';

import { CloudinaryService } from '../cloudinary/cloudinary.service';

export interface RegisterData {
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  password: string;
  photo: File;
}

export interface RegisteredUser {
  uid: string;
  photoUrl: string;
}

export interface LoggedInUser {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  photoUrl: string;
  age: number;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(FIREBASE_AUTH);
  private readonly db = inject(FIREBASE_DB);
  private readonly cloudinary = inject(CloudinaryService);

  async register(data: RegisterData): Promise<RegisteredUser> {
    const credential: UserCredential =
      await createUserWithEmailAndPassword(
        this.auth,
        data.email.trim(),
        data.password,
      );

    try {
      const photoUrl = await this.cloudinary.uploadProfilePhoto(
        data.photo,
      );

      await setDoc(doc(this.db, 'users', credential.user.uid), {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        age: data.age,
        email: credential.user.email,
        photoUrl,
        isActive: true,
        createdAt: serverTimestamp(),
      });

      return {
        uid: credential.user.uid,
        photoUrl,
      };
    } catch (error) {
      try {
        await deleteUser(credential.user);
      } catch {
        throw new Error(
          'Registration failed. The account may have been created, but cleanup was unsuccessful. Please contact support.',
        );
      }

      throw error;
    }
  }

  async login(
    email: string,
    password: string,
    rememberMe: boolean,
  ): Promise<LoggedInUser> {
    await setPersistence(
      this.auth,
      rememberMe
        ? browserLocalPersistence
        : browserSessionPersistence,
    );

    const credential = await signInWithEmailAndPassword(
      this.auth,
      email.trim(),
      password,
    );

    try {
      const userDocument = await getDoc(
        doc(this.db, 'users', credential.user.uid),
      );

      if (!userDocument.exists()) {
        throw new Error('PROFILE_NOT_FOUND');
      }

      const profile = userDocument.data();

      if (profile['isActive'] !== true) {
        throw new Error('ACCOUNT_DISABLED');
      }

      return {
        uid: credential.user.uid,
        firstName: profile['firstName'] as string,
        lastName: profile['lastName'] as string,
        email: credential.user.email ?? '',
        photoUrl: profile['photoUrl'] as string,
        age: profile['age'] as number,
      };
    } catch (error) {
      await signOut(this.auth);
      throw error;
    }
  }

  async getCurrentActiveUser(): Promise<LoggedInUser | null> {
    // Wait until Firebase restores the authentication session.
    await this.auth.authStateReady();

    const user = this.auth.currentUser;

    if (!user) {
      return null;
    }

    const userDocument = await getDoc(
      doc(this.db, 'users', user.uid),
    );

    if (!userDocument.exists()) {
      await signOut(this.auth);
      return null;
    }

    const profile = userDocument.data();

    if (profile['isActive'] !== true) {
      await signOut(this.auth);
      return null;
    }

    return {
      uid: user.uid,
      firstName: profile['firstName'] as string,
      lastName: profile['lastName'] as string,
      email: user.email ?? '',
      photoUrl: profile['photoUrl'] as string,
      age: profile['age'] as number,
    };
  }
    async sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(this.auth, email.trim());
}


  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}
