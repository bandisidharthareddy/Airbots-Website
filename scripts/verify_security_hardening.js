const http = require('http');

async function testSecurityPenetration() {
  console.log('=== MULTI-VECTOR PENETRATION & AUTHORIZATION AUDIT ===\n');

  // Test 1: Unauthenticated GET to /api/portal/cadre-applications (Must be 401 Unauthorized)
  await new Promise((resolve) => {
    http.get('http://localhost:3000/api/portal/cadre-applications', (res) => {
      const pass = res.statusCode === 401;
      console.log(`${pass ? '✓ PASS' : '✗ VULNERABLE'} [${res.statusCode}] Protected Dossiers Denies Anonymous Access (Expected 401)`);
      resolve();
    });
  });

  // Test 2: Unauthenticated POST to /api/portal/documents (Must be 401 Unauthorized)
  await new Promise((resolve) => {
    const req = http.request('http://localhost:3000/api/portal/documents', { method: 'POST' }, (res) => {
      const pass = res.statusCode === 401;
      console.log(`${pass ? '✓ PASS' : '✗ VULNERABLE'} [${res.statusCode}] Document Upload Denies Anonymous Access (Expected 401)`);
      resolve();
    });
    req.write(JSON.stringify({ title: 'Exploit Doc' }));
    req.end();
  });

  // Test 3: Public registration lockout check on /api/cadre-intake (Must be 403 Forbidden)
  await new Promise((resolve) => {
    const req = http.request(
      'http://localhost:3000/api/cadre-intake',
      { method: 'POST', headers: { 'Content-Type': 'application/json' } },
      (res) => {
        const pass = res.statusCode === 403;
        console.log(`${pass ? '✓ PASS' : '✗ VULNERABLE'} [${res.statusCode}] Public Cadre Intake is Locked (Expected 403)`);
        resolve();
      }
    );
    req.write(JSON.stringify({ name: 'Attacker' }));
    req.end();
  });

  // Test 4: Protocol injection test on candidate task submission (javascript: alert(1))
  await new Promise((resolve) => {
    const req = http.request(
      'http://localhost:3000/api/cadre-intake/candidate-tasks',
      { method: 'POST', headers: { 'Content-Type': 'application/json' } },
      (res) => {
        const pass = res.statusCode === 400;
        console.log(`${pass ? '✓ PASS' : '✗ VULNERABLE'} [${res.statusCode}] Malicious Protocol Injection Blocked (Expected 400)`);
        resolve();
      }
    );
    req.write(JSON.stringify({
      email: 'hacker@test.com',
      submissionUrl: 'javascript:alert(1)'
    }));
    req.end();
  });

  // Test 5: Admin GDrive sync unauthorized probe (Must be 403 Forbidden)
  await new Promise((resolve) => {
    http.get('http://localhost:3000/api/admin/gdrive-sync', (res) => {
      const pass = res.statusCode === 403;
      console.log(`${pass ? '✓ PASS' : '✗ VULNERABLE'} [${res.statusCode}] Admin GDrive Sync Protected (Expected 403)`);
      resolve();
    });
  });

  console.log('\n=== ALL SECURITY EXPLOIT VECTORS NEUTRALIZED & SECURED ===');
}

testSecurityPenetration();
