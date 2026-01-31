import { Wand2, CalendarClock, Share2, Mail, Layers, Zap } from "lucide-react";

const features = [
    {
        name: "AI Video Generation",
        description: "Turn text prompts into engaging short-form videos instantly. Our AI handles script, visuals, and voiceovers.",
        icon: Wand2,
    },
    {
        name: "Auto-Scheduler",
        description: "Plan your content calendar for months. Automatically post to YouTube, Instagram, and TikTok at optimal times.",
        icon: CalendarClock,
    },
    {
        name: "Multi-Platform Sync",
        description: "One click to rule them all. Publish the same video across all platforms simultaneously with optimized hashtags.",
        icon: Share2,
    },
    {
        name: "Email Campaigns",
        description: "Embed generated GIFs and video previews directly into your email marketing campaigns to boost CTR.",
        icon: Mail,
    },
    {
        name: "Brand Kits",
        description: "Maintain consistency with custom logos, fonts, and color palettes applied automatically to every video.",
        icon: Layers,
    },
    {
        name: "Lightning Fast",
        description: "Generate videos in under 60 seconds. No heavy rendering times, just pure creation speed.",
        icon: Zap,
    },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Everything you need to dominate short-form video
                    </h2>
                    <p className="mt-4 text-lg text-zinc-400">
                        Stop spending hours editing. Let VidMaxx handle the heavy lifting while you focus on creativity and strategy.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.name}
                            className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:border-white/20"
                        >
                            <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-indigo-500/0 via-indigo-500/0 to-indigo-500/10 opacity-0 transition group-hover:opacity-100" />

                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                <feature.icon className="h-6 w-6" aria-hidden="true" />
                            </div>

                            <h3 className="text-xl font-semibold leading-7 text-white">
                                {feature.name}
                            </h3>

                            <p className="mt-3 text-base leading-7 text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
