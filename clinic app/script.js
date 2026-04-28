let patientsQueue = [
    { name: "M.Herve", age: 18, status: "Checked-in", time: "8:15", urgent: false },
    { name: "N.Bright", age: 17, status: "Waiting", time: "9:20", urgent: false },
    { name: "N.Esai", age: 20, status: "Waiting", time: "13:10", urgent: false },
    { name: "R.Kelly", age: 12, status: "Checked-in", time: "15:00", urgent: false }
];

let patientHistory = [];
let currentLanguage = 'en';

// Urgent patients separate list
let urgentPatients = [
    { name: "D.Claude", age: 45, info: "High fever, malaria suspected" },
    { name: "M.Jeanne", age: 60, info: "High blood pressure, headache" }
];

const translations = {
    en: {
        dashboardTitle: "📊 DASHBOARD – Reception & Waiting Area",
        totalPatientsText: "Total patients today",
        checkedInText: "Checked in",
        waitingText: "Waiting",
        urgentText: "Urgent",
        receptionInfo: "🏥 Reception: Computer, printer, phone, hand sanitizer, masks, gloves.",
        waitingInfo: "🪑 Waiting Area: 20 chairs, TV, water dispenser, fan.",
        registerTitle: "📝 REGISTER PATIENT – Reception Desk",
        checkinBtn: "✅ Check-in",
        cancelBtn: "Cancel",
        queueTitle: "⏳ TODAY'S QUEUE – Waiting Area",
        nextPatientBtn: "➡️ Next Patient (to Consultation)",
        historyTitle: "📜 PATIENT HISTORY – Consultation Room",
        consultationEquip: "🩺 Consultation room equipment: Bed, stethoscope, BP monitor, thermometer, computer.",
        reportsTitle: "📈 REPORTS – Lab & Pharmacy",
        labInfo: "🔬 Laboratory: Malaria RDT, Blood sugar, Urinalysis, HIV rapid test, Microscope, Centrifuge.",
        pharmacyInfo: "💊 Pharmacy: Paracetamol, Amoxicillin, Artemisinin, ORS, Vitamins, Bandages.",
        generateReportBtn: "📄 Generate Today's Report",
        settingsTitle: "⚙️ SETTINGS – Staff Room & Pharmacy",
        staffInfo: "🧑‍⚕️ Staff Room: 2 doctors, 3 nurses, 1 lab tech, 1 pharmacist, 1 receptionist, 1 cleaner.",
        shiftInfo: "⏰ Shift: Morning 8am-2pm | Afternoon 2pm-8pm",
        stockAlert: "💊 Pharmacy stock alert: Paracetamol low (reorder level: 50)",
        appearanceTitle: "🎨 Appearance",
        darkModeBtn: "🌙 Toggle Dark Mode",
        languageBtn: "🌍 Switch to Kinyarwanda",
        clinicNameLabel: "Change clinic name:",
        updateNameBtn: "Update",
        aboutTitle: "ℹ️ HERVE MEDICAL CLINIC",
        aboutLocation: "📍 Location: Kigali, Rwanda",
        aboutRooms: "🏥 Rooms built: Reception, Waiting Area, Consultation Room, Laboratory, Pharmacy, Treatment Room, Vaccination Room, Staff Room.",
        aboutDate: "📅 Project started: 2026",
        aboutDesc: "💡 System designed for room-based clinic management.",
        fullNamePlaceholder: "Full Name",
        agePlaceholder: "Age",
        notesPlaceholder: "Symptoms / Notes",
        genderMale: "Male",
        genderFemale: "Female",
        visitNew: "New Patient",
        visitFollowup: "Follow-up",
        nameCol: "Name",
        statusCol: "Status"
    },
    rw: {
        dashboardTitle: "📊 DASHBOARD – Ibyumba byakira n'aho barindira",
        totalPatientsText: "Abarwayi bose uyu munsi",
        checkedInText: "Bitanze",
        waitingText: "Barindiriye",
        urgentText: "Ibyihutirwa",
        receptionInfo: "🏥 Ibyo kwakira: Mudasobwa, printer, telefone, isuku mu maboko, masike, uturanga.",
        waitingInfo: "🪑 Aho barindira: Intebe 20, TV, amazi, fan.",
        registerTitle: "📝 ANDIKA UMURWAYI – Aho bakirwa",
        checkinBtn: "✅ Andika",
        cancelBtn: "Hagarika",
        queueTitle: "⏳ ABARINDIRE UYU MUNSI – Aho barindira",
        nextPatientBtn: "➡️ Umurwayi ukurikira (Jya mu kuvura)",
        historyTitle: "📜 AMATEKA Y'UMURWAYI – Icyumba cy'abaganga",
        consultationEquip: "🩺 Ibyuma mu cyumba cy'abaganga: Uburiri, stetosikopu, BP mita, thermometer, mudasobwa.",
        reportsTitle: "📈 RAPORO – Labo & Farumasi",
        labInfo: "🔬 Laboratoire: Malariya RDT, Isukari mu maraso, inkari, HIV test, Microscope, Centrifuge.",
        pharmacyInfo: "💊 Farumasi: Paracetamol, Amoxicillin, Artemisinin (Malariya), ORS, Vitamini, bandeji.",
        generateReportBtn: "📄 Kora Raporo y'uyu munsi",
        settingsTitle: "⚙️ IMPAMUSHARARA – Icyumba cy'abakozi & Farumasi",
        staffInfo: "🧑‍⚕️ Abakozi: Abaganga 2, baforomo 3, labo tekinisiyeni 1, farumasisti 1, receptionist 1, umunyarugo 1.",
        shiftInfo: "⏰ Igihe: Mugitondo 8h-14h | Nyuma ya saa sita 14h-20h",
        stockAlert: "💊 Ibyo muri farumasi: Paracetamol ikeye (reorder: 50)",
        appearanceTitle: "🎨 Imiterere",
        darkModeBtn: "☀️ Hindura indakara",
        languageBtn: "🇬🇧 Hindura mu Cyongereza",
        clinicNameLabel: "Hindura izina:",
        updateNameBtn: "Hindura",
        aboutTitle: "ℹ️ HERVE MEDICAL CLINIC",
        aboutLocation: "📍 Aho iherereye: Kigali, Rwanda",
        aboutRooms: "🏥 Ibyumba: Reception, Aho barindira, Icyumba cy'abaganga, Laboratoire, Farumasi, Icyumba cy'ubuvuzi, Icyumba cy'inkingo, Icyumba cy'abakozi.",
        aboutDate: "📅 Umushinga watangiriye: 2026",
        aboutDesc: "💡 Sisitemu yateguwe kugirango iyobore ibyumba bya clinic.",
        fullNamePlaceholder: "Izina",
        agePlaceholder: "Imyaka",
        notesPlaceholder: "Ikimenyetso / Inyandiko",
        genderMale: "Umugabo",
        genderFemale: "Umugore",
        visitNew: "Umurwayi mushya",
        visitFollowup: "Agarutse",
        nameCol: "Izina",
        statusCol: "Imiterere"
    }
};

function updateDashboardCounts() {
    let total = patientsQueue.length + patientHistory.length;
    let checkedIn = patientsQueue.filter(p => p.status === "Checked-in").length;
    let waiting = patientsQueue.filter(p => p.status === "Waiting").length;
    let urgent = urgentPatients.length;

    document.getElementById('totalCount').innerText = total;
    document.getElementById('checkedinCount').innerText = checkedIn;
    document.getElementById('waitingCount').innerText = waiting;
    document.getElementById('urgentCount').innerText = urgent;
}

function applyLanguage() {
    let t = translations[currentLanguage];
    if (!t) return;

    document.querySelector('.dashboardTitle').innerText = t.dashboardTitle;
    document.querySelector('.totalPatientsText').innerText = t.totalPatientsText;
    document.querySelector('.checkedInText').innerText = t.checkedInText;
    document.querySelector('.waitingText').innerText = t.waitingText;
    document.querySelector('.urgentText').innerText = t.urgentText;
    document.querySelector('.receptionInfo').innerHTML = t.receptionInfo;
    document.querySelector('.waitingInfo').innerHTML = t.waitingInfo;
    document.querySelector('.registerTitle').innerText = t.registerTitle;
    document.querySelector('.checkinBtn').innerText = t.checkinBtn;
    document.querySelector('.cancelBtn').innerText = t.cancelBtn;
    document.querySelector('.queueTitle').innerText = t.queueTitle;
    document.querySelector('.nextPatientBtn').innerText = t.nextPatientBtn;
    document.querySelector('.historyTitle').innerText = t.historyTitle;
    document.querySelector('.consultationEquip').innerHTML = t.consultationEquip;
    document.querySelector('.reportsTitle').innerText = t.reportsTitle;
    document.querySelector('.labInfo').innerHTML = t.labInfo;
    document.querySelector('.pharmacyInfo').innerHTML = t.pharmacyInfo;
    document.querySelector('.generateReportBtn').innerText = t.generateReportBtn;
    document.querySelector('.settingsTitle').innerText = t.settingsTitle;
    document.querySelector('.staffInfo').innerHTML = t.staffInfo;
    document.querySelector('.shiftInfo').innerHTML = t.shiftInfo;
    document.querySelector('.stockAlert').innerHTML = t.stockAlert;
    document.querySelector('.appearanceTitle').innerText = t.appearanceTitle;
    document.querySelector('.darkModeBtn').innerText = t.darkModeBtn;
    document.querySelector('.languageBtn').innerText = t.languageBtn;
    document.querySelector('.clinicNameLabel').innerHTML = t.clinicNameLabel + ' <input type="text" id="clinicNameInput" value="' + document.getElementById('clinicNameInput').value + '">';
    document.querySelector('.updateNameBtn').innerText = t.updateNameBtn;
    document.querySelector('.aboutTitle').innerText = t.aboutTitle;
    document.querySelector('.aboutLocation').innerText = t.aboutLocation;
    document.querySelector('.aboutRooms').innerText = t.aboutRooms;
    document.querySelector('.aboutDate').innerText = t.aboutDate;
    document.querySelector('.aboutDesc').innerText = t.aboutDesc;

    document.querySelector('.fullNameInput').placeholder = t.fullNamePlaceholder;
    document.querySelector('.ageInput').placeholder = t.agePlaceholder;
    document.querySelector('.notesInput').placeholder = t.notesPlaceholder;

    let genderSelect = document.getElementById('gender');
    genderSelect.options[0].text = t.genderMale;
    genderSelect.options[1].text = t.genderFemale;

    let visitSelect = document.getElementById('visitType');
    visitSelect.options[0].text = t.visitNew;
    visitSelect.options[1].text = t.visitFollowup;

    document.querySelector('.nameCol').innerText = t.nameCol;
    document.querySelector('.statusCol').innerText = t.statusCol;

    updateQueueTable();
    updateHistoryTable();
}

function toggleLanguage() {
    if (currentLanguage === 'en') {
        currentLanguage = 'rw';
    } else {
        currentLanguage = 'en';
    }
    applyLanguage();
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
    let btn = document.querySelector('.darkModeBtn');
    if (document.body.classList.contains('dark')) {
        btn.innerText = "☀️ Light Mode";
    } else {
        btn.innerText = translations[currentLanguage].darkModeBtn;
    }
}

function showRoom(roomId) {
    document.querySelectorAll('.room-page').forEach(r => r.classList.add('hidden'));
    document.getElementById(roomId).classList.remove('hidden');
    if (roomId === 'queue') updateQueueTable();
    if (roomId === 'history') updateHistoryTable();
}

function updateQueueTable() {
    let tableBody = document.querySelector('#queueTable tbody');
    tableBody.innerHTML = '';
    patientsQueue.forEach((p, i) => {
        let row = tableBody.insertRow();
        row.insertCell(0).innerText = i + 1;
        row.insertCell(1).innerText = p.name;
        row.insertCell(2).innerText = p.age;
        row.insertCell(3).innerText = p.status;
        row.insertCell(4).innerText = p.time;
    });
    updateDashboardCounts();
}

function nextPatient() {
    let waitingIndex = patientsQueue.findIndex(p => p.status === "Waiting");
    if (waitingIndex !== -1) {
        let patient = patientsQueue[waitingIndex];
        patient.status = "In Consultation";
        patientHistory.push({
            date: new Date().toLocaleDateString(),
            patient: patient.name,
            diagnosis: "Pending",
            doctor: "Dr. Herve"
        });
        patientsQueue.splice(waitingIndex, 1);
        updateQueueTable();
        updateHistoryTable();
        updateDashboardCounts();
        alert(`✅ ${patient.name} moved to Consultation Room.`);
    } else {
        alert("No waiting patients.");
    }
}

function updateHistoryTable() {
    let tableBody = document.querySelector('#historyTable tbody');
    tableBody.innerHTML = '';
    patientHistory.forEach(h => {
        let row = tableBody.insertRow();
        row.insertCell(0).innerText = h.date;
        row.insertCell(1).innerText = h.patient;
        row.insertCell(2).innerText = h.diagnosis;
        row.insertCell(3).innerText = h.doctor;
    });
}

function registerPatient() {
    let name = document.getElementById('fullName').value;
    let age = document.getElementById('age').value;
    if (!name || !age) {
        alert("Please enter name and age");
        return;
    }
    let now = new Date();
    let timeStr = now.getHours() + ":" + now.getMinutes();
    patientsQueue.push({
        name: name,
        age: parseInt(age),
        status: "Waiting",
        time: timeStr,
        urgent: false
    });
    document.getElementById('registerMessage').innerText = `✅ ${name} checked in successfully!`;
    clearRegisterForm();
    updateQueueTable();
    updateDashboardCounts();
}

function clearRegisterForm() {
    document.getElementById('fullName').value = '';
    document.getElementById('age').value = '';
    document.getElementById('gender').value = 'Male';
    document.getElementById('visitType').value = 'New Patient';
    document.getElementById('notes').value = '';
}

function generateReport() {
    let total = patientsQueue.length + patientHistory.length;
    document.getElementById('reportResult').innerHTML = `📊 Today: ${total} patients seen. Lab tests: 12. Pharmacy items dispensed: 34.`;
}

function updateClinicName() {
    let newName = document.getElementById('clinicNameInput').value;
    document.querySelector('.clinic-name').innerHTML = "🏥 " + newName;
    alert("Clinic name updated!");
}

function updateDateTime() {
    let now = new Date();
    document.getElementById('datetime').innerHTML = now.toLocaleTimeString() + " | " + now.toLocaleDateString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ========== MODAL / POPUP FUNCTIONS ==========
function showPatientList(category) {
    let modal = document.getElementById('patientModal');
    let modalTitle = document.getElementById('modalTitle');
    let modalList = document.getElementById('modalPatientList');

    modalList.innerHTML = '';

    let patients = [];
    let title = '';

    if (category === 'total') {
        title = '📋 Total Patients Today';
        let allPatients = [...patientsQueue];
        patients = allPatients.map(p => ({ name: p.name, info: `Age: ${p.age}, ${p.status}` }));
        if (patients.length === 0) patients = [{ name: 'No patients', info: '' }];
    }
    else if (category === 'checkedin') {
        title = '✅ Checked-in Patients';
        let checkedIn = patientsQueue.filter(p => p.status === 'Checked-in');
        patients = checkedIn.map(p => ({ name: p.name, info: `Age: ${p.age}, Time: ${p.time}` }));
        if (patients.length === 0) patients = [{ name: 'No checked-in patients', info: '' }];
    }
    else if (category === 'waiting') {
        title = '⏳ Waiting Patients';
        let waiting = patientsQueue.filter(p => p.status === 'Waiting');
        patients = waiting.map(p => ({ name: p.name, info: `Age: ${p.age}, Time: ${p.time}` }));
        if (patients.length === 0) patients = [{ name: 'No waiting patients', info: '' }];
    }
    else if (category === 'urgent') {
        title = '🚨 Urgent Patients';
        patients = urgentPatients.map(p => ({ name: p.name, info: p.info }));
        if (patients.length === 0) patients = [{ name: 'No urgent patients', info: '' }];
    }

    modalTitle.innerText = title;

    patients.forEach(p => {
        let li = document.createElement('li');
        let nameSpan = document.createElement('span');
        nameSpan.innerText = p.name;
        let infoSpan = document.createElement('span');
        infoSpan.innerText = p.info;
        li.appendChild(nameSpan);
        li.appendChild(infoSpan);
        modalList.appendChild(li);
    });

    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('patientModal').style.display = 'none';
}

window.onclick = function (event) {
    let modal = document.getElementById('patientModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// INITIALIZE
showRoom('dashboard');
updateQueueTable();
updateHistoryTable();
updateDashboardCounts();
applyLanguage();