import { Github, Instagram, Mail, MessageCircle } from "lucide-react";
import { ContractList } from "../../../personalData";

type contract = {
  id: string;
  name: string;
  link: string;
};

export default function AboutSection() {
  const contractList: contract[] = ContractList;

  const IconRenderer = (id: string) => {
    switch (id) {
      case "IG":
        return <Instagram />;
      case "Email":
        return <Mail />;
      case "GitHub":
        return <Github />;
      case "Line":
        return <MessageCircle />;
    }
  };

  return (
    <section id="about" className="py-24 px-4 relative">
      {""}
      <div className="contianer mx-auto max-w-5xl">
        <h2 className="text-xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">ME</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start ">
          {/* Left About */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Web Developer & Tech Creator
            </h3>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
              ullam, distinctio iste accusantium rem mollitia provident, dolor
              impedit unde quam cum molestias minima fuga voluptas repellat,
              reprehenderit eligendi vel consectetur.
            </p>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
              ullam, distinctio iste accusantium rem mollitia provident, dolor
              impedit unde quam cum molestias minima fuga voluptas repellat,
              reprehenderit eligendi vel consectetur.
            </p>
          </div>
          {/* Right About */}
          <div className="space-y-6">
            {contractList.map((contract) => {
              return (
                <div className="w-full h-14 rounded-2xl bg-sky-950 shadow-white shadow-lg card-hover">
                  <div className="h-full flex flex-row items-center justify-between">
                    <span className="ml-5 font-bold text-primary-foreground flex flex-row gap-3">
                      {IconRenderer(contract.id)}
                      {contract.id}
                    </span>
                    <a href={contract.link}>
                      <span className="mr-5 font-bold text-primary">
                        {contract.name}
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
