
import { inject, Injectable } from '@angular/core';

import {
  createUserWithEmailAndPassword,
  deleteUser,
  type UserCredential,
} from 'firebase/auth';

import {
  doc,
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
}
