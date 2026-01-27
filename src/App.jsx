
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
import Profile from "./components/profile/profile.jsx";
import Chat from "./components/chat/chat.jsx";
import SavedMeditation from "./components/meditation/savedMeditation.jsx";
import DashboardHomee from "./pages/Dashboard/DashboardHome.jsx";
import journalingWrite from "./components/journaling/JournalWrite.jsx";
import SaveJournalPage from "./components/journaling/saveJournal.jsx";
import JournalingWrite from "./components/journaling/JournalWrite.jsx";
import MeditationAudio from "./components/meditation/audioMeditation.jsx";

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
          <Route path="meditation/audio" element={<MeditationAudio/>}/>
          <Route path="meditation/saved" element={<SavedMeditation/>}/>
          <Route path="mood-tracking" element={<MoodTracker />} />
          <Route path="journaling" element={<Journaling />} />
          <Route path="journaling/write" element={<JournalingWrite/>}/>
          <Route path="journaling/saveJournal" element={<SaveJournalPage/>}/>
          <Route path="progress" element={<ProgressBar />} />
          <Route path="appointment" element={<DoctorBooking />} />
          <Route path="notice" element={<Notice/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="chat" element={<Chat/>}/>
          {/* <Route path="dashboardHome" element={<DashboardHomee/>}/> */}

        </Route>

        {/* ---------- FALLBACK ---------- */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
