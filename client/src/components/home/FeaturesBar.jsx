import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Award,
} from "lucide-react";

function FeaturesBar() {
  return (
    <section className="bg-black border-y border-zinc-800 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-10 lg:px-20">
        <div className="flex items-center gap-5">
          <Truck className="text-yellow-500" size={35} />

          <div>
            <h1 className="uppercase tracking-[2px]">
              Free Shipping
            </h1>

            <p className="text-zinc-400 text-sm mt-2">
              On all orders above ₹999
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <Award className="text-yellow-500" size={35} />

          <div>
            <h1 className="uppercase tracking-[2px]">
              Premium Quality
            </h1>

            <p className="text-zinc-400 text-sm mt-2">
              Finest fabrics & materials
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <RotateCcw className="text-yellow-500" size={35} />

          <div>
            <h1 className="uppercase tracking-[2px]">
              Easy Returns
            </h1>

            <p className="text-zinc-400 text-sm mt-2">
              14 days hassle free returns
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <ShieldCheck className="text-yellow-500" size={35} />

          <div>
            <h1 className="uppercase tracking-[2px]">
              Secure Payments
            </h1>

            <p className="text-zinc-400 text-sm mt-2">
              100% safe & secure checkout
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesBar;