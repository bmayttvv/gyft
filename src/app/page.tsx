"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-[#919191] flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-16 leading-tight relative">
              A{" "}
              <span className="relative">
                <span className="absolute -bottom-1 -right-1 text-[#535353]">
                  NEW
                </span>
                <span className="absolute -bottom-2 -right-2 text-[#333333]">
                  NEW
                </span>
                <span className="relative text-white">NEW</span>
              </span>{" "}
              WAY
              <br />
              of{" "}
              <span className="relative">
                <span className="absolute -bottom-1 -right-1 text-[#535353]">
                  LEARNING
                </span>
                <span className="absolute -bottom-2 -right-2 text-[#333333]">
                  LEARNING
                </span>
                <span className="relative text-white">LEARNING</span>
              </span>
            </h1>

            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-white">WHO ARE WE</h2>
              <p className="text-[#919191] text-lg leading-relaxed max-w-3xl mx-auto">
                lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum
                lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum
                lorem impsum lorem impsum lorem impsum lorem impsum
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-white">
                WHY CHOOSE US
              </h2>
              <p className="text-[#919191] text-lg leading-relaxed max-w-3xl mx-auto">
                lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum
                lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum
                lorem impsum lorem impsum lorem impsum lorem impsum lorem impsum
              </p>
            </div>

            <Link href="/dashboard">
              <Button
                variant="outline"
                className="bg-black text-white border-[#535353]  px-8 py-3 text-lg"
              >
                GET STARTED
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
