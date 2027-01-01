import { Toaster } from 'react-hot-toast';
import './App.css'
import Products from './components/Products'

function App() {


  return (
    <div>
       <Toaster position="bottom-left" />
      <Products></Products>
    </div>
  )
}

export default App;
