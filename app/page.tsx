import Image from "next/image";
import { TopNavBar } from "@/components/TopNavBar";

export default function HomePage() {
  return (
    <div className="relative">
      <TopNavBar />
      <main className="-mt-16">
        <section id="hero" className="flex flex-col items-center justify-center h-screen relative pt-16">
          <Image src="https://images.unsplash.com/photo-1763173998548-eada87ada4e6?q=80&w=2052&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Hero" width={1000} height={1000} className="w-full h-full object-cover absolute top-0 left-0" />
          <div className="relative z-10">
            <h2>Hero</h2>
            <p>The app is simple but effective.</p>
          </div>
          <p>Hero description</p>
        </section>
        <section id="about" className="flex flex-col items-center justify-center h-screen bg-amber-100">
          <h2>About</h2>
          <p>About the company</p>
        </section>
        <section id="pricing" className="flex flex-col items-center justify-center h-screen">
          <h2>Pricing</h2>
          <p>Pricing for the product</p>
        </section>
      </main>
    </div>
  );
}