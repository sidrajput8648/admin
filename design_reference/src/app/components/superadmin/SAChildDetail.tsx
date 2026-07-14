import { ArrowLeft, Star, Brain, Smile, Cpu, TrendingUp, Award, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";
import { CHILDREN, BOOKINGS } from "../../data/demoData";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip
} from "recharts";

interface Props {
  childId: number;
  onBack: () => void;
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{label}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 700, color }}>{score}%</span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: `linear-gradient(90deg, ${color}99, ${color})` }} />
      </div>
    </div>
  );
}

const CHILD_HABITS: Record<number, { good: string[]; improve: string[]; insights: { icon: string; title: string; body: string; color: string; bg: string }[] }> = {
  1: {
    good: ["Team Participation", "Creativity", "Consistent Attendance", "Quick Learner"],
    improve: ["Confidence in group settings", "Time Management", "Peer Collaboration"],
    insights: [
      { icon: "💡", title: "Strong STEM Interest",        body: "Emma shows exceptional interest in Robotics and STEM subjects. Recommended focus area: Advanced Robotics.",    color: "#5B21B6", bg: "#EDE9FE" },
      { icon: "📈", title: "Improving Steadily",          body: "Learning progress is improving steadily — Emma's overall score rose 22 points over the last 6 months.",         color: "#1D4ED8", bg: "#EFF6FF" },
      { icon: "🤝", title: "Social Skills Opportunity",   body: "Group-based activities would help Emma build stronger collaboration and communication skills.",                  color: "#065F46", bg: "#ECFDF5" },
      { icon: "💛", title: "Parent Tip",                  body: "Encourage 15–20 min of daily Robotics practice at home to reinforce classroom learnings.",                      color: "#856404", bg: "#FFF3CD" },
    ],
  },
  2: {
    good: ["Creativity", "Enthusiastic Listener", "Communication", "Consistent Practice"],
    improve: ["Attendance", "Confidence", "Note Reading"],
    insights: [
      { icon: "🎵", title: "Musical Talent Emerging",     body: "Noah shows a natural flair for music. Recommended focus area: Rhythm and Basic Instrument Training.",           color: "#5B21B6", bg: "#EDE9FE" },
      { icon: "📈", title: "Improving Steadily",          body: "Noah's musical ability is growing with every session. Consistency is key to unlocking full potential.",          color: "#1D4ED8", bg: "#EFF6FF" },
      { icon: "🤝", title: "Group Music Classes",         body: "Enrolling Noah in a group music class would build confidence and social musical interaction skills.",            color: "#065F46", bg: "#ECFDF5" },
      { icon: "💛", title: "Parent Tip",                  body: "Play music at home daily and encourage Noah to hum or tap along to build rhythm naturally.",                     color: "#856404", bg: "#FFF3CD" },
    ],
  },
  3: {
    good: ["Team Participation", "Strong Work Ethic", "Communication", "Leadership"],
    improve: ["Attendance", "Time Management", "Following Coach Instructions"],
    insights: [
      { icon: "⚽", title: "Athletic Strength",            body: "Liam has exceptional physical stamina and natural athletic ability. Recommended focus area: Competitive Soccer.", color: "#5B21B6", bg: "#EDE9FE" },
      { icon: "📈", title: "Improving Steadily",           body: "Liam's athletic performance metrics improved significantly — showing strong upward trajectory.",                color: "#1D4ED8", bg: "#EFF6FF" },
      { icon: "🤝", title: "Team Dynamics",                body: "Liam thrives in team environments. Advanced team sports programs would accelerate growth.",                     color: "#065F46", bg: "#ECFDF5" },
      { icon: "💛", title: "Parent Tip",                   body: "Encourage light daily exercise and stretching routines to build stamina and prevent sports injuries.",          color: "#856404", bg: "#FFF3CD" },
    ],
  },
  4: {
    good: ["Creativity", "Imagination", "Communication", "Organized with Materials"],
    improve: ["Confidence", "Time Management", "Finishing Projects Independently"],
    insights: [
      { icon: "🎨", title: "Creative Genius",              body: "Olivia has outstanding creative skills. Recommended focus area: Mixed-media Art and Advanced Painting.",         color: "#5B21B6", bg: "#EDE9FE" },
      { icon: "📈", title: "Improving Steadily",           body: "Olivia's creativity score is among the highest in her age group and continues to climb.",                       color: "#1D4ED8", bg: "#EFF6FF" },
      { icon: "🤝", title: "Collaborative Art",            body: "Group art projects would enhance Olivia's confidence and help her learn to finish tasks on time.",              color: "#065F46", bg: "#ECFDF5" },
      { icon: "💛", title: "Parent Tip",                   body: "Set up a small art corner at home where Olivia can practice independently for 20 mins each day.",              color: "#856404", bg: "#FFF3CD" },
    ],
  },
  5: {
    good: ["Team Participation", "Self-Directed Learning", "Creativity", "Consistency"],
    improve: ["Attendance", "Code Documentation", "Collaboration on Group Projects"],
    insights: [
      { icon: "💻", title: "Strong STEM Interest",         body: "Ava shows exceptional aptitude for coding and logical thinking. Recommended focus area: Full Scratch Projects.",  color: "#5B21B6", bg: "#EDE9FE" },
      { icon: "📈", title: "Improving Steadily",           body: "Ava's STEM score is the highest in the program. Learning progress is improving at an accelerating rate.",         color: "#1D4ED8", bg: "#EFF6FF" },
      { icon: "🤝", title: "Collaboration Opportunity",    body: "Hackathon-style group coding sessions would enhance Ava's teamwork and documentation skills.",                   color: "#065F46", bg: "#ECFDF5" },
      { icon: "💛", title: "Parent Tip",                   body: "Encourage Ava to start a personal coding project at home — it builds initiative and deepens skills.",           color: "#856404", bg: "#FFF3CD" },
    ],
  },
};

export function SAChildDetail({ childId, onBack }: Props) {
  const child = CHILDREN.find(c => c.id === childId);
  if (!child) return null;

  const bookings = BOOKINGS.filter(b => b.child === child.name);
  const habits = CHILD_HABITS[child.id] ?? CHILD_HABITS[1];

  const growthData = [
    { month: "Jan", score: Math.max(55, child.overallScore - 22) },
    { month: "Feb", score: Math.max(58, child.overallScore - 18) },
    { month: "Mar", score: Math.max(60, child.overallScore - 14) },
    { month: "Apr", score: Math.max(63, child.overallScore - 10) },
    { month: "May", score: Math.max(66, child.overallScore - 5)  },
    { month: "Jun", score: child.overallScore },
  ];

  const radarData = [
    { skill: "Creativity",    value: child.creativityScore    },
    { skill: "Confidence",    value: child.confidenceScore    },
    { skill: "Communication", value: child.communicationScore },
    { skill: "STEM",          value: child.stemScore          },
    { skill: "Overall",       value: child.overallScore       },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-colors"
        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}
      >
        <ArrowLeft size={15} /> Back to Children
      </button>

      {/* Profile Hero */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FFC107] to-[#F7B500] flex items-center justify-center flex-shrink-0 shadow-lg">
            <span style={{ fontSize: "26px", fontWeight: 700, color: "#14213D" }}>{child.avatar}</span>
          </div>
          <div className="flex-1">
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "22px", fontWeight: 700, color: "#14213D" }}>{child.name}</h2>
            <p className="text-gray-500 mb-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
              {child.grade} · Age {child.age} · Parent: <span className="font-medium text-[#14213D]">{child.parent}</span>
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {child.interests.map(i => (
                <span key={i} className="px-3 py-1 rounded-full bg-[#FFF3CD] text-[#856404] border border-[#FFC107]/30"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                  {i}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {child.badges.map(badge => (
                <span key={badge} className="px-3 py-1 rounded-full bg-[#E8EAEF] text-[#14213D]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}>
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl bg-[#FFF3CD] flex flex-col items-center justify-center shadow-sm">
              <Star size={20} className="text-[#FFC107] fill-[#FFC107] mb-0.5" />
              <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "24px", fontWeight: 900, color: "#14213D", lineHeight: 1 }}>{child.overallScore}</span>
            </div>
            <p className="text-gray-400 mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>Overall Score</p>
          </div>
        </div>
      </div>

      {/* Score Bars + Radar */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-5" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Development Scores</h3>
          <div className="space-y-5">
            <ScoreBar label="Creativity Score"     score={child.creativityScore}    color="#8B5CF6" />
            <ScoreBar label="Confidence Score"     score={child.confidenceScore}    color="#10B981" />
            <ScoreBar label="Communication Score"  score={child.communicationScore} color="#3B82F6" />
            <ScoreBar label="STEM Exposure Score"  score={child.stemScore}          color="#FFC107" />
            <ScoreBar label="Overall Growth Score" score={child.overallScore}       color="#14213D" />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#14213D] mb-4" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Skill Radar</h3>
          <ResponsiveContainer width="100%" height={230}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#F3F4F6" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "#9CA3AF" }} />
              <Radar name="Score" dataKey="value" stroke="#FFC107" fill="#FFC107" fillOpacity={0.25} strokeWidth={2.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-[#10B981]" />
          <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Growth Chart (2024)</h3>
          <span className="ml-auto px-3 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}>
            +{child.overallScore - Math.max(55, child.overallScore - 22)} pts this year
          </span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", fontFamily: "Inter", fontSize: "12px" }} />
            <Line type="monotone" dataKey="score" stroke="#FFC107" strokeWidth={3} dot={{ fill: "#FFC107", r: 5, strokeWidth: 0 }} activeDot={{ r: 7, fill: "#F7B500" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Activity Enrollments */}
      {bookings.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-[#14213D]" style={{ fontFamily: "Poppins, sans-serif", fontSize: "15px", fontWeight: 600 }}>Activity Enrollments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8F9FA]">
                  {["Booking ID", "Activity", "Vendor", "Amount", "Date", "Status"].map(h => (
                    <th key={h} className="px-5 py-3 text-left" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id} className="border-t border-gray-50 hover:bg-[#F8F9FA]">
                    <td className="px-5 py-4"><span className="text-[#FFC107]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>{b.id}</span></td>
                    <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>{b.activity}</span></td>
                    <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.vendor}</span></td>
                    <td className="px-5 py-4"><span className="text-[#14213D]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}>${b.amount}</span></td>
                    <td className="px-5 py-4"><span className="text-gray-500" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}>{b.date}</span></td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{
                        background: b.status === "Confirmed" ? "#ECFDF5" : b.status === "Pending" ? "#FFFBEB" : "#EFF6FF",
                        color: b.status === "Confirmed" ? "#065F46" : b.status === "Pending" ? "#92400E" : "#1D4ED8",
                        fontFamily: "Inter, sans-serif"
                      }}>{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
