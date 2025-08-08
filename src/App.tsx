import { lazy, Suspense } from 'react';
import Loading from './components/Loading';
import useBecarios from './hooks/useBecarios'
import type { Becario } from './types/becario';

import './App.css'
import { Error } from './components/Error';

const BecariosList = lazy(() => import('./components/BecariosList'));

const url = "https://jsonplaceholder.typicode.com/users";

function App() {
  const { becarios, error } = useBecarios(url);

  const itemsList = becarios.map((becario: Becario) =>
    <Suspense key={becario.id} fallback={<Loading />}>
      <BecariosList becario={becario} />
    </Suspense>
  )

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
      </div>
    </>
  )
}

export default App
