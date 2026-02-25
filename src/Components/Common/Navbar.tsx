import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Facebook, Twitter, Instagram, Twitch } from "lucide-react";

// Detailed Epic Eagle Logo Component
const EagleLogo = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 512 512"
        fill="currentColor"
        className={className}
    >
        <path d="M482.3,161.8c-2.3-5.3-7.5-8.8-13.3-8.8h-48v-24c0-6.6-5.4-12-12-12h-43.2l-37.4-49.9c-4.4-5.9-11.2-9.1-18.4-9.1H160c-12.8,0-23.3,10.4-23.7,23.2l-5.6,183.3c-0.1,3.4,1.4,6.7,4,8.9l118.4,103.6c5,4.3,12.3,4.6,17.6,0.5l50.8-39l61.2,46.2c3.4,2.5,7.7,3.3,11.8,2c4.1-1.2,7.4-4.2,8.9-8.1l29.4-76.4l27.1,7c6.4,1.6,13-1,16.2-6.7c3.3-5.7,2.2-12.9-2.6-17.5L343.8,242.1l131.6-62.8C481,176.6,484.5,167.1,482.3,161.8z M180.2,78h126l32.2,43h-24v24h48v31.4l0.1,0.1l0,0l26.2,26.2l-102.5,49l-61.9-46.7c-5.8-4.4-14-3.5-18.9,2.1L163,254.3L167.8,96.5C168,86.2,173.1,78,180.2,78z" />
        <path d="M96,314.5c0-6.6-5.4-12-12-12H44c-22.1,0-40,17.9-40,40v41.5c0,22.1,17.9,40,40,40h40c6.6,0,12-5.4,12-12s-5.4-12-12-12H44c-8.8,0-16-7.2-16-16v-41.5c0-8.8,7.2-16,16-16h40C90.6,326.5,96,321.1,96,314.5z" />
        <path d="M129.5,303.4c-4.9-4.4-12.5-4-16.9,0.9l-19.4,21.6c-4.3,4.8-13.8,6.8-21.6,8c-1.1,0.2-2.3,0.3-3.4,0.4c-6.6,0.6-11.4,6.5-10.8,13C57.9,353.3,63,358,69.5,358c0.6,0,1.2,0,1.8-0.1c1.3-0.1,2.5-0.2,3.8-0.5c14.2-2.1,30.3-5.9,39.2-15.8l17-19C135.7,317.7,134.4,307.8,129.5,303.4z" />
        <circle cx="216" cy="138" r="16" />
    </svg>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    // Scroll Control
    useEffect(() => {
        const controlNavbar = () => {
            if (typeof window !== 'undefined') {
                const currentScrollY = window.scrollY;

                // Hide if scrolling down past 100px
                // Show if scrolling up
                if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                    setIsVisible(false);
                } else {
                    setIsVisible(true);
                }

                lastScrollY.current = currentScrollY;
            }
        };

        window.addEventListener('scroll', controlNavbar);
        return () => window.removeEventListener('scroll', controlNavbar);
    }, []);

    // Disable body scroll when menu is open
    useEffect(() => {
        if (typeof window !== "undefined") {
            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
            return () => { document.body.style.overflow = 'auto'; };
        }
    }, [isOpen]);

    const navLinks = [
        { name: "HOME", to: "/", number: "01" },
        { name: "ABOUT", to: "/about", number: "02" },
        { name: "GAMES", to: "/games", number: "03" },
        { name: "GALLERY", to: "/gallery", number: "04" },
        { name: "REVIEWS", to: "/reviews", number: "05" },
        { name: "AWARDS", to: "/awards", number: "06" },
        { name: "CONTACT", to: "/contact", number: "07" },
    ];

    return (
        <>
            {/* Toggle Button - Fixed Top Left */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed top-6 left-6 z-[60] group flex items-center justify-center w-14 h-14 rounded-full bg-background/80 backdrop-blur-md border-2 transition-all duration-700 hover:scale-110 overflow-hidden ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'
                    } ${isOpen
                        ? 'border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.7)] rotate-180 translate-y-0 opacity-100' // always show when open
                        : 'border-border hover:border-red-600/50 hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]'
                    }`}
                aria-label="Toggle Menu"
            >
                <EagleLogo className={`w-8 h-8 transition-all duration-700 ${isOpen ? 'text-red-500 scale-90' : 'text-foreground group-hover:text-red-500'}`} />
            </button>

            {/* Full Screen Menu Overlay */}
            <div
                className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col lg:flex-row ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                    }`}
            >
                {/* Left Side Decorative Panel */}
                <div className={`hidden lg:flex w-full lg:w-1/2 relative flex-col justify-end p-16 transition-transform duration-1000 ease-out delay-150 ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
                    }`}>
                    {/* Background abstract overlay */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 via-black to-black z-10" />
                        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay scale-110" />
                    </div>

                    <div className="relative z-20 pl-8 border-l-4 border-red-600">
                        <EagleLogo className="w-24 h-24 text-red-600 mb-8 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)]" />
                        <h2 className="text-7xl font-black text-white uppercase tracking-tighter leading-none mb-1">EAGLE</h2>
                        <h2 className="text-7xl font-black text-transparent uppercase tracking-tighter leading-none" style={{ WebkitTextStroke: '2px rgba(220,38,38,0.8)' }}>STUDIOS</h2>
                        <p className="mt-8 text-neutral-400 max-w-md text-xl font-medium tracking-wide">Next-generation immersive gaming. Step into the arena.</p>
                    </div>
                </div>

                {/* Right Side - Navigation Links */}
                <div className="w-full lg:w-1/2 h-full flex flex-col items-center justify-start px-8 py-32 relative overflow-y-auto scrollbar-hide">
                    {/* Decorative cyber lines */}
                    <div className="absolute top-0 right-10 lg:right-20 w-px h-[150%] bg-gradient-to-b from-transparent via-red-600/30 to-transparent hidden lg:block pointer-events-none" />
                    <div className="absolute top-0 right-14 lg:right-24 w-px h-[150%] bg-gradient-to-b from-transparent via-red-600/10 to-transparent hidden lg:block pointer-events-none" />

                    <nav className="flex flex-col gap-8 lg:gap-10 w-full max-w-lg mb-24">
                        {navLinks.map((link, i) => (
                            <div
                                key={link.name}
                                className={`transform transition-all duration-700 ease-out ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'
                                    }`}
                                style={{ transitionDelay: `${200 + i * 75}ms` }}
                            >
                                <Link
                                    to={link.to}
                                    onClick={() => setIsOpen(false)}
                                    className="group flex flex-col relative"
                                >
                                    <div className="flex items-center gap-6">
                                        <span className="text-sm font-bold text-red-600/40 group-hover:text-red-500 transition-colors duration-300">
                                            {link.number}
                                        </span>
                                        <span className="text-5xl lg:text-6xl font-black text-white/50 tracking-tight uppercase group-hover:text-white transition-all duration-300 group-hover:translate-x-6 drop-shadow-md">
                                            {link.name}
                                        </span>
                                        <ChevronRight className="w-8 h-8 text-red-600 opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ml-auto" />
                                    </div>
                                    <div className="h-[2px] w-full bg-neutral-800 mt-6 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-red-600 w-0 group-hover:w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                                    </div>
                                </Link>
                            </div>
                        ))}

                        {/* Social Links Footer */}
                        <div
                            className={`flex items-center justify-center lg:justify-start gap-6 mt-16 transform transition-all duration-700 ease-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                }`}
                            style={{ transitionDelay: '800ms' }}
                        >
                            {[
                                { Icon: Twitch, url: "#" },
                                { Icon: Twitter, url: "#" },
                                { Icon: Instagram, url: "#" },
                                { Icon: Facebook, url: "#" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    className="w-12 h-12 shrink-0 rounded-full border-2 border-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                                >
                                    <social.Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Navbar;