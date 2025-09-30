import React from 'react'
import { dummyShowsData } from './../assets/assets';
import MovieCart from './../Components/MovieCart';
import BlureCircle from './../Components/BlureCircle';

export default function Favorite() {
    return dummyShowsData.length > 0 ? (
            <div className='relative my-40 mb-60 px-6 lg:px-40 xl-px-44
            overflow-hidden min-h-[80vh]'>
                <BlureCircle top="150px" left="0px"/>
                <BlureCircle bottom={50} right={50}/>
                <h1 className='text-lg font-medium my-4'>Your Favorite Movies</h1>
                <div className='flex flex-wrap max-sm:justify-center gap-8'>
                    {dummyShowsData.map((movie)=>(
                    <MovieCart movie={movie} key={movie._id}/>
                    ))}
                </div>
            </div>
        ) : (
            <div className='flex flex-col items-center justify-center h-screen'>
                <h1 className='text-3xl font-bold text-center'>No movies available</h1>
            </div>
        )
}
