import React from 'react';
import Card from '../../components/ui/Card';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { TrendingUp, Users, Briefcase, CheckCircle, Clock, Calendar } from 'lucide-react';

const data = [
    { name: 'Jan', hires: 4 },
    { name: 'Feb', hires: 7 },
    { name: 'Mar', hires: 5 },
    { name: 'Apr', hires: 12 },
    { name: 'May', hires: 18 },
    { name: 'Jun', hires: 14 },
    { name: 'Jul', hires: 24 },
];

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
    <div style={{
        backgroundColor: 'var(--bg-white)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div style={{
                padding: '10px',
                borderRadius: '12px',
                backgroundColor: color.bg,
                color: color.text
            }}>
                <Icon size={24} />
            </div>
            <span style={{
                fontSize: '12px',
                fontWeight: 600,
                color: trend > 0 ? '#15803D' : '#C2410C',
                backgroundColor: trend > 0 ? '#DCFCE7' : '#FFEDD5',
                padding: '4px 8px',
                borderRadius: '100px'
            }}>
                {trend > 0 ? '+' : ''}{trend}%
            </span>
        </div>
        <div>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)' }}>{value}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{label}</p>
        </div>
    </div>
);

const PipelineStage = ({ label, count, color, percentage }) => (
    <div style={{ flex: 1 }}>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>{label}</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '24px', fontWeight: 700 }}>{count}</span>
            <span style={{ fontSize: '12px', color: percentage > 0 ? '#16A34A' : '#DC2626' }}>
                {percentage > 0 ? '+' : ''}{percentage}%
            </span>
        </div>
        <div style={{ height: '8px', width: '100%', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '70%', backgroundColor: color }} />
        </div>
    </div>
);

const RecruiterDashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Welcome Section */}
            <div>
                <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Recruiter Overview</h1>
                <p style={{ color: 'var(--text-muted)' }}>Welcome back, Dr. Schmidt. Here's your pipeline status.</p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                <StatCard
                    icon={Briefcase}
                    label="Active Jobs"
                    value="12"
                    trend={8}
                    color={{ bg: 'var(--accent-health-bg)', text: 'var(--accent-health-text)' }}
                />
                <StatCard
                    icon={Users}
                    label="Candidates in Pipeline"
                    value="148"
                    trend={24}
                    color={{ bg: 'var(--accent-uni-bg)', text: 'var(--accent-uni-text)' }}
                />
                <StatCard
                    icon={Clock}
                    label="Interviews this week"
                    value="28"
                    trend={12}
                    color={{ bg: 'var(--accent-worker-bg)', text: 'var(--accent-worker-text)' }}
                />
                <StatCard
                    icon={CheckCircle}
                    label="Total Hires"
                    value="42"
                    trend={15}
                    color={{ bg: 'var(--accent-ausbildung-bg)', text: 'var(--accent-ausbildung-text)' }}
                />
            </div>

            {/* Main Grid: Analytics & Pipeline */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>

                {/* Analytics Main Chart */}
                <Card title="Hiring Analytics" action={<button style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>Download Report</button>}>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0271E4" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0271E4" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#0271E4', fontWeight: 600 }}
                                />
                                <Area type="monotone" dataKey="hires" stroke="#0271E4" strokeWidth={3} fillOpacity={1} fill="url(#colorHires)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Recruitment Funnel */}
                <Card title="Recruitment Pipeline">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', height: '100%', justifyContent: 'center' }}>
                        <PipelineStage label="Applications" count="1,240" percentage={12} color="#0271E4" />
                        <PipelineStage label="Shortlisted" count="345" percentage={-5} color="#7E22CE" />
                        <PipelineStage label="Interviews" count="89" percentage={8} color="#C2410C" />
                        <PipelineStage label="Offers Sent" count="45" percentage={15} color="#15803D" />
                    </div>
                </Card>

            </div>

            {/* Recent Activity */}
            <Card title="Recent Activity">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                    {[
                        { text: "Dr. Julia Schmidt scheduled an interview with Maria G.", time: "2 hours ago", icon: Calendar, color: "#7E22CE", bg: "#FAF5FF" },
                        { text: "New application received from Ahmed K.", time: "4 hours ago", icon: Users, color: "#0271E4", bg: "#F0F9FF" },
                        { text: "Visa document verified for Sarah L.", time: "Yesterday", icon: CheckCircle, color: "#15803D", bg: "#F0FDF4" },
                    ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: i !== 2 ? '1px solid #F1F5F9' : 'none' }}>
                            <div style={{ padding: '10px', borderRadius: '10px', backgroundColor: item.bg, color: item.color }}>
                                <item.icon size={18} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-main)' }}>{item.text}</p>
                            </div>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.time}</span>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
};

export default RecruiterDashboard;
