import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ProponentDashboard from "./pages/proponent/Dashboard";
import ApplyProject from "./pages/proponent/ApplyProject";
import MyApplications from "./pages/proponent/MyApplications";
import Timeline from "./pages/proponent/Timeline";
import Payment from "./pages/proponent/Payment";

import ScrutinyDashboard from "./pages/scrutiny/Dashboard";
import PendingApplications from "./pages/scrutiny/PendingApplications";
import ReviewApplication from "./pages/scrutiny/ReviewApplication";

import MomDashboard from "./pages/mom/Dashboard";
import MeetingList from "./pages/mom/MeetingList";
import GenerateMom from "./pages/mom/GenerateMom";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminApplications from "./pages/admin/Applications";
import AdminMeetings from "./pages/admin/Meetings";
import AdminLogs from "./pages/admin/Logs";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Proponent */}
            <Route path="/proponent" element={<ProponentDashboard />} />
            <Route path="/proponent/apply" element={<ApplyProject />} />
            <Route path="/proponent/applications" element={<MyApplications />} />
            <Route path="/proponent/timeline" element={<Timeline />} />
            <Route path="/proponent/payment" element={<Payment />} />

            {/* Scrutiny */}
            <Route path="/scrutiny" element={<ScrutinyDashboard />} />
            <Route path="/scrutiny/pending" element={<PendingApplications />} />
            <Route path="/scrutiny/review" element={<ReviewApplication />} />

            {/* MoM */}
            <Route path="/mom" element={<MomDashboard />} />
            <Route path="/mom/meetings" element={<MeetingList />} />
            <Route path="/mom/generate" element={<GenerateMom />} />

            {/* Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/applications" element={<AdminApplications />} />
            <Route path="/admin/meetings" element={<AdminMeetings />} />
            <Route path="/admin/logs" element={<AdminLogs />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
