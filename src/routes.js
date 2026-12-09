import React from 'react'

const Users = React.lazy(() => import('./views/users/'))
const Newuser = React.lazy(() => import('./views/users/Newuser'))
const UpdatePassword = React.lazy(() => import('./views/users/updatePassword'))
const Activites = React.lazy(() => import('./views/activities/'))
const Newactivity = React.lazy(() => import('./views/activities/Newactivity'))
const LandingChart= React.lazy(() => import('./views/landingchart/landingchart'))
const ChartList = React.lazy(() => import('./views/landingchart'))
const KpiList = React.lazy(() => import('./views/landingkpi'))
const KpiUpdate = React.lazy(() => import('./views/landingkpi/landingkpi'))

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const routes = [
  { path: '/', exact: true, name: 'Home',  },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/users', name: 'Users', element: Users },
  { path: '/landingchart/:id', name: 'Landing Chart', element: LandingChart},
  { path: '/landingchart', name: 'Landing Chart List', element: ChartList },
  { path: '/landingkpi', name: 'Landing KPI List', element: KpiList },
  { path: '/landingkpi/:id', name: 'Landing KPI Update', element: KpiUpdate },
  { path: '/changepassword', name: 'Changepassword', element: UpdatePassword },
  { path: '/users/:id', name: 'Newuser', element: Newuser },
  { path: '/activities', name: 'Activities', element: Activites },
  { path: '/activities/:id', name: 'New Activitiy', element: Newactivity },
  ]

export default routes
