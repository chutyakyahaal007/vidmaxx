import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black pt-16 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                                <Video className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">
                                VidMaxx
                            </span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            The #1 AI-powered short video generator and scheduler for content creators and marketers. Scale your content effortlessly.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Youtube className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Product</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Features</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Pricing</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Integrations</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Documentation</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">API Reference</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Blog</Link></li>
                            <li><Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">Community</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay effective</h3>
                        <p className="text-zinc-400 text-sm mb-4">
                            Join our newsletter for the latest AI video trends.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
                            />
                            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} VidMaxx Inc. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm">
                        <Link href="#" className="text-zinc-500 hover:text-zinc-300">Privacy Policy</Link>
                        <Link href="#" className="text-zinc-500 hover:text-zinc-300">Terms of Service</Link>
                        <Link href="#" className="text-zinc-500 hover:text-zinc-300">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
