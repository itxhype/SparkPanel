import React from 'react';
import { Route, Switch } from 'react-router-dom';
import NavigationBar from '@/components/NavigationBar';
import DashboardContainer from '@/components/dashboard/DashboardContainer';
import AccountOverviewContainer from '@/components/dashboard/AccountOverviewContainer';
import AccountApiContainer from '@/components/dashboard/AccountApiContainer';
import AccountSSHContainer from '@/components/dashboard/ssh/AccountSSHContainer';
import ActivityLogContainer from '@/components/dashboard/activity/ActivityLogContainer';
import { NotFound } from '@/components/elements/ScreenBlock';

export default () => {
    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-neutral-900 text-neutral-100">
            <NavigationBar />
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <Switch>
                    <Route path="/" exact>
                        <DashboardContainer />
                    </Route>
                    <Route path="/account" exact>
                        <AccountOverviewContainer />
                    </Route>
                    <Route path="/account/api" exact>
                        <AccountApiContainer />
                    </Route>
                    <Route path="/account/ssh" exact>
                        <AccountSSHContainer />
                    </Route>
                    <Route path="/account/activity" exact>
                        <ActivityLogContainer />
                    </Route>
                    <Route path="*">
                        <NotFound />
                    </Route>
                </Switch>
            </main>
        </div>
    );
};
