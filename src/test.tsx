<main className="flex-grow flex items-center justify-center p-4">
  <div className="w-full max-w-5xl">
    <div className="bg-white shadow-2xl rounded-xl overflow-hidden">
      <div className="p-8 md:p-12 flex flex-col items-center text-center">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-4">
          Connect Your Facebook Page
        </h1>
        <p className="text-base lg:text-lg text-gray-600 max-w-3xl">
          Get started in under 60 seconds.
        </p>
        <p className="mb-8 ">
          We're using Facebook's official API to securely connect your page.
        </p>
        {/* --- TrustBuildingSection Inlined --- */}
        <div className="w-full max-w-4xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-gray-700">
            <div className="flex items-start">
              {/* CheckIcon Inlined */}
              <div className="text-green-500 w-6 h-6 mr-3 flex-shrink-0">
                <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center">
                  <div className="w-2 h-3 border-b-2 border-r-2 border-current transform rotate-45 -translate-y-px"></div>
                </div>
              </div>
              <div>
                <p className="font-semibold mb-1">What we need</p>
                <p className="text-sm">
                  Access to your business pages to read and reply to comments.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              {/* XIcon Inlined */}
              <div className="text-red-500 w-6 h-6 mr-3 flex-shrink-0">
                <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-center relative">
                  <div className="absolute w-3 h-[2px] bg-current transform rotate-45"></div>
                  <div className="absolute w-3 h-[2px] bg-current transform -rotate-45"></div>
                </div>
              </div>
              <div>
                <p className="font-semibold mb-1">What we don't do</p>
                <p className="text-sm">
                  We will never post on your personal timeline or access your
                  private information.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              {/* LockIcon Inlined */}
              <div className="text-blue-500 w-8 h-8 mr-3 flex-shrink-0">
                <div className="w-full h-full rounded-full border-2 border-current flex items-center justify-end flex-col p-1 pb-1.5">
                  <div className="w-3 h-2 border-2 border-current rounded-t-full border-b-0 -mb-px"></div>
                  <div className="w-4 h-3 bg-current rounded-sm"></div>
                </div>
              </div>
              <div>
                <p className="font-semibold mb-1">Peace of mind</p>
                <p className="text-sm">
                  You can revoke access to our app at any time directly from
                  your Facebook settings.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:flex gap-10   ">
          <div className="w-full max-w-4xl mb-6">
            <div className="relative aspect-video">
              <video
                ref={videoRef}
                className="w-full h-full object-cover rounded-xl [&:fullscreen]:object-contain"
                playsInline
                controls
                muted={isMuted}
                poster="https://placehold.co/640x360/cccccc/ffffff?text=Login+Video"
              >
                <source src="/fb_login.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {isMuted && (
                <button
                  onClick={handleUnmute}
                  className="absolute bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-md shadow-lg hover:bg-yellow-600 transition"
                >
                  Unmute
                </button>
              )}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold   mb-4 text-center gradient-bg-hero bg-clip-text text-transparent animate-gradient">
              Connect With
            </h2>
            <div className=" w-full max-w-5xl flex flex-row flex-wrap justify-center items-center gap-4">
              <button
                onClick={handleFacebookLogin}
                className=" ping-button flex-1 min-w-[140px] max-w-[350px] flex items-center justify-center py-3 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#1877F2] text-white hover:bg-[#166FE5] focus:ring-[#1877F2]"
              >
                <FaFacebook size={20} className="mr-3" />
                Facebook
              </button>
            </div>

            <div className="mt-4 text-center text-gray-400 text-sm">
              More platforms coming soon
              <div className="w-full max-w-5xl flex flex-row flex-wrap justify-center items-center gap-4 mt-5">
                <button
                  disabled
                  className="flex-1 min-w-[160px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                >
                  <FaWhatsapp size={22} className="mr-2" /> WhatsApp
                  {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700 ">
                        Coming Soon
                      </span> */}
                </button>

                <button
                  disabled
                  className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                >
                  <FaGoogle size={22} className="mr-2" />
                  <span className="mr-6">Google</span>
                  {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                </button>

                <button
                  disabled
                  className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                >
                  <FaInstagram size={22} className="mr-2" /> Instagram
                  {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                </button>

                <button
                  disabled
                  className="flex-1 min-w-[140px] flex items-center justify-center py-3 px-4 rounded-lg shadow border bg-gray-100 text-gray-400 cursor-not-allowed relative group"
                >
                  <FaYoutube size={22} className="mr-2" /> YouTube
                  {/* <span className="absolute top-0 right-2 text-xs text-gray-500 group-hover:text-gray-700">
                        Coming Soon
                      </span> */}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>;
