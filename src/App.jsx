
import { Suspense, useState } from 'react'
import './App.css'


import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Footer from './components/Footer/Footer'
// Fetch JSON data
const fetchPlayers = fetch('/players.json')
  .then(res => res.json())

function App() {

  const [toggle, setToggle] = useState(true)

  // Balance
  const [availableBalance, setAvailableBalance] = useState(600000)

  // Selected Players
  const [purchesedPlayers, setPurchesedPlayers] = useState([])
  
  // Remove selected data
  const removePlayer=(p)=>{
    const filterData=purchesedPlayers.filter(ply=>ply.player_name!== p.player_name)
    // console.log(filterData)
    setPurchesedPlayers(filterData);
    setAvailableBalance(availableBalance+parseInt(p.price.split('$').join('').split('USD').join('').split(',').join('')))
  }


  return (
    <>

      <Navbar availableBalance={availableBalance}></Navbar>
      <Banner></Banner>
      <div className=' max-w-[1200px] mx-auto flex justify-between'>
        <h1 className='p-3 font-bold text-2xl'>{toggle? 'Available Players':`Selected Player (${purchesedPlayers.length}/6)`}</h1>
        
        <div className='font-bold'>
          <button onClick={() => setToggle(true)} className={`py-3 px-7 border-2 border-gray-200 border-r-0 rounded-l-2xl ${toggle === true ? "bg-[#E7FE29]" : ''}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`py-3 md:px-7 border-2 border-gray-200 border-l-0 rounded-r-2xl ${toggle === false ? "bg-[#E7FE29]" : ''}`}>Selected({purchesedPlayers.length})</button>
        </div>
      </div>

      {/* Toggle */}
      {
        toggle === true ? <Suspense fallback={<span class="loading loading-spinner loading-xl"></span>}>
          <AvailablePlayers
            fetchPlayers={fetchPlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            purchesedPlayers={purchesedPlayers}
            setPurchesedPlayers={setPurchesedPlayers}
          ></AvailablePlayers>
        </Suspense> : <SelectedPlayers
          purchesedPlayers={purchesedPlayers}
          setPurchesedPlayers={setPurchesedPlayers}
          removePlayer={removePlayer}
        ></SelectedPlayers>
      }
      <Footer></Footer>
      
    
    </>
  )
}

export default App
