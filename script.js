const STORAGE_KEY = 'kinungu_olevel_students';

(function initData() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        const sample = [
            { fullname: "Grace Mwangi", dob: "2012-04-12", address: "Igunga Town, Tabora", phone: "0712 345 678", email: "grace.m@email.com", course: "Form I", extra: "Ex-Kinungu Primary." },
            { fullname: "Peter Ochieng", dob: "2012-07-23", address: "P.O. Box 90, Igunga", phone: "0723 456 789", email: "peter.o@email.com", course: "Form I", extra: "Mathematics club." },
            { fullname: "Mary Akinyi", dob: "2011-11-02", address: "Igunga, Tabora", phone: "0734 567 890", email: "mary.a@email.com", course: "Form II", extra: "Transfer from Nkinga." },
            { fullname: "James Kiprop", dob: "2010-09-15", address: "Igunga Mjini, Tabora", phone: "0745 678 901", email: "james.k@email.com", course: "Form III", extra: "Debate society." },
            { fullname: "Sarah Njoroge", dob: "2012-03-08", address: "P.O. Box 90, Igunga", phone: "0756 789 012", email: "sarah.n@email.com", course: "Form I", extra: "School choir." },
            { fullname: "David Omondi", dob: "2011-12-01", address: "Igunga, Tabora", phone: "0767 890 123", email: "david.o@email.com", course: "Form II", extra: "Science corner." },
            { fullname: "Faith Wanjiru", dob: "2009-08-19", address: "Igunga Town, Tabora", phone: "0778 901 234", email: "faith.w@email.com", course: "Form IV", extra: "CSEE candidate." },
            { fullname: "Brian Kimani", dob: "2009-05-07", address: "Igunga, Tabora", phone: "0789 012 345", email: "brian.k@email.com", course: "Form IV", extra: "Bookkeeping track." }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
    }
})();

document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
            });
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('cname').value.trim();
            const email = document.getElementById('cemail').value.trim();
            const msg = document.getElementById('cmsg').value.trim();
            const fb = document.getElementById('contactFeedback');
            if (name && email.includes('@') && msg) {
                fb.style.display = 'block';
                contactForm.reset();
                setTimeout(function () { fb.style.display = 'none'; }, 4000);
            }
        });
    }

    const studentForm = document.getElementById('studentForm');
    if (studentForm) {
        studentForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('sname').value.trim();
            const phone = document.getElementById('sphone').value.trim();
            const course = document.getElementById('scourse').value;
            const fb = document.getElementById('studentFeedback');
            if (name && phone && course) {
                const students = getStudents();
                students.push({
                    fullname: name,
                    dob: document.getElementById('sdob').value,
                    address: document.getElementById('saddress').value.trim(),
                    phone: phone,
                    email: document.getElementById('semail').value.trim(),
                    course: course,
                    extra: document.getElementById('sextra').value.trim()
                });
                saveStudents(students);
                fb.style.display = 'block';
                studentForm.reset();
                setTimeout(function () { fb.style.display = 'none'; }, 5000);
            }
        });
    }

    if (document.getElementById('studentTableBody')) {
        renderStudentTable();
        updateStats();
    }

    const detailModal = document.getElementById('detailModal');
    const editModal = document.getElementById('editModal');
    const closeModal = document.getElementById('closeModal');
    const closeEditModal = document.getElementById('closeEditModal');

    if (closeModal && detailModal) {
        closeModal.addEventListener('click', function () { detailModal.style.display = 'none'; });
        detailModal.addEventListener('click', function (e) { if (e.target === this) this.style.display = 'none'; });
    }
    if (closeEditModal && editModal) {
        closeEditModal.addEventListener('click', function () { editModal.style.display = 'none'; });
        editModal.addEventListener('click', function (e) { if (e.target === this) this.style.display = 'none'; });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (detailModal) detailModal.style.display = 'none';
            if (editModal) editModal.style.display = 'none';
        }
    });

    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const index = this.dataset.index;
            const students = getStudents();
            const s = students[index];
            if (!s) return;

            s.fullname = document.getElementById('editName').value.trim();
            s.dob = document.getElementById('editDob').value;
            s.address = document.getElementById('editAddress').value.trim();
            s.phone = document.getElementById('editPhone').value.trim();
            s.email = document.getElementById('editEmail').value.trim();
            s.course = document.getElementById('editCourse').value;
            s.extra = document.getElementById('editExtra').value.trim();

            saveStudents(students);
            renderStudentTable();
            updateStats();
            editModal.style.display = 'none';

            const fb = document.getElementById('editFeedback');
            if (fb) {
                fb.style.display = 'block';
                setTimeout(function () { fb.style.display = 'none'; }, 3500);
            }
        });
    }
});

function getStudents() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveStudents(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function deleteStudent(index) {
    if (!confirm('Remove this student record?')) return;
    const list = getStudents();
    list.splice(index, 1);
    saveStudents(list);
    renderStudentTable();
    updateStats();
}

function renderStudentTable() {
    const tbody = document.getElementById('studentTableBody');
    const emptyMsg = document.getElementById('noStudentsMsg');
    if (!tbody) return;

    const list = getStudents();
    tbody.innerHTML = '';
    if (emptyMsg) emptyMsg.style.display = list.length ? 'none' : 'block';

    list.forEach(function (s, i) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + (i + 1) + '</td>' +
            '<td>' + escapeHtml(s.fullname || '') + '</td>' +
            '<td>' + escapeHtml(s.phone || '') + '</td>' +
            '<td>' + escapeHtml(s.course || '') + '</td>' +
            '<td>' +
                '<button onclick="viewStudent(' + i + ')">View</button>' +
                '<button class="edit" onclick="editStudent(' + i + ')">Edit</button>' +
                '<button class="danger" onclick="deleteStudent(' + i + ')">Delete</button>' +
            '</td>';
        tbody.appendChild(tr);
    });
}

function updateStats() {
    const list = getStudents();
    const totalEl = document.getElementById('totalStudents');
    const classEl = document.getElementById('totalCourses');
    if (totalEl) totalEl.textContent = list.length;
    if (classEl) {
        classEl.textContent = new Set(list.map(function (s) { return s.course; }).filter(Boolean)).size;
    }
}

function viewStudent(index) {
    const s = getStudents()[index];
    if (!s) return;
    document.getElementById('detailContent').innerHTML =
        '<p><strong>Full Name:</strong> ' + escapeHtml(s.fullname || 'N/A') + '</p>' +
        '<p><strong>Date of Birth:</strong> ' + escapeHtml(s.dob || 'N/A') + '</p>' +
        '<p><strong>Address:</strong> ' + escapeHtml(s.address || 'N/A') + '</p>' +
        '<p><strong>Phone:</strong> ' + escapeHtml(s.phone || 'N/A') + '</p>' +
        '<p><strong>Email:</strong> ' + escapeHtml(s.email || 'N/A') + '</p>' +
        '<p><strong>Class:</strong> ' + escapeHtml(s.course || 'N/A') + '</p>' +
        '<p><strong>Notes:</strong> ' + escapeHtml(s.extra || 'None') + '</p>';
    document.getElementById('detailModal').style.display = 'flex';
}

function editStudent(index) {
    const s = getStudents()[index];
    if (!s) return;
    document.getElementById('editName').value = s.fullname || '';
    document.getElementById('editDob').value = s.dob || '';
    document.getElementById('editAddress').value = s.address || '';
    document.getElementById('editPhone').value = s.phone || '';
    document.getElementById('editEmail').value = s.email || '';
    document.getElementById('editCourse').value = s.course || '';
    document.getElementById('editExtra').value = s.extra || '';
    document.getElementById('editForm').dataset.index = index;
    document.getElementById('editModal').style.display = 'flex';
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
