const API_URL = 'http://localhost:5000/api';

async function runTest() {
    try {
        console.log('Registering user...');
        let res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Test2', email: `test${Date.now()}@test.com`, password: 'password', role: 'student' })
        });
        let data = await res.json();
        const token = data.token;
        console.log('Token received:', token ? 'YES' : 'NO');

        console.log('Fetching courses...');
        res = await fetch(`${API_URL}/courses`);
        const courses = await res.json();
        const courseId = courses[0]._id;
        console.log('Course ID to enroll:', courseId);

        console.log('Enrolling...');
        res = await fetch(`${API_URL}/enrollments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ courseId })
        });
        data = await res.json();
        console.log('Enroll response:', data._id ? 'Created' : data);

        console.log('Checking my enrollments...');
        res = await fetch(`${API_URL}/enrollments/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const enrollments = await res.json();
        console.log('My Enrollments count:', enrollments.length);
        if(enrollments.length > 0) {
            console.log('SUCCESS! Enrollment found:', enrollments[0].courseId.title);
        } else {
            console.log('FAIL! No enrollments found.');
        }
    } catch(e) {
        console.error(e);
    }
}
runTest();
