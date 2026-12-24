'use client';

import { signIn, signOut } from 'next-auth/react';

export function SignOut() {
  return (
    <button type="button" className="blog-guestbook-auth" onClick={() => signOut()}>
      Sign out
    </button>
  );
}

export function SignIn() {
  return (
    <button type="button" className="blog-guestbook-auth blog-guestbook-auth--primary" onClick={() => signIn('github')}>
      <img alt="GitHub logo" src="/github-logo.svg" width="20" height="20" />
      <span>Sign in with GitHub</span>
    </button>
  );
}