import React from 'react'

const Admission1 = () => {
  return (
    <div className='bg-amber-950'>
       <div className='mx-auto lg:w-[40%]  items-center'>
         <h1 className='flex  text-balance  justify-center text-4xl w-[100%]  lg:text-3xl mb-5 text-center py-10'>How to Apply</h1>
         <h4 className='text-balance ml-10 text-center justify-center  lg:ml-auto'>Your pathway to becoming part of our educational community.</h4>
        </div>
      <div className='  bg-amber-900 flex flex-col lg:flex-row lg:justify-between lg:items-center lg:px-20 px-5 py-10  gap-3'>
       <div className='mb-5 border-2 lg:w-[40%] h-60 px-4'>
          <h2 className='font-bold py-2'>Application Form</h2>
          <p> To apply for admission, please complete the application form available on our website. Ensure that all required documents are submitted along with the form.</p>
       </div>
       <div className='mb-5 border-2 h-60 px-4'>
            <h2 className='font-bold py-2'>Documentation</h2>
            <p>To complete your application, please submit the following documents:
              <ul className='list-disc list-inside'>
                <li>Copy of the student's birth certificate</li>
                <li>Previous school records and transcripts</li>
                <li>Passport-sized photographs</li>
                <li>Any additional documents as specified in the application form</li>
              </ul>
            </p>
       </div>
       </div>
       <div className='flex flex-col  bg-amber-900 lg:flex-row lg:justify-between lg:items-center lg:px-20 px-5 py-10  gap-4'>
       <div className='mb-5 border-2 h-45 px-4'>
            <h2 className='font-bold py-2'>Interview Process</h2>
            <p>As part of the admission process, selected candidates will be invited for an interview. This is an opportunity for the school to learn more about the student and for the student to ask questions about the school and its programs.</p>
       </div>
        <div className='mb-5 border-2 h-45 px-4'>
            <h2 className='font-bold py-2'>Notification</h2>
            <p>Once the admission process is complete, all applicants will be notified of their status via email. Successful candidates will receive further instructions on enrollment and orientation.</p>
       </div>
      </div>
    </div>
  )
}

export default Admission1

