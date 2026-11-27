import { useDispatch, useSelector } from "react-redux";
import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "../store/themeSlice";

export default function ThemeToggle() {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme.mode);
    const isLight = mode === "light";
    const label = isLight ? "Switch to dark mode" : "Switch to light mode";

    return (
        <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={label}
            title={label}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:bg-white/10 hover:text-white active:scale-90"
        >
            <Sun
                size={20}
                className={`absolute transition-all duration-300 ${
                    isLight ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
            />
            <Moon
                size={20}
                className={`absolute transition-all duration-300 ${
                    isLight ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
                }`}
            />
        </button>
    );
}