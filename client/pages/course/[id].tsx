'use client'

import CourseDetailsPage from '@/components/PageOfCourse/component/CourseDetailsPage'
import React from 'react'
import { useRouter } from 'next/router'

const Page = () => {
  const router = useRouter();
  const { id } = router.query;
  

  return (
    <div>
      <CourseDetailsPage id={id as string} />
    </div>
  );
}

export default Page;
