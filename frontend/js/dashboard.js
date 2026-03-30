document.addEventListener('DOMContentLoaded', () => {
    // Check auth
    const { token, user } = checkAuth();
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const loadCourses = async () => {
        const loadingEl = document.getElementById('loading');
        const gridEl = document.getElementById('course-grid');
        
        loadingEl.style.display = 'block';
        gridEl.innerHTML = '';
        
        try {
            const response = await fetch(`${API_URL}/courses`);
            const courses = await response.json();
            
            if (!response.ok) {
                throw new Error(courses.message || 'Failed to fetch courses');
            }
            
            if (courses.length === 0) {
                gridEl.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No courses available at the moment.</p>';
            } else {
                courses.forEach(course => {
                    const card = document.createElement('div');
                    card.className = 'glass-container course-card';
                    card.innerHTML = `
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-info" style="color: #fff;">${course.description}</p>
                        <p class="course-info"><strong>Instructor:</strong> ${course.instructor}</p>
                        <p class="course-info" style="display: flex; justify-content: space-between;">
                            <span>⏱ ${course.duration}</span>
                            <span>👥 ${course.capacity} max</span>
                        </p>
                        <button class="btn" onclick="enrollCourse('${course._id}')">Enroll Now</button>
                    `;
                    gridEl.appendChild(card);
                });
            }
        } catch (error) {
            showAlert(error.message, 'error');
        } finally {
            loadingEl.style.display = 'none';
        }
    };

    // Expose enroll function globally so inline onclick can use it
    window.enrollCourse = async (courseId) => {
        if (!confirm('Are you sure you want to enroll in this course?')) return;
        
        try {
            const response = await fetch(`${API_URL}/enrollments`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ courseId })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Failed to enroll');
            }
            
            showAlert('Successfully enrolled!', 'success');
        } catch (error) {
            showAlert(error.message, 'error');
        }
    };

    loadCourses();
});
