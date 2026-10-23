async function verify() {
  const tests = [
    { label: "Exact Root Username", body: { username: "CHERRY", password: "cherry@m06" } },
    { label: "Full Callsign", body: { username: "USER#01 CHERRY", password: "cherry@m06" } },
    { label: "Operative ID Only", body: { username: "USER#01", password: "cherry@m06" } },
    { label: "Lowercase Root", body: { username: "cherry", password: "cherry@m06" } },
    { label: "Foundry Lead Codename", body: { username: "kakashi_hatake", password: "airbots2026" } },
    { label: "Prefix Shorthand", body: { username: "kakashi", password: "airbots2026" } },
    { label: "ANBU Operative", body: { username: "zabuza_kiri", password: "airbots2026" } },
    { label: "Invalid Password", body: { username: "CHERRY", password: "wrong_password" } }
  ];

  console.log("=== VERIFYING LOGIN IDENTIFIER PERMUTATIONS ===");
  for (const t of tests) {
    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(t.body)
      });
      const d = await res.json();
      console.log(`[${res.status}] ${t.label}: ${d.user ? d.user.username + " (" + d.user.role + ")" : d.error}`);
    } catch (e) {
      console.error(t.label, e.message);
    }
  }
}

verify();
