const testAPI = async () => {
  const email = `test${Date.now()}@example.com`;
  const registerRes = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'password123' })
  });
  console.log('Register:', await registerRes.json());

  const loginRes = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'password123' })
  });
  const loginData = await loginRes.json();
  console.log('Login:', loginData);

  const token = loginData.token;

  const createTaskRes = await fetch('http://localhost:3000/api/tasks', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ title: 'My first task', description: 'Test task' })
  });
  console.log('Create Task:', await createTaskRes.json());

  const getTasksRes = await fetch('http://localhost:3000/api/tasks', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  console.log('Get Tasks:', await getTasksRes.json());
};

testAPI();
