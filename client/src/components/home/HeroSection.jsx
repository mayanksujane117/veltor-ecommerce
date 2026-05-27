import banner from "../../data/banner";

function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      <img
        src={banner.image}
        alt=""
        className="absolute inset-0  w-full h-full object-cover opacity-100"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 px-10 lg:px-20 flex items-center min-h-screen">
        <div className="max-w-3xl">
          <h1 className="text-7xl lg:text-9xl font-bold leading-tight">
            {banner.title}
          </h1>

          <p className="text-zinc-300 mt-8 text-xl leading-9">
            {banner.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;