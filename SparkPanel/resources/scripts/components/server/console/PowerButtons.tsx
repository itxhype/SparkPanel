import React, { useEffect, useState } from 'react';
import { ServerContext } from '@/state/server';
import { PowerAction } from '@/components/server/console/ServerConsoleContainer';
import Can from '@/components/elements/Can';

interface PowerButtonProps {
    className?: string;
}

export default ({ className }: PowerButtonProps) => {
    const [open, setOpen] = useState(false);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const instance = ServerContext.useStoreState((state) => state.socket.instance);

    const killable = status === 'stopping';
    const onButtonClick = (
        action: PowerAction | 'kill-confirmed',
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ): void => {
        e.preventDefault();
        if (action === 'kill') {
            return setOpen(true);
        }

        if (instance) {
            setOpen(false);
            instance.send('set state', action === 'kill-confirmed' ? 'kill' : action);
        }
    };

    useEffect(() => {
        if (status === 'offline') {
            setOpen(false);
        }
    }, [status]);

    return (
        <div className={`flex items-center gap-2 ${className || ''}`}>
            <Can action={'control.start'}>
                <button
                    disabled={status !== 'offline'}
                    onClick={onButtonClick.bind(this, 'start')}
                    className="spark-btn-primary px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-40"
                >
                    Start
                </button>
            </Can>
            <Can action={'control.restart'}>
                <button
                    disabled={!status}
                    onClick={onButtonClick.bind(this, 'restart')}
                    className="bg-neutral-700 hover:bg-neutral-600 text-primary-400 border border-primary-400/40 px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-40 transition"
                >
                    Restart
                </button>
            </Can>
            <Can action={'control.stop'}>
                <button
                    disabled={status === 'offline'}
                    onClick={onButtonClick.bind(this, killable ? 'kill-confirmed' : 'stop')}
                    className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-40 transition"
                >
                    {killable ? 'Kill' : 'Stop'}
                </button>
            </Can>
        </div>
    );
};
