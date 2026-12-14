import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faServer, faMicrochip, faMemory, faHdd } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { Server } from '@/api/server/getServer';
import getServerResourceUsage, { ServerPowerState, ServerStats } from '@/api/server/getServerResourceUsage';
import { bytesToString, ip } from '@/lib/formatters';

export default ({ server, className }: { server: Server; className?: string }) => {
    const [stats, setStats] = useState<ServerStats | null>(null);

    const getStats = () =>
        getServerResourceUsage(server.uuid)
            .then((data) => setStats(data))
            .catch((error) => console.error(error));

    useEffect(() => {
        getStats();
        const interval = setInterval(() => getStats(), 15000);
        return () => clearInterval(interval);
    }, [server.uuid]);

    const status: ServerPowerState | undefined = stats?.status;
    const isOnline = status === 'running';

    return (
        <Link
            to={`/server/${server.id}`}
            className={`spark-card block p-5 mb-3 ${className || ''}`}
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isOnline ? 'bg-primary-400/20 text-primary-400 shadow-spark-glow' : 'bg-neutral-700 text-neutral-400'}`}>
                        <FontAwesomeIcon icon={faServer} size="lg" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-lg font-bold text-white">{server.name}</h3>
                            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full uppercase ${isOnline ? 'bg-primary-400 text-neutral-900' : 'bg-neutral-700 text-neutral-300'}`}>
                                {status || 'Offline'}
                            </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1 font-mono">
                            {server.allocations.filter((a) => a.isDefault).map((a) => `${a.alias || ip(a.ip)}:${a.port}`).join(', ')}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-6 text-sm">
                    <div className="flex items-center gap-2 text-neutral-300">
                        <FontAwesomeIcon icon={faMicrochip} className="text-primary-400" />
                        <span>{stats ? `${stats.cpuUsagePercent.toFixed(1)}%` : '--'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                        <FontAwesomeIcon icon={faMemory} className="text-primary-400" />
                        <span>{stats ? bytesToString(stats.memoryUsageInBytes) : '--'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-300">
                        <FontAwesomeIcon icon={faHdd} className="text-primary-400" />
                        <span>{stats ? bytesToString(stats.diskUsageInBytes) : '--'}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
