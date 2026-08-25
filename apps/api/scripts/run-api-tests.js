const API_URL = 'http://localhost:5000/api/v1';

async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  return data.data.accessToken;
}

async function fetchMe(token) {
  const res = await fetch(`${API_URL}/users/me`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.status;
}

async function fetchUsers(token) {
  const res = await fetch(`${API_URL}/users`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.status;
}

async function runTests() {
  console.log('--- Running Tests ---');
  try {
    const studentToken = await login('student@test.com', 'Password123');
    const facultyToken = await login('faculty@test.com', 'Password123');
    const adminToken = await login('admin@campushub.com', 'Admin@1234');

    console.log('Login: PASS');

    const sMe = await fetchMe(studentToken);
    const fMe = await fetchMe(facultyToken);
    const aMe = await fetchMe(adminToken);
    
    console.log(`Student /me: ${sMe === 200 ? 'PASS' : 'FAIL'} (${sMe})`);
    console.log(`Faculty /me: ${fMe === 200 ? 'PASS' : 'FAIL'} (${fMe})`);
    console.log(`Admin /me: ${aMe === 200 ? 'PASS' : 'FAIL'} (${aMe})`);

    const sUsers = await fetchUsers(studentToken);
    const fUsers = await fetchUsers(facultyToken);
    const aUsers = await fetchUsers(adminToken);

    console.log(`Student /users: ${sUsers === 403 ? 'PASS' : 'FAIL'} (${sUsers})`);
    console.log(`Faculty /users: ${fUsers === 403 ? 'PASS' : 'FAIL'} (${fUsers})`);
    console.log(`Admin /users: ${aUsers === 200 ? 'PASS' : 'FAIL'} (${aUsers})`);
    
  } catch (err) {
    console.error('Test failed:', err);
  }
}

runTests();
