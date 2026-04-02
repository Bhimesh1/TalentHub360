"use client"

export default function LogoTicker() {
    const logos = [
        "Diakovere", "Euro Akademie", "FreiLacke", "Imparat", "IST", "ALSO", "iu", "Caterpillar", "DEB", "Kresse", "Klocke Gruppe", "Belz", "WestRock", "VR Bank", "RedSun"
    ];

    return (
        <div className="w-full bg-white border-y border-slate-100 py-10 overflow-hidden">
            <div className="container mx-auto px-4 mb-8 text-center">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Trusted by 900+ German Employers</p>
            </div>
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-16 px-16">
                    {logos.concat(logos).map((logo, index) => (
                        <span key={index} className="text-2xl font-bold text-slate-300 hover:text-slate-500 transition-colors cursor-default select-none">
                            {logo}
                        </span>
                    ))}
                </div>
                {/* Duplicate for smooth loop - we're using tailwind config for animation or custom style below */}
                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-16 px-16">
                    {logos.concat(logos).map((logo, index) => (
                        <span key={index + 100} className="text-2xl font-bold text-slate-300 hover:text-slate-500 transition-colors cursor-default select-none">
                            {logo}
                        </span>
                    ))}
                </div>
            </div>

            {/* Style injection for marquee as it might not be in tailwind config */}
            <style jsx>{`
            .animate-marquee {
                animation: marquee 40s linear infinite;
            }
            .animate-marquee2 {
                animation: marquee2 40s linear infinite;
            }
            @keyframes marquee {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-100%); }
            }
            @keyframes marquee2 {
                0% { transform: translateX(100%); }
                100% { transform: translateX(0%); }
            }
        `}</style>
        </div>
    )
}
