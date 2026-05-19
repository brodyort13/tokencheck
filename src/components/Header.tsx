import Logo from "./Logo";

export default function Header() {
  return (
    <header className="border-b-2 border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center px-4 py-5 sm:px-6">
        <Logo />
      </div>
    </header>
  );
}
