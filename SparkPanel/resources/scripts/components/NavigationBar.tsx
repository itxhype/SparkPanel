import * as React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCogs,
    faLayerGroup,
    faSignOutAlt,
    faUserCircle,
    faBolt,
    faShoppingCart,
    faHeadset,
} from '@fortawesome/free-solid-svg-icons';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import SearchContainer from '@/components/dashboard/search/SearchContainer';
import http from '@/api/http';

export default () => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);
    const rootAdmin = useStoreState((state: ApplicationStore) => state.user.data!.rootAdmin);

    const onTriggerLogout = () => {
        http.post('/auth/logout').finally(() => {
            window.location.href = '/';
        });
    };

    return (
        <aside className="w-full md:w-64 bg-neutral-800 border-b md:border-b-0 md:border-r border-neutral-600 flex flex-col justify-between">
            <div>
                <div className="p-5 flex items-center gap-3 border-b border-neutral-600">
                    <div className="w-9 h-9 rounded-lg bg-primary-400 flex items-center justify-center text-neutral-900 shadow-spark-glow">
                        <FontAwesomeIcon icon={faBolt} size="lg" />
                    </div>
                    <Link to="/" className="text-xl font-extrabold tracking-wide text-white hover:text-primary-400 transition">
                        {name || 'SparkPanel'}
                    </Link>
                </div>

                <div className="p-4">
                    <SearchContainer />
                </div>

                <nav className="px-3 space-y-1">
                    <NavLink
                        to="/"
                        exact
                        activeClassName="bg-primary-400/15 text-primary-400 border-l-4 border-primary-400"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-300 hover:bg-neutral-700 hover:text-white transition font-medium"
                    >
                        <FontAwesomeIcon icon={faLayerGroup} />
                        <span>My Servers</span>
                    </NavLink>

                    <NavLink
                        to="/account"
                        activeClassName="bg-primary-400/15 text-primary-400 border-l-4 border-primary-400"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-300 hover:bg-neutral-700 hover:text-white transition font-medium"
                    >
                        <FontAwesomeIcon icon={faUserCircle} />
                        <span>Account Settings</span>
                    </NavLink>

                    <a
                        href="https://sparkhost.dpdns.org"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-300 hover:bg-neutral-700 hover:text-primary-400 transition font-medium"
                    >
                        <FontAwesomeIcon icon={faShoppingCart} />
                        <span>Server Store</span>
                    </a>

                    <a
                        href="https://discord.gg/sparkhost"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-300 hover:bg-neutral-700 hover:text-primary-400 transition font-medium"
                    >
                        <FontAwesomeIcon icon={faHeadset} />
                        <span>Discord Support</span>
                    </a>

                    {rootAdmin && (
                        <a
                            href="/admin"
                            rel="noreferrer"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-primary-400 hover:bg-neutral-700 transition font-semibold"
                        >
                            <FontAwesomeIcon icon={faCogs} />
                            <span>Admin Control</span>
                        </a>
                    )}
                </nav>
            </div>

            <div className="p-4 border-t border-neutral-600">
                <button
                    onClick={onTriggerLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-700 hover:bg-red-600 text-neutral-200 hover:text-white font-semibold transition"
                >
                    <FontAwesomeIcon icon={faSignOutAlt} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};
