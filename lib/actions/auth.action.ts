"use server";

import { auth, db } from "@/firebase/admin";
import { cookies } from "next/headers";

// Session duration (1 week)
const SESSION_DURATION = 60 * 60 * 24 * 7;

// ------------------
// Set session cookie
// ------------------
export async function setSessionCookie(idToken: string) {
  const cookieStore = await cookies();

  // Create session cookie
  const sessionCookie = await auth.createSessionCookie(idToken, {
    expiresIn: SESSION_DURATION * 1000, // ms
  });

  // Store cookie in browser
  cookieStore.set("session", sessionCookie, {
    maxAge: SESSION_DURATION,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    sameSite: "lax",
  });
}

// ------------------
// Sign up user
// ------------------
export async function signUp(params: SignUpParams) {
  const { uid, name, email } = params;

  try {
    // Check if user already exists in Firestore (by email)
    const existingUser = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (!existingUser.empty) {
      return {
        success: false,
        message: "User already exists. Please sign in.",
      };
    }

    // Save user profile to Firestore
    await db.collection("users").doc(uid).set({
      name,
      email,
      createdAt: new Date(),
    });

    return {
      success: true,
      message: "Account created successfully. Please sign in.",
    };
  } catch (error: any) {
    console.error("Error creating user:", error);

    if (error.code === "auth/email-already-exists") {
      return {
        success: false,
        message: "This email is already in use",
      };
    }

    return {
      success: false,
      message: "Failed to create account. Please try again.",
    };
  }
}

// ------------------
// Sign in user
// ------------------
export async function signIn(params: SignInParams) {
  const { email, idToken } = params;

  try {
    // Ensure user exists in Firebase Auth
    const userRecord = await auth.getUserByEmail(email);
    if (!userRecord) {
      return {
        success: false,
        message: "User does not exist. Please create an account.",
      };
    }

    // Set session cookie
    await setSessionCookie(idToken);

    return {
      success: true,
      message: "Signed in successfully.",
    };
  } catch (error: any) {
    console.error("Error during sign in:", error);

    return {
      success: false,
      message: "Failed to log into account. Please try again.",
    };
  }
}

// ------------------
// Sign out user
// ------------------
export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// ------------------
// Get current user
// ------------------
export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) return null;

  try {
    const decodedClaims = await auth.verifySessionCookie(sessionCookie, true);

    // Get user profile from Firestore
    const userDoc = await db.collection("users").doc(decodedClaims.uid).get();
    if (!userDoc.exists) return null;

    return {
      ...userDoc.data(),
      id: userDoc.id,
    } as User;
  } catch (error) {
    console.error("Error verifying session:", error);
    return null; // invalid or expired session
  }
}

// ------------------
// Check authentication
// ------------------
export async function isAuthenticated() {
  const user = await getCurrentUser();
  return !!user;
}




