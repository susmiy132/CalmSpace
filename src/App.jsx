

// // // // // // import React from "react";
// // // // // // import Header from "./components/Header/header";
// // // // // // import Main from "./components/MainPage/Middle.jsx";
// // // // // // import Footer from "./components/Footer/footer.jsx";

// // // // // // function App() {
// // // // // //   return (
// // // // // //     <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
// // // // // //       <Header />
// // // // // //       <Main />
// // // // // //       <Footer />
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default App;

// // // // // import React from "react";
// // // // // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // // // // import Header from "./components/Header/header.jsx";
// // // // // import Footer from "./components/Footer/footer.jsx";
// // // // // import MainLayout from "./components/MainLayout/mainLayout.jsx";

// // // // // import Middle from "./components/MainPage/Middle.jsx";
// // // // // import Register from "./pages/registerPage.jsx";

// // // // // function App() {
// // // // //   return (
// // // // //     <Router>
// // // // //       <div className="min-h-screen flex flex-col">
// // // // //         {/* Header */}
// // // // //         <Header />

// // // // //         {/* Main / Middle Section */}
// // // // //         <MainLayout>
// // // // //           <Routes>
// // // // //             <Route path="/" element={<Middle />} />
// // // // //             <Route path="/register" element={<Register />} />
// // // // //           </Routes>
// // // // //         </MainLayout>

// // // // //         {/* Footer */}
// // // // //         <Footer />
// // // // //       </div>
// // // // //     </Router>
// // // // //   );
// // // // // }

// // // // // export default App;


// // // // import React from "react";
// // // // import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// // // // import Header from "./components/Header/header.jsx";
// // // // import Footer from "./components/Footer/footer.jsx";
// // // // import Middle from "./components/MainPage/Middle.jsx";
// // // // import Register from "./pages/registerPage.jsx";

// // // // function AppContent() {
// // // //   const location = useLocation();
// // // //   const isRegister = location.pathname === "/register";

// // // //   return (
// // // //     <>
// // // //       {/* Middle background ALWAYS visible */}
// // // //       <Middle />

// // // //       {/* Overlay Register card */}
// // // //       {isRegister && (
// // // //         <div
// // // //           style={{
// // // //             position: "absolute",
// // // //             inset: 0,
// // // //             display: "flex",
// // // //             justifyContent: "center",
// // // //             alignItems: "center",
// // // //             zIndex: 10,
// // // //           }}
// // // //         >
// // // //           <Register />
// // // //         </div>
// // // //       )}
// // // //     </>
// // // //   );
// // // // }

// // // // function App() {
// // // //   return (
// // // //     <Router>
// // // //       <div className="min-h-screen flex flex-col relative">
// // // //         <Header />

// // // //         <div style={{ position: "relative", flex: 1 }}>
// // // //           <Routes>
// // // //             <Route path="/" element={<AppContent />} />
// // // //             <Route path="/register" element={<AppContent />} />
// // // //           </Routes>
// // // //         </div>

// // // //         <Footer />
// // // //       </div>
// // // //     </Router>
// // // //   );
// // // // }

// // // // export default App;


// // // import React from "react";
// // // import {
// // //   BrowserRouter as Router,
// // //   Routes,
// // //   Route,
// // //   useLocation,
// // // } from "react-router-dom";

// // // import Header from "./components/Header/header.jsx";
// // // import Footer from "./components/Footer/footer.jsx";
// // // import Middle from "./components/MainPage/Middle.jsx";
// // // import Register from "./pages/registerPage.jsx";
// // // import LoginForm from "./pages/loginPage.jsx";

// // // function AppContent() {
// // //   const location = useLocation();

// // //   const isRegister = location.pathname === "/register";
// // //   const isLogin = location.pathname === "/login";

// // //   return (
// // //     <>
// // //       {/* Background always visible */}
// // //       <Middle />

// // //       {/* Dark overlay */}
// // //       {(isRegister || isLogin) && (
// // //         <div className="absolute inset-0 bg-black/40 z-10 rounded-[20px]" />
// // //       )}

// // //       {/* Centered Card */}
// // //       {(isRegister || isLogin) && (
// // //         <div className="absolute inset-0 flex justify-center items-center z-20">
// // //           {isRegister && <Register />}
// // //           {isLogin && <LoginForm />}
// // //         </div>
// // //       )}
// // //     </>
// // //   );
// // // }

// // // function App() {
// // //   return (
// // //     <Router>
// // //       <div className="min-h-screen flex flex-col relative">
// // //         <Header />

// // //         <div className="relative flex-1 m-4 rounded-[20px] overflow-hidden">
// // //           <Routes>
// // //             <Route path="/" element={<AppContent />} />
// // //             <Route path="/register" element={<AppContent />} />
// // //             <Route path="/login" element={<AppContent />} />
// // //           </Routes>
// // //         </div>

// // //         <Footer />
// // //       </div>
// // //     </Router>
// // //   );
// // // }

// // // export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import PublicLayout from "./layout/publicLayout.jsx";
// import DashboardLayout from "./pages/Dashboard/DashboardLayout.jsx";

// import LoginPage from "./pages/loginPage";
// import Register from "./pages/registerPage";
// import DashboardHome from "./pages/dashboard.jsx";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public */}
//         <Route element={<PublicLayout />}>
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/" element={null} />
//         </Route>

//         {/* Dashboard */}
//         <Route path="/dashboard" element={<DashboardLayout />}>
//           <Route index element={<DashboardHome />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// // import { BrowserRouter, Routes, Route } from "react-router-dom";

// // // Layouts
// // import DashboardLayout from "./pages/Dashboard/DashboardLayout.jsx";
// // import PublicLayout from "./layout/publicLayout";

// // // Dashboard pages
// // import DashboardHome from "./pages/dashboard";
// // import Meditation from "./components/meditation/meditation";
// // import MoodTracker from "./components/moodTracker/moodTracker";
// // import Journaling from "./components/journaling/journaling";
// // import ProgressBar from "./components/progress/progressBar";
// // import Notice from "./components/notice/notice";

// // // Auth pages
// // import Login from "./pages/loginPage.jsx";
// // import Register from "./pages/registerPage.jsx";

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Routes>

// //         {/* Public Routes */}
// //         <Route element={<PublicLayout />}>
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/register" element={<Register />} />
// //         </Route>

// //         {/* Dashboard Routes */}
// //         <Route path="/dashboard" element={<DashboardLayout />}>
// //           <Route index element={<DashboardHome />} />
// //           <Route path="meditation" element={<Meditation />} />
// //           <Route path="mood" element={<MoodTracker />} />
// //           <Route path="journal" element={<Journaling />} />
// //           <Route path="progress" element={<ProgressBar />} />
// //           <Route path="notice" element={<Notice />} />
// //         </Route>

// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;



import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "./layout/publicLayout.jsx";
import DashboardLayout from "./pages/Dashboard/DashboardLayout.jsx";

/* Public pages */
import LoginPage from "./pages/loginPage";
import Register from "./pages/registerPage";

/* Dashboard main page */
import DashboardHome from "./pages/dashboard.jsx";

/* Dashboard feature pages */
import Meditation from "./components/meditation/meditation.jsx";
import MoodTracker from "./components/moodTracker/moodTracker.jsx";
import Journaling from "./components/journaling/journaling.jsx";
import ProgressBar from "./components/progress/progressBar.jsx";
import Notice from "./components/notice/notice.jsx";
import MeditationSaved from "./components/meditation/savedMeditation.jsx";
import MeditationDetails from "./components/meditation/meditationDetails.jsx";
import DoctorBooking from "./components/Appointment/doctorAppointment.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ---------- PUBLIC ROUTES ---------- */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* ---------- DASHBOARD ROUTES ---------- */}
        <Route path="/dashboard" element={<DashboardLayout />}>

          {/* Default dashboard page */}
          <Route index element={<DashboardHome />} />

          {/* Sidebar navigation pages */}
          <Route path="meditation" element={<Meditation />} />
          <Route path="meditation/video" element={<MeditationDetails/>}/>
          <Route path="meditation/${type}/save" element={<MeditationSaved/>}/>
          <Route path="mood-tracking" element={<MoodTracker />} />
          <Route path="journaling" element={<Journaling />} />
          <Route path="progress" element={<ProgressBar />} />
          <Route path="appointment" element={<DoctorBooking />} />

        </Route>

        {/* ---------- FALLBACK ---------- */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
