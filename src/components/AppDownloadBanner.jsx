import { useState, useEffect } from 'react'

function AppDownloadBanner() {
  const [hidden, setHidden] = useState(false)
  const [showDesktopQR, setShowDesktopQR] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem('appbrew-download-banner-dismissed')
    if (dismissed === 'true') setHidden(true)
  }, [])

  const handleDismiss = () => {
    setHidden(true)
    sessionStorage.setItem('appbrew-download-banner-dismissed', 'true')
  }

  const navigateToAppStore = () => {
    window.open('https://play.google.com/store/apps/details?id=com.palmonas', '_blank')
  }

  if (hidden) return null

  return (
    <>
      {/* Mobile bottom banner */}
      <div className="fixed inset-x-0 bottom-0 z-50 block bg-[#f8f5f5] md:hidden">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-3">
            <img
              loading="lazy"
              src="//palmonas.com/cdn/shop/files/Logo_Resizing_512-512_64x64.png?v=1705732022"
              alt="Palmonas"
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <div className="leading-tight">
              <div className="text-[12px] text-black">Get the app now</div>
              <div className="text-[12px] text-black/70">Get the exclusive offers on App</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={navigateToAppStore}
              className="rounded-full bg-black px-3 py-2 text-[12px] text-white"
            >
              Open in App
            </button>
            <button
              aria-label="Dismiss"
              onClick={handleDismiss}
              className="p-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#000" viewBox="0 0 16 16">
                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop floating CTA with QR panel */}
      <div className="fixed bottom-5 left-5 z-40 hidden select-none lg:block">
        <div
          className="relative inline-flex items-center gap-2 rounded-full bg-black px-4 py-3 text-sm font-semibold text-white shadow-xl"
          onMouseEnter={() => setShowDesktopQR(true)}
          onMouseLeave={() => setShowDesktopQR(false)}
          onFocus={() => setShowDesktopQR(true)}
          onBlur={() => setShowDesktopQR(false)}
          role="button"
          tabIndex={0}
        >
          <img
            loading="lazy"
            src="//palmonas.com/cdn/shop/files/Logo_Resizing_512-512_64x64.png?v=1705732022"
            alt="Palmonas"
            width={24}
            height={24}
            className="h-6 w-6"/>
          <span>DOWNLOAD APP</span>

          {showDesktopQR && (
            <div className="absolute -top-3 left-0 mb-4 w-[340px] -translate-y-full rounded-xl bg-black p-5 text-center text-white shadow-2xl">
              <div className="text-2xl font-bold">Get our app now!</div>
              <div className="mt-2 text-base opacity-80">Scan the QR code below!</div>
              <div className="mx-auto mt-3 h-[284px] w-[284px] rounded bg-white" />
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default AppDownloadBanner
