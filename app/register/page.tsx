import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RegisterContent } from "@/components/RegisterContent";
import Image from "next/image";
export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FFDADA] min-h-[calc(100vh-130px)] flex items-center justify-center p-4 md:p-8">
        <div className="bg-[#ffa6b5a9] grid grid-cols-1 md:grid-cols-2 md:gap-6 md:p-6 w-full max-w-6xl shadow-lg">
          <RegisterContent />
          <div className="bg-[#e9b9c1] hidden md:flex relative w-full h-56 md:w-100 md:h-75 overflow-hidden md:rounded-[5px] self-center justify-self-center">
            <Image
              src={`/images/madohomu_1.jpg`}
              alt={`Madohomu`}
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
