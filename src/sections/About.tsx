function About() {
  return (
    <section id="about" className="grid grid-cols-1 gap-8 sm:grid-cols-[12rem_1fr]">
      <h2 className="font-heading text-lg font-bold">About</h2>
      <div className="space-y-4 text-lg">
        <p>
          I'm a Computer Science graduate who builds full-stack software and
          engineers the infrastructure that keeps it fast, secure, and
          reliable. On the development side, I work with TypeScript, React,
          Python, Django, and AI/ML integrations; on the infrastructure side, I
          deploy Dockerized workloads, harden Linux servers, and architect
          segmented multi-WAN and VLAN networks.
        </p>
        <p>
          Outside of client work, I enjoy gaming, self-improvement, and
          building homelab infrastructure—constantly experimenting with
          virtualization, firewalls, and automation to become a stronger
          engineer every day.
        </p>
      </div>
    </section>
  );
}

export default About;
