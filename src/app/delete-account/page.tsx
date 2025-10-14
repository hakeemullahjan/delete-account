// app/delete-account/page.tsx
export default function DeleteAccountPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md rounded-2xl bg-white p-8 shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Delete Your Account</h1>
        <p className="text-gray-700 mb-4">
          You can request to delete your account and all associated data by
          contacting our support team.
        </p>
        <p className="text-gray-700 mb-4">
          Please send an email to{" "}
          <a
            href="mailto:support@myapp.com?subject=Delete%20My%20Account"
            className="text-blue-600 underline"
          >
            info@droxlabs.com
          </a>{" "}
          with the subject <strong>“Delete My Account”</strong>.
        </p>
        <p className="text-gray-600 text-sm">
          We will confirm your request within 7 days of receipt.
        </p>
      </div>
    </main>
  );
}
