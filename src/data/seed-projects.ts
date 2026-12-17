import { Project } from "@/types/project";

export const seedProjects: Project[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    title: "AI Medical Diagnosis & Prescription Assistant",
    slug: "ai-medical-diagnosis-prescription-assistant",
    category: "AI/ML",
    tech_stack: ["Python", "TensorFlow", "FastAPI", "React", "OpenCV"],
    description: "End-to-end healthcare AI platform that classifies chest X-rays for pneumonia, predicts diabetic retinopathy from fundus scans, and automatically generates medical prescriptions and PDF diagnosis reports in IEEE format.",
    features: [
      "Convolutional Neural Network (CNN) with 94.8% test accuracy on NIH ChestX-ray dataset",
      "FastAPI asynchronous backend with REST endpoints for instant inference",
      "Interactive doctor dashboard in React with heatmap visualization (Grad-CAM)",
      "Automated PDF medical report generator with patient demographics and drug dosage charts",
      "80+ page detailed IEEE final year report, synopsis, and 50 viva Q&A"
    ],
    price: 2999,
    discount_price: 1499,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/ai-medical-diagnosis.zip",
    created_at: "2024-01-15T10:00:00Z",
    rating: 4.9,
    reviews_count: 142,
    downloads_count: 920
  },
  {
    id: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
    title: "Smart Campus Placement Portal with ATS Resume Ranker",
    slug: "smart-campus-placement-portal-ats",
    category: "Web Development",
    tech_stack: ["Next.js 14", "Tailwind CSS", "Node.js", "MongoDB", "Python NLP"],
    description: "Enterprise-grade training and placement cell (TPO) management web application with automated ATS resume parser, job matching score algorithms, company drive scheduling, and real-time student analytics.",
    features: [
      "Role-based authentication for Students, TPO Admins, and Company Recruiters",
      "NLP-driven ATS resume parser extracting skills, experience, and education matching percentage",
      "Automated drive eligibility verification and email notifications via Nodemailer",
      "Student placement statistics visualizer with PDF export of placement reports",
      "Clean TypeScript code with Docker compose file for instant one-click execution"
    ],
    price: 2499,
    discount_price: 1299,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/campus-placement-ats.zip",
    created_at: "2024-02-10T11:30:00Z",
    rating: 4.8,
    reviews_count: 98,
    downloads_count: 740
  },
  {
    id: "a15c8e23-2895-44f2-9cb7-7f918e9a2b53",
    title: "IoT Home Security with ESP32-CAM & Cloud Alert",
    slug: "iot-home-security-esp32-cloud",
    category: "IoT",
    tech_stack: ["ESP32-CAM", "Arduino C++", "MQTT", "Flutter", "Firebase"],
    description: "Hardware & cloud integrated IoT home surveillance device with edge face recognition, PIR motion detection, instant Telegram photo alerts, and mobile live streaming app.",
    features: [
      "Facial detection and recognition performed locally on ESP32-CAM hardware",
      "Real-time MQTT messaging for sub-second intruder alerts to user phone",
      "Cross-platform Flutter companion application for live video streaming & remote door unlocking",
      "Complete circuit schematic diagrams, Fritzing source files, and BOM component list",
      "Tested on real breadboard and PCB with complete setup video demonstration"
    ],
    price: 2199,
    discount_price: 1199,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/iot-esp32-security.zip",
    created_at: "2024-02-28T14:15:00Z",
    rating: 4.9,
    reviews_count: 83,
    downloads_count: 560
  },
  {
    id: "b982ef21-1249-4972-9d0a-9d2a45a30e88",
    title: "Real-Time Stock & Crypto Sentiment Predictor",
    slug: "crypto-stock-sentiment-analyzer",
    category: "Python",
    tech_stack: ["Python", "BERT", "Streamlit", "Yahoo Finance API", "Pandas"],
    description: "Financial analytics tool using fine-tuned FinBERT transformer to analyze Reddit, Twitter, and financial news headlines, computing sentiment scores correlated with live stock prices.",
    features: [
      "FinBERT model specialized in financial phrase sentiment classification",
      "Automated scraping pipeline from Twitter (X) and Reddit r/wallstreetbets",
      "Interactive Streamlit dashboard with candlestick charts and buy/sell confidence meters",
      "Backtested historical correlation engine comparing sentiment spikes with price shifts",
      "Full Jupyter notebooks with training checkpoints and step-by-step documentation"
    ],
    price: 1999,
    discount_price: 999,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/python-stock-sentiment.zip",
    created_at: "2024-03-05T09:40:00Z",
    rating: 4.7,
    reviews_count: 65,
    downloads_count: 480
  },
  {
    id: "3c12ba84-3841-482f-b4df-812e95a14201",
    title: "FitPulse: AI Workout Pose Corrector & Nutrition Tracker",
    slug: "fitpulse-workout-nutrition-tracker",
    category: "Android",
    tech_stack: ["Kotlin", "MediaPipe", "Jetpack Compose", "Room DB", "TensorFlow Lite"],
    description: "Modern Android application that tracks human body joints via on-device camera using Google MediaPipe to count exercise reps (squats, pushups) and correct posture in real-time.",
    features: [
      "On-device 33-point body keypoint tracking with real-time angle calculation",
      "Audio voice feedback warning users on improper back bending during squats",
      "Calorie & macronutrient barcode scanner powered by ML Kit",
      "Jetpack Compose UI with dark mode support, offline sync, and Room Database",
      "Complete Android Studio project with APK build, documentation, and Viva presentation"
    ],
    price: 2499,
    discount_price: 1399,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/fitpulse-android-app.zip",
    created_at: "2024-03-12T16:20:00Z",
    rating: 4.9,
    reviews_count: 73,
    downloads_count: 510
  },
  {
    id: "6e849d10-85f2-4bc2-811c-29a49930f3a4",
    title: "Online Exam & Aptitude Testing Portal with Anti-Cheat",
    slug: "online-quiz-examination-portal",
    category: "Mini Projects",
    tech_stack: ["React", "Node.js", "Express", "MySQL", "WebRTC"],
    description: "Semester mini-project featuring full online examination workflow: timer-based tests, tab-switch warning anti-cheat mechanism, auto-grading, and instant result scorecard.",
    features: [
      "Anti-cheat system detecting window minimization, copy-paste, and tab switches",
      "Timed examination session with auto-submission upon timer expiry",
      "Instant score calculation with performance breakdown chart by topic",
      "Admin panel to upload MCQ question banks via CSV files",
      "Ideal 2nd/3rd year project submission with clean setup guide and viva questions"
    ],
    price: 1199,
    discount_price: 599,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/online-exam-portal.zip",
    created_at: "2024-03-20T12:00:00Z",
    rating: 4.8,
    reviews_count: 115,
    downloads_count: 830
  },
  {
    id: "9f01bc4a-9281-420a-8d19-4820a0bf0213",
    title: "Autonomous Lane Detection & Collision Warning Vehicle",
    slug: "autonomous-lane-detection-vehicle",
    category: "AI/ML",
    tech_stack: ["Python", "OpenCV", "YOLOv8", "PyTorch", "Raspberry Pi"],
    description: "Computer vision self-driving prototype implementing Hough transform lane segmentation, vehicle detection using YOLOv8, and time-to-collision warning alerts.",
    features: [
      "Real-time video frame processing with OpenCV edge detection and polygon masking",
      "YOLOv8 object detector fine-tuned for vehicles, pedestrians, and traffic signs",
      "Steering angle prediction calculation based on curved lane curvature equations",
      "Raspberry Pi 4 hardware deployment guide with GPIO motor driver schematics",
      "Includes test driving video clips, complete code, and 90-page IEEE standard report"
    ],
    price: 2799,
    discount_price: 1499,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/autonomous-lane-detection.zip",
    created_at: "2024-04-02T15:10:00Z",
    rating: 4.9,
    reviews_count: 89,
    downloads_count: 670
  },
  {
    id: "d830bfa2-3921-4384-90aa-782103829104",
    title: "Blockchain Counterfeit Product Detection via QR Verification",
    slug: "blockchain-fake-product-detection",
    category: "Web Development",
    tech_stack: ["Solidity", "Ethereum / Polygon", "React", "Ethers.js", "Web3.js"],
    description: "Supply chain traceability decentralized app (DApp) that assigns unique tamper-proof smart contract tokens to physical manufactured goods verified via secure QR code scanning.",
    features: [
      "Solidity smart contracts deployed on Polygon testnet with ownership transfer logs",
      "Dynamic cryptographic QR code generator for anti-counterfeit product packaging",
      "Customer verification web portal scanning QR code using smartphone browser camera",
      "Manufacturer admin portal to register product batches with manufacturing timestamps",
      "Includes Remix IDE walkthrough, Truffle/Hardhat scripts, and defense slides"
    ],
    price: 2399,
    discount_price: 1249,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/blockchain-fake-product.zip",
    created_at: "2024-04-14T11:45:00Z",
    rating: 4.8,
    reviews_count: 61,
    downloads_count: 420
  },
  {
    id: "e5019842-8710-4491-a189-012938472910",
    title: "Smart Irrigation & Soil Health Monitoring IoT System",
    slug: "smart-irrigation-soil-monitoring-iot",
    category: "IoT",
    tech_stack: ["Arduino", "NodeMCU ESP8266", "Soil NPK Sensor", "Blynk IoT", "C++"],
    description: "Automated precision agriculture kit measuring soil moisture, temperature, humidity, and NPK levels, triggering water pump relays automatically with cloud dashboard alerts.",
    features: [
      "Threshold-based automatic water pump control saving up to 40% agricultural water",
      "Soil moisture and DHT22 telemetry transmitted to Blynk cloud & ThingSpeak API",
      "Weather forecast integration to delay irrigation cycles if rain is predicted",
      "Complete hardware wiring schematic, component bill of materials (BOM), and circuit PCB design",
      "Comprehensive semester project documentation with literature survey and block diagrams"
    ],
    price: 1899,
    discount_price: 949,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/smart-irrigation-iot.zip",
    created_at: "2024-04-20T08:30:00Z",
    rating: 4.9,
    reviews_count: 92,
    downloads_count: 610
  },
  {
    id: "2b918471-a019-4820-9418-294810294812",
    title: "Automated Student Attendance via Face Recognition",
    slug: "student-attendance-face-recognition",
    category: "Python",
    tech_stack: ["Python", "OpenCV", "face_recognition", "SQLite", "Tkinter"],
    description: "Classroom attendance management desktop tool that detects student faces from webcam video, verifies against registered student embeddings, and logs timestamps into Excel spreadsheets.",
    features: [
      "Dlib deep metric learning model with 99.38% facial recognition benchmark",
      "Instant automated Excel (.xlsx) report generation with roll numbers and timestamps",
      "Anti-spoofing feature with eye blink detection preventing photo-based cheating",
      "Intuitive desktop GUI for student registration, photo capture, and daily logs",
      "Simple setup with pip install and detailed examiner viva presentation slides"
    ],
    price: 1499,
    discount_price: 799,
    demo_video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    screenshots: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80"
    ],
    file_path: "projects/face-attendance-system.zip",
    created_at: "2024-04-25T13:40:00Z",
    rating: 4.8,
    reviews_count: 134,
    downloads_count: 890
  }
];
