import type { Project } from "../types/project";

/**
 * PROJECT CATALOGUE
 * Edit this file to update the six project cards and their complete case studies.
 * Keep media paths relative to /public and start each path with a leading slash.
 * Do not add a repository or live-site link unless that destination is verified.
 */
export const projects: Project[] = [
  {
    id: "01",
    title: "M.O.V.E.R.",
    category: "Embedded systems / environmental automation",
    status: "RESEARCH SYSTEM",
    year: "2026",
    summary: "An automated four-zone moisture regulation system for vermicomposting environments.",
    overview: "M.O.V.E.R. (MOisture Vermicompost Environment Regulator) monitors moisture across four vermicomposting zones and controls water delivery to keep each zone within a defined target range.",
    problem: "Manual moisture checks can produce uneven watering and inconsistent conditions between areas of a vermicomposting setup. The project investigates whether automated, zone-based regulation can make moisture management more consistent.",
    implementation: "Four capacitive moisture sensors feed readings to an Arduino Uno, which converts the readings into calibrated moisture percentages. Relay modules switch solenoid valves for water delivery. An ESP32 provides a local Wi-Fi dashboard and communicates with the Arduino Uno over I²C. The target range is 70–80%: irrigation starts below 70% and stops when the reading reaches 80%.",
    focus: "The work combines sensor calibration, embedded control, multi-zone water delivery, local monitoring, experimental comparison, and research documentation. The setup was evaluated over six days using one automated bin and one manually managed control bin.",
    role: "I completed approximately 98% of the project work, including the system build, hardware integration, embedded programming, experimentation, data analysis, and research documentation.",
    proof: [
      "Automated treatment: 390 of 390 earthworms survived (100%).",
      "Manual-control treatment: 335 of 390 earthworms survived (85.9%).",
      "The comparison used one automated bin and one control bin; these are observed results from that setup, not replicated proof of general causation.",
      "1st Place — DSTF Research.",
      "3rd Place Overall — 5th Robolution.",
      "DOST-TAPI Choice Award."
    ],
    stack: [
      "Arduino IDE", "Arduino Uno", "ESP32", "Embedded C/C++",
      "Capacitive moisture sensors", "Relay modules", "Solenoid valves",
      "I²C", "Local Wi-Fi dashboard"
    ],
    media: [
      {
        src: "/portfolio-showcase/mover/media/received_1190160857312965.jpeg",
        label: "System prototype",
        alt: "M.O.V.E.R. moisture regulation system prototype"
      },
      {
        src: "/portfolio-showcase/mover/media/IMG20261212065706.jpg",
        label: "Prototype setup",
        alt: "M.O.V.E.R. prototype setup"
      },
      {
        src: "/portfolio-showcase/mover/media/Screenshot_2026-11-30-22-29-29-89_99c04817c0de5652397fc8b56c3b3817.jpg",
        label: "Monitoring dashboard",
        alt: "M.O.V.E.R. monitoring dashboard"
      },
      {
        src: "/portfolio-showcase/mover/media/received_1586146290205978.jpeg",
        label: "Project recognition",
        alt: "M.O.V.E.R. project recognition"
      },
      {
        src: "/portfolio-showcase/mover/media/received_2539348766555398.jpeg",
        label: "Award ceremony",
        alt: "Robotics competition award ceremony"
      }
    ]
  },
  {
    id: "02",
    title: "Pocket Budget",
    category: "Mobile application development",
    status: "ANDROID APPLICATION",
    year: "2026",
    summary: "An offline-first Android budgeting app with wallet tracking and a Safe to Spend calculation.",
    overview: "Pocket Budget is an Android budgeting application for recording income and expenses, organizing wallets, and checking how much money remains available after upcoming bills are considered.",
    problem: "Everyday financial records can become scattered across accounts and apps. Expense tracking is also less practical when it depends on a constant internet connection.",
    implementation: "The interface is built with HTML, CSS, and JavaScript, then packaged for Android with Capacitor 6. Financial records are stored in a local SQLite database. The Safe to Spend feature accounts for bills that are still due in the current month before calculating the amount left to use.",
    focus: "The documented feature set includes multiple wallets for cash, GCash, Maya, and bank accounts; income and expense tracking; category budgets; savings goals; recurring payments; bill reminders; calendar-based planning; PIN and biometric locking; and JSON or CSV export.",
    proof: [
      "Android packaging through Capacitor 6.",
      "Local SQLite storage for financial records.",
      "Safe to Spend calculation based on bills still due in the current month.",
      "Documented wallet, budgeting, reminder, security, and export features."
    ],
    stack: [
      "HTML", "CSS", "JavaScript", "Capacitor 6", "SQLite", "Android",
      "Local notifications", "Biometric authentication"
    ],
    repo: "https://github.com/zoidabyte/Budgetting-App-p",
    media: [
      {
        src: "/portfolio-showcase/pocket-budget/media/Safe%20to%20spend%20(4%205)@2x.png",
        label: "Safe to spend",
        alt: "Pocket Budget Safe to Spend overview"
      },
      {
        src: "/portfolio-showcase/pocket-budget/media/Wallets%20(4%205)@2x.png",
        label: "Wallets",
        alt: "Pocket Budget wallet and balance management"
      }
    ]
  },
  {
    id: "03",
    title: "FLOODNAV 2.0",
    category: "Robotics / disaster resilience",
    status: "ROBOTICS PLATFORM",
    year: "2026",
    summary: "A Raspberry Pi-oriented robotics platform with browser-based control and telemetry interfaces.",
    overview: "FLOODNAV 2.0 brings a robotics platform together with a browser-based dashboard for control, camera viewing, location data, and system monitoring.",
    problem: "Disaster-response environments can be difficult and potentially hazardous to assess directly. A remotely operated platform can give an operator access to camera feeds, location information, and device telemetry without requiring the operator to remain beside the robot.",
    implementation: "The software uses a Python and Flask backend with an HTML, CSS, and JavaScript interface. Documented components include differential-drive motor commands, a watchdog that stops motors when commands become stale, OpenCV camera capture with MJPEG streaming, serial GPS input with NMEA parsing and coordinate conversion, and system telemetry for uptime, CPU temperature, and battery information.",
    focus: "The dashboard also contains interface panels for LiDAR and YOLO-based object detection. A panel in the interface does not by itself confirm that a peripheral was connected or that a detection feature achieved validated field performance; those claims depend on the tested hardware configuration.",
    proof: [
      "Promising Technology for Disaster Resilience — 5th Robolution Manila: Robotics and Automation Competition 2026.",
      "Documented software components include motor control, watchdog handling, MJPEG camera streaming, GPS/NMEA processing, and system telemetry."
    ],
    stack: [
      "Python", "Flask", "HTML", "CSS", "JavaScript", "OpenCV",
      "GPS / NMEA", "Raspberry Pi", "GPIO", "YOLO interface panels"
    ],
    media: [
      {
        src: "/portfolio-showcase/floodnav/media/received_1140611098589943.jpeg",
        label: "Prototype",
        alt: "FLOODNAV robotics prototype"
      },
      {
        src: "/portfolio-showcase/floodnav/media/IMG20261218192816.jpg",
        label: "Field photograph",
        alt: "FLOODNAV prototype in a field setting"
      },
      {
        src: "/portfolio-showcase/floodnav/media/received_2359336298163003.mp4",
        label: "Prototype video",
        alt: "FLOODNAV prototype video",
        kind: "video"
      }
    ]
  },
  {
    id: "04",
    title: "Computer Laboratory Inventory System",
    category: "Web application / inventory management",
    status: "WEB SYSTEM",
    year: "2025–26",
    summary: "A laboratory inventory platform for equipment records, student access, and reservation workflows.",
    overview: "The PASCIAN Computer Laboratory Inventory System is a web-based platform designed to organize computer laboratory equipment and related inventory workflows.",
    problem: "Manual equipment tracking makes it harder to monitor availability, organize reservations, and maintain accountability for laboratory resources.",
    implementation: "The documented application structure includes a React frontend built with Vite and Tailwind CSS, Vercel serverless functions, and integrated services. It includes an administrative dashboard, a student-facing portal, equipment inventory organization, QR-based equipment identification, reservation and equipment-holding workflows, and email-related service integration.",
    focus: "The system centers on role-oriented interfaces and digitized laboratory workflows. Specific reservation, QR, and notification behavior should be represented according to what was implemented and tested in the relevant build.",
    proof: [
      "Documented administrative dashboard and student-facing portal.",
      "Equipment inventory and QR-based identification are included in the project workflow.",
      "Reservation, equipment-holding, and email-related service workflows are documented."
    ],
    stack: [
      "React 18", "Vite 5", "Tailwind CSS",
      "Vercel serverless functions", "Firebase", "Resend"
    ],
    media: []
  },
  {
    id: "05",
    title: "Science Laboratories Administration Website",
    category: "Web application / administration",
    status: "WEB SYSTEM",
    year: "2025–26",
    summary: "A browser-based administration interface for laboratory schedules, apparatus information, and records.",
    overview: "A web-based administration platform for organizing science laboratory information, scheduling, and apparatus-related records.",
    problem: "Laboratory schedules, apparatus information, and administrative records can become fragmented across separate processes, making coordination and information management harder.",
    implementation: "The documented project scope covers a browser-based interface built with HTML, CSS, and JavaScript, with deployment through Vercel. It includes laboratory scheduling, laboratory and apparatus information, and an administrative dashboard for presenting laboratory-related information in one place.",
    focus: "The project focuses on frontend development, information architecture, and the organization of administrative workflows in an accessible interface.",
    proof: [
      "Documented laboratory scheduling and apparatus information pages.",
      "Administrative dashboard and centralized presentation of laboratory information."
    ],
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    media: []
  },
  {
    id: "06",
    title: "Bench",
    category: "Product design / workshop management concept",
    status: "CONCEPT / PROTOTYPE PLANNING",
    year: "2026",
    summary: "A workshop management concept connecting parts, build planning, records, and maintenance workflows.",
    overview: "Bench explores a connected workspace for workshop resources and project readiness, bringing component inventory, build planning, and maintenance records into one product direction.",
    problem: "Workshop projects become harder to coordinate when component inventories, storage locations, bills of materials, maintenance records, and task progress are tracked separately.",
    implementation: "The proposed interface explores component inventory and storage organization, parts records with photos and datasheets, bill of materials management, build-readiness tracking, missing or replacement component identification, maintenance records, task management, and project timelines.",
    focus: "The concept considers web, desktop, and mobile workflows, along with synchronized information and offline-access needs. The supplied visuals document product direction and interface exploration; they are not evidence of a completed production application.",
    proof: [
      "Concept and prototype planning documented through brand, overview, build-planning, timeline, locker, records, and task-interface visuals.",
      "Project status: concept and prototype planning."
    ],
    stack: [
      "Product design", "UI / UX design", "Inventory modeling",
      "Bill of materials", "Build planning", "Maintenance tracking"
    ],
    media: [
      {
        src: "/portfolio-showcase/bench/media/Main@2x.png",
        label: "Product overview",
        alt: "Bench product overview"
      },
      {
        src: "/portfolio-showcase/bench/media/Brand@2x.png",
        label: "Brand identity",
        alt: "Bench brand identity"
      },
      {
        src: "/portfolio-showcase/bench/media/DeskLater@2x.png",
        label: "Build planning",
        alt: "Bench build planning workspace"
      },
      {
        src: "/portfolio-showcase/bench/media/DeskTimeline@2x.png",
        label: "Project timeline",
        alt: "Bench project timeline"
      },
      {
        src: "/portfolio-showcase/bench/media/IgBrand.png",
        label: "Social identity",
        alt: "Bench social branding visual"
      },
      {
        src: "/portfolio-showcase/bench/media/Locker@2x.png",
        label: "Parts locker",
        alt: "Bench parts locker interface"
      },
      {
        src: "/portfolio-showcase/bench/media/Records@2x.png",
        label: "Records",
        alt: "Bench records interface"
      },
      {
        src: "/portfolio-showcase/bench/media/Tasks@2x.png",
        label: "Tasks",
        alt: "Bench task management interface"
      }
    ]
  }
];
