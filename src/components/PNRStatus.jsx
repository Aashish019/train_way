import React from 'react';
import { Train, Calendar, MapPin, User, CheckCircle, AlertCircle, Clock, ArrowRight, Info } from 'lucide-react';

export default function PNRStatus({ data }) {
    if (!data) return null;

    const {
        pnr,
        train,
        journey,
        chart,
        passengers,
        status
    } = data;

    const isConfirmed = status?.toLowerCase().includes('confirm') || status?.toLowerCase().includes('cnf');
    const isRAC = status?.toLowerCase().includes('rac');
    const isWL = status?.toLowerCase().includes('wl') || status?.toLowerCase().includes('wait');

    const getStatusGradient = () => {
        if (isConfirmed) return 'from-green-500 to-emerald-600';
        if (isRAC) return 'from-yellow-500 to-orange-500';
        if (isWL) return 'from-red-500 to-rose-600';
        return 'from-blue-500 to-indigo-600';
    };

    const getStatusColor = () => {
        if (isConfirmed) return 'text-green-400';
        if (isRAC) return 'text-yellow-400';
        if (isWL) return 'text-red-400';
        return 'text-blue-400';
    };

    const formatTime = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    };

    return (
        <div className="animate-fade-in max-w-md mx-auto">
            <div className="card-glass overflow-hidden border-0 shadow-lg ring-1 ring-white/10">
                {/* Compact Header */}
                <div className={`bg-gradient-to-r ${getStatusGradient()} p-4 text-white`}>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold opacity-80 tracking-wider">PNR: {pnr}</span>
                        <span className="bg-black/20 backdrop-blur-md px-2 py-0.5 rounded text-xs font-bold">
                            {status}
                        </span>
                    </div>

                    <div className="flex justify-between items-end">
                        <div>
                            <div className="text-2xl font-bold leading-none mb-1">{train.number}</div>
                            <div className="text-xs opacity-90 truncate max-w-[200px]">{train.name}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs opacity-80">{train.class}</div>
                        </div>
                    </div>
                </div>

                {/* Journey Strip */}
                <div className="bg-white/5 p-4 flex items-center justify-between border-b border-white/5">
                    <div className="text-center w-1/3">
                        <div className="text-sm font-bold text-white truncate" title={journey.from.name}>{journey.from.name}</div>
                        <div className="text-[10px] text-gray-400">{journey.from.code}</div>
                        <div className="text-xs text-blue-400 font-medium mt-0.5">{formatTime(journey.departure)}</div>
                        <div className="text-[10px] text-gray-500">{formatDate(journey.departure)}</div>
                    </div>

                    <div className="flex-1 px-2 flex flex-col items-center">
                        <div className="text-[10px] text-gray-500 mb-1">{journey.duration}</div>
                        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent relative">
                            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-gray-900 p-1 rounded-full border border-blue-500/30">
                                <Train size={20} className="text-blue-400" />
                            </div>
                        </div>
                    </div>

                    <div className="text-center w-1/3">
                        <div className="text-sm font-bold text-white truncate" title={journey.to.name}>{journey.to.name}</div>
                        <div className="text-[10px] text-gray-400">{journey.to.code}</div>
                        <div className="text-xs text-blue-400 font-medium mt-0.5">{formatTime(journey.arrival)}</div>
                        <div className="text-[10px] text-gray-500">{formatDate(journey.arrival)}</div>
                    </div>
                </div>

                {/* Chart & Passengers */}
                <div className="p-4 space-y-3">
                    {/* Chart Status Pill */}
                    {chart.status && (
                        <div className={`flex items-center gap-3 text-xs p-2 rounded-lg ${chart.status.includes('Not') ? 'bg-yellow-500/10 text-yellow-400' : 'bg-green-500/10 text-green-400'
                            }`}>
                            {chart.status.includes('Not') ? <Clock size={16} /> : <CheckCircle size={16} />}
                            <span className="font-medium ml-1">{chart.message || chart.status}</span>
                        </div>
                    )}

                    {/* Passengers Grid */}
                    <div className="grid gap-2">
                        {passengers.map((p, i) => (
                            <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-lg hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-xs font-bold text-gray-400 border border-white/5 shrink-0">
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-white">Passenger {i + 1}</div>
                                        {p.berthType && p.berthType !== 'N/A' && (
                                            <div className="text-[10px] text-gray-500">{p.berthType}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-sm font-bold ${getStatusColor()}`}>
                                        {p.status}
                                    </div>
                                    <div className="text-xs font-medium text-white bg-white/10 px-2 py-0.5 rounded mt-1 inline-block">
                                        {p.seat || 'WL'}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="px-4 pb-3 text-center">
                    <span className="text-[10px] text-gray-600">Updated: {data.lastUpdated || 'Just now'}</span>
                </div>
            </div>
        </div>
    );
}
