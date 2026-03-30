document.addEventListener('DOMContentLoaded', () => {
    // Check auth
    const { token, user } = checkAuth();
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const loadEnrollments = async () => {
        const loadingEl = document.getElementById('loading');
        const gridEl = document.getElementById('course-grid');
        
        loadingEl.style.display = 'block';
        gridEl.innerHTML = '';
        
        try {
            const response = await fetch(`${API_URL}/enrollments/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const enrollments = await response.json();
            
            if (!response.ok) {
                throw new Error(enrollments.message || 'Failed to fetch enrollments');
            }
            
            if (enrollments.length === 0) {
                gridEl.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">You have not enrolled in any courses yet. <br><br><a href="dashboard.html" class="btn">Browse Courses</a></p>';
            } else {
                enrollments.forEach(enrollment => {
                    const course = enrollment.courseId;
                    const date = new Date(enrollment.enrollmentDate).toLocaleDateString();
                    
                    const card = document.createElement('div');
                    card.className = 'glass-container course-card';
                    card.innerHTML = `
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-info"><strong>Instructor:</strong> ${course.instructor}</p>
                        <p class="course-info"><strong>Duration:</strong> ${course.duration}</p>
                        <p class="course-info" style="color: var(--secondary-color); margin-top: auto; padding-top: 1rem;">
                            Enrolled on: ${date}
                        </p>
                        <button class="btn btn-secondary" style="margin-top: 1rem;">Go to Course Material</button>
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

    loadEnrollments();
});
