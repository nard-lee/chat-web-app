import { Link } from "react-router-dom";

function LandPage() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans selection:bg-blue-500 selection:text-white">

            <nav className="p-8 flex justify-between items-center border-b border-white/5">
                <span className="text-xl font-bold tracking-tighter uppercase">FireSpear_</span>
                <div className="flex gap-8 text-sm font-medium text-zinc-400">
                    <Link to="/docs" className="hover:text-white transition-colors">Docs</Link>
                    <Link to="/github" className="hover:text-white transition-colors">Github</Link>
                </div>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-center px-6">
                <div className="max-w-3xl w-full">
                    <h1 className="text-7xl md:text-9xl font-bold tracking-tightest leading-[0.8] mb-12">
                        AUTH.<br />
                        <span className="text-blue-600">STABLE.</span>
                    </h1>

                    <p className="text-zinc-500 text-lg md:text-xl max-w-md mb-12 leading-relaxed border-l-2 border-blue-600 pl-6">
                        A production-ready authentication engine built on Prisma, MySQL, and Socket.io.
                        Zero fluff. Total control.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-0">
                        <Link
                            to="/login"
                            className="bg-blue-600 text-white px-10 py-5 font-bold text-lg hover:bg-blue-700 transition-all text-center border border-blue-600"
                        >
                            LOGIN
                        </Link>
                        <Link
                            to="/signup"
                            className="bg-transparent text-white px-10 py-5 font-bold text-lg hover:bg-white hover:text-black transition-all text-center border border-white/10 sm:border-l-0"
                        >
                            SIGNUP
                        </Link>
                    </div>
                </div>
            </main>

            <footer className="p-8 border-t border-white/5 flex justify-between items-center text-[10px] tracking-[0.2em] text-zinc-600 font-bold uppercase">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
                    System Operational
                </div>
                <div>©2025 FireSpear Engine</div>
            </footer>
        </div>
    );
}

export default LandPage;