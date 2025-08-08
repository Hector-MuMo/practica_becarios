import { lazy, Suspense, useState } from 'react';
import Loading from './components/Loading';
import useBecarios from './hooks/useBecarios'
import type { Becario } from './types/becario';
import { Error } from './components/Error';
import Pagination from './components/Pagination';

import './App.css'

const BecariosList = lazy(() => import('./components/BecariosList'));


function App() {
  const [ pageNum, setPageNum ] = useState<number>(1);
  const url = `https://randomuser.me/api/?page=${pageNum}&results=10&seed=abc&nat=es`;
  const { becarios, error } = useBecarios(url);

  const itemsList = becarios.map((becario: Becario) =>
    <Suspense key={becario.id.value} fallback={<Loading />}>
      <BecariosList becario={becario} />
    </Suspense>
  )

  const handlePages = (num: number) => {
    console.log(num);
    setPageNum(num)
    
  }

  return (
    <>
      <div>
        <h1>Becarios Registrados en la Plataforma</h1>
        <br />
        <section className='becarios-list-container'>
          {error 
            ? <Error/>
            : itemsList}
        </section>
        <Pagination pages={5} onClick={handlePages}/>
      </div>
    </>
  )
}

export default App
