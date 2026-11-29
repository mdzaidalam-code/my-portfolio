import { profile } from "../data/portfolio";

export default function Footer(){
    return(
        <footer className="flex items-center justify-center text-sm text-slate-500 px-6 py-8">
            <p>
                Designed and built by <span className="text-emerald-400">
                    {profile.name}
                </span> .{" "} {new Date().getFullYear()}
            </p>
        </footer>
    )
}