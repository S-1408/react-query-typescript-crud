import { Menu } from "lucide-react";
// lucid - It's lightweight, tree-shakable, and commonly used with React + Tailwind.
type HeaderProps ={
    onMenuClick:()=>void
}
const Header = ({onMenuClick}:HeaderProps) => {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <button className="lg:hidden" onClick={onMenuClick}>
        <Menu size={22} />
      </button>

      <h1 className="text-lg font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        <span>🔔</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200">
          S
        </div>
      </div>
    </header>
  );
};

export default Header;