import Socials from "@/components/home/socials";

export default function Hero() {
  return (
    <section className="space-y-5 px-4 md:px-0">
      <h1 className="text-foreground text-4xl font-heading font-extrabold ">
        hi, im <span className="text-primary font-extrabold">Artur</span>
      </h1>
      <p className="font-heading text-lg font-extrabold leading-relaxed max-w-prose">
        i&apos;m a <span className="text-primary font-extrabold">software developer</span>, recently
        graduated from george brown polytechnic, located in toronto, passionate about
        <span className="text-primary font-extrabold"> web development</span> and eager to make it
        to <span className="text-primary font-extrabold">big tech</span>
      </p>
      <Socials />
    </section>
  );
}
