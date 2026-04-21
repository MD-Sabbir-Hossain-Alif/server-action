import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import { FileCode } from "@gravity-ui/icons";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
            <header className="flex h-16 items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    {/* <Logo /> */}
                    <div className="flex justify-center items-center gap-1 text-2xl">
                        <FileCode className="size-6"></FileCode>
                        <p className="font-bold ">Next Hero Server Action</p>
                    </div>
                </div>
                <ul className="flex items-center gap-4">
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/tasks">Tasks</Link>
                    </li>
                    <div>
                        <ThemeSwitch></ThemeSwitch>
                    </div>
                </ul>
            </header>
        </nav>
    );
};

export default Navbar;
