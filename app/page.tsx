export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Censorship Circumvention
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Bypass Government VPN Blocks —{" "}
          <span className="text-[#58a6ff]">Stay Free Online</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Rotating proxy endpoints, traffic obfuscation, and multi-protocol support designed for users in heavily censored regions. Journalists, activists, and everyday citizens trust FreePass.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $15/mo
        </a>
        <p className="mt-4 text-xs text-[#6e7681]">Cancel anytime. No logs. No tracking.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          { icon: "🔄", title: "Rotating Endpoints", desc: "Hundreds of IPs across 30+ countries refreshed every 10 minutes." },
          { icon: "🛡️", title: "Traffic Obfuscation", desc: "Disguise VPN traffic as normal HTTPS to defeat deep packet inspection." },
          { icon: "⚡", title: "Multi-Protocol", desc: "WireGuard, OpenVPN, and Shadowsocks — pick what works in your region." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Full Access</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] text-sm mb-6">per month, billed monthly</p>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited bandwidth",
              "500+ rotating proxy endpoints",
              "Obfuscation for DPI bypass",
              "WireGuard, OpenVPN & Shadowsocks",
              "Real-time server status dashboard",
              "Step-by-step connection guides",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does FreePass bypass government VPN blocks?",
              a: "FreePass uses traffic obfuscation to make your VPN connection look like regular HTTPS traffic, defeating deep packet inspection (DPI) used by censorship systems. Combined with rapidly rotating IP endpoints, blocks become ineffective."
            },
            {
              q: "Which countries is FreePass designed for?",
              a: "FreePass is built for users in countries with heavy internet censorship including China, Iran, Russia, Belarus, and others. Our protocol selection and obfuscation layers are tuned for the specific DPI signatures used in these regions."
            },
            {
              q: "Do you keep logs of my activity?",
              a: "No. FreePass operates a strict no-logs policy. We do not record your browsing activity, connection timestamps, or IP addresses. Your privacy is the entire point."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} FreePass. For lawful use only. Respect local regulations.
      </footer>
    </main>
  );
}
