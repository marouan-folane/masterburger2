import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { RecipeGrid } from "@/components/RecipeGrid";
import { About } from "@/components/About";
import { GlobalMap } from "@/components/GlobalMap";
import { Newsletter } from "@/components/Newsletter";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Marquee />
                <RecipeGrid />
                <About />
                <GlobalMap />
                <Newsletter />
                <Testimonials />
            </main>
            <Footer />
        </>
    );
}
