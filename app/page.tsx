'use client'

import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'

interface ILogin {
  id: string,
  password: string,
}

interface TestArr {
  id: string,
  password: string,
  firstname: string,
  lastname: string,
}

export default function Home() {

  const testArr: TestArr[] = [
    {
      id: '123',
      password: '123',
      firstname: '123',
      lastname: '123',
    }
  ]

  const {
    register,
    handleSubmit,
    formState: {errors},
    reset,
  } = useForm<ILogin>({
    mode: "onBlur",
    reValidateMode: 'onBlur',
    shouldFocusError: false,
  })

  const onError: SubmitErrorHandler<ILogin> = (error) => {
    reset();
    Object.values(error).map((value) => {
      console.log(value.message)
    })
  }

  const onSubmit: SubmitHandler<ILogin> = (data) => {
    // id: data.id,
    // password: data.password
    console.log(data.id, data.password)
    reset();
  }

  return (
    <div className='relative w-screen'>
      <form onSubmit={handleSubmit(onSubmit, onError)} className='flex flex-col h-screen items-center justify-center border-r-2 px-10 border-white group group-hover:opacity-100 w-[520px] duration-1000 hover:w-[640px]'>
        <h1 className='text-xl mb-24 duration-300 font-extrabold group-hover:opacity-100 opacity-50'>Введите id и password студента для входа</h1>
        <input 
          placeholder='Введите id'
          {...register('id', {
            required: {
              value: true,
              message: 'Введите id'
            }
          })}
          className='w-full px-4 border-2 duration-300 border-white opacity-45 focus:border-white rounded-3xl focus:opacity-100 outline-none h-20'
        />
        <p className='mt-2 mb-5'>{errors.id?.message || ''}</p>

        <input 
          placeholder='Введите password'
          {...register('password', {
            required: {
              value: true,
              message: 'Введите password '
            }
          })}
          className='w-full px-4 border-2 duration-300 border-white opacity-45 focus:border-white rounded-3xl focus:opacity-100 outline-none h-20'
        />
        <p className='mt-2 mb-5'>{errors.password?.message || ''}</p>

        <button type='submit' className='w-full h-15 mt-5 border-2 opacity-50 border-white duration-300 hover:opacity-100 rounded-3xl'>Войти</button>
      </form>
      <div className='absolute top-0 right-10 flex flex-col h-screen items-center justify-center w-[800px] border-white'>
        <h1 className='text-2xl mb-24 font-extrabold'>Студент</h1>

        <div>
          {
            testArr.map((el, index) => 
              <div key={index}>
                <p className='text-2xl mb-24 font-extrabold'>Фамилия {el.lastname}</p>
                <p className='text-2xl mb-24 font-extrabold'>Имя {el.firstname}</p>                
                <p className='text-2xl mb-24 font-extrabold'>ID: {el.id}</p>
              </div>
            )
          }
        </div>
      </div>
    </div>
    
  );
}
