const PricingSection = () => {
  return (
    <section className="px-4 text-center">

      <h2 className="text-2xl font-bold mb-6">Pricing</h2>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-base-200 p-6 rounded-xl">
          <h3 className="font-bold">Basic</h3>
          <p className="text-2xl font-bold my-3">$50</p>
          <p className="text-sm opacity-70">Simple landing page</p>
        </div>

        <div className="bg-base-200 p-6 rounded-xl border-2 border-primary">
          <h3 className="font-bold">Standard</h3>
          <p className="text-2xl font-bold my-3">$100</p>
          <p className="text-sm opacity-70">Multi-page website</p>
        </div>

        <div className="bg-base-200 p-6 rounded-xl">
          <h3 className="font-bold">Premium</h3>
          <p className="text-2xl font-bold my-3">$200</p>
          <p className="text-sm opacity-70">Full React app</p>
        </div>

      </div>

    </section>
  );
};

export default PricingSection;