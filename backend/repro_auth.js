async function testAuth() {
    console.log('Testing Authentication...');
    const baseUrl = 'http://localhost:5000/api/auth';
    
    // Register
    try {
        console.log('--- Register Attempt ---');
        const res = await fetch(`${baseUrl}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'reproUser_' + Math.floor(Math.random() * 10000),
                email: 'repro_' + Math.floor(Math.random() * 10000) + '@test.com',
                password: 'password123'
            })
        });
        const text = await res.text();
        console.log(`Register Status: ${res.status}`);
        console.log(`Register Body: ${text}`);
    } catch (e) {
        console.error('Register Network Error:', e.cause || e);
    }

    // Login
    try {
        console.log('\n--- Login Attempt ---');
        const res = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'test@example.com', 
                password: 'password123'
            })
        });
        const text = await res.text();
        console.log(`Login Status: ${res.status}`);
        console.log(`Login Body: ${text}`);
    } catch (e) {
        console.error('Login Network Error:', e.cause || e);
    }
}

testAuth();
