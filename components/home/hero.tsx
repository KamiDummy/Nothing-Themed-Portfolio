import Socials from "@/components/home/socials";

export default function Hero() {
  return (
    <section className="space-y-5 px-4 md:px-0">
      <h1 className="text-foreground text-4xl font-heading font-extrabold ">
        hi, i&apos;m <span className="text-primary font-extrabold">Artur</span>
      </h1>
      <p className="font-heading text-lg font-extrabold leading-relaxed max-w-prose">
        i&apos;m a <span className="text-primary font-extrabold">full-stack developer</span> in{" "}
        <span className="text-primary font-extrabold">toronto</span> and a recent george brown
        polytechnic <span className="text-primary font-extrabold">graduate</span>. i like figuring
        out how things work by <span className="text-primary font-extrabold">building my own</span>.
      </p>
      <Socials />
    </section>
  );
}
