import { X } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white px-6 py-8 text-center">
        <h1 className="text-4xl font-light text-gray-700 mb-2">Sorry, you have been blocked</h1>
        <p className="text-gray-500 text-lg">You are unable to access yoursite.gg</p>
      </div>

      {/* Browser Mockup */}
      <div className="flex justify-center px-6 py-12">
        <div className="w-full max-w-4xl">
          {/* Browser Frame */}
          <div className="bg-gray-400 rounded-t-lg px-4 py-3 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 bg-gray-300 rounded mx-4 px-3 py-1">
              <div className="text-sm text-gray-600">yoursite.gg/tos</div>
            </div>
          </div>

          {/* Browser Content */}
          <div className="bg-white rounded-b-lg p-16 min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <X className="w-12 h-12 text-white" strokeWidth={3} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Why blocked section */}
          <div>
            <h2 className="text-xl font-medium text-gray-700 mb-4">Why have I been blocked?</h2>
            <p className="text-gray-600 leading-relaxed">
              This website is using a security service to protect itself from online attacks. The action you just
              performed triggered the security solution. There are several actions that could trigger this block
              including submitting a certain word or phrase, a SQL command or malformed data.
            </p>
          </div>

          {/* What to do section */}
          <div>
            <h2 className="text-xl font-medium text-gray-700 mb-4">What can I do to resolve this?</h2>
            <p className="text-gray-600 leading-relaxed">
              You can email the site owner to let them know you were blocked. Please include what you were doing when
              this page came up and the Cloudflare Ray ID found at the bottom of this page.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-sm text-gray-500 text-center space-x-4">
            <span>Cloudflare Ray ID: 9695c2c0fdc02523</span>
            <span>•</span>
            <span>
              Your IP: <button className="text-blue-600 hover:underline">Click to reveal</button>
            </span>
            <span>•</span>
            <span>
              Performance & security by{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Cloudflare
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
