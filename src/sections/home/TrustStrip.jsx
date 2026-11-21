import Container from "../../components/common/Container";

const trustPoints = [
  {
    value: "7+ Years",
    label: "Sales experience",
  },
  {
    value: "URSA Mabati",
    label: "Roofing products",
  },
  {
    value: "Across Kenya",
    label: "Customer service",
  },
  {
    value: "Personal Support",
    label: "Guidance from Brian",
  },
];

const TrustStrip = () => {
  return (
    <section className="border-b border-gray-100 bg-white py-8">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
          {trustPoints.map((point) => (
            <div key={point.label} className="text-center">
              <h3 className="text-base font-extrabold text-brand-900 sm:text-lg">
                {point.value}
              </h3>

              <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                {point.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TrustStrip;