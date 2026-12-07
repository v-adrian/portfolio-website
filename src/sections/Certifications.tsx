import { certifications } from "@/data/certifications";

function Certifications() {
  return (
    <section
      id="certifications"
      className="grid grid-cols-1 gap-8 sm:grid-cols-[12rem_1fr]"
    >
      <h2 className="font-heading text-lg font-bold">Certifications</h2>
      <div className="space-y-4 divide-y">
        {certifications.map((item) => (
          <div key={item.id} className="space-y-1 pb-4">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-md italic">{item.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
