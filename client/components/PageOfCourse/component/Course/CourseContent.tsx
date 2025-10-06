/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Loader from '@/pages/Loader/Loader'
import { useGetCourseContentQuery } from '@/redux/features/courses/coursesApi'
import React, { useState } from 'react'
import CourseContentMedia from './CourseContentMedia'
import Header from '@/components/Header'
import CourseContentList from '@/components/Admin/Course/CourseContentList'


type Props ={
    id:string
    user:any
}

const CourseContent = ({id,user}:Props) => {
    const {data:contentData,isLoading,refetch} = useGetCourseContentQuery(id,{refetchOnMountOrArgChange:true});
    const data = contentData?.content;
    const [open,setOpen] = useState(false);
    const [activeVideo,setActiveVideo] = useState(0);
    const [route,setRoute] = useState('Login');
  return (
    <>
    {
        isLoading ? (
            <Loader />
        ) : (
           <>

           {/* <Header
           open={open}
           setOpen={setOpen}
           activeItem={1}
           route={route}
           setRoute={setRoute}
           /> */}
            <div className='col-span-7'>
                <CourseContentMedia
                data={data}
                id={id}
                activeVideo={activeVideo}
                setActiveVideo={setActiveVideo}
                user={user}
                refetch={refetch}
                />

            </div>
            
           </>

        )
    }
    </>
  )
}

export default CourseContent
