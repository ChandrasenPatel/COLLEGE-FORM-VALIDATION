
function ThankYou() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center shadow-xl sm:px-12">

                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <svg
                        className="h-10 w-10 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 12l4 4L19 6"
                        />
                    </svg>
                </div>

                {/* Heading */}
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-600">
                    Registration Successful
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Thank You!
                </h1>

                <p className="mx-auto mt-4 max-w-sm leading-7 text-slate-600">
                    Your registration has been submitted successfully.
                    Your information has been received.
                </p>

                <div className="mt-8 rounded-xl border border-green-100 bg-green-50 px-4 py-4">
                    <p className="text-sm font-medium text-green-800">
                        ✓ Your submission is complete
                    </p>
                    <p className="mt-1 text-sm text-green-700">
                        Thank you for taking the time to register.
                    </p>
                </div>

                <p className="mt-8 text-xs text-slate-400">
                    Please keep this page for your reference.
                </p>
            </div>
        </div>
    );
}

export default ThankYou;
