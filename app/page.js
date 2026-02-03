import FloatingCard from "@/components/FloatingCard";
import { FileText, CheckSquare, Gavel, Receipt } from "lucide-react";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 relative bg-gradient-to-br from-white via-blue-50 to-purple-50 overflow-hidden">
      {/* Left Content */}
      <div className="max-w-lg font-medium space-y-6 z-30 relative">
        <h1 className="text-4xl text-[#6F72A8]">
          A single platform to <br></br> <span className="font-bold">manage</span> every part of <br></br>your <span className="font-bold">legal work</span>
        </h1>
        <p className="text-lg text-[#2E43FF]">
          Track matters, coordinate schedules, manage clients, centralize
          documents, and handle communication – all in one system.
        </p>
      </div>

      {/* Right Floating Elements */}
      <div className="w-full md:w-1/2 relative z-30">
        {/* Desktop floating cards */}
        <div className="hidden md:block relative w-full h-100">
          <FloatingCard
            color="bg-[#2E43FF]"
            rotation="top-[210px] left-[60px] rotate-[12deg] z-20 shadow-xl"
            icon={<Receipt size={20} />}
            label="Billing    "
          />
          <FloatingCard
            color="bg-[#E37B2C]"
            rotation="top-[308px] left-[3px] rotate-[-6deg] z-90 shadow-xl"
            icon={<Gavel size={20} />}
            label="Matters"
          />
          <FloatingCard
            color="bg-[#322847] text-[#E37B2C]"
            // rotation="top-[220px] left-[60px] rotate-[12deg] z-10 shadow-xl"
            rotation="top-[420px] left-[10px] z-30 shadow-lg"
            icon={<CheckSquare size={20} />}
            label="Tasks"
          />
          <FloatingCard
            color="bg-[#322847]"
            rotation="top-[405px] left-[200px] rotate-[-10deg] z-20 shadow-xl"
            icon={<FileText size={20} />}
            label="Documents"
          />
          <FloatingCard
            rotation="top-[280px] left-[150px] right-[14%] z-30 shadow-lg"
            variant="message"
            color="bg-[#A4AAEF]"
            icon={null}
            label="Message"
/>

        </div>

        {/* Mobile simplified stacked cards */}
        <div className="block md:hidden space-y-4 mt-8">
          <FloatingCard color="bg-[#2E43FF]" rotation="" icon={<Receipt size={20} />} label="Billing" />
          <FloatingCard color="bg-[#E37B2C]" rotation="" icon={<Gavel size={20} />} label="Matters" />
          <FloatingCard color="bg-[#322847]" rotation="" icon={<CheckSquare size={20} />} label="Tasks" />
          <FloatingCard color="bg-[#322847]" rotation="" icon={<FileText size={20} />} label="Documents" />
          <FloatingCard rotation="" variant="message" color="bg-[#A4AAEF]" icon={null} label="" />
        </div>
      </div>

      {/* Background Blur Shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-300 rounded-full blur-[120px] opacity-70 z-0"></div>
      <div className="absolute top-48 -right-32 w-96 h-96 bg-purple-300 rounded-full blur-[120px] opacity-70 z-0"></div>
    </section>
  );
}
