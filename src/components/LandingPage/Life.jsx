import React from 'react'
import ManChopingBoard from '/MansliceVegetable.jpg'


const Life = () => {
  return (
    <section className='mx-auto mt-7.5 max-w-4xl border flex items-center justify-center'>
        <div className='grid grid-cols-2 mt-7.5 w-full gap-7 items-center justify-center'>
            <div className='flex items-start justify-center gap-4 flex-col'>
              <h1 className='text-2xl font-bold text-green-950'>Built for real life</h1>
              <p className='text-green-950'>
                Cooking shouldn't be complicated. These recipes come in under
                30 minutes of active time, fit busy schedules, and test good
                enough to repeat.
              </p>
              <p className='text-green-950'>
                Whether your new to the kitchen or just need fresh ideas, we've got 
                you covered.
              </p>
            </div>
            <div className=''>
                <img className='aspect-auto rounded-2xl' src={ManChopingBoard} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Life