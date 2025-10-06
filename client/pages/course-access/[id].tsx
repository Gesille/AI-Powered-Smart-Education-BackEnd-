/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLoadUserQuery } from '@/redux/features/api/apiSlice';
import React, { useEffect} from 'react'
import { useRouter } from 'next/router';
import Loader from '../Loader/Loader';
import CourseContent from '../../components/PageOfCourse/component/Course/CourseContent'

const Page = () => {
  const router = useRouter();
  const { id } = router.query;

  const { isLoading, error, data } = useLoadUserQuery(undefined, {});
  
  useEffect(() => {
    if(data){
        const isPurchased = data.user.courses.find(
            (item:any) => item._id === id
        );
        if(!isPurchased){
            router.push("/");

        }
    }
    if(error){
        router.push("/")
    }
  },[data,error])

  

  return (
    <>
      {
        isLoading  ? (
          <Loader />
        ) : (
          <div>
            <CourseContent id={id as string} user={data?.user} />
          </div>
        )
      }
    </>
  );
}

export default Page;
