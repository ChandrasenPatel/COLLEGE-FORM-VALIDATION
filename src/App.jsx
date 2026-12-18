import { Routes, Route } from 'react-router-dom'
import RegistrationForm from './RegistrationForm'
import ThankYou from './ThankYou'

function App() {
  return (
    <Routes>
      <Route path="/" element={<RegistrationForm />} />
      <Route path="/submitted" element={<ThankYou />} />
    </Routes>
  )
}

export default App



