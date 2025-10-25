import logo from '../assets/logo2.png';

export default function Header() {
  return (
    <header className="bg-[#0F5288] top-0 sticky z-30 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-4">
        <div className="flex items-center justify-center space-x-3">
           <img src={logo} alt="DeerNews logo" className="w-15 h-15" />
          <h1 className="text-4xl font-bold tracking-tight text-white">DeerNews</h1>
        </div>
        <p className="text-center text-slate-300 mt-2 text-sm">Your source for all news related to Deerwalk Sifal School</p>
      </div>
    </header>
  );
}
