import Socials from "./socials";

export default function Hero() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-0 py-8 md:space-y-16 md:px-4 md:py-12">
      <section className="space-y-5 px-4 md:px-0">
        <h1 className="text-foreground text-4xl font-heading font-semibold ">
          hi, im <span className="text-primary font-extrabold">Artur</span>
        </h1>
        <p className="font-heading text-lg font-semibold leading-relaxed max-w-prose">
          i&apos;m a <span className="text-primary font-extrabold">Software developer</span>,
          recently graduated from George Brown Polytechnic, located in toronto, passionate about
          <span className="text-primary font-extrabold"> web development</span> and eager to make it
          to <span className="text-primary font-extrabold">Big Tech</span>
        </p>
        <Socials />
      </section>
    </div>
  );
}
