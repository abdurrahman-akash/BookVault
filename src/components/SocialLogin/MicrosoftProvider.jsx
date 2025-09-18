const MicrosoftProvider = () => {
  const handleMicrosoftSignIn = () => {
    console.log("Microsoft Sign In clicked");
    // Handle Microsoft authentication
  }
  return (
    <div>
      {/* Microsoft Sign In */}
              <button
                onClick={handleMicrosoftSignIn}
                className="btn btn-outline w-full text-black hover:text-white"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#F25022" d="M0 0h11.5v11.5H0z" />
                  <path fill="#00A4EF" d="M12.5 0H24v11.5H12.5z" />
                  <path fill="#7FBA00" d="M0 12.5h11.5V24H0z" />
                  <path fill="#FFB900" d="M12.5 12.5H24V24H12.5z" />
                </svg>
                Continue with Microsoft
              </button>
    </div>
  )
};

export default MicrosoftProvider;
