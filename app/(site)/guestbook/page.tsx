import { auth } from 'app/auth';
import { getGuestbookEntries } from 'app/db/queries';
import { SignIn, SignOut } from './buttons';
import { Suspense } from 'react';
import Form from './form';

export const metadata = {
  title: 'Guestbook',
  description: 'Sign my guestbook and leave your mark.',
};

export default function GuestbookPage() {
  return (
    <div className="site-page">
      <h2 className="blog-index-heading">Guestbook</h2>
      <div className="blog-prose">
        <Suspense>
          <GuestbookForm />
          <GuestbookEntries />
        </Suspense>
      </div>
    </div>
  );
}

async function GuestbookForm() {
  let session = await auth();

  return session?.user ? (
    <>
      <Form />
      <SignOut />
    </>
  ) : (
    <SignIn />
  );
}

async function GuestbookEntries() {
  let entries = await getGuestbookEntries();

  if (entries.length === 0) {
    return null;
  }

  return entries.map((entry) => (
    <p key={entry.id} className="blog-guestbook-entry">
      <span className="blog-guestbook-entry-author">{entry.created_by}:</span>{' '}
      {entry.body}
    </p>
  ));
}