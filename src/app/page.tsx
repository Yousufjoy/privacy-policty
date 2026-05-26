export default function Home() {
  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-8 border border-red-100">
        <h1 className="text-3xl font-bold text-red-600 mb-6 text-center">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-gray-700 text-sm leading-relaxed">
          <p>
            This application provides a secure platform for users to access and
            use its services. This Privacy Policy explains how we collect, use,
            and protect information.
          </p>

          <div>
            <h2 className="text-lg font-semibold text-red-600 mb-2">
              Information Collection
            </h2>
            <p>
              In order to provide full functionality, the app requires users to
              register and log in. During registration, we may collect basic
              information such as email, username, and password. This
              information is stored securely and is not shared with third
              parties without consent.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-red-600 mb-2">
              Third-Party Services
            </h2>
            <p>
              The app may use third-party services, such as analytics or
              advertising tools, which may collect non-personal, anonymous data
              such as device type, crash reports, or general usage statistics.
              These services operate under their own privacy policies.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-red-100">
          <h2 className="text-lg font-semibold text-red-600 mb-2">
            Contact Us
          </h2>
          <p className="text-gray-700 text-sm">
            If you have any questions about this Privacy Policy, you may contact
            us via email:
          </p>
          <p className="text-gray-700 text-sm mt-2">
            📧 info@99explainers.com
          </p>
        </div>
      </div>
    </div>
  );
}