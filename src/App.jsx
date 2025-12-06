import './App.css'
import Header from './components/Header.jsx'
import ProfileList from './components/ProfileList.jsx'
import { perfilesData } from './data/perfiles.js'

function App() {
  return (
    <>
      <Header />
      <main>
        {/* Pasamos el array de datos como prop 'perfiles' */}
        <ProfileList perfiles={perfilesData} />
      </main>
    </>
  )
}

export default App