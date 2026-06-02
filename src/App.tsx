import { Route, Switch, Redirect, useParams } from 'wouter';
import { AppLayout } from './components/layout/AppLayout';
import { DemoRoute } from './DemoRoute';
import { defaultRoute } from './registry';

function DemoRouteWrapper() {
  const params = useParams<{ packageId: string; demoId: string }>();
  return <DemoRoute packageId={params.packageId} demoId={params.demoId} />;
}

export default function App() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/:packageId/:demoId" component={DemoRouteWrapper} />
        <Route>
          <Redirect to={defaultRoute} />
        </Route>
      </Switch>
    </AppLayout>
  );
}
