import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#17161a] text-white/80 py-12">
            <div className="max-w-[1300px] w-full mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center">
                <p className="text-[15px] max-w-md mx-auto">
                    © {new Date().getFullYear()}. Made with passion by{" "}
                    <Link href="/" className="hover:text-[var(--color-brand)] transition-colors">
                        Zaman Iqbal
                    </Link>
                    .
                    <br /> All right reserved.
                </p>
            </div>
        </footer>
    );
}
