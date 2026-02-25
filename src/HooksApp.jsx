import { CounterApp } from "./components/CounterApp"
import { FetchApp } from "./components/FetchApp"
import { FormsApp } from "./components/FormsApp"

export const HooksApp = () => {
  return (
    <>
    <h1>Aplicación de Hooks</h1>
    {/* <button type="button" class="btn btn-primary">Primary</button>
    <button type="button" class="btn btn-danger">Primary</button>
    
    */}

    <hr />
    <CounterApp />
      <hr />
    <FormsApp />
      <hr />
      <FetchApp />

    </>
  )
}
