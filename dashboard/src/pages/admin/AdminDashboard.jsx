import React from 'react';
import Card from '../../components/ui/Card';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { CheckSquare, Building2, TrendingUp, AlertCircle, FileCheck } from 'lucide-react';

const revenueData = [
    { name: 'Jan', revenue: 12500 },
    { name: 'Feb', revenue: 15200 },
    { name: 'Mar', revenue: 14800 },
    { name: 'Apr', revenue: 18500 },
    { name: 'May', revenue: 22100 },
    { name: 'Jun', revenue: 24500 },
];

const StatCard = ({ icon: Icon, label, value, trend, color, subvalue }) => (
    <div style={{
        backgroundColor: '#FFFFFF',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid #E2E8F0',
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
            {trend && (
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
            )}
        </div>
        <div>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: '#0F172A' }}>{value}</h3>
            <p style={{ fontSize: '14px', color: '#64748B' }}>{label}</p>
        </div>
    </div>
);

const AdminDashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            <div>
                <h1 style={{ fontSize: '28px', marginBottom: '8px', color: '#0F172A' }}>System Overview</h1>
                <p style={{ color: '#64748B' }}>Monitor platform performance and recruiter verification.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                <StatCard
                    icon={TrendingUp}
                    label="Monthly Recurring Revenue"
                    value="€24,500"
                    trend={15}
                    color={{ bg: '#F0F9FF', text: '#0284C7' }}
                />
                <StatCard
                    icon={Building2}
                    label="Active Recruiters"
                    value="48"
                    trend={5}
                    color={{ bg: '#F0FDF4', text: '#16A34A' }}
                />
                <StatCard
                    icon={AlertCircle}
                    label="Pending Verifications"
                    value="7"
                    color={{ bg: '#FFF7ED', text: '#EA580C' }}
                />
                <StatCard
                    icon={FileCheck}
                    label="Documents Processed"
                    value="892"
                    trend={12}
                    color={{ bg: '#FAF5FF', text: '#9333EA' }}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <Card title="Revenue Growth">
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: '#F1F5F9' }}
                                />
                                <Bar dataKey="revenue" fill="#0F172A" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Pending Actions">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { title: "Review 'St. Mary's Hospital'", type: "Recruiter Verification", time: "2h ago", urgent: true },
                            { title: "Validate PhD Certificates", type: "Doc Verification", time: "4h ago", urgent: false },
                            { title: "Approve 'Senior Nurse' Job", type: "Job Moderation", time: "6h ago", urgent: false },
                            { title: "Support Ticket #3492", type: "User Issue", time: "8h ago", urgent: true },
                        ].map((item, i) => (
                            <div key={i} style={{
                                padding: '16px',
                                border: '1px solid #E2E8F0',
                                borderRadius: '12px',
                                backgroundColor: item.urgent ? '#FFF1F2' : '#FFFFFF'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        color: item.urgent ? '#E11D48' : '#64748B',
                                        textTransform: 'uppercase'
                                    }}>{item.type}</span>
                                    <span style={{ fontSize: '12px', color: '#94A3B8' }}>{item.time}</span>
                                </div>
                                <h4 style={{ fontSize: '14px', fontWeight: 600 }}>{item.title}</h4>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
