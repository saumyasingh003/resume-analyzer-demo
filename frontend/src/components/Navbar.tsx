import { BrainCircuit, Sailboat, Sparkles } from "lucide-react"
import { Button } from "./ui/button"

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Left Section */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-black shadow-md">
                        <Sailboat className="w-6 h-6 text-white" />
                    </div>

                    <div className="leading-tight">
                        <h1 className="text-xl font-bold tracking-tight text-black">
                            ResumeAI
                        </h1>
                        <p className="text-xs text-gray-500">
                            Powered by AI
                        </p>
                    </div>
                </div>

                {/* Right Button */}
                <Button
                    variant="outline"
                    className="flex items-center gap-2 text-sm font-medium border-gray-300 text-black hover:bg-gray-700 hover:text-white"
                >
                    {/* <Sparkles className="w-4 h-4" /> */}
                    AI-Powered ATS Analysis
                </Button>

            </div>
        </header>
    )
}

export default Navbar
