/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React ,{useState}from 'react'
import DashboardHeader from './DashboardHeader'

import TeacherDashboard from './Widgets/TeacherDashboard'


type Props={
  isDashboard?: boolean
}

const DashboardHero = ({isDashboard}:Props) => {
  const [open,setOpen] = useState(false);
  
  return (
    <div>
      <DashboardHeader open={open} setOpen={setOpen} />
      {
        isDashboard && (
          <TeacherDashboard open={open} />
        )
      }
    </div>
  )
}

export default DashboardHero
