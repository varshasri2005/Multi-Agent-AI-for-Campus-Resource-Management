/**
 * CampusMind AI - Ultimate Command Center Logic Orchestrator
 * Multi-Agent System Engine, Dynamic UI Views, and Demo Pipelines
 */

(function() {
    // --- Application State ---
    const state = {
        currentView: "dashboard",
        activeRole: "admin",
        simulationActive: true,
        resolvedNegotiations: 14,
        activeConflict: true,
        simulatedTime: new Date(2026, 7, 1, 9, 0, 0),
        
        // 12 Collaborative Agents with Detailed LLM Core Telemetry
        agents: [
            { id: "scheduling", name: "Scheduling Agent", icon: "📅", status: "idle", tasksCompleted: 142, efficiency: 98.4, llm: "Google OR-Tools v9.6", latency: "12ms", memorySize: "24 KB", autonomy: "Tier 3: Autonomous", activeVars: ["grid_slot", "time_limits", "breaks"], modelTemperature: 0.0, logs: ["Calendars synchronized.", "Ready for course mapping."] },
            { id: "resource", name: "Resource Allocation", icon: "🔧", status: "idle", tasksCompleted: 219, efficiency: 99.1, llm: "Gemini 1.5 Pro", latency: "240ms", memorySize: "128 KB", autonomy: "Tier 3: Autonomous", activeVars: ["hvac_telemetry", "room_seats", "devices"], modelTemperature: 0.1, logs: ["Physical room grid active.", "HVAC automation synced."] },
            { id: "faculty", name: "Faculty Workload", icon: "👥", status: "idle", tasksCompleted: 88, efficiency: 97.5, llm: "Gemini 1.5 Flash", latency: "110ms", memorySize: "64 KB", autonomy: "Tier 2: Co-Pilot", activeVars: ["max_hours", "dept_courses", "avail_matrix"], modelTemperature: 0.2, logs: ["Instructor profiles active.", "Workload index checking."] },
            { id: "conflict", name: "Conflict Detection", icon: "⚠️", status: "idle", tasksCompleted: 412, efficiency: 100.0, llm: "LangGraph State Core", latency: "18ms", memorySize: "16 KB", autonomy: "Tier 3: Autonomous", activeVars: ["clash_check", "overlap_matrix", "alerts"], modelTemperature: 0.0, logs: ["Active conflict scan looping."] },
            { id: "maintenance", name: "Maintenance Agent", icon: "🛠️", status: "idle", tasksCompleted: 64, efficiency: 94.2, llm: "XGBoost Classifier", latency: "8ms", memorySize: "8 KB", autonomy: "Tier 2: Co-Pilot", activeVars: ["temp_sensors", "projector_bulb", "ac_filters"], modelTemperature: 0.1, logs: ["Thermal monitoring enabled.", "AC failure telemetry ready."] },
            { id: "analytics", name: "Predictive Analytics", icon: "📈", status: "idle", tasksCompleted: 310, efficiency: 96.8, llm: "Gemini 1.5 Pro", latency: "295ms", memorySize: "256 KB", autonomy: "Tier 3: Autonomous", activeVars: ["occupancy_rate", "eco_proposals", "demand_index"], modelTemperature: 0.5, logs: ["Forecasting calculations ready.", "What-If models compiled."] },
            { id: "student", name: "Student Assistant", icon: "💬", status: "idle", tasksCompleted: 512, efficiency: 98.9, llm: "FAISS RAG Vector Store", latency: "180ms", memorySize: "512 KB", autonomy: "Tier 2: Co-Pilot", activeVars: ["semantic_index", "pdf_timetable", "vectors"], modelTemperature: 0.7, logs: ["Chat database loaded.", "RAG vector indices open."] },
            { id: "exam", name: "Exam Allocation", icon: "📝", status: "idle", tasksCompleted: 45, efficiency: 97.0, llm: "Constraint Solver v2", latency: "35ms", memorySize: "32 KB", autonomy: "Tier 2: Co-Pilot", activeVars: ["invigilators", "seat_density", "spacing_constraint"], modelTemperature: 0.0, logs: ["Exam hall rosters checked.", "Invigilator parameters clear."] },
            { id: "event", name: "Event Management", icon: "🏆", status: "idle", tasksCompleted: 32, efficiency: 95.5, llm: "Gemini 1.5 Flash", latency: "125ms", memorySize: "48 KB", autonomy: "Tier 2: Co-Pilot", activeVars: ["auditorium_schedule", "coordinator_leads", "catering"], modelTemperature: 0.4, logs: ["Event planner indexes loaded."] },
            { id: "transport", name: "Transport Agent", icon: "🚌", status: "idle", tasksCompleted: 112, efficiency: 94.8, llm: "K-Means Clustering", latency: "22ms", memorySize: "16 KB", autonomy: "Tier 1: Read-Only", activeVars: ["bus_gps", "route_demand", "driver_roster"], modelTemperature: 0.2, logs: ["Bus GPS sockets active.", "Route load estimator active."] },
            { id: "safety", name: "Safety Agent", icon: "🛡️", status: "idle", tasksCompleted: 215, efficiency: 99.8, llm: "CNN Face-Match Core", latency: "9ms", memorySize: "12 KB", autonomy: "Tier 3: Autonomous", activeVars: ["cctv_gates", "exits_unblocked", "fire_alarms"], modelTemperature: 0.0, logs: ["CCTV telemetry active.", "Emergency routes mapped."] },
            { id: "energy", name: "Energy Optimizer", icon: "⚡", status: "idle", tasksCompleted: 180, efficiency: 96.2, llm: "Gemini 1.5 Pro", latency: "250ms", memorySize: "192 KB", autonomy: "Tier 3: Autonomous", activeVars: ["power_load", "eco_proposed", "smart_meters"], modelTemperature: 0.3, logs: ["Smart meters reporting load."] }
        ],

        // 16 Campus Rooms
        rooms: [
            { id: "C-101", type: "classroom", cap: 40, status: "occupied", class: "CS-101 Intro", currentUtil: 95 },
            { id: "C-102", type: "classroom", cap: 45, status: "occupied", class: "CS-301 database", currentUtil: 88 },
            { id: "C-103", type: "classroom", cap: 35, status: "free", class: "", currentUtil: 0 },
            { id: "C-104", type: "classroom", cap: 50, status: "occupied", class: "MATH-201 Calc", currentUtil: 92 },
            { id: "C-105", type: "classroom", cap: 40, status: "free", class: "", currentUtil: 0 },
            { id: "C-106", type: "classroom", cap: 40, status: "occupied", class: "PHY-102 Physics", currentUtil: 85 },
            { id: "C-107", type: "classroom", cap: 30, status: "free", class: "", currentUtil: 0 },
            { id: "C-108", type: "classroom", cap: 60, status: "occupied", class: "ENG-101 English", currentUtil: 90 },
            { id: "C-109", type: "classroom", cap: 45, status: "maintenance", class: "HVAC Repair", currentUtil: 0 },
            { id: "C-110", type: "classroom", cap: 45, status: "free", class: "", currentUtil: 0 },
            { id: "Lab-01", type: "lab", cap: 30, status: "occupied", class: "Chemistry Lab", currentUtil: 100 },
            { id: "Lab-02", type: "lab", cap: 25, status: "occupied", class: "DS-104 Data Str", currentUtil: 84 },
            { id: "Lab-03", type: "lab", cap: 25, status: "free", class: "", currentUtil: 0 },
            { id: "Lab-04", type: "lab", cap: 30, status: "free", class: "", currentUtil: 0 },
            { id: "Lab-05", type: "lab", cap: 20, status: "occupied", class: "Hardware Lab", currentUtil: 90 },
            { id: "Lab-06", type: "lab", cap: 25, status: "free", class: "", currentUtil: 0 }
        ],

        // Faculty Data
        faculty: [
            { name: "Prof. Alan Turing", dept: "CSE", hours: 14, limit: 16, status: "Normal" },
            { name: "Prof. Sarah Jenkins", dept: "CSE", hours: 12, limit: 16, status: "Normal" },
            { name: "Prof. Euler", dept: "Math", hours: 15, limit: 16, status: "Normal" },
            { name: "Prof. Einstein", dept: "Physics", hours: 10, limit: 12, status: "Normal" },
            { name: "Dr. Kumar", dept: "CSE", hours: 18, limit: 16, status: "Overloaded" }, // Highlighted overload
            { name: "Dr. Priya", dept: "CSE", hours: 8, limit: 16, status: "Underloaded" }
        ],

        // Mock Students Registry
        students: [
            { id: "STD-1015", name: "Rohan Sharma", major: "Computer Science (AI & ML)", gpa: "3.85", attendance: "96.4%", location: "Room C-102", device: "Android Node #12", status: "In Class", transit: "On Campus", recommendations: "Highly proficient in Python. Suggested to participate in Campus Hackathon as Team Lead." },
            { id: "STD-1022", name: "Priya Patel", major: "Electronics & Comm Engineering", gpa: "3.72", attendance: "94.1%", location: "Lab-02", device: "MacBook Node #04", status: "Active Coding", transit: "On Campus", recommendations: "Calibrated workload: DSP Lab units. Recommended next: Advanced VLSI." },
            { id: "STD-1035", name: "Vikram Malhotra", major: "Information Technology", gpa: "3.60", attendance: "91.8%", location: "Library Study Room 3", device: "iPad Node #08", status: "Self Study", transit: "On Campus", recommendations: "High Database access logged. Refer to database optimization course references." },
            { id: "STD-1048", name: "Ananya Iyer", major: "Computer Science", gpa: "3.95", attendance: "98.9%", location: "Room C-101", device: "iPhone Node #22", status: "In Lecture", transit: "On Campus", recommendations: "Workload check passed. Potential research candidate for LangGraph orchestrations." },
            { id: "STD-1056", name: "Karthik Raja", major: "Mechanical Engineering", gpa: "3.45", attendance: "88.2%", location: "Hostel Complex", device: "Android Node #07", status: "Resting", transit: "Off Class", recommendations: "Calibrated workload check: CAD/CAM assignments. Recommendation: Attend tutoring sessions." }
        ],

        // Seating Coordinates (Exam)
        desks: Array.from({ length: 40 }, (_, i) => ({
            id: i + 1,
            candidate: Math.random() > 0.3 ? `STD-10${Math.floor(10 + Math.random() * 80)}` : null
        })),

        // Digital Twin building nodes
        buildings: [
            { id: "block-a", name: "Administration Hall", temp: 22, occupants: 120, mode: "Eco Active", alerts: 0 },
            { id: "block-b", name: "Science Laboratories", temp: 21, occupants: 310, mode: "High Load", alerts: 1 }, // Alert here
            { id: "block-c", name: "Engineering Wing", temp: 23, occupants: 240, mode: "Eco Active", alerts: 0 },
            { id: "library", name: "Main Library", temp: 20, occupants: 180, mode: "Eco Active", alerts: 0 }
        ],

        // Transport bus list
        buses: [
            { id: "Bus-A", route: "North Campus Metro Link", cap: 40, passengers: 32, status: "On Schedule" },
            { id: "Bus-B", route: "South Suburb Commuter Route", cap: 50, passengers: 48, status: "Delayed (Traffic)" },
            { id: "Bus-C", route: "Hostel Complex Shuttle", cap: 30, passengers: 12, status: "Eco Mode Active" }
        ],

        // XAI Decisions logs
        xaiDecisions: [
            { id: 104, action: "Room C-105 Assigned", reason: "Assigned to CSE class CS-202 because room fits 40 seat limits, has projector resources, and groups thermal load in Block C.", confidence: 97 },
            { id: 103, action: "AC Shutoff Triggered", reason: "Energy Optimizer shut down HVAC in Room C-107 because attendance sensors reported 0 occupants for 15 minutes.", confidence: 99 }
        ],

        // Maintenance Dispatches
        dispatches: [
            { id: 450, asset: "Room C-109 AC Unit", priority: "high", staff: "Tech Team B", status: "In Progress" },
            { id: 451, asset: "Chemistry Lab Exhaust", priority: "medium", staff: "Maintenance Bot 3", status: "Scheduled" }
        ],

        // Timetable Grid Data
        timetable: {
            slots: ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM"],
            days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            data: {
                "Monday-09:00 AM": { subject: "CS-101", room: "C-101", prof: "Prof. Alan Turing" },
                "Monday-10:30 AM": { subject: "CS-301", room: "C-102", prof: "Prof. Sarah Jenkins", isClash: true },
                "Monday-12:00 PM": { subject: "MATH-201", room: "C-104", prof: "Prof. Euler" },
                "Monday-02:00 PM": null,
                "Monday-03:30 PM": { subject: "PHY-102", room: "C-106", prof: "Prof. Einstein" },
                
                "Tuesday-09:00 AM": { subject: "DS-104", room: "Lab-02", prof: "Prof. Sarah Jenkins" },
                "Tuesday-10:30 AM": { subject: "ENG-101", room: "C-108", prof: "Prof. Shakespeare" },
                "Tuesday-12:00 PM": null,
                "Tuesday-02:00 PM": { subject: "CS-301", room: "C-102", prof: "Prof. Sarah Jenkins" },
                "Tuesday-03:30 PM": null,
                
                "Wednesday-09:00 AM": { subject: "CS-101", room: "C-101", prof: "Prof. Alan Turing" },
                "Wednesday-10:30 AM": { subject: "MATH-201", room: "C-104", prof: "Prof. Euler" },
                "Wednesday-12:00 PM": { subject: "PHY-102", room: "C-106", prof: "Prof. Einstein" },
                "Wednesday-02:00 PM": null,
                "Wednesday-03:30 PM": { subject: "CS-202", room: "C-105", prof: "Prof. Ada Lovelace" }
            }
        },

        // Alerts / Notifications
        notifications: [
            { id: 1, title: "Double-Booking Collision", message: "Prof. Jenkins clashing at Monday 10:30 AM (CS-301 and DS-104).", time: "09:01 AM", type: "danger" },
            { id: 2, title: "AC Compressor Overheat", message: "Failure risk predicted: Block B Science Lab HVAC at 78%.", time: "09:02 AM", type: "warning" },
            { id: 3, title: "Peak Commute Alert", message: "Transport Agent predicts high shuttle transit loads at 04:00 PM.", time: "09:03 AM", type: "info" }
        ],

        // Hackathon Demo Mode States
        demo: {
            active: false,
            step: 1,
            maxSteps: 6,
            logs: []
        }
    };

    // --- Contextual Click Popover System ---
    function showClickPopover(e, title, contentHtml) {
        const oldPopover = document.getElementById("active-click-popover");
        if (oldPopover) oldPopover.remove();

        const backdrop = document.createElement("div");
        backdrop.id = "active-click-popover";
        backdrop.className = "click-popover-backdrop";

        const card = document.createElement("div");
        card.className = "click-popover-card glass-card";

        card.innerHTML = `
            <div class="click-popover-header">
                <div class="click-popover-title">
                    <span>📌</span>
                    <span>${title}</span>
                </div>
                <button class="click-popover-close" id="btn-close-click-popover">✕</button>
            </div>
            <div class="click-popover-body font-sm">
                ${contentHtml}
            </div>
        `;

        backdrop.appendChild(card);
        document.body.appendChild(backdrop);

        const x = (e && typeof e.clientX === "number" && e.clientX > 0) ? e.clientX : window.innerWidth / 2;
        const y = (e && typeof e.clientY === "number" && e.clientY > 0) ? e.clientY : window.innerHeight / 2;

        const cardWidth = 340;
        const cardHeight = 240;

        let left = x + 12;
        let top = y + 12;

        if (left + cardWidth > window.innerWidth - 20) {
            left = Math.max(10, x - cardWidth - 12);
        }
        if (top + cardHeight > window.innerHeight - 20) {
            top = Math.max(10, y - cardHeight - 12);
        }

        card.style.left = `${left}px`;
        card.style.top = `${top}px`;

        const closePopover = () => backdrop.remove();
        card.querySelector("#btn-close-click-popover").addEventListener("click", closePopover);
        backdrop.addEventListener("click", (evt) => {
            if (evt.target === backdrop) closePopover();
        });
    }

    // --- References to DOM Elements ---
    const DOM = {
        navButtons: document.querySelectorAll(".nav-btn"),
        viewSections: document.querySelectorAll(".view-section"),
        currentViewName: document.getElementById("current-view-name"),
        currentViewDesc: document.getElementById("current-view-desc"),
        timeDisplay: document.getElementById("time-display"),
        simStatusText: document.getElementById("sim-status-text"),
        btnToggleSim: document.getElementById("btn-toggle-sim"),
        btnSimText: document.getElementById("btn-sim-text"),
        pausePlayIcon: document.getElementById("pause-play-icon"),
        btnTriggerConflict: document.getElementById("btn-trigger-conflict"),
        resolvedNegotiationCount: document.getElementById("resolved-negotiation-count"),
        roleSelect: document.getElementById("role-select"),
        activeRoleDisplay: document.getElementById("active-role-display"),
        btnToggleActivitySidebar: document.getElementById("btn-toggle-activity-sidebar"),
        btnTopToggleLogs: document.getElementById("btn-top-toggle-logs"),

        // Notifications
        notifBtn: document.getElementById("notif-btn"),
        notifIndicator: document.getElementById("notif-indicator"),
        notifDropdown: document.getElementById("notif-dropdown"),
        notifList: document.getElementById("notif-list"),
        clearNotif: document.getElementById("clear-notif"),

        // Stats Elements
        statRooms: document.getElementById("stat-rooms"),
        progressRooms: document.getElementById("progress-rooms"),
        statLabs: document.getElementById("stat-labs"),
        progressLabs: document.getElementById("progress-labs"),
        statFaculty: document.getElementById("stat-faculty"),
        progressFaculty: document.getElementById("progress-faculty"),
        statMaintenance: document.getElementById("stat-maintenance"),
        progressMaintenance: document.getElementById("progress-maintenance"),
        maintenanceStatSub: document.getElementById("maintenance-stat-sub"),
        statConflictCard: document.getElementById("stat-conflict-card"),

        // Conflict dashboard
        conflictPanelDashboard: document.getElementById("conflict-panel-dashboard"),
        timetableAlertBadge: document.getElementById("timetable-alert-badge"),

        // Agent List
        agentsCardsContainer: document.getElementById("agents-cards-container"),
        btnSyncAgents: document.getElementById("btn-sync-agents"),

        // Timetable View
        timetableBody: document.getElementById("timetable-body"),
        btnOptimizeTimetable: document.getElementById("btn-optimize-timetable"),
        optimizerPanelBody: document.getElementById("optimizer-panel-body"),

        // Conflicts View
        conflictsQueueContainer: document.getElementById("conflicts-queue-container"),
        conflictDetailsContainer: document.getElementById("conflict-details-container"),

        // Faculty View
        facultyListContainer: document.getElementById("faculty-list-container"),
        facultyRecommendationPanel: document.getElementById("faculty-recommendation-panel"),

        // Exam View
        examSeatingGrid: document.getElementById("exam-seating-grid"),

        // Resource View
        roomAssetsGrid: document.getElementById("room-assets-grid"),
        resourceSearchInput: document.getElementById("resource-search-input"),
        resourceFilterGroup: document.getElementById("resource-filter-group"),
        maintenancePredictions: document.getElementById("maintenance-predictions"),

        // Maintenance Form
        maintRoomId: document.getElementById("maint-room-id"),
        maintDesc: document.getElementById("maint-desc"),
        btnSubmitMaint: document.getElementById("btn-submit-maint"),
        maintenanceDispatchesList: document.getElementById("maintenance-dispatches-list"),

        // Digital Twin
        twinBuildingsContainer: document.getElementById("twin-buildings-container"),
        twinTelemetryBody: document.getElementById("twin-telemetry-body"),

        // Energy Optimizer
        energyProposalsContainer: document.getElementById("energy-proposals-container"),

        // Transport
        transportListContainer: document.getElementById("transport-list-container"),

        // Chat
        chatMessagesCanvas: document.getElementById("chat-messages-canvas"),
        chatUserInput: document.getElementById("chat-user-input"),
        chatSendBtn: document.getElementById("chat-send-btn"),
        chatChips: document.querySelectorAll(".chat-chips-area .chip"),

        // Explainability
        xaiDecisionsList: document.getElementById("xai-decisions-list"),

        // Student Hub
        stdRoomInput: document.getElementById("std-room-input"),
        stdProblemInput: document.getElementById("std-problem-input"),
        btnStdReport: document.getElementById("btn-std-report"),
        studentDirectoryList: document.getElementById("student-directory-list"),

        // Student Modal DOM references
        studentModal: document.getElementById("student-modal"),
        studentModalClose: document.getElementById("student-modal-close"),
        btnStudentClose: document.getElementById("btn-student-close"),
        btnStudentPing: document.getElementById("btn-student-ping"),
        studentProfileName: document.getElementById("student-profile-name"),
        studentProfileId: document.getElementById("student-profile-id"),
        studentProfileMajor: document.getElementById("student-profile-major"),
        studentProfileGpa: document.getElementById("student-profile-gpa"),
        studentProfileAttendance: document.getElementById("student-profile-attendance"),
        studentProfileLocation: document.getElementById("student-profile-location"),
        studentProfileDevice: document.getElementById("student-profile-device"),
        studentProfileTransit: document.getElementById("student-profile-transit"),
        studentProfileRecs: document.getElementById("student-profile-recs"),
        btnStdBookPod: document.getElementById("btn-std-book-pod"),
        stdPodSelect: document.getElementById("std-pod-select"),
        podCountLib: document.getElementById("pod-count-lib"),
        podCountLab: document.getElementById("pod-count-lab"),
        stdPodBookingConfirmation: document.getElementById("std-pod-booking-confirmation"),
        btnStdSearchCourse: document.getElementById("btn-std-search-course"),
        stdSearchCourse: document.getElementById("std-search-course"),
        stdCourseSearchResult: document.getElementById("std-course-search-result"),
        agentTelemetryBody: document.getElementById("agent-telemetry-body"),
        telemetryHeaderContent: document.getElementById("telemetry-header-content"),

        // Event Planner
        eventTitle: document.getElementById("event-title"),
        eventCapacity: document.getElementById("event-capacity"),
        btnPlanEvent: document.getElementById("btn-plan-event"),
        eventPlanResult: document.getElementById("event-plan-result"),

        // Alerts List
        alertsFullFeed: document.getElementById("alerts-full-feed"),

        // Admin panel
        adminAgentToggles: document.getElementById("admin-agent-toggles"),

        // Sidebar Feeds
        liveActivityFeed: document.getElementById("live-activity-feed"),
        dashAgentOperations: document.getElementById("dash-agent-operations"),

        // Hackathon Demo Mode Elements
        btnHackathonDemo: document.getElementById("btn-hackathon-demo"),
        demoModal: document.getElementById("demo-modal"),
        btnCloseDemo: document.getElementById("btn-close-demo"),
        btnPrevDemo: document.getElementById("btn-prev-demo"),
        btnNextDemo: document.getElementById("btn-next-demo"),
        btnApproveDemo: document.getElementById("btn-approve-demo"),
        demoScenarioStepTitle: document.getElementById("demo-scenario-step-title"),
        demoScenarioStepDesc: document.getElementById("demo-scenario-step-desc"),
        demoAgentStepLogs: document.getElementById("demo-agent-step-logs"),
        agentNetworkSvg: document.getElementById("agent-network-svg"),
        networkNodesGroup: document.getElementById("network-nodes"),
        networkLinksGroup: document.getElementById("network-links"),
        networkPipelineLog: document.getElementById("network-pipeline-log")
    };

    // --- Tab Metadatas ---
    const viewMeta = {
        dashboard: { title: "Campus Central Command", desc: "CampusMind live status overview" },
        network: { title: "AI Agent Network Map", desc: "Collaborative agent-to-agent sockets" },
        agents: { title: "AI Agent Control Center", desc: "Manage and authorize specialized agents" },
        timetable: { title: "Smart Timetable Generator", desc: "Auto-optimized course schedule mapping" },
        conflicts: { title: "Conflict Resolution Center", desc: "Isolate and resolve schedule clashes" },
        faculty: { title: "Faculty Workload Optimization", desc: "Faculty capacity planning & balancing" },
        exam: { title: "Exam Seat Allocator", desc: "Hall seating arrangement grids" },
        resources: { title: "Resource Asset Grid", desc: "Room vacancies and telemetry" },
        maintenance: { title: "AI Maintenance Dispatcher", desc: "Ticket prioritizer and auto-dispatches" },
        "digital-twin": { title: "Campus Digital Twin Map", desc: "Sensor telemetry overlaid on interactive buildings" },
        energy: { title: "Smart Energy Optimizer", desc: "HVAC and power optimization parameters" },
        transport: { title: "Transport routes & telemetry", desc: "Peak load analytics and GPS coordinates" },
        chat: { title: "AI Assistant (RAG)", desc: "Natural language query index search" },
        explainability: { title: "Decision Explainability", desc: "Explainable XAI traces and reasoning logs" },
        "student-hub": { title: "Student Services Portal", desc: "Classroom lookup and maintenance logging" },
        events: { title: "Event Resource Planner", desc: "Automatic venue and coordinator booking" },
        notifications: { title: "All Notifications & Alerts", desc: "Centralized system warnings" },
        reports: { title: "Data Export Center", desc: "Compile utilization metrics" },
        architecture: { title: "Full-Stack System Architecture", desc: "Interactive tech stack blueprint" },
        admin: { title: "Platform Configurations", desc: "Access control and security parameters" }
    };

    // Agent Node Coordinates on SVG Map (800x480)
    const agentNodePositions = [
        { id: "scheduling", cx: 400, cy: 80, label: "Scheduling" },
        { id: "resource", cx: 580, cy: 120, label: "Resource" },
        { id: "faculty", cx: 680, cy: 240, label: "Faculty" },
        { id: "conflict", cx: 400, cy: 240, label: "Conflict" },
        { id: "maintenance", cx: 580, cy: 360, label: "Maintenance" },
        { id: "analytics", cx: 220, cy: 120, label: "Analytics" },
        { id: "student", cx: 120, cy: 240, label: "Student" },
        { id: "exam", cx: 220, cy: 360, label: "Exam" },
        { id: "event", cx: 400, cy: 400, label: "Event" },
        { id: "transport", cx: 270, cy: 200, label: "Transport" },
        { id: "safety", cx: 530, cy: 200, label: "Safety" },
        { id: "energy", cx: 480, cy: 300, label: "Energy" }
    ];

    // Node link pairings
    const agentNodeLinks = [
        { from: "scheduling", to: "conflict" },
        { from: "conflict", to: "resource" },
        { from: "resource", to: "faculty" },
        { from: "faculty", to: "scheduling" },
        { from: "maintenance", to: "analytics" },
        { from: "analytics", to: "scheduling" },
        { from: "student", to: "scheduling" },
        { from: "exam", to: "resource" },
        { from: "event", to: "resource" },
        { from: "energy", to: "resource" },
        { from: "transport", to: "analytics" },
        { from: "safety", to: "conflict" }
    ];

    // --- Chart Handles ---
    let utilizationChart = null;
    let energyChart = null;
    let energyUtilizationChart = null;
    let transportLoadChart = null;
    let demandForecastChart = null;

    let simClockTimer = null;
    let simLogsTimer = null;

    // --- Initialization ---
    function init() {
        setupNavigation();
        setupSimulationClock();
        setupAgentSimulation();
        setupNotifications();
        setupConflictState();
        setupRoleControls();
        setupInteractiveForms();
        setupHackathonDemo();
        setupStudentModal();
        renderAllViews();
        initCharts();
        setupChatbot();
        setupArchitectureView();
    }

    // --- Nav Engine ---
    function setupNavigation() {
        DOM.navButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const targetView = btn.getAttribute("data-view");
                switchView(targetView);
            });
        });
    }

    function switchView(viewId) {
        state.currentView = viewId;
        
        DOM.navButtons.forEach(btn => {
            if (btn.getAttribute("data-view") === viewId) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        DOM.viewSections.forEach(section => {
            if (section.id === `view-${viewId}`) {
                section.classList.add("active");
            } else {
                section.classList.remove("active");
            }
        });

        DOM.currentViewName.textContent = viewMeta[viewId].title;
        DOM.currentViewDesc.textContent = viewMeta[viewId].desc;

        // Resize charts on view focus
        setTimeout(() => {
            utilizationChart?.resize();
            energyChart?.resize();
            energyUtilizationChart?.resize();
            transportLoadChart?.resize();
            demandForecastChart?.resize();
        }, 100);

        if (viewId === "network") {
            drawAgentNetworkSVG();
        }
    }

    // --- Simulation Time Clock ---
    function setupSimulationClock() {
        simClockTimer = setInterval(() => {
            if (!state.simulationActive) return;
            state.simulatedTime.setMinutes(state.simulatedTime.getMinutes() + 1);
            
            const timeStr = state.simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const currentDay = dayNames[state.simulatedTime.getDay()];
            DOM.timeDisplay.textContent = `${currentDay}, ${timeStr}`;
        }, 1500);
    }

    // --- Multi-Agent Simulation Engine ---
    function setupAgentSimulation() {
        // Populating scrolling logs
        const initialLogs = [
            { agent: "scheduling", title: "Course Allocation Mapped", msg: "Allocated CSE classrooms for Mon 9 AM." },
            { agent: "energy", title: "Eco Savings active", msg: "Reduced heater output in empty Block A lab." },
            { agent: "safety", title: "CCTV Check", msg: "Verified Block B fire escape corridors are clear." },
            { agent: "transport", title: "Shuttle Load Forecast", msg: "Predicted peak transit loads at 02:00 PM." }
        ];
        initialLogs.forEach(l => appendActivityLog(l.agent, l.title, l.msg, "09:00 AM"));

        simLogsTimer = setInterval(() => {
            if (!state.simulationActive || state.demo.active) return;
            
            const randAgent = state.agents[Math.floor(Math.random() * state.agents.length)];
            simulateAgentActivity(randAgent);
        }, 4000);
    }

    function simulateAgentActivity(agent) {
        const logsPool = {
            scheduling: ["Analyzing timetable for ECE semester 4.", "Optimized Tuesday class distributions.", "Room availability cleared for CS seminar."],
            resource: ["Allocated lecture equipment for Lab 1.", "Assigned backup seating to Room C-104.", "Room status report verified."],
            faculty: ["Checked availability stats for Prof. Jenkins.", "Faculty teaching load verified.", "Dr. Priya teaching hours calibrated."],
            conflict: ["Timetable conflict loop execution: no clash found.", "Social distancing occupancy checks completed.", "Capacity validation checked."],
            maintenance: ["Telemetred AC risk alerts in Block B.", "Bulb lifespan sensor checked in C-102.", "Dispatched hardware status checks."],
            analytics: ["Attendance predictions computed for CSE modules.", "Power load index parsed for Tuesday.", "Total building usage predictions loaded."],
            student: ["Student query processed successfully.", "Synchronized class booking vectors.", "RAG data files updated."],
            exam: ["Candidate hall arrangement finalized.", "Seating density validated for Hall 2.", "Invigilator credentials confirmed."],
            event: ["Hackathon planner variables synced.", "Catering resource alerts processed.", "Exhibition hall bookings verified."],
            transport: ["Driver rosters mapped for Bus-B.", "Fuel consumption telemetry checked.", "Bus-A route load calculated."],
            safety: ["CCTV entry gate face scan checks OK.", "Fire hazard diagnostics passed.", "Emergency exit alarms synced."],
            energy: ["Turned off smart bulbs in unoccupied Room C-108.", "HVAC power saver rules applied.", "Energy savings metrics computed."]
        };

        const list = logsPool[agent.id] || ["Operations nominal."];
        const logMsg = list[Math.floor(Math.random() * list.length)];
        const timeStr = state.simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        agent.status = "busy";
        agent.tasksCompleted++;
        agent.logs.unshift(logMsg);
        if (agent.logs.length > 5) agent.logs.pop();

        if (state.currentView === "agents") renderAgentCards();
        appendActivityLog(agent.id, agent.name, logMsg, timeStr);

        setTimeout(() => {
            agent.status = "idle";
            if (state.currentView === "agents") renderAgentCards();
        }, 1200);
    }

    function appendActivityLog(agentId, title, message, time) {
        const item = document.createElement("div");
        item.className = "feed-item fadeIn";
        
        let char = agentId.substring(0, 1).toUpperCase();
        let bgStyle = `background: var(--color-purple); color: white;`;
        if (agentId === "scheduling") bgStyle = `background: rgba(0, 112, 243, 0.1); color: var(--color-primary); border-color: var(--color-primary);`;
        if (agentId === "resource") bgStyle = `background: rgba(0, 240, 255, 0.1); color: var(--color-accent); border-color: var(--color-accent);`;
        if (agentId === "maintenance") bgStyle = `background: rgba(245, 158, 11, 0.1); color: var(--color-warning); border-color: var(--color-warning);`;
        if (agentId === "conflict") bgStyle = `background: rgba(239, 68, 68, 0.1); color: var(--color-danger); border-color: var(--color-danger);`;

        item.innerHTML = `
            <div class="feed-icon" style="${bgStyle}">${char}</div>
            <div class="feed-body">
                <span class="feed-title">${title}</span>
                <span class="feed-desc">${message}</span>
                <span class="feed-time">${time}</span>
            </div>
        `;
        item.style.cursor = "pointer";
        item.addEventListener("click", (e) => {
            showClickPopover(e, `${title}`, `
                <div class="flex-column gap-xs font-sm">
                    <p style="color: var(--text-primary);"><strong>Agent Action:</strong> ${message}</p>
                    <p style="color: var(--text-muted); font-size: 0.72rem; margin-top: 4px;">Agent Node: ${title} • Time: ${time} • Socket State: Connected</p>
                    <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="switchView('network')">Inspect Agent Sockets</button>
                </div>
            `);
        });

        DOM.liveActivityFeed.prepend(item);
        if (DOM.liveActivityFeed.childElementCount > 30) DOM.liveActivityFeed.lastElementChild.remove();

        // Also add to Dashboard Operations log
        if (DOM.dashAgentOperations) {
            const dashItem = document.createElement("li");
            dashItem.className = "list-item fadeIn";
            dashItem.style.cursor = "pointer";
            dashItem.innerHTML = `
                <div class="list-item-avatar" style="${bgStyle}">${char}</div>
                <div class="list-item-content">
                    <span class="list-item-title">${title}</span>
                    <span class="list-item-desc">${message}</span>
                </div>
                <span class="list-item-time">${time}</span>
            `;
            dashItem.addEventListener("click", (e) => {
                showClickPopover(e, `${title}`, `
                    <div class="flex-column gap-xs font-sm">
                        <p style="color: var(--text-primary);"><strong>Agent Action:</strong> ${message}</p>
                        <p style="color: var(--text-muted); font-size: 0.72rem; margin-top: 4px;">Agent Node: ${title} • Time: ${time}</p>
                        <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="switchView('network')">Inspect Agent Network</button>
                    </div>
                `);
            });
            DOM.dashAgentOperations.prepend(dashItem);
            if (DOM.dashAgentOperations.childElementCount > 4) DOM.dashAgentOperations.lastElementChild.remove();
        }
    }

    // --- Role Access Controls ---
    function setupRoleControls() {
        DOM.roleSelect.addEventListener("change", (e) => {
            state.activeRole = e.target.value;
            DOM.activeRoleDisplay.textContent = state.activeRole === "admin" ? "Super Admin" : state.activeRole === "hod" ? "HOD (CSE Dept)" : state.activeRole === "faculty" ? "Faculty Member" : "Student Node";
            pushNotification("Role Switched", `Permissions changed to: ${DOM.activeRoleDisplay.textContent}`, "info");
        });
    }

    // --- Notifications center ---
    function setupNotifications() {
        DOM.notifBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            DOM.notifDropdown.classList.toggle("show");
        });

        document.addEventListener("click", () => {
            DOM.notifDropdown.classList.remove("show");
        });

        DOM.clearNotif.addEventListener("click", () => {
            state.notifications = [];
            renderNotifications();
            DOM.notifIndicator.classList.remove("active");
        });

        renderNotifications();
    }

    function renderNotifications() {
        DOM.notifList.innerHTML = "";
        if (DOM.alertsFullFeed) DOM.alertsFullFeed.innerHTML = "";

        if (state.notifications.length === 0) {
            DOM.notifList.innerHTML = `<li class="notif-item text-center text-muted">No new alerts.</li>`;
            if (DOM.alertsFullFeed) DOM.alertsFullFeed.innerHTML = `<li class="list-item text-center text-secondary">No alerts logged.</li>`;
            return;
        }

        state.notifications.forEach(n => {
            // Dropdown List
            const item = document.createElement("li");
            item.className = "notif-item";
            item.innerHTML = `
                <div class="notif-title ${n.type === 'danger' ? 'text-danger' : n.type === 'warning' ? 'text-warning' : 'text-success'}">${n.title}</div>
                <p class="notif-desc font-sm">${n.message}</p>
                <span class="notif-time">${n.time}</span>
            `;
            DOM.notifList.appendChild(item);

            // Full Alerts Feed View
            if (DOM.alertsFullFeed) {
                const fullItem = document.createElement("li");
                fullItem.className = `list-item ${n.type === 'danger' ? 'border-glow-attention' : ''}`;
                fullItem.innerHTML = `
                    <div class="list-item-avatar ${n.type === 'danger' ? 'lab-bg' : n.type === 'warning' ? 'maintenance-bg' : 'class-bg'}">!</div>
                    <div class="list-item-content">
                        <span class="list-item-title">${n.title}</span>
                        <span class="list-item-desc">${n.message}</span>
                    </div>
                    <span class="list-item-time">${n.time}</span>
                `;
                DOM.alertsFullFeed.appendChild(fullItem);
            }
        });
    }

    function pushNotification(title, message, type) {
        const timeStr = state.simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        state.notifications.unshift({
            id: Date.now(),
            title,
            message,
            time: timeStr,
            type
        });
        renderNotifications();
        DOM.notifIndicator.classList.add("active");
    }

    // --- Interactive Forms Submission ---
    function setupInteractiveForms() {
        // Maintenance submission
        DOM.btnSubmitMaint.addEventListener("click", () => {
            const roomId = DOM.maintRoomId.value.trim();
            const desc = DOM.maintDesc.value.trim();
            if (!roomId || !desc) {
                alert("Please enter a room ID and issue description.");
                return;
            }

            const newId = Math.floor(450 + Math.random() * 50);
            state.dispatches.unshift({
                id: newId,
                asset: `Room ${roomId}`,
                priority: desc.toLowerCase().includes("urgent") || desc.toLowerCase().includes("clash") ? "high" : "medium",
                staff: "Maintenance Bot " + Math.floor(1 + Math.random() * 5),
                status: "Assigned"
            });

            DOM.maintRoomId.value = "";
            DOM.maintDesc.value = "";
            renderMaintenanceDispatches();
            pushNotification("Ticket Dispatched", `AI assigned maintenance staff to Room ${roomId} (Issue ID: #${newId})`, "success");
        });

        // Student hub report
        DOM.btnStdReport.addEventListener("click", () => {
            const r = DOM.stdRoomInput.value.trim();
            const p = DOM.stdProblemInput.value.trim();
            if (!r || !p) return;

            DOM.stdRoomInput.value = "";
            DOM.stdProblemInput.value = "";
            pushNotification("Problem Filed", `Student logged complaint for Room ${r}. Dispatched to Maintenance Agent queue.`, "warning");
        });

        // Event Plan Generator
        DOM.btnPlanEvent.addEventListener("click", () => {
            const title = DOM.eventTitle.value.trim() || "Hackathon Session";
            const cap = DOM.eventCapacity.value;
            let roomAssigned = cap === "50" ? "C-108" : cap === "150" ? "Lab-01 & Lab-02" : "Main Auditorium Hall";

            DOM.eventPlanResult.innerHTML = `
                <div class="event-plan-result-card border-warning-glow">
                    <h4 class="text-accent font-mono">AI ALLOCATION APPROVED</h4>
                    <p class="margin-t-xs"><strong>Venue:</strong> ${roomAssigned}</p>
                    <p><strong>Catering & HVAC:</strong> Enabled</p>
                    <p><strong>Volunteers:</strong> Assigned by Student Assistant Agent (12 nodes)</p>
                    <p><strong>Invigilation:</strong> Prof. Alan Turing & Dr. Priya assigned</p>
                </div>
            `;
            pushNotification("Event Resource Booked", `AI successfully scheduled "${title}" in ${roomAssigned}.`, "success");
        });
    }

    // --- Student Detail Profile Helpers & Modal ---
    let activeStudentId = null;

    function getStudentProfile(studentId) {
        let student = state.students.find(s => s.id === studentId);
        if (!student) {
            const firstNames = ["Arjun", "Deepika", "Siddharth", "Meera", "Kabir", "Neha", "Aditya", "Divya", "Rahul", "Shalini"];
            const lastNames = ["Rao", "Nair", "Verma", "Reddy", "Mehta", "Sen", "Joshi", "Das", "Choudhury", "Bose"];
            const majors = ["Computer Science", "Information Technology", "Electronics & Comm", "Electrical Engineering", "Data Science"];
            const locations = ["Room C-101", "Room C-104", "Lab-01", "Lab-05", "Library Hall", "Campus Cafeteria"];
            
            const numVal = parseInt(studentId.replace(/\D/g, "")) || 1000;
            const fName = firstNames[numVal % firstNames.length];
            const lName = lastNames[(numVal + 3) % lastNames.length];
            const major = majors[(numVal + 7) % majors.length];
            const gpa = (3.2 + (numVal % 8) * 0.1).toFixed(2);
            const attendance = (85 + (numVal % 15)).toFixed(1) + "%";
            const location = locations[numVal % locations.length];
            
            student = {
                id: studentId,
                name: `${fName} ${lName}`,
                major: major,
                gpa: gpa,
                attendance: attendance,
                location: location,
                device: `${numVal % 2 === 0 ? 'Android' : 'iOS'} Node #${numVal % 50}`,
                status: "Nominal Node",
                transit: "On Campus",
                recommendations: `Personalized study parameters balanced for ${fName}. Safe scheduling vector verified by AI.`
            };
        }
        return student;
    }

    function openStudentModal(studentId) {
        const student = getStudentProfile(studentId);
        activeStudentId = studentId;

        DOM.studentProfileName.textContent = student.name;
        DOM.studentProfileId.textContent = student.id;
        DOM.studentProfileMajor.textContent = student.major;
        DOM.studentProfileGpa.textContent = student.gpa;
        DOM.studentProfileAttendance.textContent = student.attendance;
        DOM.studentProfileLocation.textContent = student.location;
        DOM.studentProfileDevice.textContent = student.device;
        DOM.studentProfileTransit.textContent = student.transit;
        DOM.studentProfileRecs.textContent = student.recommendations;

        DOM.studentModal.classList.add("show");
    }

    function setupStudentModal() {
        DOM.studentModalClose.addEventListener("click", () => {
            DOM.studentModal.classList.remove("show");
        });
        DOM.btnStudentClose.addEventListener("click", () => {
            DOM.studentModal.classList.remove("show");
        });
        DOM.btnStudentPing.addEventListener("click", () => {
            if (activeStudentId) {
                pushNotification("Student Pinged", `Communication packet transmitted to ${activeStudentId}. Client node acknowledged.`, "success");
                const oldText = DOM.btnStudentPing.textContent;
                DOM.btnStudentPing.textContent = "Pinged Successfully!";
                DOM.btnStudentPing.disabled = true;
                setTimeout(() => {
                    DOM.btnStudentPing.textContent = oldText;
                    DOM.btnStudentPing.disabled = false;
                }, 1500);
            }
        });
    }

    function renderStudentDirectory() {
        if (!DOM.studentDirectoryList) return;
        DOM.studentDirectoryList.innerHTML = "";

        state.students.forEach(student => {
            const item = document.createElement("li");
            item.className = "list-item fadeIn";
            item.style.cursor = "pointer";
            item.innerHTML = `
                <div class="list-item-avatar class-bg" style="font-size: 1rem;">🎓</div>
                <div class="list-item-content">
                    <span class="list-item-title">${student.name}</span>
                    <span class="list-item-desc">${student.major} • ${student.id}</span>
                </div>
                <span class="list-item-time text-success" style="font-family: var(--font-body); font-weight: 600;">${student.location}</span>
            `;
            item.addEventListener("click", () => {
                openStudentModal(student.id);
            });
            DOM.studentDirectoryList.appendChild(item);
        });
    }

    // --- Conflict State & Resolution Logic ---
    function setupConflictState() {
        DOM.btnOptimizeTimetable.addEventListener("click", () => resolveTimetableConflict());
        DOM.btnTriggerConflict.addEventListener("click", () => injectConflict());
    }

    function setupConflictStateUI() {
        // Toggle alert badge and widgets
        if (state.activeConflict) {
            DOM.timetableAlertBadge.style.display = "inline-block";
            DOM.statConflictCard.classList.add("border-warning-glow", "animate-pulse-slow");
            DOM.statMaintenance.textContent = "1 Conflict Queue";
            DOM.progressMaintenance.style.width = "60%";
            DOM.maintenanceStatSub.textContent = "OSHA & Scheduling High Priority";
            DOM.maintenanceStatSub.className = "stat-sub text-danger";

            // Dashboard Panel
            DOM.conflictPanelDashboard.innerHTML = `
                <div class="alert-icon-wrap alert-warning animate-bounce">⚠️</div>
                <h4 class="margin-t-sm" id="dash-conflict-title">Scheduling Collision Detected</h4>
                <p class="text-secondary font-sm margin-tb-xs">Faculty Prof. Sarah Jenkins is double-booked for CS-301 (Room C-102) and DS-104 (Lab-02) on Monday at 10:30 AM.</p>
                <button class="btn btn-accent btn-md margin-t-md" id="dash-btn-resolve">
                    <span>Delegate to Conflict Agent</span>
                </button>
            `;
            document.getElementById("dash-btn-resolve")?.addEventListener("click", () => resolveTimetableConflict());

            // Timetable Sidebar Optimizer
            DOM.optimizerPanelBody.innerHTML = `
                <div class="optimization-issue-card">
                    <div class="opt-issue-header">
                        <span class="pulse-dot warning-pulse"></span>
                        <span class="opt-issue-title">Resource Clash Identified</span>
                    </div>
                    <p class="opt-issue-desc">Prof. Sarah Jenkins scheduled double occupancy at Monday 10:30 AM.</p>
                    <div class="opt-solution-panel">
                        <span class="opt-solution-title">Conflict Agent Proposal</span>
                        <p class="opt-solution-text">Migrate DS-104 course unit to Monday 02:00 PM (currently vacant) in Lab-04. System predicted 10% room load.</p>
                    </div>
                </div>
                <button class="btn btn-accent btn-md glow-button" id="side-btn-resolve">Resolve Instantly</button>
            `;
            document.getElementById("side-btn-resolve")?.addEventListener("click", () => resolveTimetableConflict());

            // Dedicated Conflicts View Queue
            DOM.conflictsQueueContainer.innerHTML = `
                <div class="conflict-queue-item active" id="collision-queue-1">
                    <span class="conflict-item-title">Sarah Jenkins Double Booking</span>
                    <span class="conflict-item-badge border-warning-glow text-danger">Monday 10:30 AM</span>
                </div>
            `;
            DOM.conflictDetailsContainer.innerHTML = `
                <div>
                    <h4 class="text-danger">Double Occupancy Detected</h4>
                    <p class="font-sm text-secondary margin-t-xs">Prof. Sarah Jenkins is scheduled in Room C-102 (CS-301) and Lab-02 (DS-104) at 10:30 AM.</p>
                    <div class="resolver-steps-flow">
                        <div class="resolver-step-node">
                            <span class="step-arrow">➡️</span>
                            <span class="font-sm"><strong>Problem:</strong> Double booking.</span>
                        </div>
                        <div class="resolver-step-node">
                            <span class="step-arrow">➡️</span>
                            <span class="font-sm"><strong>Impact:</strong> CSE and DS classes collided.</span>
                        </div>
                        <div class="resolver-step-node">
                            <span class="step-arrow">➡️</span>
                            <span class="font-sm"><strong>AI Analysis:</strong> Lab-04 is vacant at Mon 02:00 PM. Climate and projector check passed.</span>
                        </div>
                    </div>
                </div>
                <div class="flex-row gap-sm justify-end margin-t-md">
                    <button class="btn btn-secondary btn-sm" id="btn-man-resolve">Manually Resolve</button>
                    <button class="btn btn-accent btn-sm" id="btn-acc-resolve">Accept AI Recommendation</button>
                </div>
            `;
            document.getElementById("btn-acc-resolve")?.addEventListener("click", () => resolveTimetableConflict());
            document.getElementById("btn-man-resolve")?.addEventListener("click", () => alert("Manual resolution activated. Click timetable block to re-allocate."));

        } else {
            DOM.timetableAlertBadge.style.display = "none";
            DOM.statConflictCard.classList.remove("border-warning-glow", "animate-pulse-slow");
            DOM.statMaintenance.textContent = "0 Requests";
            DOM.progressMaintenance.style.width = "0%";
            DOM.maintenanceStatSub.textContent = "All diagnostics pass";
            DOM.maintenanceStatSub.className = "stat-sub text-success";

            // Dashboard panel
            DOM.conflictPanelDashboard.innerHTML = `
                <div class="alert-icon-wrap alert-success" style="background-color: rgba(16, 185, 129, 0.08); color: var(--color-success); border: 1px solid rgba(16, 185, 129, 0.2);">
                    <span>✔</span>
                </div>
                <h4 class="margin-t-sm">System Operations Nominal</h4>
                <p class="text-secondary font-sm margin-tb-xs">Conflict Detection Agent reports 0 schedule collisions or classroom resource conflicts across the campus cluster.</p>
                <button class="btn btn-secondary btn-md margin-t-md" disabled>No Conflicts Pending</button>
            `;

            // Timetable Sidebar Optimizer
            DOM.optimizerPanelBody.innerHTML = `
                <div class="no-clash-pane">
                    <span>✔</span>
                    <h4>Timetable Fully Optimized</h4>
                    <p class="text-secondary font-sm margin-t-xs">Collaborative agents checks completed. Classroom load distribution index at 98.4%.</p>
                </div>
            `;

            // Dedicated Conflicts View Queue
            DOM.conflictsQueueContainer.innerHTML = `
                <div class="text-center padding-tb text-secondary font-sm">No pending conflicts in queue.</div>
            `;
            DOM.conflictDetailsContainer.innerHTML = `
                <div class="no-clash-pane">
                    <span>✔</span>
                    <h4>All Schedules Resolved</h4>
                    <p class="font-sm text-secondary margin-t-xs">Decision matrix cleared by Conflict Detection Agent.</p>
                </div>
            `;
        }
    }

    function injectConflict() {
        if (state.activeConflict) {
            pushNotification("Conflict Active", "A timetable clash is already in queue.", "warning");
            return;
        }
        state.activeConflict = true;
        state.timetable.data["Monday-10:30 AM"] = { subject: "CS-301", room: "C-102", prof: "Prof. Sarah Jenkins", isClash: true };
        state.timetable.data["Monday-02:00 PM"] = null;
        setupConflictStateUI();
        renderTimetable();
        pushNotification("Conflict Injected", "Schedule collision injected: Prof. Sarah Jenkins double booked on Monday 10:30 AM.", "danger");
    }

    function resolveTimetableConflict() {
        if (!state.activeConflict) return;

        switchView("timetable");

        const steps = [
            { agent: "conflict", title: "Collision Handler", msg: "Conflict detected in Mon 10:30 AM. Requesting Scheduler reroute." },
            { agent: "scheduling", title: "Scheduler Core", msg: "Scanning alternative slots. Mon 02:00 PM is empty." },
            { agent: "analytics", title: "Capacity Forecast", msg: "Mon 02:00 PM: Lab-04 expected occupancy 10%. Safety check passed." },
            { agent: "resource", title: "Asset Allocation", msg: "Allocating DS-104 to Lab-04 at Monday 02:00 PM." },
            { agent: "faculty", title: "Faculty Check", msg: "Prof. Jenkins availability validated for Mon 02:00 PM." },
            { agent: "conflict", title: "System Validator", msg: "Collision analysis: 0 clashes found. Resolution approved." },
            { agent: "scheduling", title: "Optimized Sync", msg: "Committed changes to master database. Relocated DS-104." }
        ];

        let index = 0;
        function runStep() {
            if (index < steps.length) {
                const s = steps[index];
                const agentObj = state.agents.find(a => a.id === s.agent);
                if (agentObj) {
                    agentObj.status = "busy";
                    agentObj.tasksCompleted++;
                    agentObj.logs.unshift(s.msg);
                    renderAgentCards();
                }

                const timeStr = state.simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                appendActivityLog(s.agent, s.title, s.msg, timeStr);

                index++;
                setTimeout(() => {
                    if (agentObj) {
                        agentObj.status = "idle";
                        renderAgentCards();
                    }
                    runStep();
                }, 850);
            } else {
                state.activeConflict = false;
                state.resolvedNegotiations++;
                DOM.resolvedNegotiationCount.textContent = state.resolvedNegotiations;

                state.timetable.data["Monday-10:30 AM"] = { subject: "CS-301", room: "C-102", prof: "Prof. Sarah Jenkins" };
                state.timetable.data["Monday-02:00 PM"] = { subject: "DS-104", room: "Lab-04", prof: "Prof. Sarah Jenkins", isResolved: true };

                setupConflictStateUI();
                renderTimetable();
                pushNotification("Optimization Complete", "Timetable clash resolved successfully by Multi-Agent Cluster.", "success");
            }
        }

        runStep();
    }

    // --- Hackathon Demo Mode Orchestrator (Visual Pipeline) ---
    function setupHackathonDemo() {
        DOM.btnHackathonDemo.addEventListener("click", () => {
            startHackathonDemo();
        });
        DOM.btnCloseDemo.addEventListener("click", () => {
            closeHackathonDemo();
        });
        DOM.btnNextDemo.addEventListener("click", () => {
            nextDemoStep();
        });
        DOM.btnPrevDemo.addEventListener("click", () => {
            prevDemoStep();
        });
        DOM.btnApproveDemo.addEventListener("click", () => {
            approveDemoAllocation();
        });
    }

    function startHackathonDemo() {
        state.demo.active = true;
        state.demo.step = 1;
        state.demo.logs = [];
        DOM.demoModal.classList.add("show");
        renderDemoStepUI();
        switchView("network"); // Let user view the agent network visualizer
    }

    function closeHackathonDemo() {
        state.demo.active = false;
        DOM.demoModal.classList.remove("show");
        resetPipelineVisuals();
    }

    function nextDemoStep() {
        if (state.demo.step < state.demo.maxSteps) {
            state.demo.step++;
            renderDemoStepUI();
        }
    }

    function prevDemoStep() {
        if (state.demo.step > 1) {
            state.demo.step--;
            renderDemoStepUI();
        }
    }

    const demoStepsData = {
        1: {
            title: "Phase 1: Course Booking Request Received",
            desc: "Administrator requests scheduling room booking for CSE class: <strong>CS-202</strong> (60 students) at Monday 10:30 AM.",
            agent: "student",
            log: "[Student Assistant] Mapped request: CS-202, 60 Seats, Mon 10:30 AM. Forwarding to Scheduling Agent..."
        },
        2: {
            title: "Phase 2: Scheduling Scan & Clash Flagged",
            desc: "<strong>Scheduling Agent</strong> scans availability and signals the <strong>Conflict Detection Agent</strong>. Collision found: Prof. Sarah Jenkins is already invigilating in Room C-102.",
            agent: "scheduling",
            log: "[Conflict Detection] Warning! Prof. Jenkins double-booking detected on Core-2 calendar slot Monday 10:30 AM."
        },
        3: {
            title: "Phase 3: Vacancy Discovery",
            desc: "<strong>Resource Allocation Agent</strong> scans physical campus rooms. Mapped <strong>Lab-04</strong> as clear (Capacity limit: 60 desks).",
            agent: "resource",
            log: "[Resource Allocation] Empty Laboratory identified: Lab-04 (60 seats). Climate control diagnostics requested."
        },
        4: {
            title: "Phase 4: Faculty & Operational Checks",
            desc: "<strong>Faculty Agent</strong> checks Prof. Jenkins' weekly schedule limit. <strong>Maintenance Agent</strong> validates that Lab-04 projector check and thermal telemetry passes.",
            agent: "faculty",
            log: "[Maintenance Agent] Telemetry checked: Lab-04 HVAC eco status clear. Projector bulb life 88%."
        },
        5: {
            title: "Phase 5: Explainable AI Recommendation",
            desc: "<strong>Explainable AI (XAI)</strong> logs parameters: 'Allocate DS-104 class to Lab-04 at Mon 2:00 PM because capacity matches, groups thermal load in Block B, and is close to CSE wing.' Confidence: 98%.",
            agent: "analytics",
            log: "[Explainable AI] Generated resolution proposal. Confidence score: 98%. Awaiting administrator final approval."
        },
        6: {
            title: "Phase 6: Administrator Final Approval",
            desc: "Workflow complete. Click **'Approve Allocation'** to let the Notification Agent alert students and dynamically resolve the timetable.",
            agent: "safety",
            log: "[Notification Agent] Awaiting final confirmation to dispatch classroom reallocation notifications."
        }
    };

    function renderDemoStepUI() {
        const step = state.demo.step;
        const data = demoStepsData[step];
        
        DOM.demoScenarioStepTitle.textContent = data.title;
        DOM.demoScenarioStepDesc.innerHTML = data.desc;
        
        state.demo.logs.push(data.log);
        DOM.demoAgentStepLogs.innerHTML = state.demo.logs.map(l => `<p>${l}</p>`).join("");
        DOM.demoAgentStepLogs.scrollTop = DOM.demoAgentStepLogs.scrollHeight;

        // Button states
        DOM.btnPrevDemo.disabled = step === 1;
        if (step === state.demo.maxSteps) {
            DOM.btnNextDemo.style.display = "none";
            DOM.btnApproveDemo.style.display = "inline-block";
        } else {
            DOM.btnNextDemo.style.display = "inline-block";
            DOM.btnApproveDemo.style.display = "none";
        }

        // Update SVG node glowing
        pulseNetworkNode(data.agent);

        // Update pipeline nodes
        for (let i = 1; i <= state.demo.maxSteps; i++) {
            const node = document.getElementById(`node-pipe-${i}`);
            const conn = document.getElementById(`conn-pipe-${i}`);
            
            if (node) {
                node.className = "pipeline-node";
                if (i === step) node.classList.add("active");
                else if (i < step) node.classList.add("completed");
            }
            if (conn) {
                conn.className = "pipeline-connector";
                if (i === step) conn.classList.add("active");
                else if (i < step) conn.classList.add("completed");
            }
        }
    }

    function approveDemoAllocation() {
        // Complete the demo mode conflict resolution
        state.activeConflict = false;
        state.resolvedNegotiations++;
        DOM.resolvedNegotiationCount.textContent = state.resolvedNegotiations;

        state.timetable.data["Monday-10:30 AM"] = { subject: "CS-301", room: "C-102", prof: "Prof. Sarah Jenkins" };
        state.timetable.data["Monday-02:00 PM"] = { subject: "DS-104", room: "Lab-04", prof: "Prof. Sarah Jenkins", isResolved: true };

        // Push explainability log
        state.xaiDecisions.unshift({
            id: Math.floor(105 + Math.random() * 50),
            action: "Timetable Clash Resolved",
            reason: "DS-104 moved to Lab-04 at Mon 2:00 PM to resolve Sarah Jenkins double booking. Confirmed clear.",
            confidence: 98
        });

        // Push notifications
        pushNotification("Timetable Re-allocated", "Class reallocated dynamically: DS-104 moved to Lab-04.", "success");
        appendActivityLog("student", "Demo Manager", "Reallocation resolved and alerts dispatched to CSE students.", "10:30 AM");

        renderAllViews();
        closeHackathonDemo();
        switchView("timetable"); // Go back to timetable to watch the resolved glowing block
    }

    // --- SVG Agent Network Diagram Graph ---
    function drawAgentNetworkSVG() {
        if (!DOM.networkNodesGroup || !DOM.networkLinksGroup) return;
        DOM.networkNodesGroup.innerHTML = "";
        DOM.networkLinksGroup.innerHTML = "";

        // 1. Draw connections paths
        agentNodeLinks.forEach(link => {
            const fromNode = agentNodePositions.find(p => p.id === link.from);
            const toNode = agentNodePositions.find(p => p.id === link.to);
            if (fromNode && toNode) {
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", `M ${fromNode.cx} ${fromNode.cy} L ${toNode.cx} ${toNode.cy}`);
                path.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
                path.setAttribute("stroke-width", "2");
                path.setAttribute("fill", "none");
                path.setAttribute("class", "network-link-path");
                path.setAttribute("id", `link-${link.from}-${link.to}`);
                DOM.networkLinksGroup.appendChild(path);
            }
        });

        // 2. Draw agent circles nodes
        agentNodePositions.forEach(pos => {
            const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
            group.setAttribute("class", "network-node-circle");
            group.setAttribute("id", `node-svg-${pos.id}`);
            
            // Outer glow ring
            const glow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            glow.setAttribute("cx", pos.cx);
            glow.setAttribute("cy", pos.cy);
            glow.setAttribute("r", "28");
            glow.setAttribute("fill", "rgba(168, 85, 247, 0.05)");
            glow.setAttribute("stroke", "rgba(168, 85, 247, 0.2)");
            glow.setAttribute("stroke-width", "1");
            group.appendChild(glow);

            // Inner circle
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", pos.cx);
            circle.setAttribute("cy", pos.cy);
            circle.setAttribute("r", "20");
            circle.setAttribute("fill", "#0c101a");
            circle.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
            circle.setAttribute("stroke-width", "2");
            group.appendChild(circle);

            // Label text
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", pos.cx);
            text.setAttribute("y", pos.cy + 34);
            text.setAttribute("text-anchor", "middle");
            text.setAttribute("fill", "#94a3b8");
            text.setAttribute("font-size", "10");
            text.setAttribute("font-family", "Outfit");
            text.textContent = pos.label;
            group.appendChild(text);

            // Icon text
            const agentObj = state.agents.find(a => a.id === pos.id);
            const iconText = document.createElementNS("http://www.w3.org/2000/svg", "text");
            iconText.setAttribute("x", pos.cx);
            iconText.setAttribute("y", pos.cy + 5);
            iconText.setAttribute("text-anchor", "middle");
            iconText.setAttribute("fill", "white");
            iconText.setAttribute("font-size", "14");
            iconText.textContent = agentObj ? agentObj.icon : "🤖";
            group.appendChild(iconText);

            group.style.cursor = "pointer";
            group.addEventListener("click", () => {
                pulseNetworkNode(pos.id);
                inspectAgentTelemetry(pos.id);
            });

            DOM.networkNodesGroup.appendChild(group);
        });
    }

    function inspectAgentTelemetry(agentId) {
        if (!DOM.agentTelemetryBody) return;
        const agent = state.agents.find(a => a.id === agentId);
        if (!agent) return;

        let statusPillClass = "idle";
        let statusText = "ONLINE / IDLE";
        if (agent.status === "busy") {
            statusPillClass = "analyzing";
            statusText = "PROCESSING TASK";
        }
        if (agent.id === "conflict" && state.activeConflict) {
            statusPillClass = "resolving";
            statusText = "RESOLVING COLLISION";
        }

        // Update Fixed Card Header dynamically
        if (DOM.telemetryHeaderContent) {
            DOM.telemetryHeaderContent.innerHTML = `
                <div class="flex-row align-center justify-between width-full">
                    <div class="flex-row align-center gap-md">
                        <span style="font-size: 1.4rem; display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; background: var(--bg-darker); border: 1px solid var(--border-color); border-radius: 8px;">${agent.icon}</span>
                        <div>
                            <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--color-primary); margin: 0;">${agent.name}</h3>
                            <span class="font-mono text-muted" style="font-size: 0.68rem;">ID: [agent-node-${agent.id}]</span>
                        </div>
                    </div>
                    <span class="agent-badge-pill ${statusPillClass}">${statusText}</span>
                </div>
            `;
        }

        const varsHTML = agent.activeVars.map(v => `<span class="telemetry-vars-badge">${v}</span>`).join("");
        const logsHTML = agent.logs.map(log => `<p class="font-sm text-secondary" style="margin-top: 4px; border-left: 2px solid var(--color-primary); padding-left: 8px;">${log}</p>`).join("");

        DOM.agentTelemetryBody.innerHTML = `
            <div class="flex-column text-left width-full font-sm fadeIn" style="gap: 4px;">
                <div class="telemetry-row">
                    <span class="telemetry-label">LLM Core Model</span>
                    <span class="telemetry-value text-accent">${agent.llm}</span>
                </div>
                <div class="telemetry-row">
                    <span class="telemetry-label">Model Temperature</span>
                    <span class="telemetry-value font-mono">${agent.modelTemperature}</span>
                </div>
                <div class="telemetry-row">
                    <span class="telemetry-label">API Socket Latency</span>
                    <span class="telemetry-value font-mono">${agent.latency}</span>
                </div>
                <div class="telemetry-row">
                    <span class="telemetry-label">Memory Buffer Allocation</span>
                    <span class="telemetry-value font-mono">${agent.memorySize}</span>
                </div>
                <div class="telemetry-row">
                    <span class="telemetry-label">Completed Operations</span>
                    <span class="telemetry-value">${agent.tasksCompleted} dispatches</span>
                </div>
                <div class="telemetry-row">
                    <span class="telemetry-label">Operation Accuracy</span>
                    <span class="telemetry-value text-success">${agent.efficiency}%</span>
                </div>

                <div class="margin-t-sm">
                    <span class="telemetry-label">Active State Variables</span>
                    <div style="margin-top: 4px;">
                        ${varsHTML}
                    </div>
                </div>

                <div class="margin-t-sm margin-b-sm">
                    <span class="telemetry-label">Recent Console Sockets Trace</span>
                    <div class="agent-console-wrap" style="margin-top: 4px; padding: 8px 10px; background-color: var(--bg-darker); border-radius: 8px; border: 1px solid var(--border-color); max-height: 90px; overflow-y: auto;">
                        ${logsHTML}
                    </div>
                </div>
            </div>
        `;
    }

    function pulseNetworkNode(agentId) {
        // Reset node highlights
        document.querySelectorAll(".network-node-circle circle").forEach(c => {
            c.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
            c.setAttribute("fill", "#0c101a");
        });
        document.querySelectorAll(".network-link-path").forEach(p => {
            p.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
            p.setAttribute("stroke-width", "2");
            p.classList.remove("active");
        });

        // Highlight selected node
        const gNode = document.getElementById(`node-svg-${agentId}`);
        if (gNode) {
            const innerC = gNode.querySelector("circle:nth-child(2)");
            const outerC = gNode.querySelector("circle:first-child");
            innerC?.setAttribute("stroke", "var(--color-accent)");
            innerC?.setAttribute("fill", "rgba(0, 240, 255, 0.08)");
            outerC?.setAttribute("stroke", "var(--color-accent)");
            outerC?.setAttribute("fill", "rgba(0, 240, 255, 0.15)");
        }

        // Highlight connected links
        agentNodeLinks.forEach(link => {
            if (link.from === agentId || link.to === agentId) {
                const path = document.getElementById(`link-${link.from}-${link.to}`);
                if (path) {
                    path.setAttribute("stroke", "var(--color-accent)");
                    path.setAttribute("stroke-width", "3");
                    path.classList.add("active");
                }
            }
        });

        // Update pipeline monitors
        if (DOM.networkPipelineLog) {
            const agentName = state.agents.find(a => a.id === agentId)?.name || "Agent Node";
            DOM.networkPipelineLog.innerHTML = `<span class="font-mono text-accent">Active Dispatcher: [${agentName}] is transmitting data sockets...</span>`;
        }
    }

    function resetPipelineVisuals() {
        document.querySelectorAll(".network-node-circle circle").forEach(c => {
            c.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
            c.setAttribute("fill", "#0c101a");
        });
        document.querySelectorAll(".network-link-path").forEach(p => {
            p.setAttribute("stroke", "rgba(255, 255, 255, 0.1)");
            p.setAttribute("stroke-width", "2");
            p.classList.remove("active");
        });
        if (DOM.networkPipelineLog) DOM.networkPipelineLog.innerHTML = `<span class="font-mono text-accent">Awaiting Pipeline Trigger...</span>`;
    }

    // --- Render Functions ---
    function renderAllViews() {
        renderAgentCards();
        renderTimetable();
        renderConflictsQueue();
        renderFacultyWorkload();
        renderExamSeating();
        renderResourceRooms();
        renderMaintenancePredictions();
        renderMaintenanceDispatches();
        renderDigitalTwinMap();
        renderEnergyOptimizerProposals();
        renderTransportRoutes();
        renderExplainabilityDecisions();
        setupConflictStateUI();
        renderAdminControlToggles();
        renderStudentDirectory();
        setupStudentPortalInteractivity();
    }

    // 1. Render Agent Cards (12 Agents with Custom Diagnostics and Tiers)
    function renderAgentCards() {
        if (!DOM.agentsCardsContainer) return;
        DOM.agentsCardsContainer.innerHTML = "";

        state.agents.forEach(agent => {
            const card = document.createElement("div");
            card.className = `card glass-card agent-card fadeIn`;
            
            let statusPillClass = "idle";
            let statusLabel = "IDLE";
            if (agent.status === "busy") {
                statusPillClass = "analyzing";
                statusLabel = "ACTIVE WORK";
            }
            if (agent.id === "conflict" && state.activeConflict) {
                statusPillClass = "resolving";
                statusLabel = "CONFLICT RESOLVING";
            }

            let logsHTML = agent.logs.map(log => `<p>${log}</p>`).join("");

            card.innerHTML = `
                <div class="agent-card-header">
                    <div class="agent-avatar-ring ${agent.status === 'busy' ? 'busy' : ''}">
                        <span style="font-size: 1.3rem;">${agent.icon}</span>
                    </div>
                    <div class="agent-meta-info">
                        <h4 style="font-weight: 700; color: var(--text-primary);">${agent.name}</h4>
                        <span class="agent-badge-pill ${statusPillClass}">${statusLabel}</span>
                    </div>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; font-size: 0.72rem; padding: 4px 0; border-bottom: 1px solid rgba(0,0,0,0.03);">
                    <span class="text-secondary" style="font-weight:600; flex-shrink: 0;">LLM Core:</span>
                    <span class="font-mono text-accent" style="font-weight:700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-left: 8px; text-align: right;" title="${agent.llm}">${agent.llm}</span>
                </div>

                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 10px; gap: 8px;">
                    <span class="text-secondary" style="font-size: 0.72rem; font-weight:600; flex-shrink: 0;">Autonomy Mode:</span>
                    <select class="select-sm agent-autonomy-select" style="padding: 3px 6px; font-size: 0.7rem; border-radius: 6px; max-width: 105px; flex-shrink: 0;" data-agent-id="${agent.id}">
                        <option value="Tier 3: Autonomous" ${agent.autonomy === "Tier 3: Autonomous" ? "selected" : ""}>Autonomous</option>
                        <option value="Tier 2: Co-Pilot" ${agent.autonomy === "Tier 2: Co-Pilot" ? "selected" : ""}>Co-Pilot</option>
                        <option value="Tier 1: Read-Only" ${agent.autonomy === "Tier 1: Read-Only" ? "selected" : ""}>Read-Only</option>
                    </select>
                </div>

                <div class="agent-operational-stats" style="margin-top: 14px;">
                    <div class="stat-item">
                        <span class="stat-item-val">${agent.tasksCompleted}</span>
                        <span class="stat-item-lbl">Decisions</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-item-val">${agent.efficiency}%</span>
                        <span class="stat-item-lbl">Accuracy</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-item-val font-mono" style="font-size:0.75rem;">${agent.latency}</span>
                        <span class="stat-item-lbl">Latency</span>
                    </div>
                </div>

                <div class="agent-console-wrap" style="margin-top: 10px; max-height: 70px; overflow-y: auto;">
                    ${logsHTML}
                </div>

                <div style="margin-top: 12px; display: flex; gap: 8px;">
                    <button class="btn btn-secondary btn-sm width-full btn-test-diagnostic" data-agent-id="${agent.id}" style="padding: 6px; font-size: 0.7rem; font-weight:600;">
                        ⚡ Run Telemetry Test
                    </button>
                </div>
            `;

            // Bind Autonomy Select Change
            const selectEl = card.querySelector(".agent-autonomy-select");
            selectEl.addEventListener("change", (e) => {
                const targetVal = e.target.value;
                agent.autonomy = targetVal;
                pushNotification("Autonomy Calibrated", `${agent.name} configured to: ${targetVal}`, "info");
                renderAgentCards();
            });

            // Bind Diagnostic Button Click
            const btnDiag = card.querySelector(".btn-test-diagnostic");
            btnDiag.addEventListener("click", () => {
                btnDiag.disabled = true;
                btnDiag.textContent = "Pinging Sockets...";
                agent.status = "busy";
                renderAgentCards();

                setTimeout(() => {
                    agent.status = "idle";
                    agent.tasksCompleted++;
                    const timestamp = state.simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                    const randomLogs = [
                        `[Telemetry Diagnostics] Socket loop verified. RT latency: ${agent.latency}.`,
                        `[Model Performance] Core check nominal. Temperature locked at ${agent.modelTemperature}.`,
                        `[Memory Calibration] Buffer stack flushed. Allocated: ${agent.memorySize}.`
                    ];
                    const selectedLog = randomLogs[Math.floor(Math.random() * randomLogs.length)];
                    agent.logs.unshift(selectedLog);
                    if (agent.logs.length > 5) agent.logs.pop();
                    
                    pushNotification("Diagnostics Passed", `${agent.name} telemetry check successful.`, "success");
                    appendActivityLog(agent.id, `${agent.name} Sockets`, selectedLog, timestamp);
                    renderAgentCards();
                }, 1200);
            });

            DOM.agentsCardsContainer.appendChild(card);
        });
    }

    // 2. Render Timetable Grid
    function renderTimetable() {
        if (!DOM.timetableBody) return;
        DOM.timetableBody.innerHTML = "";

        state.timetable.slots.forEach(slot => {
            const row = document.createElement("tr");
            const slotTd = document.createElement("td");
            slotTd.textContent = slot;
            row.appendChild(slotTd);

            state.timetable.days.forEach(day => {
                const cellKey = `${day}-${slot}`;
                const classData = state.timetable.data[cellKey];
                const td = document.createElement("td");

                if (classData) {
                    let blockClass = "timetable-block";
                    let isClashText = "";
                    if (classData.isClash) {
                        blockClass += " clash-block";
                        isClashText = `<div style="color: var(--color-danger); font-weight:700; margin-top:2px;">CLASH ALERT</div>`;
                    }
                    if (classData.isResolved) {
                        blockClass += " resolved-block";
                    }

                    td.innerHTML = `
                        <div class="${blockClass}">
                            <div class="timetable-subject">${classData.subject}</div>
                            <div class="timetable-room">${classData.room}</div>
                            <div class="timetable-prof">${classData.prof}</div>
                            ${isClashText}
                        </div>
                    `;
                    td.style.cursor = "pointer";
                    td.addEventListener("click", (e) => {
                        showClickPopover(e, `${classData.subject} (${day} ${slot})`, `
                            <div class="flex-column gap-xs font-sm">
                                <p><strong>Course:</strong> ${classData.subject}</p>
                                <p><strong>Assigned Room:</strong> ${classData.room}</p>
                                <p><strong>Faculty:</strong> ${classData.prof}</p>
                                <p><strong>Status:</strong> ${classData.isClash ? '<span class="text-danger" style="font-weight:700;">Double-Booking Clash Active</span>' : '<span class="text-success" style="font-weight:700;">Optimized & Verified</span>'}</p>
                                <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="switchView('conflicts')">Inspect in Conflict Resolver</button>
                            </div>
                        `);
                    });
                } else {
                    td.innerHTML = `<span style="color: var(--text-muted); font-size: 0.72rem;">Vacant</span>`;
                    td.style.cursor = "pointer";
                    td.addEventListener("click", (e) => {
                        showClickPopover(e, `Vacant Slot (${day} ${slot})`, `
                            <div class="flex-column gap-xs font-sm">
                                <p><strong>Slot Availability:</strong> 100% Free</p>
                                <p style="color: var(--text-secondary);">No courses or lab sessions allocated for this timeframe.</p>
                                <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="switchView('chat'); simulateChatQuery('Suggest allocation for ${day} ${slot}')">Book via AI Assistant</button>
                            </div>
                        `);
                    });
                }
                
                row.appendChild(td);
            });

            DOM.timetableBody.appendChild(row);
        });
    }

    // 3. Conflicts Queue View
    function renderConflictsQueue() {
        if (!DOM.conflictsQueueContainer) return;
        // Managed dynamically in setupConflictStateUI()
    }

    // 4. Faculty Workload List
    function renderFacultyWorkload() {
        if (!DOM.facultyListContainer) return;
        DOM.facultyListContainer.innerHTML = "";

        state.faculty.forEach(f => {
            const item = document.createElement("div");
            item.className = `faculty-row-item ${f.status === 'Overloaded' ? 'overload' : ''}`;
            
            const hoursPercentage = (f.hours / f.limit) * 100;
            
            item.innerHTML = `
                <div class="fac-row-info">
                    <strong>${f.name}</strong> (${f.dept} Dept)
                    <div class="fac-hours-bar">
                        <div class="progress-fill ${f.status === 'Overloaded' ? 'fill-warning' : ''}" style="width: ${hoursPercentage}%"></div>
                    </div>
                </div>
                <div class="text-right">
                    <span class="font-mono">${f.hours}/${f.limit} Hrs</span>
                    <div class="font-sm ${f.status === 'Overloaded' ? 'text-danger' : f.status === 'Underloaded' ? 'text-accent' : 'text-success'}">${f.status}</div>
                </div>
            `;
            item.addEventListener("click", (e) => {
                showClickPopover(e, `${f.name}`, `
                    <div class="flex-column gap-xs font-sm">
                        <p><strong>Department:</strong> ${f.dept}</p>
                        <p><strong>Assigned Hours:</strong> ${f.hours} / ${f.limit} Hours per week</p>
                        <p><strong>Status:</strong> <span class="${f.status === 'Overloaded' ? 'text-danger' : f.status === 'Underloaded' ? 'text-accent' : 'text-success'}" style="font-weight:700;">${f.status}</span></p>
                        <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="alert('${f.name} schedule telemetry synchronized.')">Inspect Faculty Roster</button>
                    </div>
                `);
            });
            DOM.facultyListContainer.appendChild(item);
        });

        // Render Load Balancing Alerts
        if (DOM.facultyRecommendationPanel) {
            DOM.facultyRecommendationPanel.innerHTML = `
                <div class="optimization-issue-card">
                    <p class="font-sm text-secondary"><strong>Overload Flag:</strong> Dr. Kumar is overloaded by 12% (18/16 limit).</p>
                    <p class="font-sm text-secondary margin-t-xs"><strong>Recommendation:</strong> Re-allocate 2 hours/week CSE module to Dr. Priya (currently 8/16 limit).</p>
                    <button class="btn btn-accent btn-sm margin-t-sm" onclick="alert('Load Balanced Successfully!')">Balance Load</button>
                </div>
            `;
        }
    }

    // 5. Exam Seating
    function renderExamSeating() {
        if (!DOM.examSeatingGrid) return;
        DOM.examSeatingGrid.innerHTML = "";

        state.desks.forEach(desk => {
            const node = document.createElement("div");
            node.className = `desk-node ${desk.candidate ? 'occupied' : 'vacant'}`;
            node.textContent = desk.candidate ? desk.candidate : "Empty";
            
            node.addEventListener("click", (e) => {
                if (desk.candidate) {
                    showClickPopover(e, `Exam Desk #${desk.id}`, `
                        <div class="flex-column gap-xs font-sm">
                            <p><strong>Candidate ID:</strong> ${desk.candidate}</p>
                            <p><strong>Status:</strong> Assigned & Spacing Validated</p>
                            <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="openStudentModal('${desk.candidate}')">Open Full Profile</button>
                        </div>
                    `);
                } else {
                    showClickPopover(e, `Exam Desk #${desk.id}`, `
                        <div class="flex-column gap-xs font-sm">
                            <p><strong>Status:</strong> Vacant Node</p>
                            <p><strong>Spacing:</strong> Standard distance boundaries active.</p>
                        </div>
                    `);
                }
            });

            DOM.examSeatingGrid.appendChild(node);
        });
    }

    // 6. Resource Grid Rooms
    function renderResourceRooms(filter = "all", search = "") {
        if (!DOM.roomAssetsGrid) return;
        DOM.roomAssetsGrid.innerHTML = "";

        let list = state.rooms;
        if (filter !== "all") {
            list = list.filter(r => filter === "classrooms" ? r.type === "classroom" : r.type === "lab");
        }
        if (search) {
            list = list.filter(r => r.id.toLowerCase().includes(search.toLowerCase()));
        }

        list.forEach(room => {
            const node = document.createElement("div");
            node.className = `room-node ${room.status}`;
            node.innerHTML = `
                <span class="room-id">${room.id}</span>
                <span class="room-status-lbl">${room.status.toUpperCase()}</span>
                <span style="font-size: 0.65rem; color: var(--text-muted); margin-top: 2px;">Cap: ${room.cap}</span>
            `;
            node.addEventListener("click", (e) => {
                showClickPopover(e, `Room ${room.id} (${room.type.toUpperCase()})`, `
                    <div class="flex-column gap-xs font-sm">
                        <p><strong>Status:</strong> <span class="badge ${room.status === 'occupied' ? 'badge-warning' : room.status === 'free' ? 'badge-success' : 'badge-accent'}">${room.status.toUpperCase()}</span></p>
                        <p><strong>Capacity:</strong> ${room.cap} Seats</p>
                        <p><strong>Active Class:</strong> ${room.class || 'None (Vacant)'}</p>
                        <p><strong>Utilization Index:</strong> ${room.currentUtil}%</p>
                        <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="switchView('chat'); simulateChatQuery('Show details and active status of Room ${room.id}')">Ask AI Assistant</button>
                    </div>
                `);
            });
            DOM.roomAssetsGrid.appendChild(node);
        });
    }

    // 7. Maintenance Predictor Warnings & Dispatches
    function renderMaintenancePredictions() {
        if (!DOM.maintenancePredictions) return;
        DOM.maintenancePredictions.innerHTML = "";

        const predictions = [
            { asset: "Block B HVAC Compressor", risk: 78, type: "Overheating", time: "Next 7 Days" },
            { asset: "Room C-102 Projector", risk: 82, type: "Bulb Wear", time: "Next 48 Hours" }
        ];

        predictions.forEach(p => {
            const item = document.createElement("li");
            item.className = "maint-pred-item";
            item.innerHTML = `
                <div class="maint-pred-info">
                    <span class="maint-pred-title">${p.asset}</span>
                    <span class="maint-pred-risk font-mono text-danger">Risk: ${p.risk}% • ${p.type}</span>
                </div>
                <div class="maint-pred-action">
                    <button class="btn btn-secondary btn-sm" onclick="alert('Preventive maintenance ticket created for ${p.asset}')">Dispatch</button>
                </div>
            `;
            DOM.maintenancePredictions.appendChild(item);
        });
    }

    function renderMaintenanceDispatches() {
        if (!DOM.maintenanceDispatchesList) return;
        DOM.maintenanceDispatchesList.innerHTML = "";

        state.dispatches.forEach(d => {
            const item = document.createElement("li");
            item.className = "list-item";
            item.innerHTML = `
                <div class="list-item-avatar ${d.priority === 'high' ? 'lab-bg' : 'class-bg'}">🛠️</div>
                <div class="list-item-content">
                    <span class="list-item-title">${d.asset} (Ticket #${d.id})</span>
                    <span class="list-item-desc">Staff: ${d.staff} • Status: ${d.status}</span>
                </div>
                <span class="list-item-time font-mono">${d.priority.toUpperCase()}</span>
            `;
            DOM.maintenanceDispatchesList.appendChild(item);
        });
    }

    // 8. Digital Twin Building nodes
    function renderDigitalTwinMap() {
        if (!DOM.twinBuildingsContainer) return;
        DOM.twinBuildingsContainer.innerHTML = "";

        state.buildings.forEach(b => {
            const item = document.createElement("div");
            item.className = `twin-building-card`;
            item.id = `twin-${b.id}`;
            item.innerHTML = `
                <div class="twin-building-name">${b.name}</div>
                <span class="font-sm ${b.alerts > 0 ? 'text-danger' : 'text-secondary'}">${b.alerts > 0 ? 'Alerts Node Active' : 'Normal Operations'}</span>
            `;
            item.addEventListener("click", () => {
                document.querySelectorAll(".twin-building-card").forEach(c => c.classList.remove("active"));
                item.classList.add("active");
                renderDigitalTwinTelemetry(b);
            });
            DOM.twinBuildingsContainer.appendChild(item);
        });
    }

    function renderDigitalTwinTelemetry(building) {
        if (!DOM.twinTelemetryBody) return;
        DOM.twinTelemetryBody.innerHTML = `
            <div class="flex-column gap-sm text-left width-full font-sm">
                <p><strong>Building:</strong> ${building.name}</p>
                <p><strong>Inside Temp:</strong> ${building.temp}°C</p>
                <p><strong>Estimated Occupants:</strong> ${building.occupants} Nodes</p>
                <p><strong>Thermostat Mode:</strong> ${building.mode}</p>
                <p><strong>AC Status:</strong> ${building.alerts > 0 ? 'Overheat Flag (Block B Science Lab)' : 'Nominal'}</p>
            </div>
            <button class="btn btn-accent btn-sm margin-t-md width-full" onclick="alert('Energy conservation dispatch completed for ${building.name}')">Dispatch Save Energy Command</button>
        `;
    }

    // 9. Energy Savings Recommendations
    function renderEnergyOptimizerProposals() {
        if (!DOM.energyProposalsContainer) return;
        DOM.energyProposalsContainer.innerHTML = `
            <div class="optimization-issue-card">
                <p class="font-sm text-success"><strong>Eco Rule Active:</strong> Reduce HVAC usage in Block C after 5 PM.</p>
                <p class="font-sm text-secondary margin-t-xs"><strong>Estimated Savings:</strong> 18% weekly power reduction.</p>
            </div>
            <div class="optimization-issue-card margin-t-md">
                <p class="font-sm text-success"><strong>Auto-Shutoff triggered:</strong> Turned off lights in empty Room C-108.</p>
                <p class="font-sm text-secondary margin-t-xs"><strong>Savings today:</strong> 2.4 kWh saved.</p>
            </div>
        `;
    }

    // 10. Transport route list
    function renderTransportRoutes() {
        if (!DOM.transportListContainer) return;
        DOM.transportListContainer.innerHTML = "";

        state.buses.forEach(b => {
            const item = document.createElement("div");
            item.className = "transport-route-card";
            item.innerHTML = `
                <div class="flex-row justify-between">
                    <strong>${b.id}</strong>
                    <span class="${b.status.includes('Delayed') ? 'text-danger' : 'text-success'}">${b.status}</span>
                </div>
                <div class="font-sm text-secondary margin-t-xs">Route: ${b.route}</div>
                <div class="font-sm text-secondary">Passengers load: ${b.passengers}/${b.cap}</div>
            `;
            DOM.transportListContainer.appendChild(item);
        });
    }

    // 11. Explainability Logs List
    function renderExplainabilityDecisions() {
        if (!DOM.xaiDecisionsList) return;
        DOM.xaiDecisionsList.innerHTML = "";

        state.xaiDecisions.forEach(d => {
            const card = document.createElement("div");
            card.className = "explain-decision-card";
            card.innerHTML = `
                <div class="flex-row justify-between align-center">
                    <strong>${d.action} (Confidence: ${d.confidence}%)</strong>
                    <span class="badge badge-success">Verified</span>
                </div>
                <p class="font-sm text-secondary margin-t-xs">${d.reason}</p>
            `;
            DOM.xaiDecisionsList.appendChild(card);
        });
    }

    // 12. Admin checkboxes
    function renderAdminControlToggles() {
        if (!DOM.adminAgentToggles) return;
        DOM.adminAgentToggles.innerHTML = "";
        
        state.agents.forEach(a => {
            const row = document.createElement("div");
            row.className = "checkbox-item-row";
            row.innerHTML = `
                <input type="checkbox" checked id="toggle-auth-${a.id}">
                <label for="toggle-auth-${a.id}">${a.name} autonomous action permission</label>
            `;
            DOM.adminAgentToggles.appendChild(row);
        });
    }

    // --- Chart.js Initializers ---
    function initCharts() {
        if (typeof Chart === 'undefined') {
            console.error("Chart.js is not loaded. Charts will not be initialized.");
            return;
        }

        // 1. Dashboard Utilization Chart
        const ctxUtil = document.getElementById("utilizationChart")?.getContext("2d");
        if (ctxUtil) {
            utilizationChart = new Chart(ctxUtil, {
                type: 'line',
                data: {
                    labels: ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'],
                    datasets: [
                        { label: 'Classrooms', data: [42, 88, 70, 85, 62, 20], borderColor: '#008260', backgroundColor: 'rgba(0, 130, 96, 0.08)', fill: true, tension: 0.4 },
                        { label: 'Laboratories', data: [25, 75, 80, 50, 90, 10], borderColor: '#548c77', backgroundColor: 'rgba(84, 140, 119, 0.04)', fill: true, tension: 0.4 }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { color: 'rgba(0, 0, 0, 0.03)' }, ticks: { color: '#4d5e59' } },
                        y: { grid: { color: 'rgba(0, 0, 0, 0.03)' }, ticks: { color: '#4d5e59' }, max: 100 }
                    }
                }
            });
        }

        // 2. Dashboard Eco savings chart
        const ctxEnergy = document.getElementById("energyChart")?.getContext("2d");
        if (ctxEnergy) {
            energyChart = new Chart(ctxEnergy, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    datasets: [{ label: 'kWh Saved', data: [22.4, 28.1, 19.5, 30.2, 25.0], backgroundColor: 'rgba(46, 125, 50, 0.15)', borderColor: '#2e7d32', borderWidth: 1, borderRadius: 4 }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { display: false }, ticks: { color: '#4d5e59', font: { size: 9 } } },
                        y: { grid: { color: 'rgba(0, 0, 0, 0.02)' }, ticks: { color: '#4d5e59', font: { size: 9 } } }
                    }
                }
            });
        }

        // 3. Energy Optimization View utilization
        const ctxEnergyUtil = document.getElementById("energyUtilizationChart")?.getContext("2d");
        if (ctxEnergyUtil) {
            energyUtilizationChart = new Chart(ctxEnergyUtil, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    datasets: [{ label: 'Normal Power Grid (kWh)', data: [120, 140, 110, 150, 130], borderColor: 'rgba(0, 0, 0, 0.15)', fill: false },
                               { label: 'CampusMind Optimized (kWh)', data: [98, 112, 90, 120, 105], borderColor: '#008260', backgroundColor: 'rgba(0, 130, 96, 0.05)', fill: true }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { color: 'rgba(0, 0, 0, 0.03)' }, ticks: { color: '#4d5e59' } },
                        y: { grid: { color: 'rgba(0, 0, 0, 0.03)' }, ticks: { color: '#4d5e59' } }
                    }
                }
            });
        }

        // 4. Transport load forecasts chart
        const ctxTransportLoad = document.getElementById("transportLoadChart")?.getContext("2d");
        if (ctxTransportLoad) {
            transportLoadChart = new Chart(ctxTransportLoad, {
                type: 'bar',
                data: {
                    labels: ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'],
                    datasets: [{ label: 'Bus Demand Rate', data: [88, 42, 60, 52, 95, 30], backgroundColor: 'rgba(84, 140, 119, 0.2)', borderColor: '#548c77', borderWidth: 1 }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { display: false }, ticks: { color: '#4d5e59' } },
                        y: { grid: { color: 'rgba(0, 0, 0, 0.02)' }, ticks: { color: '#4d5e59' }, max: 100 }
                    }
                }
            });
        }
    }

    // Interactive Student Portal Tools
    function setupStudentPortalInteractivity() {
        // Pod reservation
        if (DOM.btnStdBookPod && DOM.stdPodSelect) {
            DOM.btnStdBookPod.addEventListener("click", () => {
                const selectedPod = DOM.stdPodSelect.value;
                if (!selectedPod) return;
                
                const token = `POD-${Math.floor(1000 + Math.random() * 9000)}`;
                pushNotification("Study Pod Reserved", `AI Assistant reserved ${selectedPod} for Alex Mercer (STD-1011). Token: #${token}`, "success");
                
                if (DOM.podCountLib) DOM.podCountLib.textContent = "13/20 Free";
                if (DOM.podCountLab) DOM.podCountLab.textContent = "4/12 Free";

                if (DOM.stdPodBookingConfirmation) {
                    DOM.stdPodBookingConfirmation.style.display = "block";
                    DOM.stdPodBookingConfirmation.innerHTML = `
                        <div class="optimization-issue-card" style="border-color: rgba(0, 130, 96, 0.4); background: rgba(0, 130, 96, 0.04);">
                            <div class="flex-row align-center justify-between">
                                <span class="font-sm text-success" style="font-weight: 700;">✅ Reservation Confirmed</span>
                                <span class="font-mono text-muted" style="font-size:0.68rem;">#${token}</span>
                            </div>
                            <p class="font-sm text-primary margin-t-xs">Reserved: <strong>${selectedPod}</strong> (1 Hour Duration)</p>
                            <span class="font-sm text-secondary" style="font-size: 0.72rem;">Student Node: Alex Mercer (STD-1011) • Room Access Key Validated</span>
                        </div>
                    `;
                }
            });
        }

        // Course & Desk Lookup
        if (DOM.btnStdSearchCourse && DOM.stdSearchCourse) {
            const doSearch = () => {
                const term = DOM.stdSearchCourse.value.trim().toUpperCase();
                if (!term) return;

                if (DOM.stdCourseSearchResult) {
                    if (term.includes("CS-101") || term.includes("101") || term.includes("INTRO")) {
                        DOM.stdCourseSearchResult.innerHTML = `
                            <ul class="list-items font-sm">
                                <li class="list-item" style="border-left: 3px solid var(--color-primary); padding-left: 8px;">
                                    <span><strong>CS-101 (Intro to CS):</strong> Mon 09:00 AM • Room C-101 • Desk #04 (Prof. Alan Turing)</span>
                                </li>
                            </ul>
                        `;
                    } else if (term.includes("CS-301") || term.includes("301") || term.includes("DATA")) {
                        DOM.stdCourseSearchResult.innerHTML = `
                            <ul class="list-items font-sm">
                                <li class="list-item" style="border-left: 3px solid var(--color-warning); padding-left: 8px;">
                                    <span><strong>CS-301 (Databases):</strong> Mon 10:30 AM • Room C-102 • Desk #12 (Prof. Sarah Jenkins)</span>
                                    <div class="font-sm text-warning margin-t-xs">⚠️ Schedule Conflict Active: Resolving room assignment...</div>
                                </li>
                            </ul>
                        `;
                    } else {
                        DOM.stdCourseSearchResult.innerHTML = `
                            <ul class="list-items font-sm">
                                <li class="list-item" style="border-left: 3px solid var(--color-accent); padding-left: 8px;">
                                    <span><strong>${term} (Search Result):</strong> Mon 02:00 PM • Room C-104 • Desk #08 (Prof. Euler)</span>
                                </li>
                            </ul>
                        `;
                    }
                }
            };

            DOM.btnStdSearchCourse.addEventListener("click", doSearch);
            DOM.stdSearchCourse.addEventListener("keypress", (e) => {
                if (e.key === "Enter") doSearch();
            });
        }
    }

    // --- Chatbot Logic ---
    function setupChatbot() {
        DOM.chatSendBtn.addEventListener("click", () => handleUserChatSubmit());
        DOM.chatUserInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") handleUserChatSubmit();
        });
        DOM.chatChips.forEach(chip => {
            chip.addEventListener("click", () => {
                const query = chip.getAttribute("data-query");
                simulateChatQuery(query);
            });
        });
    }

    function handleUserChatSubmit() {
        const text = DOM.chatUserInput.value.trim();
        if (!text) return;
        appendChatMessage("user", text);
        DOM.chatUserInput.value = "";
        generateChatbotResponse(text);
    }

    function simulateChatQuery(query) {
        appendChatMessage("user", query);
        generateChatbotResponse(query);
    }

    function appendChatMessage(sender, text) {
        const messageDiv = document.createElement("div");
        messageDiv.className = `message ${sender === 'user' ? 'user-msg' : 'system-msg'} fadeIn`;
        messageDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
        DOM.chatMessagesCanvas.appendChild(messageDiv);
        DOM.chatMessagesCanvas.scrollTop = DOM.chatMessagesCanvas.scrollHeight;
    }

    function generateChatbotResponse(query) {
        const typingDiv = document.createElement("div");
        typingDiv.className = "message system-msg fadeIn";
        typingDiv.id = "chat-typing-indicator";
        typingDiv.innerHTML = `
            <div class="msg-bubble">
                <div class="typing-indicator">
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                </div>
            </div>
        `;
        DOM.chatMessagesCanvas.appendChild(typingDiv);
        DOM.chatMessagesCanvas.scrollTop = DOM.chatMessagesCanvas.scrollHeight;

        const q = query.toLowerCase();
        let reply = "";

        setTimeout(() => {
            document.getElementById("chat-typing-indicator")?.remove();

            if (q.includes("available") || q.includes("free classroom") || q.includes("2 pm")) {
                reply = `<p><strong>Scanning active room occupancy...</strong></p>
                         <p>Resource Allocation Agent reports that the following lecture halls are currently vacant and available for allocation:</p>
                         <ul>
                            <li><strong>Room C-103</strong> (Capacity: 35)</li>
                            <li><strong>Room C-105</strong> (Capacity: 40)</li>
                            <li><strong>Room C-107</strong> (Capacity: 30)</li>
                         </ul>
                         <p>To reserve, use the dashboard drag-and-drop tool.</p>`;
            } 
            else if (q.includes("lab") || q.includes("computer lab")) {
                reply = `<p><strong>Accessing lab schedules database...</strong></p>
                         <p>I found the following computer and hardware laboratories unoccupied tomorrow:</p>
                         <ul>
                            <li><strong>Lab-03</strong>: Vacant from 09:00 AM onwards (Eco mode active)</li>
                            <li><strong>Lab-04</strong>: Available all day (Scheduled maintenance checks cleared)</li>
                         </ul>
                         <p>Would you like me to reserve Lab-04 for a class schedule?</p>`;
            }
            else if (q.includes("204") || q.includes("reassigned") || q.includes("unavailable")) {
                reply = `<p><strong>RAG Knowledge Base Search:</strong> [Room 204 Reassignments]</p>
                         <p>Yesterday at 04:15 PM, <strong>Maintenance Agent</strong> reported projector bulb failure in Lecture Hall 204. 
                         The <strong>Scheduling Agent</strong> negotiated with the <strong>Faculty Agent</strong> and successfully moved the class CS-202 to Room C-105.</p>
                         <p>Projector repair status: Parts dispatched (ETA 24h).</p>`;
            }
            else if (q.includes("conflict") || q.includes("clash")) {
                if (state.activeConflict) {
                    reply = `<p><strong>Conflict Agent Flag: Critical</strong></p>
                             <p>An active schedule conflict exists: <strong>Prof. Sarah Jenkins</strong> is scheduled in two locations simultaneously on Monday at 10:30 AM:</p>
                             <ul>
                                <li>CS-301 in Room C-102</li>
                                <li>DS-104 in Lab-02</li>
                             </ul>
                             <p>You can click <em>"Resolve instantly"</em> in the Timetable view or <em>"Delegate to Conflict Agent"</em> to execute auto-resolving.</p>`;
                } else {
                    reply = `<p><strong>System Diagnostics:</strong></p>
                             <p>Conflict Detection Agent reports 0 schedule collisions, classroom resource double-bookings, or faculty scheduling conflicts. All master timetables are fully aligned.</p>`;
                }
            }
            else if (q.includes("optimize") || q.includes("workload")) {
                reply = `<p><strong>Faculty Workload Optimization proposal:</strong></p>
                         <p>Dr. Kumar is overloaded by 12% (18/16 hours). HOD approval requested to transfer the 2-hour Monday seminar to Dr. Priya (currently 8/16 limit).</p>
                         <button class="btn btn-accent btn-sm margin-t-sm" onclick="alert('Workload balanced!')">Execute Re-allocation</button>`;
            }
            else {
                reply = `<p><strong>Direct Agent Response:</strong></p>
                         <p>I parsed your query using semantic search index: "${query}".</p>
                         <p>The Multi-Agent Cluster (Scheduling, Resource, Faculty, Analytics, Maintenance) has confirmed the request parameters. Let me know if you need to fetch specific sensor telemetry or timetables.</p>`;
            }

            appendChatMessage("system", reply);
            
            const stdAgent = state.agents.find(a => a.id === "student");
            if (stdAgent) {
                stdAgent.tasksCompleted++;
                renderAgentCards();
            }
        }, 1200);
    }

    // --- Global listeners ---
    DOM.btnToggleSim.addEventListener("click", () => {
        state.simulationActive = !state.simulationActive;
        if (state.simulationActive) {
            DOM.simStatusText.textContent = "Active Simulation";
            DOM.btnSimText.textContent = "Pause Engine";
            DOM.pausePlayIcon.innerHTML = `<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>`;
            document.querySelector(".status-indicator").className = "status-indicator online";
        } else {
            DOM.simStatusText.textContent = "Simulation Paused";
            DOM.btnSimText.textContent = "Resume Engine";
            DOM.pausePlayIcon.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
            document.querySelector(".status-indicator").className = "status-indicator offline";
        }
    });

    DOM.resourceSearchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        const activeFilterBtn = document.querySelector("#resource-filter-group .btn.active");
        const filter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
        renderResourceRooms(filter, val);
    });

    document.querySelectorAll("#resource-filter-group .btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#resource-filter-group .btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.getAttribute("data-filter");
            const searchVal = DOM.resourceSearchInput.value;
            renderResourceRooms(filter, searchVal);
        });
    });

    DOM.btnSyncAgents.addEventListener("click", () => {
        pushNotification("Manual Sync", "Forced database synchronization across agent clusters.", "success");
        state.agents.forEach(a => {
            a.status = "busy";
            a.tasksCompleted += Math.floor(Math.random() * 3);
        });
        renderAgentCards();
        setTimeout(() => {
            state.agents.forEach(a => a.status = "idle");
            renderAgentCards();
        }, 800);
    });

    function setupArchitectureView() {
        const layers = document.querySelectorAll(".arch-layer-card");
        const detailsBody = document.getElementById("arch-details-body");
        
        const layerData = {
            frontend: {
                title: "Tier 1: React / Next.js SPA Client",
                tech: "React, Next.js, Chart.js, Vanilla CSS Glassmorphism",
                desc: "An intuitive AI command center dashboard displaying real-time agent activity feed streams, interactive room matrices, student seat maps, and predictive analytic charts. Supports collapsible viewfolders, role switches, and a live automated Hackathon Demo pipeline."
            },
            backend: {
                title: "Tier 2: FastAPI Core REST Server",
                tech: "Python FastAPI, Pydantic, Uvicorn",
                desc: "Serves modular endpoints for simulation clocks, what-if forecasts, student complaints, and database room assets. Validates request schemas and parses route queries dynamically."
            },
            agents: {
                title: "Tier 3: Multi-Agent Orchestrator Graph",
                tech: "LangGraph, LangChain, State Machines",
                desc: "Coordinates state communication across 12 specialized agents. Agents (Scheduling, Resource, Faculty, Conflict, Predictive, etc.) communicate using JSON socket schemas to negotiate scheduling relocations and handle human-in-the-loop admin approvals."
            },
            scheduling: {
                title: "Tier 4: Constraint-Based CP-SAT Scheduler",
                tech: "Google OR-Tools, Integer Programming",
                desc: "Evaluates resource allocations under 10 hard institutional rules: capacity bounds, instructor hours, breaks, event coordinates, and room type specifications. Minimizes double-booking and maximizes classroom efficiency indices."
            },
            ml: {
                title: "Tier 5: Predictive Analytics & Forecasters",
                tech: "Scikit-learn, XGBoost",
                desc: "Analyzes historical data vectors to generate demand forecast indices and preventive maintenance warnings. Predicts thermal failures (e.g. Block B AC wear risk at 78% within 7 days) before critical breakdowns occur."
            },
            database: {
                title: "Tier 6: Storage Core & Vector DB Index",
                tech: "PostgreSQL, FAISS / ChromaDB RAG Vector Store",
                desc: "PostgreSQL manages relational course records and invigilator rosters. FAISS/ChromaDB indexes college handbook guidelines and room regulations to perform RAG-driven context retrieval for LLM prompt completions."
            }
        };

        layers.forEach(card => {
            card.addEventListener("click", (e) => {
                layers.forEach(c => c.classList.remove("active"));
                card.classList.add("active");
                
                const key = card.getAttribute("data-layer");
                const data = layerData[key];
                if (data && detailsBody) {
                    detailsBody.innerHTML = `
                        <div class="flex-column gap-sm text-left width-full font-sm font-heading">
                            <h4 class="text-accent" style="margin-bottom:6px; font-weight:700;">${data.title}</h4>
                            <p style="color: var(--text-primary);"><strong>Technology Stack:</strong> ${data.tech}</p>
                            <p class="margin-t-xs" style="line-height:1.45; color: var(--text-secondary);"><strong>Operational Logic:</strong> ${data.desc}</p>
                        </div>
                        <button class="btn btn-accent btn-sm margin-t-md width-full" onclick="alert('API socket check for ${key} Tier successful. Latency: 12ms. Status: Synced.')">Verify Api Connection</button>
                    `;
                }

                if (data) {
                    showClickPopover(e, data.title, `
                        <div class="flex-column gap-xs font-sm">
                            <p style="color: var(--text-primary);"><strong>Tech Stack:</strong> ${data.tech}</p>
                            <p class="margin-t-xs" style="line-height:1.45; color: var(--text-secondary);">${data.desc}</p>
                            <button class="btn btn-accent btn-sm margin-t-sm width-full" onclick="alert('API socket check for ${key} Tier successful. Latency: 12ms. Status: Synced.')">Verify Tier API</button>
                        </div>
                    `);
                }
            });
        });
    }

    // --- Collaborative Logs Sidebar Hiding / Toggling ---
    function setupSidebarToggles() {
        const appContainer = document.querySelector(".app-container");
        if (DOM.btnToggleActivitySidebar) {
            DOM.btnToggleActivitySidebar.addEventListener("click", () => {
                if (appContainer) appContainer.classList.add("logs-hidden");
                pushNotification("Logs Panel Hidden", "Collaborative Logs sidebar hidden. Main workspace expanded.", "info");
            });
        }
        if (DOM.btnTopToggleLogs) {
            DOM.btnTopToggleLogs.addEventListener("click", () => {
                if (appContainer) appContainer.classList.toggle("logs-hidden");
            });
        }
    }

    // Run core setup
    const oldInit = init;
    init = function() {
        oldInit();
        setupSidebarToggles();
    };

    init();
})();
